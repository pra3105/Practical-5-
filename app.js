const express = require("express");

const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

// Routes
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Server running");
});

// Error middleware
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server running on port 3000");
});