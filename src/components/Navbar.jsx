import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faUser,
  faHeart,
  faShoppingCart
} from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <>
      {/* Top Offer Bar */}
      <div className="top-bar">
        <span>📦 Free Shipping for orders over $50</span>
        <div className="top-links">
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/helpcenter">Help Center</a>
          <a href="/contact">Call Us 123-456-7890</a>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <h2 className="logo" onClick={() => navigate("/")}>
          TechShed
        </h2>

        <div className="header-icons">
          <span>
            <FontAwesomeIcon icon={faSearch} />
          </span>

          <span onClick={() => navigate("/login")}>
            <FontAwesomeIcon icon={faUser} /> Log In
          </span>

          <span>
            <FontAwesomeIcon icon={faHeart} />
          </span>

          <span className="cart">
            <FontAwesomeIcon icon={faShoppingCart} />
            <small>0</small>
          </span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="navbar">
        <ul className="nav-links">
          <li onClick={() => navigate("/allproducts")}>Shop All</li>
          <li onClick={() => navigate("/computers")}>Computers</li>
          <li onClick={() => navigate("/tablets")}>Tablets</li>
          <li onClick={() => navigate("/drones-cameras")}>Drones & Cameras</li>
          <li onClick={() => navigate("/audio")}>Audio</li>
          <li onClick={() => navigate("/mobile")}>Mobile</li>
          <li onClick={() => navigate("/tv-home-cinema")}>
            TV & Home Cinema
          </li>
          <li onClick={() => navigate("/wearable-tech")}>
            Wearable Tech
          </li>
        </ul>
      </nav>
    </>
  );
}
