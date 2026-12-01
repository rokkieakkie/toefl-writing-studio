import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
const items = JSON.parse(readFileSync(new URL("../app/build-sentence-1.json", import.meta.url), "utf8"));
const normalize = (text) => text.replace(/\s+([.,?!])/g, "$1").replace(/\s+/g, " ").trim().toLowerCase();
test("Build a Sentence 1 has ten original, correctly keyed chunk sets", () => {
  assert.equal(items.length, 10);
  assert.deepEqual(items.map(x => x.id), [1,2,3,4,5,6,7,8,9,10]);
  assert.equal(new Set(items.map(x => x.prompt)).size, 10);
  for (const item of items) {
    assert.ok(item.correctOrder.length >= 5 && item.correctOrder.length <= 7, `chunk count ${item.id}`);
    assert.ok(item.chunks.length - item.correctOrder.length <= 1, `distractors ${item.id}`);
    const remaining = [...item.chunks];
    for (const chunk of item.correctOrder) {
      assert.ok(remaining.includes(chunk), `missing or reused chunk: ${item.id} / ${chunk}`);
      remaining.splice(remaining.indexOf(chunk), 1);
    }
    assert.equal(normalize([item.prefix, ...item.correctOrder, item.suffix].join(" ")), normalize(item.answer), `exact reconstruction ${item.id}`);
    assert.notDeepEqual(item.chunks, item.correctOrder, `unscrambled item ${item.id}`);
    assert.ok(item.prompt && item.explanation && item.grammar);
  }
});
test("student handout has no key, hints or grammar labels", () => {
  const source = readFileSync(new URL("../app/build-sentence-material.tsx", import.meta.url), "utf8");
  const student = source.split('aria-label="Build a Sentence 1 student questions">')[1].split('{showTeacher &&')[0];
  assert.ok(student);
  assert.doesNotMatch(student, /item\.(answer|grammar|explanation)/);
  assert.match(source, /onPrint\("student"\)/);
  assert.match(source, /onPrint\("teacher"\)/);
});
