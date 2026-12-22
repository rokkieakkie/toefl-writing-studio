import { useEffect, useState, useSyncExternalStore } from "react";
import catalog from "./reading-lessons.json";
import { NoteStore } from "./reading-note-store";

type Reading = typeof catalog.readings[number];
type Words = typeof catalog.lessons[number];
type Lesson = { id: string; group: string; label: string; item: Reading | Words };
const academic = "Academic Reading";
const groups = [academic, "Part 1", "Part 2", "Practice"];
const lessons: Lesson[] = [
  ...catalog.readings.map(item => ({
    id: String(item.id), group: academic, label: `Reading ${item.id} — ${item.title}`, item
  })),
  ...catalog.lessons.map(item => ({
    id: item.id, group: item.group, item,
    label: (item.group === "Practice" ? "Practice " : item.group + " · Lesson ") +
      item.number + " — " + item.parts.map(p => p.title).join(" / ")
  }))
];

function passageText(text: string, term: string) {
  return text.split(new RegExp(`(\\b${term}\\b|\\[[A-D]\\])`, "gi")).map((piece, index) =>
    index % 2 === 0 ? piece : <strong key={index} className={piece.startsWith("[") ? "rd-location" : ""}>{piece}</strong>
  );
}

function AcademicSheet({ item, answers }: { item: Reading; answers: boolean }) {
  const passage = <div className="rd-passage">
    {item.passage.split(/\n\s*\n/).map((text, i) => <p key={i}>{passageText(text, item.term)}</p>)}
  </div>;
  return <>
    <p className="rd-directions">Read the passage and choose the best answer to each question.</p>
    {answers && item.notes?.length ? <div className="rd-annotated">
      {passage}
      <aside className="rd-notes" aria-label="Notes">
        <h4>Notes</h4>
        <dl>{item.notes.map(({term, meaning}) => <div key={term}>
          <dt>{term}</dt>
          <dd lang={/[\uac00-\ud7a3]/.test(meaning) ? "ko" : "en"}>{meaning}</dd>
        </div>)}</dl>
      </aside>
    </div> : passage}
    {item.questions.map((q, i) => <section className="rd-question" key={i}>
      <h4><span>{i + item.first}.</span><span>{q.prompt.split(/(EXCEPT|NOT)/).map((s,j) => j%2 ? <u key={j}>{s}</u> : s)}</span></h4>
      <ol className={q.choices.every(s => s.length < 26) ? "rd-short" : ""}>
        {q.choices.map((choice, j) => <li key={j} className={answers && q.key===j ? "rd-right" : ""}>
          <span className="rd-letter">{'ABCD'[j]}{answers && q.key===j && <span className="sr-only"> (correct)</span>}</span>
          <span>{choice}</span>
        </li>)}
      </ol>
      {answers && <p className="rd-why"><b>Why</b> {q.why}</p>}
    </section>)}
  </>;
}

function WordsSheet({ item, answers }: { item: Words; answers: boolean }) {
  return <>
    <p className="rd-directions">Complete each word. Write one letter on each dash.</p>
    {item.parts.map(part => {
      const blanks = part.bits.filter(bit => typeof bit !== "string");
      return <section className="rd-part" key={part.title}>
        <h4><span>{blanks[0].n}–{blanks[blanks.length-1].n}</span> {part.title}</h4>
        <p>{part.bits.map((bit, i) => typeof bit === "string" ? bit :
          <span className="rd-word" key={i}><sup>{bit.n}</sup><span className={answers ? "rd-complete" : ""}>{bit.cue}{answers ?
            <b>{bit.ending}</b> : <span className="rd-blanks" aria-label={bit.ending.length+" letters"}>{"_".repeat(bit.ending.length)}</span>}</span></span>)}</p>
        {answers && <ol className="rd-hints">{blanks.map(bit =>
          <li key={bit.n}><b>{bit.n}. {bit.cue}{bit.ending}</b> · {bit.hint}</li>)}</ol>}
      </section>;
    })}
  </>;
}

const noteStatus = { loading: "Loading…", saving: "Saving…", saved: "Saved", device: "Saved on this device only", signin: "Saved on this device only" };

/* A private note for one answer page. It sits outside .rd-sheet, so it is never printed. */
function AnswerNote({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [note] = useState(() => new NoteStore(id));
  const { text, status } = useSyncExternalStore(note.subscribe, note.get, note.get);
  useEffect(() => {
    const sync = () => { if (document.visibilityState === "visible") note.load(); else note.push(); };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => { document.removeEventListener("visibilitychange", sync); note.push(); };
  }, [note]);
  const written = text.trim() !== "";
  function toggle() {
    if (open) note.push(); else note.load();
    setOpen(!open);
  }
  return <div className="rd-memo">
    <button className="rd-memo-icon" aria-expanded={open} title="Note"
      aria-label={(open ? "Hide note" : "Open note") + (written ? " (has a memo)" : "")} onClick={toggle}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M4 4h16v10l-6 6H4zM20 14h-6v6M8 9h8M8 13h3"/></svg>
      {written && <i/>}
    </button>
    {open && <section className="rd-memo-panel" aria-label="Note">
      <div><b>Note</b><button onClick={toggle}>Hide</button></div>
      <textarea value={text} maxLength={20000} readOnly={status==="loading"} aria-label="Note text" onChange={event=>note.edit(event.target.value)}/>
      <p role="status">{noteStatus[status]}{status==="signin" && <> · <a href={"/signin-with-chatgpt?return_to="+encodeURIComponent("/?reading="+id+"&view=answers")}>Sign in to save everywhere</a></>}</p>
    </section>}
  </div>;
}

export default function ReadingMaterial({ initial, query, clear, print }: {
  initial: string; query: string; clear: () => void; print: (view: string) => void;
}) {
  const [selected,setSelected] = useState(() => lessons.find(l=>l.id===initial) ?? lessons[0]);
  const [showKey,setAnswers] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("view")==="answers");
  const filter = query.trim().toLowerCase();
  const matches = filter ? lessons.filter(l => (l.label+" "+(l.group===academic ? academic : "Complete the Words")).toLowerCase().includes(filter))
    : lessons.filter(l=>l.group===selected.group);
  const lesson = matches.includes(selected) ? selected : matches[0];
  const index = matches.indexOf(lesson);
  const answers = showKey && selected === lesson;
  function choose(next: Lesson, key = false) {
    const url = new URL(window.location.pathname, window.location.origin);
    url.searchParams.set("reading",next.id);
    if (key) url.searchParams.set("view","answers");
    url.hash="library";
    window.history.replaceState(null,"",url);
    setSelected(next);
    setAnswers(key);
  }
  return <div className="rd-library">
    <div className="rd-controls">
      <div className="rd-groups" role="group" aria-label="Reading activities">
        {groups.map(group => <button key={group} aria-pressed={lesson?.group===group}
          onClick={()=>{clear();choose(lessons.find(l=>l.group===group)!);}}>
          {group===academic ? academic : group==="Practice" ? "Word Practice" : "Complete the Words · "+group}
        </button>)}
      </div>
      {lesson ? <div className="rd-picker">
        <select value={lesson.id} aria-label="Reading lesson" onChange={event=>choose(matches.find(l=>l.id===event.target.value)!)}>
          {matches.map(l=><option key={l.id} value={l.id}>{l.label}</option>)}
        </select>
        <button aria-label="Previous reading lesson" disabled={index===0} onClick={()=>choose(matches[index-1])}>‹</button>
        <button aria-label="Next reading lesson" disabled={index===matches.length-1} onClick={()=>choose(matches[index+1])}>›</button>
      </div> : <p className="empty-state">No reading lessons match your search.</p>}
    </div>
    {lesson && <>
      <div className="rd-tools">
        <div role="group" aria-label="Worksheet view">
          <button aria-pressed={!answers} onClick={()=>choose(lesson)}>Questions</button>
          <button aria-pressed={answers} onClick={()=>choose(lesson,true)}>Answers</button>
        </div>
        <button className="rd-print" onClick={()=>{choose(lesson,answers);print(answers?"answers":"questions");}}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6zM16 11h2"/></svg>
          Print {answers?"answers":"questions"}
        </button>
      </div>
      {answers && "passage" in lesson.item && <AnswerNote key={lesson.id} id={lesson.id}/>}
      <article className="full-material rd-sheet" id="selected-material" aria-live="polite">
        <div className="rd-head">
          <div><span>TOEFL READING &nbsp; / &nbsp; {"passage" in lesson.item ? "Reading "+lesson.id : "Complete the Words"}</span>
            <h3>{"passage" in lesson.item ? lesson.item.title : lesson.label.split(" — ")[0]}</h3></div>
          {answers ? <strong>Answer key</strong> : <div className="rd-name">Name <i/> Date <i/></div>}
        </div>
        {"passage" in lesson.item ? <AcademicSheet item={lesson.item} answers={answers}/> : <WordsSheet item={lesson.item} answers={answers}/>}
        {lesson.item.sourcePages && <small className="rd-book-pages">
          {lesson.item.sourcePages.includes("–") ? "pp." : "p."}{" "}{lesson.item.sourcePages}
        </small>}
      </article>
    </>}
  </div>;
}
