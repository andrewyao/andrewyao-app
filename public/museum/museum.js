import * as THREE from "three";

// Room interior: x across, y up, z from the entrance (+) to the back wall (-).
const ROOM = { w: 11, h: 4.5, front: 20, back: -35 };
const HANG_Y = 2.1;
// `pos.z` is set on resize: far enough back that the exhibits nearest the entrance are in view.
const ENTRANCE = { pos: new THREE.Vector3(0, 1.7, 12), look: new THREE.Vector3(0, 1.9, ROOM.back) };

// One slot per exhibit, in the list's order. `x`/`z` is where the picture hangs; the plaque sits to its right.
// `h` caps the picture's height so two landscape frames fit side by side on the back wall.
const half = ROOM.w / 2;
const SLOTS = [
  { x: -half, z: 4.5, ry: Math.PI / 2 },
  { x: -half, z: -2.5, ry: Math.PI / 2 },
  { x: -half, z: -9.5, ry: Math.PI / 2 },
  { x: -half, z: -16.5, ry: Math.PI / 2 },
  { x: -half, z: -23.5, ry: Math.PI / 2 },
  { x: -half, z: -30.5, ry: Math.PI / 2 },
  { x: -3.54, z: ROOM.back, ry: 0, h: 1.8 },
  { x: 1.89, z: ROOM.back, ry: 0, h: 1.8 },
  { x: half, z: -24.5, ry: -Math.PI / 2 },
  { x: half, z: -17.5, ry: -Math.PI / 2 },
  { x: half, z: -10.5, ry: -Math.PI / 2 },
  { x: half, z: -3.5, ry: -Math.PI / 2 },
  { x: half, z: 3.5, ry: -Math.PI / 2 },
];

const PLAQUE = { w: 1.2, h: 1.5, gap: 0.45 };
const FRAME = 0.12;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let shadowTexture; // built on first use by dropShadow()

const exhibits = [...document.querySelectorAll("#exhibits > li")].map((li) => {
  const img = li.querySelector("img");
  return {
    id: li.id,
    name: li.querySelector("h2").textContent,
    built: li.dataset.built,
    openLabel: li.dataset.open,
    hasWeb: li.dataset.web !== "false",
    description: li.querySelector("p").textContent.trim(),
    href: li.querySelector("a").href,
    github: li.dataset.github,
    video: reducedMotion ? undefined : li.dataset.video,
    src: img.getAttribute("src"),
    aspect: +img.getAttribute("width") / +img.getAttribute("height"),
    link: li.querySelector("a"),
  };
});

// Phones and no-WebGL get the list; there, an exhibit's movie plays in place of its screenshot.
function showListVideos() {
  for (const ex of exhibits) {
    if (!ex.video) continue;
    const img = document.querySelector(`#${ex.id} img`);
    const video = Object.assign(document.createElement("video"), {
      src: ex.video, poster: ex.src, muted: true, loop: true, autoplay: true, playsInline: true,
    });
    video.setAttribute("aria-hidden", "true");
    video.style.cssText = img.style.cssText;
    img.replaceWith(video);
  }
}

// index.html's inline script already chose the room or, on phones, the list.
let renderer;
if (document.body.classList.contains("room")) {
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch {
    // No WebGL: the exhibit list becomes the page.
    document.body.classList.remove("room");
  }
}
if (renderer) start();
else showListVideos();

function start() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMappingExposure = 1.15;
  document.body.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0e0c0a);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.5, 100);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  buildRoom(scene, maxAniso);
  const paintings = exhibits.map((ex, i) => hang(scene, ex, SLOTS[i], maxAniso));
  const pickable = paintings.flatMap((p) => [p.picture, p.frame]);
  // Reflections come from a capture of the room itself, retaken once the pictures have loaded.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const captureRoom = () => {
    scene.environment?.dispose();
    scene.environment = pmrem.fromScene(scene, 0.02, 0.1, 100, { position: new THREE.Vector3(0, 1.6, -4) }).texture;
  };
  captureRoom();
  THREE.DefaultLoadingManager.onLoad = captureRoom;
  const nearestZ = Math.max(...paintings.map((p) => new THREE.Box3().setFromObject(p.group).max.z));

  // Camera: tween between poses; `look` adds a little pointer parallax on top.
  const pose = { pos: ENTRANCE.pos.clone(), look: ENTRANCE.look.clone() };
  // Where the visitor stands in the room: the entrance until they walk, then wherever they last stopped.
  const roomPose = { pos: ENTRANCE.pos.clone(), look: ENTRANCE.look.clone() };
  let walked = false;
  let tween = null;
  const pointer = new THREE.Vector2(0, 0);
  const lookOffset = new THREE.Vector3();

  function frameFor(p) {
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const d = 1.25 * Math.max(p.span.w / 2 / Math.tan(hfov / 2), p.span.h / 2 / Math.tan(vfov / 2));
    return {
      pos: p.group.localToWorld(new THREE.Vector3(p.span.cx, 0, d)),
      look: p.group.localToWorld(new THREE.Vector3(p.span.cx, 0, 0)),
    };
  }

  function moveTo(target, ms = 1000) {
    if (reducedMotion) {
      pose.pos.copy(target.pos);
      pose.look.copy(target.look);
      tween = null;
      return;
    }
    tween = { from: { pos: pose.pos.clone(), look: pose.look.clone() }, to: target, t0: performance.now(), ms };
  }

  // State lives in the URL hash, so Back, deep links and reloads all agree.
  let focused = null;
  const backBtn = document.getElementById("back");
  const openLink = document.getElementById("open");
  const githubLink = document.getElementById("github");

  function sync() {
    const id = decodeURIComponent(location.hash.slice(1));
    focused = paintings.find((p) => p.ex.id === id) ?? null;
    document.body.classList.toggle("focused", !!focused);
    if (focused) {
      const ex = focused.ex;
      if (ex.hasWeb) {
        openLink.href = ex.href;
        openLink.removeAttribute("aria-disabled");
        openLink.textContent = `${ex.openLabel} ↗`;
      } else {
        openLink.removeAttribute("href");
        openLink.setAttribute("aria-disabled", "true");
        openLink.textContent = "Web version not available";
      }
      githubLink.href = ex.github;
      githubLink.hidden = ex.hasWeb && ex.github === ex.href;
    }
    moveTo(focused ? frameFor(focused) : roomPose);
  }

  function focus(id) {
    history.pushState({ museum: true }, "", `#${id}`);
    sync();
  }

  function backToRoom() {
    if (!focused) return;
    clearHash();
  }

  function clearHash() {
    if (history.state?.museum) history.back();
    else {
      history.replaceState(null, "", location.pathname + location.search);
      sync();
    }
  }

  addEventListener("popstate", sync);
  addEventListener("hashchange", sync);
  backBtn.addEventListener("click", backToRoom);
  // Full screen. iPhone Safari has no element full screen, so the button stays hidden there.
  const fsBtn = document.getElementById("fullscreen");
  const toggleFullscreen = () =>
    (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
  if (document.fullscreenEnabled) {
    fsBtn.hidden = false;
    fsBtn.addEventListener("click", toggleFullscreen);
    addEventListener("fullscreenchange", () => {
      const on = !!document.fullscreenElement;
      fsBtn.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
      fsBtn.title = on ? "Exit full screen (F)" : "Full screen (F)";
    });
  }

  // Help: the ? button or key lists the shortcuts. The popover closes itself on Escape or a click outside.
  const help = document.getElementById("help");

  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (e.key === "f" && document.fullscreenEnabled) toggleFullscreen();
    if (e.key === "?") help.togglePopover();
    if (e.key === "Escape" && !help.matches(":popover-open")) backToRoom();
    // Page Up / Down or Shift+Space / Space: previous / next app. Space on a button still presses it.
    const space = e.code === "Space" && !e.target.closest?.("button");
    if (e.key === "PageUp" || e.key === "PageDown" || space) {
      e.preventDefault();
      if (e.repeat) return;
      held.clear();
      step(e.key === "PageUp" || (space && e.shiftKey) ? -1 : 1);
    }
  });

  // Walking: W/S or ↑/↓ move forward and back, A/D or ←/→ turn. The eye stays level.
  const WALK_KEYS = {
    KeyW: "fwd", ArrowUp: "fwd", KeyS: "back", ArrowDown: "back",
    KeyA: "left", ArrowLeft: "left", KeyD: "right", ArrowRight: "right",
  };
  const held = new Set();
  let running = false; // Shift held: walk faster.
  addEventListener("keydown", (e) => {
    running = e.shiftKey;
    const action = WALK_KEYS[e.code];
    if (!action || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    held.add(action);
    if (e.repeat) return;
    leavePicture();
  });

  // Walking or turning off a picture: stay where you are and leave the picture's URL.
  function leavePicture() {
    tween = null;
    ring.visible = false;
    if (!focused) return;
    roomPose.pos.copy(pose.pos);
    roomPose.look.copy(pose.look);
    walked = true;
    clearHash();
  }
  addEventListener("keyup", (e) => {
    running = e.shiftKey;
    held.delete(WALK_KEYS[e.code]);
  });
  addEventListener("blur", () => {
    held.clear();
    running = false;
  });

  // Next / previous exhibit, wrapping around the room. From the room, walk up to the first or last one.
  function step(dir) {
    if (!focused) return focus(paintings.at(dir > 0 ? 0 : -1).ex.id);
    const i = paintings.indexOf(focused) + dir;
    history.replaceState({ museum: true }, "", `#${paintings[(i + paintings.length) % paintings.length].ex.id}`);
    sync();
  }
  document.getElementById("prev").addEventListener("click", () => step(-1));
  document.getElementById("next").addEventListener("click", () => step(1));

  // Keyboard users tab through the (visually hidden) exhibit links; show which picture they're on.
  for (const p of paintings) {
    p.ex.link.addEventListener("focus", () => setHover(p));
    p.ex.link.addEventListener("blur", () => setHover(null));
  }

  const raycaster = new THREE.Raycaster();
  let hovered = null;

  function pick(e) {
    const ndc = new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(pickable, false)[0];
    return hit ? paintings.find((p) => p.ex.id === hit.object.userData.id) : null;
  }

  function setHover(p) {
    if (hovered === p) return;
    if (hovered) hovered.frame.material.emissiveIntensity = 0;
    hovered = p;
    if (hovered) hovered.frame.material.emissiveIntensity = 0.35;
  }

  // Where a click on the floor would take you, or null when the pointer isn't over the room's floor.
  const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function floorSpot() {
    const hit = raycaster.ray.intersectPlane(FLOOR, new THREE.Vector3());
    if (!hit || Math.abs(hit.x) > half || hit.z < ROOM.back || hit.z > ROOM.front) return null;
    hit.x = THREE.MathUtils.clamp(hit.x, -half + WALK.wall, half - WALK.wall);
    hit.z = THREE.MathUtils.clamp(hit.z, ROOM.back + WALK.wall, ROOM.front - WALK.door);
    return hit;
  }

  // A soft ring on the floor marks where a click will walk to.
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.26, 0.34, 48),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);

  // Drag to turn: the room follows the pointer, a screen's width turning the view by its field of view.
  const canvas = renderer.domElement;
  let drag = null; // { x, y, lastX, moved }
  const yawNow = () => Math.atan2(pose.look.x - pose.pos.x, pose.look.z - pose.pos.z);
  function faceYaw(yaw) {
    walk.yaw = yaw;
    pose.look.set(pose.pos.x + Math.sin(yaw) * WALK.lookAhead, pose.pos.y, pose.pos.z + Math.cos(yaw) * WALK.lookAhead);
    roomPose.pos.copy(pose.pos);
    roomPose.look.copy(pose.look);
    walked = true;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, lastX: e.clientX, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (drag) {
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) <= 6) return;
      if (!drag.moved) {
        drag.moved = true;
        leavePicture();
        walk.yaw = yawNow();
        ring.visible = false;
        setHover(null);
        canvas.style.cursor = "grabbing";
      }
      const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect);
      faceYaw(walk.yaw + ((e.clientX - drag.lastX) / innerWidth) * hfov);
      drag.lastX = e.clientX;
      return;
    }
    if (e.pointerType !== "mouse") return;
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    const p = pick(e);
    setHover(p);
    const spot = p ? null : floorSpot();
    ring.visible = !!spot;
    if (spot) ring.position.set(spot.x, 0.01, spot.z);
    canvas.style.cursor = p ? "pointer" : "";
    canvas.title = p ? (p === focused ? `${p.ex.openLabel}` : p.ex.name) : "";
  });
  const endDrag = () => {
    if (drag?.moved) canvas.style.cursor = "";
    // Keep a finished drag around until its click event has been ignored.
    if (drag) setTimeout(() => (drag = null));
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("pointerleave", () => (ring.visible = false));

  canvas.addEventListener("click", (e) => {
    if (drag?.moved) return;
    const p = pick(e);
    if (!p) {
      // Click the floor to walk there, still facing the same way.
      const spot = floorSpot();
      if (!spot) return backToRoom();
      spot.y = ENTRANCE.pos.y;
      const yaw = yawNow();
      const dist = spot.distanceTo(pose.pos);
      roomPose.pos.copy(spot);
      roomPose.look.set(spot.x + Math.sin(yaw) * WALK.lookAhead, spot.y, spot.z + Math.cos(yaw) * WALK.lookAhead);
      walked = true;
      ring.visible = false;
      if (focused) return clearHash();
      return moveTo(roomPose, THREE.MathUtils.clamp(400 + dist * 90, 500, 1800));
    }
    if (p === focused) {
      if (p.ex.hasWeb) location.href = p.ex.href;
    }
    else if (focused) {
      history.replaceState({ museum: true }, "", `#${p.ex.id}`);
      sync();
    } else focus(p.ex.id);
  });

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    // Keep enough width in view on narrow screens to see both side walls.
    const minHalfH = THREE.MathUtils.degToRad(46);
    const vfov = 2 * Math.atan(Math.tan(minHalfH) / camera.aspect);
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(vfov), 55, 90);
    camera.updateProjectionMatrix();
    // Stand back until the side walls' nearest exhibits are inside the horizontal view, with a little margin.
    const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect);
    ENTRANCE.pos.z = Math.min(nearestZ + (1.1 * half) / Math.tan(hfov / 2), ROOM.front - 0.5);
    if (!walked) {
      roomPose.pos.copy(ENTRANCE.pos);
      if (!focused && !tween) pose.pos.copy(ENTRANCE.pos);
    }
    if (focused) {
      const t = frameFor(focused);
      pose.pos.copy(t.pos);
      pose.look.copy(t.look);
      tween = null;
    }
  }
  addEventListener("resize", resize);
  resize();
  // Walk in from just outside the door on first load.
  pose.pos.add(new THREE.Vector3(0, 0.3, 3));
  sync();

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  // Looking as far ahead as the entrance view does keeps the pointer parallax the same size while walking.
  const WALK = { speed: 3.5, run: 2, turn: THREE.MathUtils.degToRad(100), wall: 0.7, door: 0.5, lookAhead: ENTRANCE.pos.z - ENTRANCE.look.z };
  const walk = { active: false, yaw: 0, speed: 0, turn: 0 };
  let last = performance.now();

  function walkStep(dt) {
    const k = 1 - Math.exp(-dt * 10);
    const axis = (a, b) => (held.has(a) ? 1 : 0) - (held.has(b) ? 1 : 0);
    // A click or Page Up/Down mid-glide: the camera flight takes over.
    if (tween && !held.size) {
      Object.assign(walk, { active: false, speed: 0, turn: 0 });
      return;
    }
    if (held.size && !walk.active) {
      walk.active = true;
      walk.yaw = Math.atan2(pose.look.x - pose.pos.x, pose.look.z - pose.pos.z);
    }
    if (!walk.active) return;
    if (held.size) tween = null;
    walk.speed += (axis("fwd", "back") * WALK.speed * (running ? WALK.run : 1) - walk.speed) * k;
    walk.turn += (axis("left", "right") * WALK.turn - walk.turn) * k;
    if (!held.size && Math.abs(walk.speed) < 1e-3 && Math.abs(walk.turn) < 1e-3) {
      walk.active = false;
      return;
    }
    walk.yaw += walk.turn * dt;
    const p = pose.pos;
    p.x += Math.sin(walk.yaw) * walk.speed * dt;
    p.z += Math.cos(walk.yaw) * walk.speed * dt;
    p.y += (ENTRANCE.pos.y - p.y) * k;
    p.x = THREE.MathUtils.clamp(p.x, -half + WALK.wall, half - WALK.wall);
    p.z = THREE.MathUtils.clamp(p.z, ROOM.back + WALK.wall, ROOM.front - WALK.door);
    pose.look.set(p.x + Math.sin(walk.yaw) * WALK.lookAhead, p.y, p.z + Math.cos(walk.yaw) * WALK.lookAhead);
    if (!focused) {
      roomPose.pos.copy(pose.pos);
      roomPose.look.copy(pose.look);
      walked = true;
    }
  }

  renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (drag?.moved) tween = null;
    walkStep(dt);
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / tween.ms);
      const k = ease(t);
      pose.pos.lerpVectors(tween.from.pos, tween.to.pos, k);
      pose.look.lerpVectors(tween.from.look, tween.to.look, k);
      if (t === 1) tween = null;
    }
    // The view leans a little toward the mouse; narrow screens see less of the room, so it leans further.
    const sway = focused ? 0 : 1.2 / Math.min(camera.aspect, 1) ** 2;
    if (!drag?.moved) lookOffset.lerp(new THREE.Vector3(pointer.x * sway * 1.6, pointer.y * sway * 0.5, 0), reducedMotion ? 1 : 0.06);
    camera.position.copy(pose.pos);
    camera.lookAt(pose.look.clone().add(lookOffset.clone().applyQuaternion(camera.quaternion)));
    renderer.render(scene, camera);
  });
}

function hang(scene, ex, slot, maxAniso) {
  const portrait = ex.aspect < 1;
  const ph = slot.h ?? (portrait ? 2.7 : Math.min(2.4, 3.4 / ex.aspect));
  const pw = ph * ex.aspect;

  const group = new THREE.Group();
  group.position.set(slot.x, HANG_Y, slot.z);
  group.rotation.y = slot.ry;
  scene.add(group);

  const tex = new THREE.TextureLoader().load(ex.src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  const picture = new THREE.Mesh(
    new THREE.PlaneGeometry(pw, ph),
    new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }),
  );
  // The screenshot hangs until the movie is playing, then the movie replaces it.
  if (ex.video) {
    const video = Object.assign(document.createElement("video"), {
      src: ex.video, muted: true, loop: true, playsInline: true, crossOrigin: "anonymous",
    });
    video.addEventListener("playing", () => {
      const vt = new THREE.VideoTexture(video);
      vt.colorSpace = THREE.SRGBColorSpace;
      picture.material.map = vt;
      picture.material.needsUpdate = true;
    }, { once: true });
    video.play().catch(() => {});
  }
  picture.position.z = 0.09;
  picture.userData.id = ex.id;

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(pw + FRAME * 2, ph + FRAME * 2, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x2a1d14, roughness: 0.35, metalness: 0.3, emissive: 0xe8c77a, emissiveIntensity: 0 }),
  );
  frame.position.z = 0.04;
  frame.userData.id = ex.id;

  const mat = new THREE.Mesh(
    new THREE.PlaneGeometry(pw + 0.04, ph + 0.04),
    new THREE.MeshBasicMaterial({ color: 0x0b0907 }),
  );
  mat.position.z = 0.084;

  const plaqueX = pw / 2 + FRAME + PLAQUE.gap + PLAQUE.w / 2;
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(PLAQUE.w, PLAQUE.h),
    new THREE.MeshBasicMaterial({ map: plaqueTexture(ex, maxAniso), toneMapped: false }),
  );
  plaque.position.set(plaqueX, -0.25, 0.02);
  const plaqueBack = new THREE.Mesh(
    new THREE.BoxGeometry(PLAQUE.w, PLAQUE.h, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xe8e0d2, roughness: 0.8 }),
  );
  plaqueBack.position.set(plaqueX, -0.25, 0.0);
  group.add(plaqueBack);

  group.add(frame, mat, picture, plaque);
  group.add(dropShadow(pw + FRAME * 2, ph + FRAME * 2, 0, 0));
  group.add(dropShadow(PLAQUE.w, PLAQUE.h, plaqueX, -0.25));

  const left = -pw / 2 - FRAME;
  const right = plaqueX + PLAQUE.w / 2;
  const span = { w: right - left, h: ph + FRAME * 2, cx: (left + right) / 2 };

  const spot = new THREE.SpotLight(0xffecc8, 70, 12, 0.6, 0.75, 2);
  spot.position.copy(group.localToWorld(new THREE.Vector3(span.cx, ROOM.h - HANG_Y - 0.45, 1.8)));
  spot.target.position.copy(group.localToWorld(new THREE.Vector3(span.cx, -0.3, 0)));
  scene.add(spot, spot.target);
  addFixture(scene, spot.position, spot.target.position);

  return { ex, group, picture, frame, span };
}

// Shadows are soft decals, not shadow maps: each shadow-casting light takes a texture unit in
// every lit shader, and a GPU has 16, so the room would go black past about a dozen exhibits.
function dropShadow(w, h, x, y, blur = 0.14) {
  if (!shadowTexture) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.filter = "blur(14px)";
    g.fillStyle = "#000";
    g.fillRect(28, 28, 72, 72);
    shadowTexture = new THREE.CanvasTexture(c);
  }
  // The texture's opaque core is 72/128 of it; size the plane so the core matches the object.
  const pad = 128 / 72;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry((w + blur) * pad, (h + blur) * pad),
    new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, opacity: 0.55, depthWrite: false }),
  );
  m.position.set(x, y - 0.07, 0.004);
  return m;
}

function plaqueTexture(ex, maxAniso) {
  const W = 600, H = 750, pad = 54;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#f3ece0";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#c9bca6";
  g.lineWidth = 6;
  g.strokeRect(3, 3, W - 6, H - 6);

  g.fillStyle = "#1d1711";
  // Long names shrink to fit the plaque's width.
  let size = 64;
  do g.font = `600 ${size}px Georgia, 'Times New Roman', serif`;
  while (g.measureText(ex.name).width > W - 2 * pad && --size > 32);
  g.fillText(ex.name, pad, pad + 56);

  g.fillStyle = "#8a6a2e";
  g.font = "600 26px system-ui, sans-serif";
  g.fillText(`BUILT ${ex.built.toUpperCase()}`, pad, pad + 110);

  g.fillStyle = "#3b3128";
  g.font = "30px system-ui, sans-serif";
  let y = pad + 180;
  for (const line of wrap(g, ex.description, W - pad * 2)) {
    g.fillText(line, pad, y);
    y += 44;
  }

  g.fillStyle = "#8a6a2e";
  g.font = "24px system-ui, sans-serif";
  g.fillText(ex.github.replace(/^https:\/\//, ""), pad, H - pad - 44);
  g.font = "italic 26px Georgia, serif";
  g.fillText(ex.hasWeb ? "Click the picture to open →" : "Web version not available", pad, H - pad);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function wrap(g, text, width) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function buildRoom(scene, maxAniso) {
  const len = ROOM.front - ROOM.back;
  const zc = (ROOM.front + ROOM.back) / 2;

  // BoxGeometry faces: +x, -x, +y, -y, +z, -z, each with its size in metres. Seen from inside, so BackSide.
  const faces = [
    [len, ROOM.h],
    [len, ROOM.h],
    [ROOM.w, len],
    [ROOM.w, len],
    [ROOM.w, ROOM.h],
    [ROOM.w, ROOM.h],
  ];
  const plaster = plasterTexture(maxAniso);
  const wood = woodTexture(maxAniso);
  const materials = faces.map(([w, h], i) => {
    const kind = i === 2 ? "ceiling" : i === 3 ? "floor" : "wall";
    const m = new THREE.MeshStandardMaterial({ side: THREE.BackSide, aoMap: cornerShade(w, h, kind === "floor" ? 0.5 : 0.9) });
    if (kind === "floor") {
      m.map = wood.clone();
      m.map.repeat.set(w / 3, h / 3);
      m.bumpMap = m.map;
      m.bumpScale = 0.6;
      m.roughness = 0.2;
      m.envMapIntensity = 2;
    } else {
      m.map = plaster.clone();
      m.map.repeat.set(w / 2, h / 2);
      m.bumpMap = m.map;
      m.bumpScale = 0.4;
      m.color.set(kind === "ceiling" ? 0xf2eee8 : 0xefe7da);
      m.roughness = 0.92;
      // The captured room is mostly warm floor; walls and ceiling take less of that bounce.
      m.envMapIntensity = kind === "ceiling" ? 0.15 : 0.6;
      if (kind === "ceiling") m.emissive.set(0x2c2a27);
    }
    m.aoMapIntensity = 1;
    return m;
  });
  const room = new THREE.Mesh(new THREE.BoxGeometry(ROOM.w, ROOM.h, len), materials);
  room.position.set(0, ROOM.h / 2, zc);
  scene.add(room);

  // The box's own ceiling would cover the skylight, so the ceiling is built from panels around it instead.
  const skyW = 2.2;
  const skyZ = [ROOM.back + 2, ROOM.front - 4];
  materials[2].visible = false;
  const ceiling = (x0, x1, z0, z1) => {
    const [w, d] = [x1 - x0, z1 - z0];
    const m = materials[2].clone();
    m.visible = true;
    m.side = THREE.FrontSide;
    m.map = plaster.clone();
    m.map.repeat.set(w / 2, d / 2);
    m.bumpMap = m.map;
    m.aoMap = cornerShade(w, d, 0.9);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m);
    panel.rotation.x = Math.PI / 2;
    panel.position.set((x0 + x1) / 2, ROOM.h, (z0 + z1) / 2);
    scene.add(panel);
  };
  ceiling(-half, -skyW / 2, ROOM.back, ROOM.front);
  ceiling(skyW / 2, half, ROOM.back, ROOM.front);
  ceiling(-skyW / 2, skyW / 2, ROOM.back, skyZ[0]);
  ceiling(-skyW / 2, skyW / 2, skyZ[1], ROOM.front);

  // Baseboards and a picture rail give the walls some depth.
  const trim = new THREE.MeshStandardMaterial({ color: 0x2e241b, roughness: 0.45 });
  const addTrim = (y, h, d) => {
    for (const s of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(d, h, len), trim);
      b.position.set(s * (half - d / 2), y, zc);
      scene.add(b);
    }
    const b = new THREE.Mesh(new THREE.BoxGeometry(ROOM.w, h, d), trim);
    b.position.set(0, y, ROOM.back + d / 2);
    scene.add(b);
  };
  addTrim(0.09, 0.18, 0.025);
  addTrim(ROOM.h - 0.5, 0.05, 0.03);

  // A recessed skylight down the middle of the ceiling, the room's soft overall light.
  const well = new THREE.MeshStandardMaterial({ color: 0xe9e4dc, roughness: 0.9, side: THREE.BackSide });
  const wellMesh = new THREE.Mesh(new THREE.BoxGeometry(skyW, 0.4, skyZ[1] - skyZ[0]), well);
  wellMesh.position.set(0, ROOM.h + 0.2, (skyZ[0] + skyZ[1]) / 2);
  scene.add(wellMesh);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(skyW, skyZ[1] - skyZ[0]),
    new THREE.MeshBasicMaterial({ color: 0xfaf4ea }),
  );
  glass.rotation.x = Math.PI / 2;
  glass.position.set(0, ROOM.h + 0.39, (skyZ[0] + skyZ[1]) / 2);
  scene.add(glass);
  // Mullions across the skylight.
  const mullion = new THREE.MeshStandardMaterial({ color: 0x3a342d, roughness: 0.6 });
  for (let z = skyZ[0]; z <= skyZ[1] + 0.01; z += (skyZ[1] - skyZ[0]) / 9) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(skyW, 0.06, 0.06), mullion);
    m.position.set(0, ROOM.h + 0.35, z);
    scene.add(m);
  }

  scene.add(new THREE.HemisphereLight(0xfff6ea, 0xc9c5bf, 0.55));
  const sky = new THREE.DirectionalLight(0xf4f1ff, 0.5);
  sky.position.set(0, ROOM.h + 2, zc);
  sky.target.position.set(0, 0, zc);
  scene.add(sky, sky.target);
}

// A ceiling can on a short stem, pointed where its spotlight shines.
function addFixture(scene, from, to) {
  const body = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.6 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, ROOM.h - from.y), body);
  stem.position.set(from.x, (ROOM.h + from.y) / 2, from.z);
  const can = new THREE.Group();
  can.position.copy(from);
  can.lookAt(to);
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.24, 20, 1, true), body);
  shell.material.side = THREE.DoubleSide;
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.075, 20), new THREE.MeshBasicMaterial({ color: 0xfff4dc }));
  // Cylinders run along y; turn this one to point down the group's +z.
  shell.rotation.x = Math.PI / 2;
  lens.position.z = 0.1;
  can.add(shell, lens);
  scene.add(stem, can);
}

// Seeded so the textures look the same on every visit.
function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

// Ambient occlusion for one face of the room: darker into the corners, `reach` metres out from each edge.
function cornerShade(w, h, reach) {
  const S = 256;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  g.fillStyle = "#fff";
  g.fillRect(0, 0, S, S);
  g.globalCompositeOperation = "multiply";
  const edge = (x0, y0, x1, y1) => {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, "rgb(70 70 70)");
    gr.addColorStop(0.35, "rgb(185 185 185)");
    gr.addColorStop(1, "#fff");
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
  };
  const rx = Math.min(0.5, reach / w) * S;
  const ry = Math.min(0.5, reach / h) * S;
  edge(0, 0, rx, 0);
  edge(S, 0, S - rx, 0);
  edge(0, 0, 0, ry);
  edge(0, S, 0, S - ry);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

// Faint mottling for painted plaster, used as both colour and bump.
function plasterTexture(maxAniso) {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  g.fillStyle = "rgb(236 236 236)";
  g.fillRect(0, 0, S, S);
  const r = rng(7);
  for (let i = 0; i < 2600; i++) {
    const v = 215 + r() * 40;
    g.fillStyle = `rgb(${v} ${v} ${v} / ${0.03 + r() * 0.04})`;
    const rad = 2 + r() * 22;
    // Draw each blot at its wrapped positions too, so the tile repeats without seams.
    const x = r() * S, y = r() * S;
    for (const dx of [-S, 0, S])
      for (const dy of [-S, 0, S]) {
        g.beginPath();
        g.arc(x + dx, y + dy, rad, 0, Math.PI * 2);
        g.fill();
      }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

// Narrow oak planks, 3 m square per tile: staggered ends, grain streaks and dark seams.
function woodTexture(maxAniso) {
  const S = 1024;
  const plank = 64;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  const r = rng(11);
  for (let row = 0; row < S / plank; row++) {
    const y = row * plank;
    let x = -Math.floor(r() * 400);
    while (x < S) {
      const len = 300 + Math.floor(r() * 300);
      const shade = 0.88 + r() * 0.16;
      const tint = r() * 10;
      g.fillStyle = `rgb(${Math.round(150 * shade + tint)} ${Math.round(104 * shade)} ${Math.round(66 * shade - tint / 2)})`;
      // Planks that cross the tile's right edge continue on its left, so the tile repeats seamlessly.
      const base = g.fillStyle;
      const grain = Array.from({ length: 14 }, () => ({
        y: y + 3 + r() * (plank - 6),
        h: 1 + r() * 2.5,
        style: `rgb(${r() < 0.5 ? "60 36 18" : "200 160 120"} / ${0.04 + r() * 0.08})`,
      }));
      for (const off of [0, -S]) {
        g.fillStyle = base;
        g.fillRect(x + off, y, len, plank);
        for (const s of grain) {
          g.fillStyle = s.style;
          g.fillRect(x + off, s.y, len, s.h);
        }
        g.fillStyle = "rgb(40 24 12 / .7)";
        g.fillRect(x + off, y, 2, plank);
      }
      x += len;
    }
    g.fillStyle = "rgb(40 24 12 / .7)";
    g.fillRect(0, y, S, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}
