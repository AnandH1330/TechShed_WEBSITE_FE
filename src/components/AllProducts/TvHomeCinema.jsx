import React from "react";
import "./Products.css";

const tvProducts = [
    {
        id: 1,
        name: 'UltraView 55" 4K Smart TV',
        price: 999,
        oldPrice: 1199,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: 'CinemaSound 5.1 Home Theatre',
        price: 650,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: 'VisionPlus 65" OLED TV',
        price: 1499,
        oldPrice: 1699,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "SoundBar Pro with Subwoofer",
        price: 399,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    }
];

const TvHomeCinema = () => {
    return (
        <div className="category-page">

            <div className="products-header">
                <h2>TV & Home Cinema</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>

            <div className="product-grid">
                {tvProducts.map((item) => (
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

export default TvHomeCinema;
