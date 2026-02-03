import React from "react";
import "./Products.css";

const dronesCameras = [
    {
        id: 1,
        name: "AeroX Pro Drone with 4K Camera",
        price: 320,
        oldPrice: 380,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "SkyView Mini Drone HD Camera",
        price: 150,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "Canonix DSLR Camera 24MP",
        price: 540,
        oldPrice: 620,
        sale: true,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "Action Pro 4K Sports Camera",
        price: 110,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250"
    }
];

const DronesCameras = () => {
    return (
        <div className="category-page">

            {/* Header */}
            <div className="products-header">
                <h2>Drones & Cameras</h2>
                <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
            </div>

            {/* Products */}
            <div className="product-grid">
                {dronesCameras.map((item) => (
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

export default DronesCameras;
