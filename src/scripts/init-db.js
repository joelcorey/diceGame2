const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'game.db');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS monsters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    image_path TEXT NOT NULL,
    health INTEGER NOT NULL
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS quotes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL
  );
`);

// Seed data
const monsters = [
  { name: "Rat", imagePath: "img/enemy/rat.png", health: 10 },
  { name: "Wanderer", imagePath: "img/enemy/wanderer.png", health: 40 },
  { name: "Bandit", imagePath: "img/enemy/bandit.png", health: 50 },
  { name: "Blob", imagePath: "img/enemy/blob.png", health: 75 },
  { name: "Valkyrie", imagePath: "img/enemy/valkyrie.png", health: 120 },
  { name: "Werewolf", imagePath: "img/enemy/werewolf.png", health: 200 },
  { name: "Cosmic", imagePath: "img/enemy/cosmic.png", health: 500 },
  { name: "Cleric", imagePath: "img/enemy/cleric.png", health: 20 }
];

const quotes = [
  "This game is terrible.",
  "Lights, camera, action!",
  "Here's looking at you, kid",
  "Here monster, monster, monster",
  "Nothing flies over my head, I would surely catch it",
  "Click if you care.",
  "Show me the money!",
  "It smells like the undead in here",
  "Coffee is for closers.",
  "Where is all the loot?",
  "Rumor has it this dungeon is made of more than one image.",
  "There will be no arrow to the knee joke in this game.",
  "Where is the exit in this damned place?",
  "Text goes here.",
  "Boot to the head!",
  "Whoopsie!",
  "What is your quest?",
  "Nobody expects the Spanish inquisition!",
  "Another one bites the dust.",
  "Nods. Yes. Fine.",
  "We are the knights who say NI!",
  "TODO: Make game fun.",
  "20th saying right here, super original!"
];

const insertMonster = db.prepare('INSERT INTO monsters (name, image_path, health) VALUES (?, ?, ?)');
const insertQuote = db.prepare('INSERT INTO quotes (text) VALUES (?)');

// Clear existing data to prevent duplicates on re-run
db.exec('DELETE FROM monsters');
db.exec('DELETE FROM quotes');

const populate = db.transaction(() => {
  for (const m of monsters) insertMonster.run(m.name, m.imagePath, m.health);
  for (const q of quotes) insertQuote.run(q);
});

populate();
console.log('Database initialized!');
