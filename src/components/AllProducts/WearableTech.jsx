import React from "react";
import "./Products.css";

const wearableProducts = [
    {
        id: 1,
        name: "FitPulse Smart Watch",
        price: 199,
        oldPrice: 249,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "HealthBand Pro",
        price: 99,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "Vision AR Smart Glasses",
        price: 499,
        oldPrice: 599,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "SportX Fitness Tracker",
        price: 79,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    }
];

const WearableTech = () => {
    return (
        <div className="category-page">

            <div className="products-header">
                <h2>Wearable Tech</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>

            <div className="product-grid">
                {wearableProducts.map((item) => (
                    <div className="product-card" key={item.id}>
                        {item.sale && <span className="sale-badge">SALE</span>}
                        <img src={item.image} alt={item.name} />
                        <h4>{item.name}</h4>
                        <div className="price">
                            {item.oldPrice && (
                                <span className="old-price">${item.oldPrice}.00</span>
                            )}
                            <span className="new-price">${item.price}.00</span>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default WearableTech;
