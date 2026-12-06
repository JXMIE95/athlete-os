import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { expect, it } from "vitest";

it("replays migrations and saves each athlete's progress exactly once", async () => {
  const db = new PGlite();
  try {
    // Stand in for the Supabase Auth objects provided before app migrations run.
    await db.exec(`
      CREATE ROLE anon;
      CREATE ROLE authenticated;
      CREATE SCHEMA auth;
      CREATE TABLE auth.users(id uuid PRIMARY KEY, email text, raw_user_meta_data jsonb);
      CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS
        $$ SELECT nullif(current_setting('app.test_user', true), '')::uuid $$;
      GRANT USAGE ON SCHEMA auth TO authenticated;
    `);
    const dir = new URL("./migrations/", import.meta.url);
    for (const file of (await readdir(dir)).filter(name => name.endsWith(".sql")).sort()) {
      await db.exec(await readFile(new URL(file, dir), "utf8"));
    }
    const users = ["00000000-0000-4000-8000-000000000001", "00000000-0000-4000-8000-000000000002"];
    for (const user of users) await db.query("insert into auth.users(id) values ($1)", [user]);
    await db.exec("set role authenticated");
    const save = (id: string, previous: number | null) => db.query(
      "select public.save_completed_session($1, $2, $3) as saved",
      [JSON.stringify({ id, completedAt: "2026-12-05T12:00:00Z" }), '{"completed":1}',
        previous === null ? null : JSON.stringify({ completed: previous })]
    );
    for (const user of users) {
      await db.query("select set_config('app.test_user', $1, false)", [user]);
      expect((await db.query("select id from public.profiles")).rows).toEqual([{ id: user }]);
      expect((await save("session-1", null)).rows).toEqual([{ saved: true }]);
      expect((await save("session-1", null)).rows).toEqual([{ saved: false }]);
      await expect(save("session-2", 0)).rejects.toMatchObject({ code: "40001" });
      expect((await db.query("select user_id from public.session_results")).rows).toEqual([{ user_id: user }]);
      expect((await db.query("select data from public.athlete_progress")).rows).toEqual([{ data: { completed: 1 } }]);
    }
  } finally {
    await db.close();
  }
}, 30000);
