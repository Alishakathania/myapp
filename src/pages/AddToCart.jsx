// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function AddToCart() {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const fetchCart = async () => {
//       const cartIds = JSON.parse(localStorage.getItem("cart")) || [];
//       if (cartIds.length > 0) {
//         const res = await axios.get("https://api.escuelajs.co/api/v1/products");
//         const products = res.data.filter((p) => cartIds.includes(p.id));
//         setCartItems(products);
//       }
//     };
//     fetchCart();
//   }, []);

//   const handleRemove = (id) => {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     cart = cart.filter((itemId) => itemId !== id);
//     localStorage.setItem("cart", JSON.stringify(cart));
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   return (
//     <div>
//       <h1>My Cart 🛒</h1>
//       {cartItems.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         cartItems.map((item) => (
//           <div key={item.id}>
//             <img src={item.images[0]} alt={item.title} width="100" />
//             <p>{item.title}</p>
//             <p>₹{item.price}</p>
//             <button onClick={() => handleRemove(item.id)}>Remove</button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
