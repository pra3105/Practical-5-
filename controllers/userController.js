let users = [];

// GET users
exports.getAllUsers = (req, res) => {
  res.json(users);
};

// GET user by id
exports.getUserById = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// CREATE user
exports.createUser = (req, res) => {
  const newUser = {
    id: users.length + 1,
    ...req.body
  };

  users.push(newUser);

  res.status(201).json(newUser);
};

// UPDATE user
exports.updateUser = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  Object.assign(user, req.body);

  res.json(user);
};

// DELETE user
exports.deleteUser = (req, res) => {
  users = users.filter(u => u.id != req.params.id);

  res.json({ message: "User deleted successfully" });
};