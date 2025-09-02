import React from "react";
import styled from "styled-components";

export default function About() {
  return (
    <Root>
      <div className="about-container">
       <div className="about_imgdiv">
         <div className="about_img">
          <h1 className="title">About Us</h1>
        </div>
      <div>
          <p className="intro">
          Welcome to <span className="brand">Cartify</span>, your trusted
          destination for fashion, lifestyle, and everyday essentials. We are
          committed to bringing you high-quality products with an enjoyable
          shopping experience.
        </p>
      </div>
       </div>

        <div className="section">
          <h2 className="subtitle">Our Mission</h2>
          <p>
            Our mission is to make online shopping simple, reliable, and
            enjoyable. We carefully curate our collection so you can find the
            latest trends and timeless essentials all in one place.
          </p>
        </div>

        <div className="section">
          <h2 className="subtitle">Why Choose Us?</h2>
          <ul>
            <li>✔ Wide range of quality products</li>
            <li>✔ Affordable prices and exclusive offers</li>
            <li>✔ Secure payments and fast delivery</li>
            <li>✔ Dedicated customer support team</li>
          </ul>
        </div>

        <div className="section">
          <h2 className="subtitle">Our Values</h2>
          <p>
            At <span className="brand">Cartify</span>, we value trust,
            transparency, and customer satisfaction above all else. We aim to
            build long-term relationships by offering not just products, but an
            experience you can rely on.
          </p>
        </div>
      </div>
    </Root>
  );
}

const Root = styled.div`
  

  .about_img {
    background-image: url("/about.png");
    padding: 100px;
    background-size: cover;
    background-position: center;
    display: flex;
    justify-content: flex-end;
    background-blend-mode: darken;
  }
  .paragraph{
    padding-left: 20px;
    padding-right: 20px;
  }

  .about_imgdiv{
    display: flex;
    flex-direction: column;
    gap:30px;
  }

  .title {
    font-size: 60px;
    margin-bottom: 20px;
  }

  .intro {
    font-size: 1.1rem;
    margin-bottom: 40px;
    padding-left: 40px;
    padding-right: 40px;
  }

  .brand {
    font-weight: bold;
    color: #0f9cd5;
  }

  .section {
    margin-bottom: 30px;
    padding-left: 40px;
    padding-right: 40px;
  }

  .subtitle {
    font-size: 1.5rem;
    margin-bottom: 10px;
    color: #14526d;
  }

  p,
  li {
    font-size: 1rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 8px;
  }

  

  /* Responsive for mobile */
  @media (max-width: 768px) {
    .title {
      font-size: 2rem;
    }

    .intro {
      font-size: 1rem;
    }

    .subtitle {
      font-size: 1.3rem;
    }
  }
`;
