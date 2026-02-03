import React from "react";
import "./Products.css";

const mobileProducts = [
    {
        id: 1,
        name: "Nova X Smartphone 128GB",
        price: 699,
        oldPrice: 799,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "PixelMax Pro 5G 256GB",
        price: 899,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "Galaxy Lite 5G 128GB",
        price: 599,
        oldPrice: 699,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "iOne Mini 64GB",
        price: 499,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    }
];

const Mobile = () => {
    return (
        <div className="category-page">

            {/* Header */}
            <div className="products-header">
                <h2>Mobile</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>

            {/* Products Grid */}
            <div className="product-grid">
                {mobileProducts.map((item) => (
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

export default Mobile;
