'use client';

import { useState, useEffect } from 'react';
import { Monster } from '@/lib/actions';

interface GameProps {
  initialMonsters: Monster[];
  initialQuotes: string[];
}

const DICE = {
  d4: 4,
  d6: 6,
  d8: 8,
  d10: 10,
  d12: 12,
  d20: 20,
};

export default function Game({ initialMonsters, initialQuotes }: GameProps) {
  const [gameState, setGameState] = useState<'EXPLORE' | 'COMBAT' | 'GAME_OVER'>('EXPLORE');
  const [turn, setTurn] = useState(0);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [currentMonster, setCurrentMonster] = useState<Monster | null>(null);
  const [monsterHealth, setMonsterHealth] = useState(0);
  
  // UI State
  const [mainTitle, setMainTitle] = useState('');
  const [subText, setSubText] = useState('Those who wander here are lost');
  const [monsterSubText, setMonsterSubText] = useState('');
  const [mainImage, setMainImage] = useState('img/scenery/dungeon00-entrance.png');
  const [monsterImage, setMonsterImage] = useState('');
  
  // Helper: Roll Die
  const rollDie = (sides: number) => Math.floor(Math.random() * sides);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { code } = event;

      if (gameState === 'EXPLORE') {
        // Allow Forward on WASD, Arrows, Enter, Space
        if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Space'].includes(code)) {
          event.preventDefault(); // Prevent scroll on Space/Arrows
          handleForward();
        }
      } else if (gameState === 'COMBAT') {
        // Allow Attack on Enter, Space. Block Movement keys.
        if (['Enter', 'Space'].includes(code)) {
          event.preventDefault();
          handleAttack();
        }
        // Explicitly ignore movement keys in combat to enforce "Room Rules"
        // No logic needed, just don't call handleForward
      } else if (gameState === 'GAME_OVER') {
        // Allow Restart on R, Enter
        if (['KeyR', 'Enter'].includes(code)) {
          window.location.reload();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, turn, currentMonster]); // Dependencies for closure state

  const handleForward = () => {
    if (gameState === 'GAME_OVER') return;

    // Update visuals for exploring
    if (turn >= 1) {
        setMainImage("img/scenery/dungeon00.png");
    }
    setTurn(prev => prev + 1);

    // Logic from script.js
    // Action 0: Roll d4 to decide what happens
    const action = rollDie(DICE.d4);
    console.log("Rolled action:", action);

    processExploreStep(action);
  };

  const processExploreStep = (act: number) => {
      if (act === 0) {
          setSubText("Those who wander here are lost");
          setMainTitle("");
          setMonsterImage("");
          setMonsterSubText("");
          
          // Chain logic simulation:
          // In original, if action is 0, it rolls again immediately in the same turn?
          // "if(commonStats.action === 0) { ... commonStats.action = rollDie... }"
          // The subsequent "if(commonStats.action === 1)" is in the same main function block.
          // So yes, it chains.
          const nextAct = rollDie(DICE.d4);
          if (nextAct !== 0) {
            // Allow React state update to settle? No, logic is synchronous.
            // We must recurse or call logic.
            processExploreStep(nextAct); 
          }
          return;
      }
      
      if (act === 1) {
          // Monster
          if (initialMonsters.length === 0) {
             setSubText("No monsters found in the dungeon...");
             return;
          }
          const mIndex = rollDie(DICE.d8); // 8 monsters
          // Ensure we pick a valid monster (d8 returns 0-7, we have 8 monsters)
          // Use modulo to be safe if list size differs
          const m = initialMonsters[mIndex % initialMonsters.length];
          setCurrentMonster(m);
          setMonsterHealth(m.health);
          setGameState('COMBAT');
          
          setMainTitle(m.name);
          setMonsterImage(m.image_path);
          // setSubText(""); // Keep previous subtext or clear?
      }
      
      if (act === 2) {
          // Quote
          const qIndex = rollDie(DICE.d20);
          const quote = initialQuotes.length > 0 
            ? initialQuotes[qIndex % initialQuotes.length] 
            : "The dungeon is silent...";
          setSubText(quote);
      }
      
      if (act === 3) {
          // Potion
          const pot = rollDie(DICE.d6);
          setPlayerHealth(h => h + pot);
          setSubText(`Found health potion, gain ${pot} health`);
      }
  };

  const handleAttack = () => {
      if (gameState !== 'COMBAT' || !currentMonster) return;
      
      const pAtk = getPlayerAttackValue();
      const mAtk = getMonsterAttackValue();
      
      setMonsterHealth(mh => {
          const newMh = mh - pAtk;
          if (newMh <= 0) {
              // Monster dead
              setGameState('EXPLORE');
              setCurrentMonster(null);
              setMainTitle("");
              setMonsterImage("");
              setMonsterSubText("Enemy killed");
              return 0;
          }
          return newMh;
      });
      
      setPlayerHealth(ph => {
          const newPh = ph - mAtk;
          if (newPh <= 0) {
             setGameState('GAME_OVER');
             return 0;
          }
          return newPh;
      });
      
      setMonsterSubText(`Attacks player, deals ${mAtk} damage`);
  };

  const getPlayerAttackValue = () => {
      let atk = 0;
      // Original loop to ensure positive attack
      let safety = 0;
      do {
          atk = rollDie(DICE.d12) - (rollDie(DICE.d6) * 10);
          safety++;
      } while (atk <= 0 && safety < 100);
      return Math.abs(atk);
  };

  const getMonsterAttackValue = () => {
      let atk = 0;
      let safety = 0;
      do {
          atk = rollDie(DICE.d12) - (rollDie(DICE.d6) * 5);
          safety++;
      } while (atk <= 0 && safety < 100);
      return Math.abs(atk);
  };

  // Render
  return (
    <div className="w-full max-w-sm mx-auto px-4 relative"> {/* Adjusted to max-w-sm for mobile style */}
        {/* Top Separator */}
        <div className="my-4 h-2 w-full bg-[var(--accent-gold)] opacity-70"></div>

        <div className="flex flex-col mb-4"> {/* Replaced grid with simple flex-col */}
            <div className="w-full"> {/* Full width column */}
                
                <div className="bg-[var(--card-bg)] border-2 border-[var(--card-border)] rounded shadow-lg relative p-4 mb-4">
                    <div className="grid grid-cols-3 gap-4 items-center"> {/* Main grid for card content */}
                        <div className="col-span-1 flex justify-center items-center"> {/* Image container */}
                            <img className="w-full h-auto" id="main" src={mainImage} alt="Main scenery" /> {/* Image w-full of its col */}
                            {monsterImage && (
                                <img 
                                    className="absolute top-0 left-0 w-full h-3/4 object-contain ml-5 mt-5" 
                                    src={monsterImage} 
                                    alt="Monster" 
                                />
                            )}
                        </div>
                        <div className="col-span-2"> {/* Text content for the card */}
                            <h4 className="font-[var(--font-heading)] text-[var(--accent-gold)] text-2xl font-bold mb-2" style={{minHeight: '1.5em'}}>{mainTitle}</h4>
                            <p className="text-[var(--text-main)] text-base">
                                {monsterSubText}
                            </p>
                        </div>
                    </div>
                </div>
                
                <form onSubmit={(e) => e.preventDefault()} className="mt-6"> {/* Replaced form-group mt-3 */}
                    <div className="flex justify-center">
                        {gameState === 'EXPLORE' && (
                             <button className="py-3 px-6 text-lg font-[var(--font-heading)] uppercase tracking-wide rounded shadow-md transition duration-300 ease-in-out bg-[var(--btn-primary-bg)] border-2 border-[var(--btn-primary-border)] text-white hover:bg-[var(--btn-primary-hover)]" onClick={handleForward}>Forward</button>
                        )}
                        {gameState === 'COMBAT' && (
                             <button className="py-3 px-6 text-lg font-[var(--font-heading)] uppercase tracking-wide rounded shadow-md transition duration-300 ease-in-out text-[var(--accent-gold)] border-2 border-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-black" onClick={handleAttack}>Attack</button> 
                        )}
                        {gameState === 'GAME_OVER' && (
                            <button className="py-3 px-6 text-lg font-[var(--font-heading)] uppercase tracking-wide rounded shadow-md transition duration-300 ease-in-out bg-[#8a6d3b] border-2 border-[#6d562e] text-white hover:bg-[#a48246]" onClick={() => window.location.reload()}>Restart</button>
                        )}
                    </div>
                </form>

            </div>
        </div>

        {/* Bottom Separator */}
        <div className="my-4 h-2 w-full bg-[var(--accent-gold)] opacity-70"></div>

        <div className="flex flex-col"> {/* Replaced grid with simple flex-col */}
                <div className="w-full"> {/* Full width column */}
                    <div className="bg-[var(--card-bg)] border-2 border-[var(--card-border)] rounded shadow-lg"> {/* Replaced card */}
                        <div className="p-4"> {/* Replaced card-body */}

                            <p className="text-[var(--text-main)] text-base mb-4"> {/* Replaced card-text */}
                                {subText}
                            </p>

                            <h4 className="font-[var(--font-heading)] text-[var(--accent-gold)] text-xl font-bold mb-2">Info:</h4> {/* Replaced card-title */}

                            <table className="w-full text-[var(--text-main)] border-collapse"><tbody>
                                    <tr>
                                        <td className="py-2 border-t border-[var(--card-border)]">Turn:</td>
                                        <td className="py-2 border-t border-[var(--card-border)]">{turn}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 border-t border-[var(--card-border)]">Health:</td>
                                        <td className="py-2 border-t border-[var(--card-border)]">{playerHealth}</td>
                                    </tr>
                                </tbody>
                            </table>
                           
                        </div>
                    </div>
                </div>
            </div>

        {gameState === 'GAME_OVER' && (
            <div id="overlay" style={{
                position: 'fixed',
                color: 'white',
                backgroundColor: 'rgba(0,0,0,0.9)',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                display: 'flex', // Changed to flex
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
                flexDirection: 'column'
            }}>
                <p className="text-4xl font-bold mb-4">You have lost the game. :'(</p> {/* Replaced display-4 */}
                <button className="py-3 px-6 text-lg font-[var(--font-heading)] uppercase tracking-wide rounded shadow-md transition duration-300 ease-in-out bg-gray-600 border-2 border-gray-700 text-white hover:bg-gray-700 mt-3" onClick={() => window.location.reload()}>Try Again</button> {/* Replaced btn btn-light */}
            </div>
        )}
    </div>
  );
}