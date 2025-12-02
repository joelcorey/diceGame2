'use server';
import { db } from './db';

export interface Monster {
  id: number;
  name: string;
  image_path: string;
  health: number;
}

export interface Quote {
  id: number;
  text: string;
}

export async function getMonsters(): Promise<Monster[]> {
  return db.prepare('SELECT * FROM monsters').all() as Monster[];
}

export async function getQuotes(): Promise<string[]> {
  const quotes = db.prepare('SELECT text FROM quotes').all() as Quote[];
  return quotes.map(q => q.text);
}
