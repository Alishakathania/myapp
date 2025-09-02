import axios from "axios";
import React, { useEffect, useState } from "react";

export default function WishList() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const wishlistIds = JSON.parse(localStorage.getItem("wishlist")) || [];
        if (wishlistIds.length > 0) {
          const responses = await Promise.all(
            wishlistIds.map((id) =>
              axios.get(`https://fakestoreapi.com/products/${id}`)
            )
          );
          setWishlistItems(responses.map((res) => res.data));
        }
      } catch (err) {
        console.error("Error fetching wishlist items:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const handleRemove = (id) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const updatedWishlist = wishlist.filter((itemId) => itemId !== id);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  if (loading) {
    return <p>Loading wishlist...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>💖 My Wishlist</h1>
      {wishlistItems.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlistItems.map((item) => (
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
