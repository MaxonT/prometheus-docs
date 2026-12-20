import assert from "node:assert/strict";
import { test } from "node:test";
import { getSiteRobots } from "./site-robots";

test("non-production Netlify deploys are not indexed or followed", () => {
  for (const context of ["deploy-preview", "branch-deploy", "dev"]) {
    assert.deepEqual(getSiteRobots(context), { index: false, follow: false });
  }
});

test("production and non-Netlify builds keep their default indexing behavior", () => {
  assert.equal(getSiteRobots("production"), undefined);
  assert.equal(getSiteRobots(undefined), undefined);
});
