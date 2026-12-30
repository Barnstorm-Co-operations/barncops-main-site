import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

test("publish date and supplied schedule status live in the data file", () => {
  const data = JSON.parse(read("election-2027-data.json"));
  assert.equal(data.publish_date, "2026-12-31");
  assert.equal(data.updated, "2026-12-31");
  assert.equal(data.schedule.announced, false);
  assert.equal(
    data.schedule.status.en,
    "Not announced. As of 31 December 2026, the Election Commission of India has not announced the schedule for the 2027 assembly elections.",
  );
  const gujarat = data.states.find((s: { state_en: string }) => s.state_en === "Gujarat");
  const himachal = data.states.find((s: { state_en: string }) => s.state_en === "Himachal Pradesh");
  assert.equal(gujarat.schedule_announced, false);
  assert.equal(himachal.schedule_announced, false);
  assert.equal(data.states.length, 7);
});

test("page source binds data and does not keep template placeholders", () => {
  const pages = read("pages.ts");
  assert.equal(pages.includes("{{"), false);
  assert.equal(pages.includes('"PUBLISH_DATE"'), false);
  assert.equal(pages.includes("/pulse"), false);
  assert.match(pages, /upCandidateLists\(\)/);
  assert.match(pages, /upSchedulePhases\(\)/);
  assert.match(pages, /expectedAnnouncement\("en"\)/);
  assert.match(pages, /stateScheduleStatus\(state, "en"\)/);
  assert.match(pages, /datePublished: PUBLISH_DATE/);
});

test("Hindi candidate helper filters to Uttar Pradesh", () => {
  const data = read("data.ts");
  assert.match(data, /item\.state === "Uttar Pradesh"/);
  assert.match(data, /phase\.state === "Uttar Pradesh"/);
});
