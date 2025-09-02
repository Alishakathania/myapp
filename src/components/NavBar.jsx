import { useState } from "react";
import styled from "styled-components";
import { Link,  useNavigate } from "react-router-dom";
import { BsCart4 } from "react-icons/bs";
import { FcLike } from "react-icons/fc";
import { FaRegUserCircle } from "react-icons/fa";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();


  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out.");
    navigate("/");
  };

  return (
    <Root>
      <header className="header">
        <div className="logo_div">
          <img
            src="/logo_new.png"
            alt="logo"
            className="logo"
            onClick={() => navigate("/home")}
          />
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <div className={`links ${menuOpen ? "active" : ""}`}>
          <Link to="/home" className="link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <div
            className="dropdown"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <Link className="link" onClick={() => setOpen(!open)}>
              Shop ▾
            </Link>
            {open && (
              <div className="dropdownMenu">
                <Link
                  to="/man"
                  className="dropdownLink"
                  onClick={() => setMenuOpen(false)}
                >
                  Men
                </Link>
                <hr />
                <Link
                  to="/women"
                  className="dropdownLink"
                  onClick={() => setMenuOpen(false)}
                >
                  Women
                </Link>
                <hr />
                <Link
                  to="/kid"
                  className="dropdownLink"
                  onClick={() => setMenuOpen(false)}
                >
                  Kid
                </Link>
              </div>
            )}
          </div>
          <Link to="/about" className="link" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link
            to="/service"
            className="link"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/contact"
            className="link"
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
        <div className="cart_icon">
         <div className="icon_title">
          <div>
           <Link to="/wish" className="link" onClick={() => setMenuOpen(false)}>
            WishList
          </Link>
         </div>
          <div><FcLike size={20} onClick={() => navigate("/wish")} /></div>
         </div>

          <div className="icon_title">
           <div>
             <Link to="/cart" className="link" onClick={() => setMenuOpen(false)}>
            Cart
          </Link>
           </div>
          <div>
            <BsCart4 size={20} color="white" onClick={() => navigate("/cart")}/>
          </div>
          </div>

         <div className="icon_title">
          <div>
             {loggedInUser ? (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="button"
            >
              Log out
            </button>
          ) : (
            <Link to="/" className="link" onClick={() => setMenuOpen(false)}>
              Log In
            </Link>
          )}
          </div>
         <div>
           <FaRegUserCircle size={20} color="white" onClick={() => navigate("/")} />
         </div>
         </div>
        </div>
      </header>
    </Root>
  );
}

const Root = styled.div`
  .header {
    background-color: #293240;
    padding: 12px 20px;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 70px;
    z-index: 90;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo_div {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .logo {
    width: 150px;
    cursor: pointer;
  }

  .links {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .link {
    color: white;
    text-decoration: none;
  }

  .cart_icon {
    display: flex;
    flex-direction: row;
    gap: 20px;
    align-items: center;
  }

  .icon_title{
    display: flex;
    gap: 6px;
    align-items: center;
}
  

  .link:hover {
    color: #0f9cd5;
    border-bottom: 2px solid #0f9cd5;
    padding-bottom: 2px;
  }

  .button {
    padding: 8px 12px;
    border-radius: 4px;
    border: none;
    cursor: pointer;
  }

  .button:hover {
    color: #fff;
    background: #14526d;
  }

  .dropdown {
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .dropdownMenu {
    position: absolute;
    top: 100%;
    background: #293240;
    border-radius: 5px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;
    min-width: 120px;
    z-index: 100;
  }

  .dropdownLink {
    padding: 10px;
    color: #fff;
    text-decoration: none;
    font-size: 16px;
  }

  .dropdownLink:hover {
    color: skyblue;
  }

  .hamburger {
    font-size: 26px;
    color: white;
    cursor: pointer;
    display: none;
  }

  @media (max-width: 768px) {
    .hamburger {
      display: block;
    }

    .links {
      position: absolute;
      top: 70px;
      right: 0;
      background: #293240;
      flex-direction: column;
      align-items: flex-start;
      width: 200px;
      padding: 15px;
      gap: 15px;
      display: none;
    }

    .links.active {
      display: flex;
    }

    .dropdownMenu {
      position: relative;
      top: 0;
      box-shadow: none;
      background: none;
    }

    .dropdownLink {
      font-size: 14px;
      padding: 8px 0;
    }
  }

  @media (max-width: 480px) {
    .logo {
      width: 120px;
    }

    .links {
      width: 100%;
      padding: 10px;
    }
  }
`;
