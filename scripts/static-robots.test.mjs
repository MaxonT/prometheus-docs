import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

test("static routing editor is excluded only from non-production builds", () => {
  const root = mkdtempSync(join(tmpdir(), "static-robots-"));
  const page = join(root, "out/webtools/routing-tree-editor.html");
  const script = resolve("scripts/static-robots.mjs");
  try {
    mkdirSync(join(root, "out/webtools"), { recursive: true });
    for (const [context, excluded] of [["deploy-preview", true], ["branch-deploy", true], ["production", false], ["", false]]) {
      writeFileSync(page, "<html><head></head><body></body></html>");
      execFileSync(process.execPath, [script], { cwd: root, env: { ...process.env, CONTEXT: context } });
      assert.equal(readFileSync(page, "utf8").includes('content="noindex, nofollow"'), excluded, context);
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
