import "./PromoOffer.css";

export default function PromoOffer() {
  return (
    <section className="promo-offer">

      {/* LEFT SIDE */}
      <div className="promo-left">
        <div className="promo-image"></div>

        <div className="badge11">
          Best <br /> Price
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="promo-content">
        <h5>Save up to</h5>
        <h1>$150</h1>

        <p>
          on selected laptop <br />
          & tablets brands
        </p>

        <small>Terms and conditions apply</small>

        <button>Shop</button>
      </div>

    </section>
  );
}
