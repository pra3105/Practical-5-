let orders = [];

// GET orders
exports.getAllOrders = (req, res) => {
  res.json(orders);
};

// GET order by id
exports.getOrderById = (req, res) => {
  const order = orders.find(o => o.id == req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json(order);
};

// CREATE order
exports.createOrder = (req, res) => {
  const newOrder = {
    id: orders.length + 1,
    ...req.body
  };

  orders.push(newOrder);

  res.status(201).json(newOrder);
};

// UPDATE order
exports.updateOrder = (req, res) => {
  const order = orders.find(o => o.id == req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  Object.assign(order, req.body);

  res.json(order);
};

// DELETE order
exports.deleteOrder = (req, res) => {
  orders = orders.filter(o => o.id != req.params.id);

  res.json({ message: "Order deleted successfully" });
};