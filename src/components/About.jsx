import React from "react";
import "./About.css";
import aboutImg from "../assets/Aboutimg.jpeg";

const About = () => {
    return (
        <>
            {/* ABOUT SECTION */}
            <section className="about">
                <h1 className="about-title">About TechShed</h1>
                <hr className="about-divider" />

                <div className="about-content">
                    <div className="about-image">
                        <img src={aboutImg} alt="Tech Store" />
                    </div>

                    <div className="about-text">
                        <p>
                            I'm a paragraph. Click here to add your own text and edit me.
                            It’s easy. Just click “Edit Text” or double click me to add
                            your own content and make changes to the font.
                        </p>

                        <p>
                            This is a great space to write a long text about your company
                            and your services. Talk about your team, your vision, and
                            what makes you different from competitors.
                        </p>
                    </div>
                </div>
            </section>

            {/* CAREERS SECTION */}
            <section className="careers">
                <h2 className="careers-title">Careers</h2>
                <p className="careers-subtitle">
                    Check out our job postings & opportunities waiting for you
                </p>

                <form className="careers-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>First Name *</label>
                            <input type="text" required />
                        </div>

                        <div className="form-group">
                            <label>Last Name *</label>
                            <input type="text" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Email *</label>
                            <input type="email" required />
                        </div>

                        <div className="form-group">
                            <label>Phone</label>
                            <input type="tel" />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Position You Apply for</label>
                            <select>
                                <option value="">Select position</option>
                                <option>Frontend Developer</option>
                                <option>Backend Developer</option>
                                <option>UI/UX Designer</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Available Start Date *</label>
                            <input type="date" required />
                        </div>
                    </div>

                    <div className="form-row single">
                        <div className="form-group">
                            <label>Link to Resume</label>
                            <input type="url" />
                        </div>

                        <button type="submit" className="submit-btn">
                            Submit
                        </button>
                    </div>
                </form>
            </section>
        </>
    );
};

export default About;
