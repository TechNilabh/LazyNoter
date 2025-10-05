import { useEffect, useState } from 'react';
// Use a relative import for utils if running outside extension context
import { MeetingNote, getNotes, renameNote } from '../../utils/localStore';

export default function History() {
  const [notes, setNotes] = useState<MeetingNote[]>([]);

  useEffect(() => {
    // Check if chrome.storage is available before calling getNotes
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      getNotes().then(setNotes);
    }
  }, []);

  const handleRename = async (id: string) => {
    const newName = prompt("Enter new meeting name:");
    if (newName) {
      await renameNote(id, newName);
      const updated = await getNotes();
      setNotes(updated);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Meeting History</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map(note => (
          <div key={note.id} className="border p-3 rounded-lg shadow">
            <h2 className="font-semibold">{note.name}</h2>
            <p className="text-sm text-gray-500">{note.date}</p>
            <p className="mt-2 text-sm">{note.summary.slice(0, 100)}...</p>
            <div className="flex mt-2 gap-2">
              <button onClick={() => handleRename(note.id)}>Rename</button>
              {note.notionUrl && (
                <a href={note.notionUrl} target="_blank" rel="noopener noreferrer">Notion</a>
              )}
              {note.pdfUrl && (
                <a href={note.pdfUrl} target="_blank" rel="noopener noreferrer">PDF</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
