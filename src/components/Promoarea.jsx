import { FiTruck, FiBox, FiPercent, FiClock } from "react-icons/fi";
import "./Promoarea.css";

export default function PromoArea() {
  return (
    <section className="promo">
      <div className="promo-item">
        <FiTruck className="promo-icon" />
        <p>Curb-side<br />pickup</p>
      </div>

      <div className="promo-item">
        <FiBox className="promo-icon" />
        <p>Free shipping on<br />orders over $50</p>
      </div>

      <div className="promo-item">
        <FiPercent className="promo-icon" />
        <p>Low prices<br />guaranteed</p>
      </div>

      <div className="promo-item">
        <FiClock className="promo-icon" />
        <p>Available to<br />you 24/7</p>
      </div>
    </section>
  );
}
