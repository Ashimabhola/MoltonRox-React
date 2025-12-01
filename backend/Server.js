const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 4000;

// Enable CORS
app.use(cors());

// Sample product data
const product = {
 
  title: "MoltonRox Premium Necklace",
  price: 129.99,
  highlights: [
    "Premium quality",
    "Handcrafted design",
    "Exclusive collection",
  ],
 faqs: [
  { q: "What is the material?", a: "It is made from high-quality stainless steel with a premium finish." },
  { q: "Is it adjustable?", a: "Yes, the chain includes an adjustable extender for a perfect fit." },
  { q: "Does it have warranty?", a: "Yes, it comes with a 1-year warranty on manufacturing defects." }
],
};

// Route to get product data
app.get("/product", (req, res) => {
  res.json(product);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
