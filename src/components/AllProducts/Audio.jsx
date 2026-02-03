import React from "react";
import "./Products.css";

const audioProducts = [
    {
        id: 1,
        name: "BassBoost Wireless Headphones",
        price: 120,
        oldPrice: 150,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "SoundMax Bluetooth Speaker",
        price: 85,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "NoiseCancel Pro Earbuds",
        price: 95,
        oldPrice: 120,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "Studio Wired Headphones",
        price: 70,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    }
];

const Audio = () => {
    return (
        <div className="category-page">

            {/* Header */}
            <div className="products-header">
                <h2>Audio</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>

            {/* Products Grid */}
            <div className="product-grid">
                {audioProducts.map((item) => (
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

export default Audio;
