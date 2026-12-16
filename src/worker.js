// Static assets are served before this runs, so it only sees /api/* and misses.
//
//   POST /api/e      {"app","name"} from the apps' sendBeacon; +1 to today's count
//   GET  /api/stats  daily event counts and Cloudflare usage, for /stats/

// Keyed by the app's folder under public/.
const EVENTS = {
  cricket: ["game_started"],
  draw: ["document_created", "session_started"],
  explore: ["town_reached"],
  life: ["game_started"],
  seek: ["game_started"],
  xmas: ["game_started"],
};

const MAX_DAYS = 31;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/api/e" && req.method === "POST") return record(req, env);
    if (url.pathname === "/api/stats" && req.method === "GET") return stats(req, url, env);
    return env.ASSETS.fetch(req);
  },
};

async function record(req, env) {
  const event = parseEvent(await req.text());
  if (!event) return new Response(null, { status: 400 });
  await env.USAGE.prepare(
    `INSERT INTO counts (day, app, name, n) VALUES (?1, ?2, ?3, 1)
     ON CONFLICT (day, app, name) DO UPDATE SET n = n + 1`,
  )
    .bind(utcDay(new Date()), event.app, event.name)
    .run();
  return new Response(null, { status: 204 });
}

function parseEvent(text) {
  if (text.length > 200) return null;
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  const { app, name } = body ?? {};
  return EVENTS[app]?.includes(name) ? { app, name } : null;
}

async function stats(req, url, env) {
  if (!env.STATS_KEY || !env.CF_API_TOKEN) return json({ error: "STATS_KEY and CF_API_TOKEN secrets are not set" }, 503);
  if (req.headers.get("authorization") !== `Bearer ${env.STATS_KEY}`) return json({ error: "wrong key" }, 401);

  const days = Math.min(Math.max(Number(url.searchParams.get("days")) || 14, 1), MAX_DAYS);
  const end = new Date();
  const start = utcDay(new Date(end.getTime() - (days - 1) * 86_400_000));

  const [events, usage, namespaces] = await Promise.all([
    env.USAGE.prepare("SELECT day, app, name, n FROM counts WHERE day >= ?1").bind(start).all(),
    cloudflare(env, "/graphql", {
      method: "POST",
      body: JSON.stringify({ query: USAGE_QUERY, variables: { account: env.ACCOUNT_ID, start, end: utcDay(end) } }),
    }),
    cloudflare(env, `/accounts/${env.ACCOUNT_ID}/workers/durable_objects/namespaces`),
  ]);
  if (usage.errors?.length) return json({ error: usage.errors.map((e) => e.message).join("; ") }, 502);

  return json({
    account: env.ACCOUNT_ID,
    start,
    end: utcDay(end),
    apps: EVENTS,
    events: events.results,
    usage: usage.data.viewer.accounts[0],
    namespaces: Object.fromEntries((namespaces.result ?? []).map((n) => [n.id, n.script])),
  });
}

// Dates are UTC days, the same days the free-plan limits reset on.
const USAGE_QUERY = `query ($account: String!, $start: Date!, $end: Date!) {
  viewer { accounts(filter: { accountTag: $account }) {
    workers: workersInvocationsAdaptive(limit: 10000, filter: { date_geq: $start, date_leq: $end }) {
      dimensions { date scriptName } sum { requests errors }
    }
    objects: durableObjectsInvocationsAdaptiveGroups(limit: 10000, filter: { date_geq: $start, date_leq: $end }) {
      dimensions { date scriptName } sum { requests errors }
    }
    periodic: durableObjectsPeriodicGroups(limit: 10000, filter: { date_geq: $start, date_leq: $end }) {
      dimensions { date namespaceId } sum { duration inboundWebsocketMsgCount rowsRead rowsWritten }
    }
    storage: durableObjectsSqlStorageGroups(limit: 10000, filter: { date_geq: $start, date_leq: $end }) {
      dimensions { date namespaceId } max { storedBytes }
    }
  } }
}`;

async function cloudflare(env, path, init = {}) {
  const res = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    ...init,
    headers: { authorization: `Bearer ${env.CF_API_TOKEN}`, "content-type": "application/json" },
  });
  return res.json();
}

function utcDay(date) {
  return date.toISOString().slice(0, 10);
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
