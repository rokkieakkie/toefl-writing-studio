"use client";

import { useState } from "react";
import questions from "./email-questions.json";

// Email Questions 1–30: the student page shows the question and tone guide; the teacher page adds clues and a model email.
// In modelEmail, **…** marks the words that answer the three tasks (shown in bold).
export const emailQuestions = questions;

export const emailLevelNames: Record<string, string> = {
  informal: "Informal",
  "semi-formal": "Semi-formal",
  formal: "Formal",
};

const levelGuide: Record<string, { reader: string; tone: string; expressions: [string, string][] }> = {
  informal: {
    reader: "Friends, roommates, classmates, and coworkers",
    tone: "Write the way you would talk to a friend. Contractions are fine, but still use complete sentences.",
    expressions: [
      ["Greeting", "Hi ___, / Hey ___,"],
      ["Purpose", "I just wanted to tell you that… / Guess what!"],
      ["Request", "Can you…? / Would you mind…?"],
      ["Suggestion", "How about…? / Why don’t we…?"],
      ["Apology", "I’m so sorry about…"],
      ["Closing", "Talk soon, / Thanks! / See you,"],
    ],
  },
  "semi-formal": {
    reader: "Adults you know or deal with personally",
    tone: "Be polite and friendly. A few contractions are fine, but avoid slang.",
    expressions: [
      ["Greeting", "Hello Mr. ___, / Hi Ms. ___,"],
      ["Purpose", "I’m writing to let you know that… / I wanted to ask you about…"],
      ["Request", "Could you please…? / Would it be possible to…?"],
      ["Suggestion", "Maybe we could… / It might help to…"],
      ["Apology", "I’m sorry for…"],
      ["Closing", "Best regards, / Thank you, / Best wishes,"],
    ],
  },
  formal: {
    reader: "Professors, companies, offices, and officials",
    tone: "Use full forms such as “I am” and “cannot.” Make requests indirectly, and stay polite even when you complain.",
    expressions: [
      ["Greeting", "Dear Dr. ___, / Dear Customer Service Team,"],
      ["Purpose", "I am writing to inform you that… / I am writing regarding…"],
      ["Request", "I would be grateful if you could… / Would it be possible to…?"],
      ["Suggestion", "I would like to suggest… / One possible solution would be to…"],
      ["Apology", "I apologize for…"],
      ["Closing", "Sincerely, / Thank you for your time and consideration."],
    ],
  },
};

export default function EmailQuestionMaterial({ number, onPrint }: { number: number; onPrint: (section: "student" | "teacher") => void }) {
  const item = questions.find(item => item.number === number)!;
  const [copied, setCopied] = useState(false);
  const guide = levelGuide[item.level];
  const title = `Question ${number} – ${item.title}`;
  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?material=email-question-${number}#selected-material`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }
  const task = <section className="email-task-box">
    <span>TOEFL EMAIL TASK · 7 MINUTES</span>
    <p>{item.situation}</p>
    <p><strong>Write an email to {item.recipient}.</strong> In your email, do the following:</p>
    <ul>{item.tasks.map(task => <li key={task.text}>{task.text}</li>)}</ul>
    <p>Write as much as you can and in complete sentences.</p>
    <p className="email-question-address"><strong>To:</strong> {item.to}<br /><strong>Subject:</strong> {item.subject}</p>
  </section>;
  const tone = <section className="teacher-email-notes email-question-tone"><h3>{emailLevelNames[item.level]} Tone: {guide.reader}</h3><p>{guide.tone}</p><dl>{guide.expressions.map(([use, words]) => <div key={use}><dt>{use}</dt><dd>{words}</dd></div>)}</dl></section>;
  return <>
    <section className="full-material writing-material email-writing-material email-student-page email-question-page" id="selected-material">
      <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL EMAIL WRITING · {emailLevelNames[item.level].toUpperCase()}</span><h2>{title}</h2></div><div className="material-actions"><button onClick={copyLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => onPrint("student")}>Print student page</button></div></div>
      {task}
      {tone}
    </section>
    <section className="full-material writing-material email-writing-material email-teacher-page email-question-page">
      <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING · {emailLevelNames[item.level].toUpperCase()}</span><h2>{title}</h2><p className="material-version">Clues, Useful Expressions &amp; Model Email</p></div><button onClick={() => onPrint("teacher")}>Print teacher’s page</button></div>
      {task}
      <div className="email-support-grid email-clue-grid">{item.tasks.map((task, index) => <section key={task.text}><h3>Clues {index + 1}: {task.text}</h3><ul>{task.clues.map(clue => <li key={clue}>{clue}</li>)}</ul></section>)}</div>
      {tone}
      <section className="email-question-model"><h3>Model Email</h3><p><strong>To:</strong> {item.to}<br /><strong>Subject:</strong> {item.subject}</p>{item.modelEmail.map(paragraph => <p key={paragraph}>{paragraph.split("**").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</p>)}</section>
    </section>
  </>;
}
