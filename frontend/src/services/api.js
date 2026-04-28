import { supabase } from "./supabaseClient";

/* ======================
   GET ALL PRODUCTS
====================== */
export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getProducts error:", error);
    return [];
  }

  return data;
}

/* ======================
   GET SINGLE PRODUCT
====================== */
export async function getProductById(id) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("getProductById error:", error);
    return null;
  }

  return data;
}
