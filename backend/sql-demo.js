// Uses Node's built-in SQLite - no install needed
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('communityhub.db');

db.exec(`
  DROP TABLE IF EXISTS posts;
  DROP TABLE IF EXISTS users;
  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT
  );
  CREATE TABLE posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    likes INTEGER DEFAULT 0,
    author TEXT
  );
`);

const insertUser = db.prepare('INSERT INTO users (username, email) VALUES (?, ?)');
insertUser.run('grace', 'grace@example.com');
insertUser.run('john', 'john@example.com');

const insertPost = db.prepare('INSERT INTO posts (title, likes, author) VALUES (?, ?, ?)');
insertPost.run('Welcome to CommunityHub', 12, 'grace');
insertPost.run('Hello from Thika', 5, 'john');

console.log(db.prepare(`
SELECT posts.title, posts.likes, users.username, users.email
  FROM posts
  JOIN users ON posts.author = users.username
`).all());

db.close();
console.log('\nDone! Database saved as communityhub.db');