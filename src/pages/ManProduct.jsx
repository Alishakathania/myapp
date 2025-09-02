import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import PageHeader from "../components/PageTitle";
import { IoCartOutline } from "react-icons/io5";
import { IoMdHeart } from "react-icons/io";
import {handleAddToCart} from "../components/CartFunction"

export default function ManProduct() {
  const [product, setProduct] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://api.escuelajs.co/api/v1/products");
      console.log(res.data, "res");
      setProduct(res.data);
    } catch (error) {
      console.log(error, "error");
      setError("Invalid data");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <Root>
      <div className="div_1">
        <h1 className="heading">Product Detail</h1>
        <h1>
          <PageHeader />
        </h1>
      </div>

      <div className="products">
        {product &&
          product.map((data) => (
            <div
              key={data.id}
              className="product_container"
            
            >
              <img
                src={data.images}
                alt={data.title}
                width="150"
                height="180"
                onClick={() => navigate(`/product/${data.id}`)}
              />
              <p>₹{data.price}</p>
              <p>{data.title}</p>
              <div className="buttons_div">
                <button className="buttons">
                  <IoCartOutline size={28} className="cart" onClick={()=> handleAddToCart(data.id)}/>
                </button>
                <button className="buttons">
                  <IoMdHeart size={28} className="like" />
                </button>
              </div>
            </div>
          ))}
      </div>
    </Root>
  );
}

const Root = styled.div`
  .product_container {
    background: white;
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(20px);
    padding: 10px;
  height: 350px;
    width: 200px;


  }

  .product_container img{
     transition: transform 0.4s ease; /* smooth zoom */
  }


    .product_container img:hover {
    transform: scale(1.05); /* zoom in */
  }

  .products {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;
    padding-top: 20px;
    margin-bottom: 40px;
  }

  .div_1 {
    padding: 10px;
    background: #f3ead8;
  }

  .heading {
    padding: 15px;
    text-align: center;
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
      height: auto;
    }

    .heading {
      font-size: 22px;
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

    .heading {
      font-size: 18px;
    }
  }
`;
