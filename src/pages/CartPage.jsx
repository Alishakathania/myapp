import axios from "axios";
import React, { useEffect, useState } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartIds = JSON.parse(localStorage.getItem("cart")) || [];
        if (cartIds.length > 0) {
          const responses = await Promise.all(
            cartIds.map((id) =>
              axios.get(`https://fakestoreapi.com/products/${id}`)
            )
          );
          setCartItems(responses.map((res) => res.data));
        }
      } catch (err) {
        console.error("Error fetching cart items:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleRemove = (id) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = cart.filter((itemId) => itemId !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  if (loading) {
    return <p>Loading cart...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 My Cart</h1>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "20px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "10px",
            }}
          >
            <img
              src={item.image || "/fallback.jpg"} 
              alt={item.title}
              width="100"
              height="100"
              style={{ objectFit: "cover", borderRadius: "8px" }}
              onError={(e) => (e.target.src = "/fallback.jpg")}
            />
            <div>
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
              <button
                onClick={() => handleRemove(item.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
