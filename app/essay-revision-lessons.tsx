"use client";

import { useState } from "react";
import lessons from "./essay-revision-lessons.json";

// Essay Revision: a real student response (names removed, details changed, grammar corrected)
// rewritten with weak transitions and a reason that only repeats the opinion. Students fix it.
export const essayRevisionLessons = lessons;

const transitions = [
  ["Recognize the other view", "While I understand ___’s concern, … / ___’s point may be valid in some ways. However, …"],
  ["Give an example", "For example, … / For instance, …"],
  ["Add another point", "In addition, … / Furthermore, …"],
  ["Show a result", "As a result, … / Consequently, …"],
  ["Answer the other side", "However, … / On the other hand, …"],
  ["Conclude", "Therefore, … / For these reasons, …"],
];

export default function EssayRevisionMaterial({ number, onPrint }: { number: number; onPrint: (section: "student" | "samples" | "teacher") => void }) {
  const item = lessons.find(item => item.number === number)!;
  const [copied, setCopied] = useState(false);
  const title = `Revision Lesson ${number} – ${item.title}`;
  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?material=revision-lesson-${number}#selected-material`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }
  const numbered = (marked: boolean) => <p className="revision-essay">{item.weak.map((sentence, index) => {
    const fixed = marked && item.fixes.some(fix => fix.sentence === index + 1);
    return <span key={index} className={fixed ? "revision-flag" : undefined}><sup>{index + 1}</sup>{sentence} </span>;
  })}</p>;
  return <>
    <section className="full-material writing-material discussion-student-page template-print-safe" id="selected-material">
      <div className="material-title-row"><div><span>STUDENT PAGE · ESSAY REVISION · ACADEMIC DISCUSSION</span><h2>{title}</h2></div><div className="material-actions"><button onClick={copyLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => onPrint("student")}>Print student page</button></div></div>
      <p className="instructions">A student wrote the response below. The grammar is correct, but the <strong>transitions are weak</strong> and the <strong>reason only repeats the opinion</strong>. Revise the response so that it is clear and convincing.</p>
      <section className="discussion-professor"><span>{item.professorName}</span><p style={{ whiteSpace: "pre-line" }}>{item.professor}</p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">{item.posts.map(post => <article key={post.name}><span>{post.name}</span><p>{post.text}</p></article>)}</div>
      <section className="writing-sample revision-student-essay"><span>STUDENT RESPONSE · REVISE THIS</span>{numbered(false)}</section>
      <section className="discussion-template revision-checklist">
        <span>REVISION CHECKLIST</span><h3>What to fix</h3>
        <div className="discussion-template-steps">
          <article><b>1. The reason</b><p>Does the reason explain <strong>WHY</strong>? Or does it only say the opinion again with “better,” “good,” or “the best”?</p></article>
          <article><b>2. The transitions</b><p>Does each sentence start with the right connector? Check the example, the added point, the result, the answer to the other side, and the conclusion.</p></article>
        </div>
        <div className="revision-transitions">{transitions.map(([use, words]) => <p key={use}><b>{use}</b>{words}</p>)}</div>
      </section>
      <section className="revision-lines"><span>MY REVISED RESPONSE</span>{Array.from({ length: 14 }, (_, i) => <div key={i} />)}</section>
      <div className="student-print-footer"><button onClick={() => onPrint("student")}>Print student page</button></div>
    </section>
    <section className="full-material writing-material discussion-teacher-page template-print-safe">
      <div className="material-title-row"><div><span>TEACHER’S PAGE · ESSAY REVISION · ACADEMIC DISCUSSION</span><h2>{title} – Answer Key</h2></div><button onClick={() => onPrint("teacher")}>Print teacher’s page</button></div>
      <section className="writing-sample revision-student-essay"><span>STUDENT RESPONSE · SENTENCES TO FIX ARE HIGHLIGHTED</span>{numbered(true)}</section>
      <section className="writing-sample revision-model"><span>REVISED RESPONSE</span><p>{item.model}</p></section>
      <section className="teacher-useful-expressions revision-fixes"><span>WHAT TO FIX</span><h3>Problems and better versions</h3>
        <ol>{item.fixes.map(fix => <li key={fix.sentence}><b>Sentence {fix.sentence}</b><p>{fix.problem}</p><p className="revision-better">→ {fix.better}</p></li>)}</ol>
      </section>
    </section>
  </>;
}
