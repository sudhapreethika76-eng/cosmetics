import React from "react";
import { Link } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/style/style.css";

import icon from "../assets/images/icon.jpg";






function Contact() {

  return (
    <>


              <nav
                      className="navbar navbar-expand-lg px-4 shadow-sm"
                      style={{ backgroundColor: '#f289d1'}}
                    >
                      <div className="container-fluid">
                        <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
                          <img
                            src={icon}
                            alt="logo"
                            className="img-fluid me-2"
                            style={{ width: '45px', height: '45px', borderRadius: '10px' }}
                          />
                      GLOWBEAUTY
                        </Link>
              
                        <button
                          className="navbar-toggler bg-white"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#mainNavbar"
                        >
                          <span className="navbar-toggler-icon"></span>
                        </button>
              
                        <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                          <ul className="navbar-nav">
                            <li className="nav-item mx-1">
                              <Link to="/" className="nav-link text-white">Home</Link>
                            </li>
                            <li className="nav-item mx-1">
                              <Link to="/products" className="nav-link text-white">Collections</Link>
                            </li>
              
              
                            
                            <li className="nav-item mx-1">
                              <Link to="/about" className="nav-link text-white">Info</Link>
                            </li>
              
              
                           
                            <li className="nav-item mx-1">
                              <Link to="/contact" className="nav-link text-white">Get in touch</Link>
                            </li>
                          
                        
                      
              
                    
              
                    {/* Search Bar */}
                      <li className="nav-item mx-2 mb-3 px-2">
                        <form className="d-flex" role="search">
                          <input
                            className="form-control"
                            type="search"
                            placeholder="Search..."
                            aria-label="Search"
                          />
                         
                        </form>
                      </li>
              
                      
                      {/* Login Button */}
                      <li className="nav-item mx-2">
                        <Link
                          to="/login"
                          className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                        >
                          Login
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </nav>
                    
              
                    
                    
                        
              
                  
             
    
<br></br>
     

  
          
              

      {/* Contact Section */}
      <div className="container mt-5">
        <h1 className="text-center mb-4">Contact Us</h1>

        <div className="row">

          {/* Contact Form */}
          <div className="col-md-6 mb-4">
            <form className="contact-form">
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input type="text" className="form-control" id="name" placeholder="Enter your name"/>
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input type="email" className="form-control" id="email" placeholder="Enter your email"/>
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea className="form-control" id="message" rows="5" placeholder="Type your message"></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="col-md-6 mb-4">
            <h4>Our Office</h4>
            <p>GlowBeauty Cosmetics Pvt Ltd</p>
            <p>12/72  barathi Street, Chennai, India</p>
            <p>Email: glowbeauty@.com</p>
            <p>Phone: +91 9842365882</p>

            <h4 className="mt-4">Working Hours</h4>
            <p>Monday - Friday: 9 AM - 6 PM</p>
            <p>Saturday: 10 AM - 4 PM</p>
            <p>Sunday: Closed</p>

            
            
          </div>

        </div>
      </div>

      
<footer className="footer">
      <div className="container">

        <div className="footer-top">
          <div className="footer-col">
            <h4>GlowBeauty</h4>
            <p>Premium cosmetics for glowing skin. Safe & natural ingredients.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Collections</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>Email: glowbeauty@.com</p>
            <p>Phone: +91 9842365882</p>
            <p>12/762 barathi street, Chennai, India</p>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 GlowBeauty Cosmetics. All rights reserved.</p>
        </div>

      </div>
    </footer>
  







        




</>

  );
}

export default Contact;