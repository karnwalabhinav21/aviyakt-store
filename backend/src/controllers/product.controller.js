const supabase = require("../config/supabase");

// Create product
const createProduct = async (req, res) => {
  const { title, price, fabric, stock, images } = req.body;

  const { data, error } = await supabase
    .from("products")
    .insert([{ title, price, fabric, stock, images }])
    .select();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.status(201).json(data);
};

// Get all products
const getProducts = async (req, res) => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  res.status(200).json(data);
};

module.exports = { createProduct, getProducts };