export const handleAddToCart = (id) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart.includes(id)) {
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✅ Added to cart");
  } else {
    alert("⚠️ Item already in cart");
  }
};

