import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { tsImport } from "tsx/esm/api";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const {default: Material} = await tsImport("../app/reading-material.tsx",import.meta.url);
const {readings,lessons} = JSON.parse(readFileSync(new URL("../app/reading-lessons.json", import.meta.url)));
function sheet(id, key) {
  globalThis.window = { location: { search:key ? "?view=answers" : "" } };
  try {
    return renderToStaticMarkup(createElement(Material,{initial:String(id),query:""})).split("<article")[1];
  } finally { delete globalThis.window; }
}
test("Reading 1–100 have the same five questions on both sheets, with only the key marked",()=>{
  assert.deepEqual(readings.map(r=>r.id),Array.from({length:100},(_,i)=>i+1));
  for(const r of readings){
    const student=sheet(r.id,false), key=sheet(r.id,true);
    assert.doesNotMatch(student,/rd-right|rd-why|correct\)/);
    assert.equal(student.split('rd-question').length,6);
    assert.deepEqual([...key.matchAll(/rd-right"><span class="rd-letter">([A-D])/g)].map(m=>m[1]), r.questions.map(q=>"ABCD"[q.key]));
    assert.equal(key.split("rd-why").length,6);
    for(const q of r.questions) assert.ok(q.why.trim() && q.choices.length===4);
  }
});
test("Only the Central Park answer sheet includes vocabulary notes next to the passage",()=>{
  for(const reading of readings) {
    assert.doesNotMatch(sheet(reading.id,false),/rd-annotated|rd-notes/);
    if(reading.id!==16) assert.doesNotMatch(sheet(reading.id,true),/rd-annotated|rd-notes/);
  }
  const key=sheet(16,true);
  assert.match(key,/<h3>Central Park<\/h3>.*class="rd-annotated"><div class="rd-passage">.*<aside class="rd-notes"[^>]*><h4>Notes<\/h4>/s);
  assert.deepEqual([...key.matchAll(/<dt>(.*?)<\/dt><dd lang="ko">(.*?)<\/dd>/g)].map(m=>m.slice(1)),[
    ["conceive","구상하다, 고안하다"],["winding path","구불구불한 길"],["scenic","경치가 좋은"]
  ]);
});
test("Each word blank has one completion and one note in the key only",()=>{
  assert.equal(lessons.length,42);
  let n=0;
  for(const l of lessons){
    const student=sheet(l.id,false), key=sheet(l.id,true);
    const words=l.parts.flatMap(p=>p.bits.filter(b=>typeof b !== "string"));
    assert.equal(words.length,l.group==="Practice"?10:30);
    assert.ok(words.every(b=>b.hint?.trim() && b.ending && b.cue));
    assert.doesNotMatch(student,/rd-complete|rd-hints/);
    assert.deepEqual([...student.matchAll(/rd-blanks" aria-label="(\d+) letters/g)].map(m=>Number(m[1])),words.map(b=>b.ending.length));
    assert.equal(key.split('rd-complete').length-1,words.length);
    assert.equal(key.split('<li>').length-1,words.length);
    n+=words.length;
  }
  assert.equal(n,1100);
});
test("Questions and answers end with the same textbook reference only for photographed lessons",()=>{
  const firstPages=[
    210,212,214,216,222,224,226,228,234,236,238,240,248,250,252,258,260,262,264,
    270,272,274,276,282,284,286,288,296,298,300,302,308,310,312,314
  ];
  const practicePages=[42,42,43,43,52,52,53,53];
  for (const item of [...readings,...lessons]) {
    const first=firstPages[item.id-1];
    const reference=first ? `pp. ${first}–${first+1}`
      : item.group==="Practice" ? `p. ${practicePages[item.number-1]}` : null;
    for(const key of [false,true]){
      const html=sheet(item.id,key);
      if(reference) {
        assert.equal(html.split("rd-book-pages").length,2);
        assert.ok(html.endsWith(`<small class="rd-book-pages">${reference}</small></article></div>`),String(item.id));
      } else assert.doesNotMatch(html,/rd-book-pages/);
    }
  }
});
