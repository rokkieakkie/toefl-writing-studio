"use client";

import { useState } from "react";
import lessons from "./additional-writing-lessons.json";

export default function AdditionalWritingLessonMaterial({ lesson, onPrint }: { lesson: number; onPrint: (section: "student" | "samples" | "teacher") => void }) {
  const item = lessons.find(item => item.lesson === lesson)!;
  const [copied, setCopied] = useState(false);
  const title = `Lesson ${lesson} – ${item.title}`;
  const renderModels = (list: typeof item.models) => <>{list.map((model, index) => <section className="writing-sample" key={index}>
    <span>MODEL ESSAY {index + 1} · {model.label}</span><p style={{ whiteSpace: "pre-line" }}>{model.text}</p>
  </section>)}</>;
  const models = renderModels(item.models);
  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?material=discussion-lesson-${lesson}#selected-material`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }
  return <>
    <section className="full-material writing-material discussion-student-page template-print-safe" id="selected-material">
      <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>{title}</h2></div><div className="material-actions"><button onClick={copyLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => onPrint("student")}>Print student page</button></div></div>
      <p className="instructions">{item.instructions}</p>
      <section className="discussion-professor"><span>{item.professorName}</span><p style={{ whiteSpace: "pre-line" }}>{item.professor}</p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">{item.posts.map(post => <article key={post.name}><span>{post.name}</span><p>{post.text}</p></article>)}</div>
      {renderModels(item.models.slice(0, 1))}
      <div className="student-print-footer"><button onClick={() => onPrint("student")}>Print student page</button></div>
    </section>
    <section className="full-material writing-material discussion-samples-page template-print-safe">
      <div className="material-title-row"><div><span>MODEL ESSAYS · TOEFL ACADEMIC DISCUSSION</span><h2>{title}</h2></div><button onClick={() => onPrint("samples")}>Print model essays</button></div>
      {models}
    </section>
    <section className="full-material writing-material discussion-teacher-page template-print-safe">
      <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>{title} – Teacher’s Clues &amp; Useful Expressions</h2></div><button onClick={() => onPrint("teacher")}>Print teacher’s page</button></div>
      <section className="discussion-professor"><span>{item.professorName} · FULL TOPIC QUESTION</span><p style={{ whiteSpace: "pre-line" }}>{item.professor}</p></section>
      <div className="discussion-viewpoints teacher-opinion-clues">{item.clues.map(clue => <article key={clue.name}><span>{clue.name}</span><h3>Ideas students can use</h3><ul>{clue.items.map(text => <li key={text}>{text}</li>)}</ul></article>)}</div>
      <section className="teacher-useful-expressions"><span>USEFUL EXPRESSIONS</span><h3>Language for Building the Response</h3><ul>{item.expressions.map(text => <li key={text}>{text}</li>)}</ul></section>
      {models}
    </section>
  </>;
}
