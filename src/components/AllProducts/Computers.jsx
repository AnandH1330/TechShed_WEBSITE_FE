import React from "react";
import "./Products.css";

const computers = [
    {
        id: 1,
        name: "Gaming Laptop Pro 15",
        price: 1200,
        oldPrice: 1400,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "Office Desktop PC",
        price: 800,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "UltraBook Slim 13",
        price: 999,
        oldPrice: 1100,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "All-in-One Computer",
        price: 1050,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    }
];

const Computers = () => {
    return (
        <div className="category-page">

            {/* Header */}
            <div className="products-header">
                <h2>Computers</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>

            {/* Products */}
            <div className="product-grid">
                {computers.map((item) => (
                    <div className="product-card" key={item.id}>
                        {item.sale && <span className="sale-badge">SALE</span>}

                        <img src={item.image} alt={item.name} />

                        <h4>{item.name}</h4>

                        <div className="price">
                            {item.oldPrice && (
                                <span className="old-price">${item.oldPrice}</span>
                            )}
                            <span className="new-price">${item.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Computers;
