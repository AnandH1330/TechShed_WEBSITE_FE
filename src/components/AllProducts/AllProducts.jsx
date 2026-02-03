import React from "react";
import "./AllProducts.css";

const products = [
    {
        id: 1,
        name: 'Sheer 10.2" Tablet With Wi-Fi, 32GB',
        price: 85,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250x250"
    },
    {
        id: 2,
        name: 'JP – Space Tablet 10.4" Wi-Fi 32GB',
        price: 70,
        oldPrice: 85,
        sale: true,
        image: "https://via.placeholder.com/250x250"
    },
    {
        id: 3,
        name: 'Pilates Go 10.5" Touch-Screen, 64GB',
        price: 85,
        oldPrice: null,
        sale: false,
        image: "https://via.placeholder.com/250x250"
    },
    {
        id: 4,
        name: 'Oye Tablet FD Plus – 10.3", 32GB',
        price: 70,
        oldPrice: 85,
        sale: true,
        image: "https://via.placeholder.com/250x250"
    },
    {
        id: 5,
        name: 'Sheer Pro 7.9-Inch Mini Tablet',
        price: 70,
        oldPrice: 85,
        sale: true,
        image: "https://via.placeholder.com/250x250"
    }
];

const AllProducts = () => {
    return (
        <div className="shop-page">

            {/* Top Categories */}
            {/* <div className="top-categories">
                <span className="active">Shop All</span>
                <span>Computers</span>
                <span>Tablets</span>
                <span>Drones & Cameras</span>
                <span>Audio</span>
                <span>Mobile</span>
                <span>TV & Home Cinema</span>
                <span>Wearable Tech</span>
                <span className="sale">Sale</span>
            </div> */}

            <div className="shop-content">

                {/* Sidebar */}
                <aside className="sidebar">
                    <h4>Browse by</h4>
                    <ul>
                        <li className="active">All Products</li>
                        <li>Best Sellers</li>
                        <li>Computers</li>
                        <li>Drones & Cameras</li>
                        <li>Headphones</li>
                        <li>Mobile</li>
                        <li>Sale</li>
                        <li>Tablets</li>
                        <li>TV & Home Cinema</li>
                        <li>Wearable Tech</li>
                    </ul>

                    <h4>Filter by</h4>
                    <div className="price-filter">
                        <span>$70</span>
                        <input type="range" min="70" max="85" />
                        <span>$85</span>
                    </div>
                </aside>

                {/* Products */}
                <section className="products">
                    <div className="products-header">
                        <span>64 products</span>
                        <select>
                            <option>Recommended</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>

                    <div className="product-grid">
                        {products.map((item) => (
                            <div className="product-card" key={item.id}>
                                {item.sale && <span className="sale-badge">SALE</span>}
                                <img src={item.image} alt={item.name} />
                                <h5>{item.name}</h5>
                                <div className="price">
                                    {item.oldPrice && (
                                        <span className="old-price">${item.oldPrice}.00</span>
                                    )}
                                    <span className="new-price">${item.price}.00</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default AllProducts;
