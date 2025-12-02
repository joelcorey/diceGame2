import Game from '@/components/Game';
import { getMonsters, getQuotes } from '@/lib/actions';

export default async function Home() {
  const monsters = await getMonsters();
  const quotes = await getQuotes();

  return (
    <main className="py-5">
      <Game initialMonsters={monsters} initialQuotes={quotes} />
    </main>
  );
}