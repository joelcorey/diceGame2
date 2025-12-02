import Game from '@/components/Game';
import { getMonsters, getQuotes } from '@/lib/actions';

export default async function Home() {
  const monsters = await getMonsters();
  const quotes = await getQuotes();

  return (
    <main className="h-dvh w-full flex flex-col justify-center items-center bg-[var(--bg-color)] overflow-hidden">
      <Game initialMonsters={monsters} initialQuotes={quotes} />
    </main>
  );
}