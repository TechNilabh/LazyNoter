export type MeetingNote = {
  id: string;
  name: string;
  summary: string;
  date: string;
  notionUrl?: string;
  pdfUrl?: string;
};

export const getNotes = async (): Promise<MeetingNote[]> => {
  return new Promise((resolve) => {
    chrome.storage.local.get("meetingNotes", (result) => {
      resolve(result.meetingNotes || []);
    });
  });
};

export const saveNote = async (note: MeetingNote) => {
  const existing = await getNotes();
  existing.push(note);
  return new Promise<void>((resolve) => {
    chrome.storage.local.set({ meetingNotes: existing }, () => resolve());
  });
};

export const renameNote = async (id: string, newName: string) => {
  const notes = await getNotes();
  const updated = notes.map((note) =>
    note.id === id ? { ...note, name: newName } : note
  );
  return new Promise<void>((resolve) => {
    chrome.storage.local.set({ meetingNotes: updated }, () => resolve());
  });
};
