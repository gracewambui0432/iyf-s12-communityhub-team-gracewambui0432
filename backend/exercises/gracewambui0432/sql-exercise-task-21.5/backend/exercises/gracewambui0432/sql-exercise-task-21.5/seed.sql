INSERT INTO users (name, email) VALUES
  ('Grace Wambui', 'grace@example.com'),
  ('Claire Gakuru', 'claire@example.com'),
  ('John Kamau', 'john@example.com');

INSERT INTO posts (user_id, title, content) VALUES
  (1, 'Hello SQL', 'My first post using SQLite'),
  (1, 'Why I love backend', 'Databases are fun when they work'),
  (2, 'Community Hub update', 'Working on our team project'),
  (3, 'Learning JOINs', 'JOINs connect users to their posts');
