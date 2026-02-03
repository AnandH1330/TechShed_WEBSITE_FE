import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* Store Location */}
        <div className="footer-col">
          <h4>Store Location</h4>
          <p>500 Terry Francine Street</p>
          <p>San Francisco, CA 94158</p>
          <p>info@mysite.com</p>
          <p>123-456-7890</p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        {/* Shop */}
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li>Shop All</li>
            <li>Computers</li>
            <li>Tablets</li>
            <li>Drones & Cameras</li>
            <li>Audio</li>
            <li>Mobile</li>
            <li>TV & Home Cinema</li>
            <li>Wearable Tech</li>
            <li>Sale</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-col">
          <h4>Customer Support</h4>
          <ul>
            <li>Contact Us</li>
            <li>Help Center</li>
            <li>About Us</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Policy */}
        <div className="footer-col">
          <h4>Policy</h4>
          <ul>
            <li>Shipping & Returns</li>
            <li>Terms & Conditions</li>
            <li>Payment Methods</li>
            <li>FAQ</li>
          </ul>
        </div>
      </div>

      <hr />

      {/* Payments */}
      <div className="footer-payments">
        <p>We accept the following paying methods</p>
        <div className="payment-icons">
          <img src="/visa.png" alt="Visa" />
          <img src="/mastercard.png" alt="Mastercard" />
          <img src="/amex.png" alt="Amex" />
          <img src="/discover.png" alt="Discover" />
          <img src="/paypal.png" alt="Paypal" />
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © 2035 by TechShed. Powered and secured by Wix
      </div>
    </footer>
  );
}
