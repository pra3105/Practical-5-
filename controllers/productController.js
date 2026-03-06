let products = [];

// GET all products
exports.getAllProducts = (req, res) => {
  res.json(products);
};

// GET product by id
exports.getProductById = (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

// CREATE product
exports.createProduct = (req, res) => {
  const newProduct = {
    id: products.length + 1,
    ...req.body
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};

// UPDATE product
exports.updateProduct = (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  Object.assign(product, req.body);

  res.json(product);
};

// DELETE product
exports.deleteProduct = (req, res) => {
  products = products.filter(p => p.id != req.params.id);

  res.json({ message: "Product deleted successfully" });
};