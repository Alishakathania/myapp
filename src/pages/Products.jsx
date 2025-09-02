import React, { useEffect, useState } from "react";
import styled from "styled-components";
import axios from "axios";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { TiHeart, TiShoppingCart } from "react-icons/ti";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { IoMdHeart } from "react-icons/io";

export default function Products() {
  const [product, setProduct] = useState([]);
  const [errors, setErrors] = useState(null);
  const { category } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        console.log("api", res.data);
        setProduct(res.data);
      } catch (err) {
        console.log("error", err);
        setErrors("Invalid data");
      }
    };
    fetchProducts();
  }, []);

const handleAddToCart = (id) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (!cart.includes(id)) {
    cart.push(id); 
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  console.log("idd:", cart); 
  alert("Added to cart");
};



  const handleAddToWishlist = (id) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (!wishlist.includes(id)) {
      wishlist.push(id);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert("Added to wishlist ❤️");
    }
  };

  if (errors) return <p>{errors}</p>;

  return (
    <Root>
      <div className="div_1">
        <h1 className="heading">Product Detail</h1>
      </div>
      <div className="products">
        {product.map((data, index) => (
          <div key={index} className="product_container">
            <img
              src={data.image}
              alt={data.title}
              width="150"
              height="180"
              onClick={() => navigate(`/product2/${data.id}`)}
            />
            <h4>₹{data.price}</h4>
            <p>{data.title}</p>
            <div className="buttons_div">
              <button className="buttons">
                <IoCartOutline
                  size={28}
                  className="cart"
                  onClick={() => handleAddToCart(data.id)}
                />
              </button>
              <button className="buttons">
                <IoMdHeart
                  size={28}
                  className="like"
                  onClick={() => handleAddToWishlist(data.id)}
                />
                
              </button>
            </div>
          </div>
        ))}
      </div>
    </Root>
  );
}

const Root = styled.div`
  .banner {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
  }

  .product_container {
    width: 200px;
    height: 350px;
    background: white;
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(20px);
    padding: 10px;
  }

  .products {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;
    margin-top: 20px;
    margin-bottom: 40px;
  }

  .product_container img {
    // height: 150px;
    // width: 150px;
    padding: 8px;
    background: gainsboro;
    transition: transform 0.4s ease; /* smooth zoom */
    cursor: pointer;
  }

  .product_container img:hover {
    transform: scale(1.05); /* zoom in */
  }

  .img {
    width: 100%;
    height: auto;
  }

  .images {
    background: black;
    padding: 20px;
    width: auto;
  }

  .heading {
    padding: 15px;
    text-align: center;
  }
  .div_1 {
    padding: 10px;
    background: #f3ead8;
  }

  .buttons {
    background-color: transparent;
    transition: border-bottom 0.3s ease;
    cursor: pointer;
    border: none;
  }

  .buttons_div {
    display: flex;
    gap: 8px;
    position: absolute;
    bottom: 10px;
  }

  .cart:hover {
    color: blue;
  }

  .like:hover {
    background: white;
    color: red;
  }

  @media (max-width: 1024px) {
    .product_container {
      width: 220px;
    }
  }

  @media (max-width: 768px) {
    .products {
      gap: 20px;
    }

    .product_container {
      width: 45%;
      min-height: auto;
    }

    .heading {
      font-size: 20px;
    }
  }

  @media (max-width: 480px) {
    .products {
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    .product_container {
      width: 90%;
      max-width: 300px;
      height: 300px;
    }

    .product_container img {
      max-height: 200px;
    }

    .heading {
      font-size: 18px;
    }
  }
`;
