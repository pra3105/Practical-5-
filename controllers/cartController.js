let carts = [];

// GET carts
exports.getAllCarts = (req, res) => {
  res.json(carts);
};

// GET cart by id
exports.getCartById = (req, res) => {
  const cart = carts.find(c => c.id == req.params.id);

  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  res.json(cart);
};

// CREATE cart
exports.createCart = (req, res) => {
  const newCart = {
    id: carts.length + 1,
    ...req.body
  };

  carts.push(newCart);

  res.status(201).json(newCart);
};

// UPDATE cart
exports.updateCart = (req, res) => {
  const cart = carts.find(c => c.id == req.params.id);

  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  Object.assign(cart, req.body);

  res.json(cart);
};

// DELETE cart
exports.deleteCart = (req, res) => {
  carts = carts.filter(c => c.id != req.params.id);

  res.json({ message: "Cart deleted successfully" });
};