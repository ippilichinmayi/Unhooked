import NoteTextarea from './components/textarea'
import Timestamp from './components/timestamp';
import { useEffect } from 'react';
import { useState } from 'react';
import { loadVideoData, saveVideoData } from "./storage";

function NotesPanel() {
    const [notes, setNotes] = useState("");
    const [timestamps, setTimestamps] = useState([]);
    const [error, setError] = useState("");

    // Returns true if the data was saved, and shows a message if it was not.
    async function save(data, what) {
        try {
            await saveVideoData(data);
            setError("");
            return true;
        } catch (err) {
            const full = /quota/i.test(err.message);
            setError(full
                ? `Storage full. Your ${what} not saved. Delete a screenshot to free up space.`
                : `Your ${what} not saved. Reload the page and try again.`);
            return false;
        }
    }

    async function handleAddTimestamp(newTimestamp) {
        const updated = [...timestamps, newTimestamp];

        // Keep the screenshot only if it was saved. Otherwise it would make every later save fail too.
        if (await save({ notes, timestamps: updated }, "last screenshot was")) {
            setTimestamps(updated);
        }
    }

    async function handleDeleteTimestamp(indexToDelete) {
        const updated = timestamps.filter((_, index) => index !== indexToDelete);

        if (await save({ notes, timestamps: updated }, "change was")) {
            setTimestamps(updated);
        }
    }

    useEffect(() => {
        async function load() {
            const data = await loadVideoData();

            setNotes(data.notes);
            setTimestamps(data.timestamps);
        }

        load();
    }, []);

    async function handleNotesChange(newNotes) {
    setNotes(newNotes);

    await save({ notes: newNotes, timestamps }, "latest notes were");
}
    return (
        <section className='notes-panel'>
            {error && <p className='save-error' role='alert'>{error}</p>}
            <NoteTextarea
                notes={notes}
                onNotesChange={handleNotesChange}
            />

            <Timestamp
                vec={timestamps}
                onAddTimestamp={handleAddTimestamp}
                onDeleteTimestamp={handleDeleteTimestamp}
            />
        </section>
        
    );
}

export default NotesPanel;