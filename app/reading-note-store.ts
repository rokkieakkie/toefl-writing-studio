/* One answer-page note: saved to the site for the signed-in teacher, with a
   copy on this device so nothing is lost while offline or signed out. */
export type NoteStatus = "loading" | "saving" | "saved" | "device" | "signin";
type Saved = { text: string; version: number; dirty: boolean };
export type NoteView = { text: string; status: NoteStatus };

const api = "/api/reading-notes";
const isNote = (value: unknown): value is { text: string; version: number } =>
  !!value && typeof (value as Saved).text === "string" && Number.isInteger((value as Saved).version);

export function combine(site: string, mine: string) {
  if (!site.trim() || mine.includes(site)) return mine;
  if (!mine.trim() || site.includes(mine)) return site;
  return site + "\n\n" + mine;
}

export class NoteStore {
  private note: Saved = { text: "", version: 0, dirty: false };
  private view: NoteView = { text: "", status: "loading" };
  private listeners = new Set<() => void>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private pushing = false;

  constructor(private id: string) {
    try {
      const copy = JSON.parse(window.localStorage.getItem("reading-note:" + id) ?? "null");
      if (isNote(copy)) this.note = copy as Saved;
    } catch { /* no usable device copy */ }
    this.view = { text: this.note.text, status: "loading" };
  }

  get = () => this.view;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  private show(status: NoteStatus) {
    try { window.localStorage.setItem("reading-note:" + this.id, JSON.stringify(this.note)); } catch { /* storage off */ }
    this.view = { text: this.note.text, status };
    this.listeners.forEach(listener => listener());
  }

  load = async () => {
    if (this.note.dirty) return this.push();
    try {
      const response = await fetch(api + "?id=" + encodeURIComponent(this.id), { cache: "no-store" });
      const site: unknown = response.ok ? await response.json() : null;
      if (this.note.dirty) return; // typed meanwhile; push() reconciles it
      if (isNote(site)) this.note = { text: site.text, version: site.version, dirty: false };
      this.show(isNote(site) ? "saved" : response.status === 401 ? "signin" : "device");
    } catch { if (!this.note.dirty) this.show("device"); }
  };

  edit = (text: string) => {
    this.note = { ...this.note, text, dirty: true };
    this.show("saving");
    clearTimeout(this.timer);
    this.timer = setTimeout(this.push, 600);
  };

  push = async (): Promise<void> => {
    clearTimeout(this.timer);
    if (!this.note.dirty || this.pushing) return;
    this.pushing = true;
    let failed: NoteStatus | undefined;
    try {
      while (this.note.dirty && !failed) {
        const text = this.note.text;
        const response = await fetch(api, {
          method: "PUT", keepalive: true, headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: this.id, text, version: this.note.version })
        });
        const site = await response.json().catch(() => null) as { text?: string; version?: number } | null;
        if (response.ok && Number.isInteger(site?.version))
          this.note = { ...this.note, version: site!.version!, dirty: this.note.text !== text };
        else if (response.status === 409 && isNote(site))
          this.note = { text: combine(site.text, this.note.text), version: site.version, dirty: true };
        else failed = response.status === 401 ? "signin" : "device";
      }
    } catch { failed = "device"; }
    this.pushing = false;
    this.show(failed ?? "saved");
  };
}
