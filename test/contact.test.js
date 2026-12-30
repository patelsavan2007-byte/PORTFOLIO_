import { test } from "node:test";
import { once } from "node:events";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "../server/api.js";
import { openInbox } from "../server/store.js";

async function setup(t) {
  const directory = mkdtempSync(join(tmpdir(), "portfolio-test-"));
  const inbox = openInbox(directory);
  const server = createApp(inbox).listen(0, "127.0.0.1");
  await once(server, "listening");
  const url = "http://127.0.0.1:" + server.address().port + "/api/contact";
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    inbox.close();
    rmSync(directory, { recursive: true, force: true });
  });
  const post = (body) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  return { directory, url, post, inbox };
}

const sample = {
  name: "T. O'Neil",
  email: "tester@example.org",
  message: "Hello!\nInterested in your computer vision project.",
};

test("messages persist in SQLite and are never returned over HTTP", async (t) => {
  const { directory, url, post } = await setup(t);
  const response = await post({ ...sample, name: "  " + sample.name + "  " });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { saved: true });
  assert.equal((await fetch(url)).status, 404);
  const reader = openInbox(directory);
  try {
    const rows = [...reader.list()];
    assert.equal(rows.length, 1);
    const { name, email, message } = rows[0];
    assert.deepEqual({ name, email, message }, sample);
  } finally {
    reader.close();
  }
});

test("invalid and oversized submissions are not stored", async (t) => {
  const { inbox, post } = await setup(t);
  for (const invalid of [
    { name: ["wrong type"] },
    { message: "   " },
    { email: "no-domain" },
    { message: "x".repeat(3001) },
  ]) {
    assert.equal((await post({ ...sample, ...invalid })).status, 400);
  }
  assert.equal(
    (await post({ ...sample, message: "x".repeat(22000) })).status,
    413,
  );
  assert.deepEqual([...inbox.list()], []);
});

test("repeated submissions are rate limited before reaching the inbox", async (t) => {
  const { inbox, post } = await setup(t);
  for (let i = 0; i < 5; i++) assert.equal((await post(sample)).status, 201);
  const rejected = await post(sample);
  assert.equal(rejected.status, 429);
  assert.ok(rejected.headers.has("retry-after"));
  assert.equal([...inbox.list()].length, 5);
});
