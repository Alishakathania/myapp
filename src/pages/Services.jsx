import React from "react";
import styled from "styled-components";
import { FaShippingFast, FaHeadset, FaShieldAlt, FaTags } from "react-icons/fa";

export default function Services() {
  return (
    <Root>
      <div className="services_container">
        <div className="services_1">
          <div className="service_div">
            <h1 className="title">Our Services</h1>
          </div>
          <div>
            <p className="subtitle">
              At <span>Cartify</span>, we are committed to making your online
              shopping experience smooth, secure, and enjoyable. Here’s what we
              offer:
            </p>
          </div>
        </div>
        <div className="services_grid">
          <div className="service_card">
            <FaShippingFast className="icon" />
            <h2>Fast & Reliable Delivery</h2>
            <p>
              Get your products delivered to your doorstep quickly and safely,
              no matter where you are.
            </p>
          </div>

          <div className="service_card">
            <FaHeadset className="icon" />
            <h2>24/7 Customer Support</h2>
            <p>
              Our support team is always ready to assist you with any queries or
              issues—day or night.
            </p>
          </div>

          <div className="service_card">
            <FaShieldAlt className="icon" />
            <h2>Secure Payments</h2>
            <p>
              Shop with confidence! We provide multiple safe and encrypted
              payment methods for your peace of mind.
            </p>
          </div>

          <div className="service_card">
            <FaTags className="icon" />
            <h2>Best Deals & Discounts</h2>
            <p>
              Enjoy amazing offers and seasonal discounts on top-quality
              products, only at YourStore.
            </p>
          </div>
        </div>
      </div>
    </Root>
  );
}

const Root = styled.div`
  .service_div {
    display: flex;
    background-image: url("/servicee.jpg");
    background-size: cover;
    /* background-position: center; */
    padding: 150px;
    align-items: center;
  }

  .services_1 {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }
  .services_container {
    text-align: center;
  }

  .title {
    font-size: 60px;
    font-weight: bold;
    margin-bottom: 10px;
    color: #222;
  }

  .subtitle {
    font-size: 1.1rem;
    margin-bottom: 50px;
  }

  .subtitle span {
    font-weight: bold;
    color: #14526d;
  }

  .services_grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 30px;
    padding-bottom: 40px;
  }

  .service_card {
    background: #fff;
    padding: 30px 20px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .service_card:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }

  .icon {
    font-size: 3rem;
    color: #14526d;
    margin-bottom: 20px;
  }

  h2 {
    font-size: 1.4rem;
    margin-bottom: 15px;
  }

  p {
    font-size: 1rem;

    line-height: 1.5;
  }

  /* @media (max-width: 768px) {
    .title {
      font-size: 2rem;
    }

    .subtitle {
      font-size: 1rem;
      margin-bottom: 30px;
    }

    .service_card {
      padding: 20px 15px;
    }

    .icon {
      font-size: 2.5rem;
    }

    h2 {
      font-size: 1.2rem;
    }

    p {
      font-size: 0.9rem;
    }
  }

  @media (max-width: 480px) {
  

    .title {
      font-size: 25px;
    }

    .subtitle {
      font-size: 14px;
      padding: 10px;
    }

    .services_grid {
      gap: 20px;
    }

    .service_card {
      padding: 20px 15px;
    }

    .icon {
      font-size: 2rem;
    }

    h2 {
      font-size: 1rem;
    }

    p {
      font-size: 0.85rem;
    }
  } */


   @media (max-width: 768px) {
    .service_div {
      padding: 100px;
    }

    .title {
      font-size: 2.2rem;
    }

    .subtitle {
      font-size: 1rem;
      margin-bottom: 30px;
      padding: 0 15px;
    }

    .service_card {
      padding: 20px 15px;
    }

    .icon {
      font-size: 2.5rem;
    }

    h2 {
      font-size: 1.2rem;
    }

    p {
      font-size: 0.9rem;
    }
  }

  /* Mobile */
 @media (max-width: 480px) {
    .service_div {
      padding: 60px 15px;
    }

    .title {
     font-size: 30px;
      margin-bottom: 12px;
    }

    .subtitle {
      font-size: 0.9rem;
      padding: 0 10px;
      margin-bottom: 25px;
      line-height: 1.4;
    }

    .services_grid {
      display: flex;
      flex-direction: column;
      gap: 15px;
      padding: 0 10px 30px;
    }

    .service_card {
      padding: 15px 12px;
    }

    .icon {
      font-size: 1.8rem;
      margin-bottom: 12px;
    }

    h2 {
      font-size: 1rem;
      margin-bottom: 10px;
    }

    p {
      font-size: 0.85rem;
      line-height: 1.4;
    }
  }
`;
