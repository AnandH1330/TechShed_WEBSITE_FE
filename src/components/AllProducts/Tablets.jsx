import React from "react";
import "./Products.css";

const tablets = [
    {
        id: 1,
        name: 'Sheer 10.2" Tablet With Wi-Fi, 32GB',
        price: 85,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250",
    },
    {
        id: 2,
        name: 'JP – Space Tablet 10.4" Wi-Fi 32GB',
        price: 70,
        oldPrice: 85,
        sale: true,
        image: "https://via.placeholder.com/250",
    },
    {
        id: 3,
        name: 'Pilates Go 10.5" Touch-Screen, 64GB',
        price: 85,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250",
    },
    {
        id: 4,
        name: 'Oye Tablet FD Plus – 10.3", 32GB',
        price: 70,
        oldPrice: 85,
        sale: true,
        image: "https://via.placeholder.com/250",
    },
];

const Tablets = () => {
    return (
        <div className="category-page">
            {/* Header */}
            <div className="products-header">
                <h2>Tablets</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>
            {/* Products */}
            <div className="product-grid">
                {tablets.map((item) => (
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

export default Tablets;
