import "./BestSellers.css";
import React from "react";
import iptImg from "../assets/bestsellerimg/ip13.jpeg";
import tv1 from "../assets/bestsellerimg/55_ LG OLED TV -.jpeg";
import airpods from "../assets/bestsellerimg/Apple AirPods Pro.jpeg";
import tv2 from "../assets/bestsellerimg/LG 75 Inch 4K.jpeg";
import w1 from "../assets/bestsellerimg/Apple WATCH.jpeg";
import ip from "../assets/bestsellerimg/Apple iPad Pro.jpeg";

const products = [
  {
    id: 1,
    name: 'Apple iPhone 13 Pro Max',
    image: iptImg,
    price: 117000,
    oldPrice: 120000,
    sale: true,
  },
  {
    id: 2,
    name: 'LG 55" Class OLED 4K UHD Smart TV',
    image: tv1,
    price: 180000,
    oldPrice: 200000,
    sale: true,
  },
  {
    id: 3,
    name: 'Apple AirPods Pro',
    image: airpods,
    price: 20000,
    oldPrice: 25000,
    sale: true,
  },
  {
    id: 4,
    name: 'LG 75" Class 4K UHD Smart TV',
    image: tv2,
    price: 170000,
    oldPrice: 200000,
    sale: true,
  },
  {
    id: 5,
    name: 'Apple Watch Series 7',
    image: w1,
    price: 12000,
    oldPrice: 40000,
    sale: true,
  },
  {
    id: 6,
    name: 'Apple iPad Pro',
    image: ip,
    price: 129000,
    oldPrice: 150000,
    sale: true,
  },
];

export default function BestSellers() {
  return (
    <section className="best">
      <h2>Best Sellers</h2>

      <div className="best-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            {item.sale && <span className="sale">SALE</span>}

            <img src={item.image} alt={item.name} />

            <p className="product-name">{item.name}</p>

            <div className="price">
              {item.oldPrice && (
                <span className="old">${item.oldPrice}.00</span>
              )}
              <span className="new">${item.price}.00</span>
            </div>
          </div>
        ))}
      </div>

      <button className="view-all">View All</button>
    </section>
  );
}
