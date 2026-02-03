
import "./Hero.css";
import watchImg from "../assets/watch.jpeg";
import phoneImg from "../assets/phone.jpeg";
import laptopimg from "../assets/laptop.jpeg";

import { useEffect, useState } from "react";
export default function Hero() {
  const images = [watchImg, phoneImg, laptopimg];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${images[currentIndex]})` }}
    >
      <div className="hero-overlay">
        <div className="hero-text">
          <span className="badge-hero">Best Prices</span>
          <h1>
            Incredible Prices <br />
            on All Your <br />
            Favorite Items
          </h1>
          <p>Get more for less on selected brands</p>
          <button>Shop Now</button>
        </div>
      </div>
    </section>
  );
}
