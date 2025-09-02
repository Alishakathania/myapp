export const handleAddToCart = (id, source) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // avoid duplicates
  if (!cart.some((item) => item.id === id && item.source === source)) {
    cart.push({ id, source }); // 👈 store id + source
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✅ Added to cart");
  }
};
