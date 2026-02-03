import "./PromoBanners.css";
import phoneImg from "../assets/IPhone.jpeg";
import headphoneImg from "../assets/head1.jpeg";

export default function PromoBanners() {
  return (
    <div className="promo-container">

      {/* Left Banner */}
      <div className="promo-card red">
        <div className="promo-text">
          <span className="small-title">Holiday Deals</span>
          <h2>
            Up to <br />
            <span>30% off</span>
          </h2>
          <p>Selected Smartphone Brands</p>
          <button>Shop</button>
        </div>
        <img src={phoneImg} alt="Phone" />
      </div>

      {/* Right Banner */}
      <div className="promo-card purple">
        <div className="promo-text">
          <span className="small-title">Just In</span>
          <h2>
            Take Your <br /> Sound <br /> Anywhere
          </h2>
          <p>Top Headphone Brands</p>
          <button>Shop</button>
        </div>
        <img src={headphoneImg} alt="Headphone" />
      </div>

    </div>
  );
}
