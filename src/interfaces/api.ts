export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
  version: number;
}

export type Notes = {
    notes: Note[]
}

export type ID = {
    id: number
}