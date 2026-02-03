import "./PromoOffer2.css";

export default function PromoOffer2() {
    return (
        <section className="promo-offer2">

            {/* LEFT SIDE – TEXT */}
            <div className="promo-content2">
                <span className="badge-promo2">Today's Special</span>

                <h5>Best Arial View in Town</h5>
                <h1><span className="promo-p" >30%</span>OFF</h1>

                <p>
                    on professional camera drones
                </p>

                <small>Limited quantities.
                    See product detail pages for availability.

                </small>

                <button>Shop</button>
            </div>

            {/* RIGHT SIDE – IMAGE */}
            <div className="promo-right2">
                <div className="promo-image2"></div>

            </div>

        </section>
    );
}
