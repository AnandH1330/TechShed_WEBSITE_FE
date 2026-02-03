import "./Brands.css";

const brands = [
  "ZODIAC",
  "ZORO",
  "PJK",
  "GXL",
  "HORIZON",
];

export default function Brands() {
  return (
    <section className="brands">
      <h2>Brands</h2>

      <div className="brands-box">
        {brands.map((brand, index) => (
          <div className="brand-item" key={index}>
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
}
