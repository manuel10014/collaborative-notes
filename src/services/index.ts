import { FAKE_DATA, STORAGE_KEY } from "../constants/api";
import type { Note } from "../interfaces/api";

// Simulate network´s latency
const delay = (ms = 800) => new Promise(resolve => setTimeout(resolve, ms));

// Simulate payloads Objects
type CreateNoteObject = Omit<Note, 'id' | 'updatedAt' | 'version'>;
type UpdateNoteObject = Partial<Omit<Note, 'id' | 'updatedAt'>>;

export const storageAPI = {

  // Find (get all)
  find: async (): Promise<Note[]> => {
    await delay();
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(FAKE_DATA));
      return FAKE_DATA;
    }
    return JSON.parse(data);
  },

  // Find one (Get by ID)
  findOne: async (id: string): Promise<Note | undefined> => {
    const notes = await storageAPI.find();
    return notes.find((n) => n.id === id);
  },

  //Create (Post)
  create: async (data: CreateNoteObject): Promise<Note> => {
    await delay();
    const notes = await storageAPI.find();

    const newNote: Note = {
      id: crypto.randomUUID(),
      title: data.title || 'Untitled',
      content: data.content || '',
      version: 1,
      updatedAt: Date.now()
    };

    notes.push(newNote);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    
    return newNote;
  },

  // Update (Put/Patch)
  update: async (id: string, updates: UpdateNoteObject, clientVersion: number): Promise<Note> => {
    await delay();
    const notes = await storageAPI.find();
    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) throw new Error('Note not found');

    const currentDbNote = notes[index];

    // check current version
    if (currentDbNote.version > clientVersion) {
      throw new Error('CONFLICT: The note has been modified by another user.');
    }

    // if no conflict, update version
    const updatedNote: Note = {
      ...currentDbNote,
      ...updates,
      version: currentDbNote.version + 1,
      updatedAt: Date.now()
    };

    notes[index] = updatedNote;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));

    return updatedNote;
  },

  // Delete
  delete: async (id: string): Promise<void> => {
    await delay();
    const notes = await storageAPI.find();
    const filteredNotes = notes.filter((n) => n.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredNotes));
  }
};