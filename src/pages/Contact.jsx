import React from "react";
import styled from "styled-components";

export default function Contact() {
  return (
    <Root>
      <div className="parent_contact">
        <div className="main_div">
          <h1>Contact Us</h1>
        </div>
        <div>
          <p>
            Have any questions or need help? Get in touch with us and we’ll
            respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="contact_wrapper">
        <div className="form_section">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="info_section">
          <h3>Our Information</h3>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Email:</strong> support@cartify.com
          </p>
          <p>
            <strong>Address:</strong> 123 Market Street, New Delhi, India
          </p>
        </div>
      </div>
    </Root>
  );
}

const Root = styled.div`
  .parent_contact {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .main_div {
    background-image: url("/bg.jpg");
    background-size: cover;
    padding: 100px;
    background-position: center;
    background-color: rgba(0, 0, 0, 0.5);
    background-repeat: no-repeat;
    background-blend-mode: darken;
  }

  h1 {
    font-size: 2rem;
    margin-bottom: 10px;
    text-align: center;
    position: relative;
    z-index: 2;
    color: #fff;
  }

  p {
    text-align: center;
    margin-bottom: 30px;
  }

  .contact_wrapper {
    display: flex;
    gap: 40px;
    justify-content: space-between;
    align-items: flex-start;
    padding-bottom: 40px;
    padding-left: 50px;
    padding-right: 50px;
  }

  /* Form Section */
  .form_section {
    flex: 1;
  }

  .form_section form {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .form_section input,
  .form_section textarea {
    padding: 10px 12px;
    border: 1px solid;
    border-radius: 6px;
    font-size: 1rem;
    outline: none;
  }

  .form_section button {
    padding: 10px;
    background: #14526d;
    color: #fff;
    font-size: 1rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }

  .form_section button:hover {
    background: #14526d;
  }

  .info_section {
    flex: 1;
    padding: 10px;
  }

  .info_section h3 {
    margin-bottom: 15px;
  }

  .info_section p {
    text-align: left;
    margin-bottom: 8px;
  }

  /* Responsive */
  @media (max-width: 768px) {
    .contact_wrapper {
      flex-direction: column;
      gap: 30px;
    }

    .info_section {
      padding: 0;
    }
  }

  /* mobile responsive */
  @media (max-width: 480px) {
    h1 {
      font-size: 25px;
    }

    .contact_wrapper {
      padding: 15px;
      display: flex;
      align-items: center;
      text-align: center;
    }

    .form_section input,
    .form_section textarea {
      font-size: 0.9rem;
    }

    .form_section button {
      font-size: 0.9rem;
    }


.form_section form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 300px;
  }

  }
`;
