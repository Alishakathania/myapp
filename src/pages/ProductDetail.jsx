import axios from "axios";
import { useEffect, useState } from "react";
import { IoMdHeart } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { handleAddToCart } from "../components/CartFunction";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `https://api.escuelajs.co/api/v1/products/${id}`
      );
      console.log(res.data, "img");
      setProduct(res.data);

      const res2 = await axios.get("https://api.escuelajs.co/api/v1/products");
      setProducts(res2.data);
      console.log(res2.data, "data");
    } catch (error) {
      console.log(error, "error");
      setError("Invalid data");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [id]);

  if (error) return <p>{error}</p>;

  if (!product) return <p>loading...</p>;

  return (
    <Root>
      <div className="product_div">
        <img
          src={product.images?.[0] || "https://via.placeholder.com/300"}
          alt={product.title}
          onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
          style={{ width: "500px", height: "500px", objectFit: "cover" }}
        />

        <div className="about_product">
          <div>
            <h1 className="product_heading">{product.title}</h1>
          </div>
          <div className="div_2">
            <h1 className="product_heading"> ₹{product.price}</h1>
            <button className="Add_to_cart" onClick={()=>handleAddToCart(product.id)}>Add To Cart</button>

            <p>{product.description}</p>
          </div>
        </div>
      </div>

      <div>
        <div className="section_2">
          <h1 className="products_heading">Products You May Like</h1>
        </div>
        <div className="products">
          {products.map((data) => (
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
                  <IoCartOutline size={28} className="cart" />
                </button>
                <button className="buttons">
                  <IoMdHeart size={28} className="like" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="products">
  {products.map((data) => (
    <div key={data.id} className="product_container">
      <img
        src={data.images?.[0] || "https://via.placeholder.com/150"}
        alt={data.title}
        width="150"
        height="180"
        onClick={() => navigate(`/product/${data.id}`)}
        onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
      />
      <p>₹{data.price}</p>
      <p>{data.title}</p>
      <div className="buttons_div">
        <button className="buttons">
          <IoCartOutline size={28} className="cart" />
        </button>
        <button className="buttons">
          <IoMdHeart size={28} className="like" />
        </button>
      </div>
    </div>
  ))}
</div> */}

      </div>
    </Root>
  );
}

const Root = styled.div`
  .product_div {
    display: flex;
    align-items: center;
    padding: 10px;
    gap: 40px;
    padding-top: 40px;

    img {
      width: 150;
      height: 180;
    }
  }
  .products {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;
    padding-top: 40px;
    padding-bottom: 40px;
  }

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
    img {
      transition: transform 0.4s ease; /* smooth zoom */
    }
  }

  .product_container img:hover {
    transform: scale(1.05); /* zoom in */
  }

  .products_heading {
    padding-left: 40px;
  }

  .section_2 {
    display: flex;
    flex-direction: column;
    padding-top: 40px;
  }

  .about_product {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .product_heading {
    font-size: 50px;
    padding-top: 40px;
  }

  .div_2 {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  .Add_to_cart {
    padding: 20px;
    width: 200px;
    border-radius: 15px;
    font-size: 15px;
    cursor: pointer;
    border: none;
    font-weight: bold;
    background: skyblue;
  }
  .Add_to_cart:hover {
    background: black;
    color: white;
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
    .product_heading {
      font-size: 36px;
    }

    .about_product {
      max-width: 500px;
    }
  }

  @media (max-width: 768px) {
    .product_div {
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    .product_div img {
      width: 100%;
      height: auto;
      max-width: 400px;
    }

    .product_heading {
      font-size: 28px;
      text-align: center;
    }

    .div_2 {
      gap: 20px;
      align-items: center;
      text-align: center;
    }

    .Add_to_cart {
      width: 100%;
      max-width: 300px;
    }

    .products_heading {
      padding-left: 20px;
      text-align: center;
      font-size: 22px;
    }

    .products {
      gap: 20px;
    }

    .product_container {
      width: 45%;
      min-width: 160px;
      height: auto;
    }
  }

  @media (max-width: 480px) {
    .product_div img {
      max-width: 100%;
      height: auto;
    }

    .product_heading {
      font-size: 22px;
    }

    .Add_to_cart {
      font-size: 14px;
      padding: 12px;
    }

    .products {
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    .product_container {
      width: 90%;
      max-width: 280px;
      height: 300px
    }
  }
`;
