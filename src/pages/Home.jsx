import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function Home() {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const [activeTab, setActiveTab] = useState(1);
  const [product, setProduct] = useState([]);
  const [error, setError] = useState("");

  const handleClick = () => {
    navigate("/products");
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: 350, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [activeTab]);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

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
  }, [activeTab]);

  if (error) return <p>{error}</p>;
  console.log(product, "product");
  return (
    <Root>
      <div className="grand_parent">
        <div className="main_div">
          <h1 className="heading">Welcome to Cartify</h1>
          <p className="paragraph">THIS IS THE PLATFORM FOR ONLINE SHOPPING.</p>
          <h2 className="heading_child">SHOP WITH CONFIDENCE</h2>
          <button className="Button" onClick={handleClick}>
            Shop Now !
          </button>

          <div className="bottom_left">
            <img src="/6.5.1.png" alt="img" className="prime_img" />
          </div>

          <div className="bottom_right">
            <img src="/4.5.1.png" alt="img" className="prime_img" />
          </div>
        </div>

        <div className="second_div">
          <div className="sec_div_child">
            <img src="/man.webp" alt="img" className="secondary_img" />

            <div>
              <Link to="/man" className="links">
                Men's Fashion
              </Link>
              <a href="" className="shop">
                shop now
              </a>
            </div>
          </div>

          <div className="sec_div_child">
            <img
              src="/women_fashion.webp"
              alt="img"
              className="secondary_img"
            />
            <div>
              <Link to="/women" className="links">
                Women's Fashion
              </Link>
            </div>
          </div>

          <div className="sec_div_child">
            <img src="/baby_fashion.webp" alt="img" className="secondary_img" />
            <div>
              <Link to="/kid" className="links">
                kid's Fashion
              </Link>
            </div>
          </div>
        </div>

        <div className="section_3">
          <h1>Trending This Week</h1>
          <div>
            <button
              className={activeTab === 1 ? "tab_active" : "tab_active yes"}
              onClick={() => setActiveTab(1)}
            >
              Men
            </button>
            <button
              className={activeTab === 2 ? "tab_active" : "tab_active yes"}
              onClick={() => setActiveTab(2)}
            >
              Women
            </button>
            <button
              className={activeTab === 3 ? "tab_active" : "tab_active yes"}
              onClick={() => setActiveTab(3)}
            >
              Kids
            </button>
            <button
              className={activeTab === 4 ? "tab_active" : "tab_active yes"}
              onClick={() => setActiveTab(4)}
            >
              Fashion
            </button>
          </div>
        </div>

        <div className="products-wrapper">
          <button className="arrow left" onClick={() => scroll("left")}>
            {"<"}
          </button>
          <div className="products" ref={scrollRef}>
            {product.map((data, index) => (
              <div key={index} className="product_container">
                <img
                  src={data.images}
                  alt={data.title}
                  height="150px"
                  width="150px"
                  onClick={() => navigate(`/product/${data.id}`)}
                />
                <p className="price_tag"> ₹ {data.price}</p>
                <p className="price_tag"> {data.title}</p>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={() => scroll("right")}>
            {">"}
          </button>
        </div>

        <div className="section_4">
          <div className="icon_div">
            <img src="/services1.svg" alt="icon" width="80px" height="70px" />
            <h3>Fast & Free Delivery</h3>
            <p>Free delivery on all orders</p>
          </div>
          <div className="icon_div">
            <img src="/services2.svg" alt="icon" width="80px" height="70px" />
            <h3>Secure Payment</h3>
            <p>Free delivery on all orders</p>
          </div>

          <div className="icon_div">
            <img src="/services3.svg" alt="icon" width="80px" height="70px" />
            <h3>Money Back Guarantee</h3>
            <p>Free delivery on all orders</p>
          </div>
          <div className="icon_div">
            <img src="/services4.svg" alt="icon" width="80px" height="70px" />
            <h3>Online Support</h3>
            <p>Free delivery on all orders</p>
          </div>
        </div>
      </div>
    </Root>
  );
}

const Root = styled.div`
  background: skyblue;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;

  @media (min-width: 768px) {
    .main_div {
      padding: 20px;
      height: calc(100vh - 70px) !important;
      position: relative;
    }
    .bottom_left {
      z-index: 0;
      position: absolute;
      bottom: 0;
      left: 0;
      width: 350px;

      img {
        object-fit: cover;
        width: 350px;
      }
    }

    .bottom_right {
      z-index: 0;
      position: absolute;
      bottom: 0;
      right: 0;
      width: 350px;

      img {
        object-fit: cover;
        width: 350px;
      }
    }

    .heading {
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-size: 70px;
      margin-bottom: 10px;
      font-weight: bold;
      margin-top: 100px;
      color: #14526d;
      text-align: center;
    }

    .paragraph {
      font-size: 20px;
      text-transform: uppercase;
      color: white;
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      text-align: center;
    }

    .heading_child {
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-size: 42px;
      color: #14526d;
      margin-top: 60px;
    }

    .prime_img {
      height: 344px;
      align-items: flex-end;
      display: flex;
    }

    .Button {
      padding: 10px;
      width: 180px;
      height: 50px;
      border-radius: 10px;
      border: none;
      color: white;
      font-weight: bold;
      color: #14526d;
      margin-top: 70px;
      font-size: 15px;
    }

    .Button:hover {
      color: #fff;
      background: #14526d;
    }
  }

  @media (min-width: 768px) {
    .second_div {
      display: flex;
      justify-content: center;
      gap: 30px;
      padding: 20px;
      position: relative;
      background: white;

      .sec_div_child {
        display: flex;
        flex-direction: column;
        position: relative;
        div {
          position: absolute;
          bottom: 0;
          width: 100%;
          z-index: 1;
          height: 25%;
          background-color: rgba(0, 0, 0, 0.5);
        }
      }

      .links {
        position: absolute;
        bottom: 0;
        right: 0;
        left: 25px;
        color: #fff;
        font-size: 24px;
        font-weight: 600;
        display: inline-block;
        margin-bottom: 9px;
        text-decoration: none;
      }

      .links:hover {
        padding-bottom: 5px;
      }
    }
  }
  .shop {
    position: absolute;
    top: 100%;
    left: 0;
    background: white;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    display: none;
    animation: slideDown 0.3s ease;
  }

  .section_3 {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-left: 30px;
    margin-right: 30px;
    padding: 20px;

    div {
      display: flex;
      gap: 30px;
    }
  }

  .tab_active {
    border: none;
    border-bottom: 5px solid red;
    height: 50px;
    width: 80px;
    display: flex;
    justify-content: center;
    background-color: transparent;
    cursor: pointer;
    transition: border-bottom 0.3s ease;
    font-size: 15px;
    font-weight: 600;
  }

  .tab_active:hover {
    border-bottom: 5px solid red;
  }

  .yes {
    border: none;
    height: 50px;
    width: 80px;
  }

  .yes:hover {
    border-bottom: 5px solid red;
  }

  .link_2 {
    text-decoration: none;
    color: black;
    font-size: 18px;
  }

  .link_2:hover {
    color: red;
  }

  .products-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
  }

  .products {
    display: flex;
    gap: 30px;
    overflow-x: auto;
    scroll-behavior: smooth;
    margin: 50px;
  }

  .price_tag {
    font-size: 25px;
    font-weight: 500;
    color: black;
  }

  .price_tag:hover {
    color: #14526d;
  }

  .product_container img {
    height: 270px;
    width: 290px;
    padding: 8px;
    transition: transform 0.4s ease;
    cursor: pointer;
  }

  .product_container img:hover {
    transform: scale(1.05); /* zoom in */
  }

  .products::-webkit-scrollbar {
    display: none;
  }
  .products {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: #625c5c1e;
    border: none;
    font-size: 24px;
    cursor: pointer;
    z-index: 10;
    padding: 10px;
  }

  .arrow.left {
    left: 0;
    margin-left: 10px;
  }

  .arrow.right {
    right: 0;
    margin-right: 10px;
  }

  .section_4 {
    display: flex;
    justify-content: space-around;
    background: white;
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .div_4 {
    display: flex;
    flex-direction: column;
    gap: 50px;
  }
  .icon_div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  @media (max-width: 480px) {
    .heading {
      font-size: 32px;
      margin-top: 40px;
    }
    .paragraph {
      font-size: 14px;
      padding: 0 10px;
    }
    .heading_child {
      font-size: 22px;
      margin-top: 30px;
    }
    .prime_img {
      height: 180px;
      display: flex;
      margin-left: 80px;
    }
    .bottom_right {
      display: none;
    }

    .Button {
      width: 140px;
      height: 40px;
      font-size: 14px;
      padding: 8px;
      border-radius: 8px;
      border: none;
      color: white;
      font-weight: bold;
      color: #14526d;
      margin-top: 20px;
    }

    .second_div {
      flex-direction: column;
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 10px;
      background: white;
      position: relative;

      img {
        width: 350px;
      }
    }

    .sec_div_child {
      display: flex;
      flex-direction: column;
      position: relative;
      div {
        position: absolute;
        bottom: 0;
        width: 350px;
        z-index: 1;
        height: 25%;
        background-color: rgba(0, 0, 0, 0.5);
        justify-content: center;
        display: flex;
        align-items: center;
      }
    }

    .links {
      font-size: 20px;
      color: #fff;
      text-decoration: none;
    }
    .links:hover {
      padding-bottom: 2px;
    }

    .section_3 {
      flex-direction: column;
      align-items: center;
      gap: 15px;

      h1{
        font-size: 30px;
      }
    }

    .tab_active,
    .yes {
      width: 70px;
      font-size: 16px;
    }

    .products {
      gap: 10px;
      margin: 10px;
    }
    .product_container img {
      height: 150px;
      width: 150px;
    }
    .price_tag {
      font-size: 16px;
    }

    .section_4 {
      flex-direction: column;
      gap: 30px;
      padding: 40px 0;
    }
  }
`;
