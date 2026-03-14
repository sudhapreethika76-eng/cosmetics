import React from "react";
import { Link } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/style/style.css";

import CardSwap, { Card } from './CardSwap';



import icon from '../assets/images/icon.jpg';


function About() {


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
     

  

    

        

{/* About Section */}

<div className="container mt-5">

  <h1 className="text-center mb-4">About GlowBeauty</h1>

  <p className="text-center">
    GlowBeauty is a modern cosmetic brand that offers high-quality beauty
    products designed to enhance your natural beauty. Our products are made
    using safe ingredients that nourish and protect your skin.
  </p>

</div>

{/* Mission Section */}

<div className="container mt-5">

  <div className="row">

    <div className="col-md-6">
      <h2>Our Mission</h2>
      <p>
        Our mission is to provide affordable and high-quality beauty products
        that help everyone feel confident and beautiful. We believe that
        skincare and makeup should be safe, effective, and accessible to all.
      </p>

      <p>
        We carefully select ingredients and test every product to ensure
        the best results for your skin.
      </p>
    </div>

    <div className="col-md-6">
      <img
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
        alt="cosmetics"
        className="img-fluid rounded"
      />
    </div>

  </div>

</div>

{/* Why Choose Us */}

<div className="container mt-5 mb-5 pb-5">

  <h2 className="text-center mb-5 mt-4">Why Choose GlowBeauty?</h2>
  <br></br>

  <div className="row justify-content-center mt-4">
    <div className="col-12 d-flex justify-content-center" style={{ height: '400px', position: 'relative' }}>
      <CardSwap
        width={450}
        height={350}
        cardDistance={50}
        verticalDistance={60}
        delay={4000}
        pauseOnHover={true}
        skewAmount={4}
      >
        <Card>
          <div className="p-4 flex flex-col justify-center items-center h-full">
            <h4 style={{ color: '#f289d1' }}>🌿 Natural Ingredients</h4>
            <p>
              Our products are made with skin-friendly ingredients that keep
              your skin healthy and glowing.
            </p>
          </div>
        </Card>

        <Card>
          <div className="p-4 flex flex-col justify-center items-center h-full">
            <h4 style={{ color: '#f289d1' }}>💄 Premium Quality</h4>
            <p>
              We provide high-quality cosmetics that last long and give
              professional results.
            </p>
          </div>
        </Card>

        <Card>
          <div className="p-4 flex flex-col justify-center items-center h-full">
            <h4 style={{ color: '#f289d1' }}>⭐ Trusted Brand</h4>
            <p>
              Thousands of customers trust GlowBeauty for their daily beauty routine.
            </p>
          </div>
        </Card>
      </CardSwap>
    </div>
  </div>

</div>


{/* Team Section */}

<div className="container mt-5">

  <h2 className="text-center mb-4 mt-4">Our Team</h2>

  <div className="row text-center">

    <div className="col-md-4">
      <img
        src="https://randomuser.me/api/portraits/women/44.jpg"
        className="rounded-circle mb-2"
        width="120"
      />
      <h5>Priya Sharma</h5>
      <p>Founder</p>
    </div>

    <div className="col-md-4">
      <img
        src="https://randomuser.me/api/portraits/women/68.jpg"
        className="rounded-circle mb-2"
        width="120"
      />
      <h5>Anjali Mehta</h5>
      <p>Product Designer</p>
    </div>

    <div className="col-md-4">
      <img
        src="https://randomuser.me/api/portraits/men/32.jpg"
        className="rounded-circle mb-2"
        width="120"
      />
      <h5>Rahul Verma</h5>
      <p>Marketing Manager</p>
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

export default About;