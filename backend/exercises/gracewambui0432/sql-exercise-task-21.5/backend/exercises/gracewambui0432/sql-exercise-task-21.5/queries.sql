-- WHERE + ORDER BY: all posts by Grace, newest first
SELECT * FROM posts
WHERE user_id = 1
ORDER BY created_at DESC;

-- JOIN: show each post WITH the author's name
SELECT posts.title, posts.content, users.name AS author, posts.created_at
FROM posts
JOIN users ON posts.user_id = users.id
ORDER BY posts.created_at DESC;
