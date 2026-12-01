const store = require('../data/store');
exports.getAllUsers = (req, res) => res.json(store.users);
exports.getUserById = (req, res) => {
  const user = store.users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
};
exports.createUser = (req, res) => {
  const user = { id: store.nextUserId++, name: req.body.name };
  store.users.push(user);
  res.status(201).json(user);
};
