import axios from 'axios';
import type { Note } from '@/types/note';

/**
 * Axios instance
 */
const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

/**
 * Response when fetching notes list
 */
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

/**
 * Params for fetching notes
 */
export interface FetchNotesParams {
  search?: string;
  page?: number;
  perPage?: number;
  tag?: string;
}

/**
 * Fetch one note by ID
 */
export const fetchNoteById = async (id: string): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
};

/**
 * Create new note
 */
export const createNote = async (
  noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Note> => {
  const { data } = await api.post<Note>('/notes', noteData);
  return data;
};

/**
 * Delete note by ID
 */
export const deleteNote = async (id: string): Promise<Note> => {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
};

/**
 * Fetch notes with optional filters
 */
export const fetchNotes = async ({
  search = '',
  page = 1,
  perPage = 12,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> => {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params: {
      search,
      page,
      perPage,
      ...(tag && tag !== 'all' ? { tag } : {}),
    },
  });

  return data;
};
