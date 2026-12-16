-- One row per UTC day, app and event; POST /api/e adds 1 to n.
CREATE TABLE counts (
  day TEXT NOT NULL,
  app TEXT NOT NULL,
  name TEXT NOT NULL,
  n INTEGER NOT NULL,
  PRIMARY KEY (day, app, name)
) WITHOUT ROWID;
