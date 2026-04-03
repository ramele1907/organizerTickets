CREATE DATABASE organizer_tickets;

\c organizer_tickets

CREATE TABLE tasks (
  id             SERIAL        PRIMARY KEY,
  title          VARCHAR(255)  NOT NULL,
  notes          TEXT          NOT NULL DEFAULT '',
  importance     INTEGER       NOT NULL,
  urgency        INTEGER       NOT NULL,
  "creationDate" TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  "lastUpdate"   TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  resolved       BOOLEAN       NOT NULL DEFAULT FALSE,
  "resolvedAt"   TIMESTAMPTZ,
  "orderIndex"   INTEGER       NOT NULL DEFAULT 0
);
