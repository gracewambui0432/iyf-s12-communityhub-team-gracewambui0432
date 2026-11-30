const store = {
  posts: [{ id: 1, title: 'Welcome', content: 'Welcome to CommunityHub', author: 'Claire', createdAt: new Date().toISOString(), likes: 0 }],
  users: [{ id: 1, name: 'Claire' }],
  nextId: 2,
  nextUserId: 2
};
module.exports = store;
