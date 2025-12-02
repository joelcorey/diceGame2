'use client';

import { useState } from 'react';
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
    <div className="container">
        <div className="mb-1 bg-primary d-inline-block" style={{height: '10px', width: '100%'}}></div>
        <div className="row">
            <div className="col-sm-4"></div>
            <div className="col-sm-4">
                
                <div className="card">
                    <img className="card-img-top" id="main" src={mainImage} alt="Card image cap" />
                    
                    {monsterImage && (
                        <img 
                            className="card-img-overlay h-75 ml-5 mt-5" 
                            src={monsterImage} 
                            alt="Monster" 
                        />
                    )}
                    
                    <div className="card-body">
                      <h4 className="card-title" style={{minHeight: '1.5em'}}>{mainTitle}</h4> 
                      
                      <p className="card-text">
                        {monsterSubText}
                      </p>
                    </div>
                </div>
                
                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group mt-3">
                        {gameState === 'EXPLORE' && (
                             <button className="btn btn-primary btn-lg" onClick={handleForward}>Forward</button>
                        )}
                        {gameState === 'COMBAT' && (
                             <button className="btn btn-outline-primary btn-lg" onClick={handleAttack}>Attack</button> 
                        )}
                        {gameState === 'GAME_OVER' && (
                            <button className="btn btn-warning btn-lg" onClick={() => window.location.reload()}>Restart</button>
                        )}
                    </div>
                </form>

            </div>
            <div className="col-sm-4"></div>
        </div>

        <div className="mb-1 bg-primary d-inline-block" style={{height: '10px', width: '100%'}}></div>

        <div className="row">
            <div className="col-sm-4"></div>
                <div className="col-sm-4">
                    <div className="card">
                        <div className="card-body">

                            <p className="card-text">
                                {subText}
                            </p>

                            <h4 className="card-title">Info:</h4>

                            <table className="table table-sm">
                                <tbody>
                                    <tr>
                                        <td>Turn:</td>
                                        <td>{turn}</td>
                                    </tr>
                                    <tr>
                                        <td>Health:</td>
                                        <td>{playerHealth}</td>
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
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
                flexDirection: 'column'
            }}>
                <p className="display-4">You have lost the game. :'(</p>
                <button className="btn btn-light mt-3" onClick={() => window.location.reload()}>Try Again</button>
            </div>
        )}
    </div>
  );
}
