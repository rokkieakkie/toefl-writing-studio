"use client";

import { useState } from "react";
import items from "./build-sentence-1.json";

export default function BuildSentenceMaterial({ onPrint }: { onPrint: (section: "student" | "teacher") => void }) {
  const [showTeacher, setShowTeacher] = useState(false);
  const pages = [items.slice(0, 5), items.slice(5)];
  return <div className="build-sentence-material" id="selected-material">
    <div className="bas-toolbar material-actions">
      <button onClick={() => onPrint("student")}>Print student questions · A4</button>
      <button onClick={() => setShowTeacher(!showTeacher)} aria-expanded={showTeacher} aria-controls="bas-teacher-key">{showTeacher ? "Hide teacher key" : "Show teacher key & explanations"}</button>
      {showTeacher && <button onClick={() => onPrint("teacher")}>Print teacher key · A4</button>}
    </div>
    <section className="full-material build-sentence-student-page" aria-label="Build a Sentence 1 student questions">
      {pages.map((pageItems, pageIndex) => <section className="bas-sheet" key={pageIndex}>
        <header className="bas-header">
          <div className="bas-kicker">TOEFL WRITING STUDIO · STUDENT QUESTIONS</div>
          <h2>Build a Sentence 1</h2>
          <p className="bas-subtitle">Original 2026-format practice · Questions {pageIndex * 5 + 1}–{pageIndex * 5 + 5} · Page {pageIndex + 1} of 2</p>
          <div className="bas-student-info"><span>Name: ____________________</span><span>Class: __________</span><span>Date: __________</span></div>
        </header>
        <ol className="bas-items" start={pageIndex * 5 + 1}>
          {pageItems.map(item => <li className="bas-item" key={item.id}>
            <p className="bas-prompt"><b>{item.id}.</b> {item.prompt}</p>
            <p className="bas-stem" aria-label={`Reply: ${item.prefix} ${item.correctOrder.length} blanks ${item.suffix}`}>
              {item.prefix && <span>{item.prefix} </span>}{item.correctOrder.map((_, index) => <span className="bas-blank" key={index} aria-hidden="true">_____</span>)}<span>{item.suffix}</span>
            </p>
            <p className="bas-chunks">{item.chunks.join(" / ")}</p>
          </li>)}
        </ol>
        <p className="bas-page-footer">Independent practice written for this studio. Not an official ETS test or endorsed by ETS.</p>
      </section>)}
    </section>
    {showTeacher && <section className="full-material build-sentence-teacher-page" id="bas-teacher-key" aria-label="Build a Sentence 1 teacher answer key">
      {pages.map((pageItems, pageIndex) => <section className="bas-sheet bas-key-sheet" key={pageIndex}>
        <header className="bas-header"><div className="bas-kicker">TEACHER KEY · KEEP SEPARATE FROM STUDENT HANDOUTS</div><h2>Build a Sentence 1</h2><p className="bas-subtitle">Answers & explanations · Questions {pageIndex * 5 + 1}–{pageIndex * 5 + 5} · Page {pageIndex + 1} of 2</p></header>
        {pageIndex === 0 && <p className="bas-teaching-note">Classroom use: allow 8–10 minutes for a first attempt, then compare answers in pairs. This is a suggested teaching pace, not an official test time. Use one point per correct sentence as a classroom check; do not convert this practice score to a TOEFL score.</p>}
        <ol className="bas-keys" start={pageIndex * 5 + 1}>
          {pageItems.map(item => <li key={item.id}><h3>{item.id}. {item.answer}</h3><p><strong>{item.grammar}</strong> · {item.explanation}</p><p className="bas-order"><b>Chunk order:</b> {item.correctOrder.join(" → ")}</p><p className="bas-unused"><b>Unused:</b> {item.chunks.filter(chunk => !item.correctOrder.includes(chunk)).join(", ") || "None"}</p></li>)}
        </ol>
        {pageIndex === 1 && <aside className="bas-source-note"><strong>Format reference</strong><p>ETS describes arranging words or phrases into a grammatical sentence or question. The 2026 teacher practice PDF uses brief conversational contexts, fixed words, blanks, and occasional extra chunks. These ten questions are newly written, not copied from ETS.</p><a href="https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-1.pdf" target="_blank" rel="noreferrer">ETS Teacher Resources · Practice Test 1, pp. 28–29</a><p>Checked October 27, 2026. TOEFL is a registered trademark of ETS.</p></aside>}
        <p className="bas-page-footer">TOEFL Writing Studio · Teacher copy only</p>
      </section>)}
    </section>}
  </div>;
}
