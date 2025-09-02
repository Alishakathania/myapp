import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

export default function Footer() {
    const navigate = useNavigate()
  return (
    <Root>
      <footer className="footer">
        <div className="footer_div1">
          <span className="footer_logo">
            <img src="logo_new.png" alt="logo" width="200px" height="80px" onClick={()=>navigate("/home")} />
          </span>
          <div className="footer_child">
            <h1 className="footer_heading">Cartify</h1>
            <p className="footer_heading">
              Shop smart, shop easy. The best platform for online shopping with
              trusted brands and products.
            </p>
          </div>

          <div className="footer_input">
            <input email="email" placeholder="Enter Your Email " />
            <button className="button">Submit</button>
          </div>
        </div>

        <div className="footer_div">
          <div className="footer_link_div">
            <h4 className="footer_heading">Shop Now</h4>
            <Link to="/man" className="footer_links">
              Men
            </Link>
            <Link to="/man" className="footer_links">
              Women
            </Link>
            <Link to="/man" className="footer_links">
              Kids
            </Link>
            <Link to="/man" className="footer_links">
              Fashion
            </Link>
          </div>

          <div className="footer_link_div">
            <h4 className="footer_heading">Quick Links</h4>
            <Link to="/" className="footer_links">
              Home
            </Link>
            <Link to="/products" className="footer_links">
              Shop
            </Link>
            <Link to="/about" className="footer_links">
              About Us
            </Link>
            <Link to="/contact" className="footer_links">
              Contact
            </Link>
          </div>

          <div className="footer_link_div">
            <h4 className="footer_heading">Customer Service</h4>
            <Link to="/faq" className="footer_links">
              FAQ
            </Link>
            <Link to="/returns" className="footer_links">
              Returns
            </Link>
            <Link to="/shipping" className="footer_links">
              Shipping
            </Link>
            <Link to="/privacy" className="footer_links">
              Privacy Policy
            </Link>
          </div>
        </div>

        <h4 className="footer_heading">Follow Us</h4>
        <div className="socials">
          <a href="https://facebook.com" className="social_icon">
            <FaFacebook />
          </a>
          <a href="https://instagram.com" className="social_icon">
            <FaInstagram />
          </a>
          <a href="https://twitter.com" className="social_icon">
            <FaTwitter />
          </a>
          <a href="https://linkedin.com" className="social_icon">
            <FaLinkedin />
          </a>
        </div>
        <div>
          <p className="footer_heading">© {new Date().getFullYear()} Cartify. All rights reserved.</p>
        </div>
      </footer>
    </Root>
  );
}

const Root = styled.div`
  .socials {
    display: flex;
    flex-direction: row;
    justify-content: center;
    gap: 20px;
  }

  .social_icon {
    color: #bbb9b5;
  }

  .footer {
    display: flex;
    flex-direction: column;
    gap: 20px;
    background: #212529;
    gap: 60px;
    flex-wrap: wrap;
  }

  .footer_div {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    gap: 50px;
        flex-wrap: wrap;
  }

  .footer_child {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .footer_link_div {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer_heading {
    color: white;
    display:flex;
    justify-content:center;
  }

  .footer_logo {
    width: 20%;
    padding: 10px;
  }

  .footer_links {
    color: #bbb9b5;
    text-decoration: none;
  }

  .footer_div1 {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding-top: 30px;
  }

  .button {
    padding: 8px;
    border: none;
    border-radius: 8px;
    height: 40px;
  }

  .footer_input {
    display: flex;
    gap: 20px;
    padding: 20px;
  }

  input {
    padding: 10px;
    height: 40px;
    border: none;
    border-radius: 5px;
  }

 
  @media (max-width: 480px) {
    .footer {
      gap: 40px;
      padding: 10px;
    }

    .footer_logo img {
      max-width: 120px;
       margin-left: 100px;
    }

    .footer_heading {
      display: none;
    }

    .footer_links {
      font-size: 12px;
    }

    /* .footer_input {
      flex-direction: column;
      align-items: center;
    } */

    /* input {
      width: 100%;
    } */

    .button {
      width: 100%;
    }
  }
`;
