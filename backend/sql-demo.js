// Task 21.5: SQL Fundamentals (SQLite)
const Database = require('better-sqlite3');
const db = new Database('communityhub.db');

db.exec(`DROP TABLE IF EXISTS posts`);
db.exec(`DROP TABLE IF EXISTS users`);

db.exec(`
  CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    author TEXT NOT NULL,
    title TEXT NOT NULL,
    likes INTEGER DEFAULT 0
  );
`);

const insertPost = db.prepare(`INSERT INTO posts (author, title, likes) VALUES (?, ?, ?)`);
insertPost.run('gracewambui', 'Hello SQL', 3);
insertPost.run('clairegakuru', 'Joins are fun', 7);
insertPost.run('gracewambui', 'Second post', 1);

console.log('\n--- All posts ordered by likes DESC ---');
console.table(db.prepare(`SELECT * FROM posts ORDER BY likes DESC`).all());

console.log('\n--- Posts by gracewambui ---');
console.table(db.prepare(`SELECT * FROM posts WHERE author = ?`).all('gracewambui'));

db.exec(`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL
  );
`);

const insertUser = db.prepare(`INSERT INTO users (username, email) VALUES (?, ?)`);
insertUser.run('gracewambui', 'gracewambui0432@gmail.com');
insertUser.run('clairegakuru', 'gakuruclaire39-cmd@gmail.com');

console.log('\n--- JOIN: posts + users ---');
console.table(db.prepare(`
  SELECT posts.title, posts.likes, users.username, users.email
  FROM posts
  JOIN users ON posts.author = users.username
`).all());

db.close();
console.log('\nDone! Database saved as communityhub.db');