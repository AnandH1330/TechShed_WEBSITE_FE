import React from "react";
import "./Contact.css";

const Contact = () => {
    return (
        <div className="contact-page">


            {/* Contact Content */}
            <section className="contact-content">

                {/* Left Side Info */}
                <div className="contact-info">
                    <div className="info-block">
                        <h3>Opening Hours</h3>
                        <p>Mon - Fri: 8am - 8pm</p>
                        <p>Saturday: 9am - 7pm</p>
                        <p>Sunday: 9am - 8pm</p>
                    </div>

                    <div className="info-block">
                        <h3>Store Location</h3>
                        <p>500 Terry Francine Street</p>
                        <p>San Francisco, CA 94158</p>
                        <p>info@mysite.com</p>
                        <p>123-456-7890</p>
                    </div>
                </div>

                {/* Right Side Form */}
                <div className="contact-form">
                    <h3>We’re here to help!</h3>
                    <p>
                        Fill out the form with any query on your mind and we'll get back
                        to you as soon as possible
                    </p>

                    <div className="row">
                        <input type="text" placeholder="First Name *" />
                        <input type="text" placeholder="Last Name *" />
                    </div>

                    <div className="row">
                        <input type="email" placeholder="Email *" />
                        <input type="text" placeholder="Subject" />
                    </div>

                    <textarea placeholder="Leave us a message..."></textarea>

                    <button className="submit-btn">Submit</button>
                </div>

            </section>


            {/* Newsletter Section */}
            <section className="newsletter">
                <h2>Newsletter</h2>
                <p>
                    Sign up to receive updates on new arrivals and special offers
                </p>

                <div className="newsletter-form">
                    <input type="email" placeholder="Email *" />
                    <button>Subscribe</button>
                </div>

                <label className="checkbox">
                    <input type="checkbox" />
                    Yes, subscribe me to your newsletter. *
                </label>
            </section>

        </div>
    );
};

export default Contact;
