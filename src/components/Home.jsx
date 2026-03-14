import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';


import image1 from '../assets/images/image1.avif';
import image2 from '../assets/images/image2.jpg';
import image3 from '../assets/images/image3.avif';




function Home() {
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
     
<section
        
      >
        <div className="container">
          <h3 style={{ fontSize: "3rem", fontFamily: "'Palatino Linotype', serif" }}>Discover Your Natural Beauty</h3>
        <p style={{ fontSize: "1.3rem", margin: "20px 0" }}>Premium cosmetics for glowing skin</p>
          
          <Link
      to="/products"
      className="btn btn-info btn-lg rounded-pill px-4 mt-3"
      style={{ fontWeight: 'bold' }}
    >
Shop Now
    </Link>
        </div>
      </section>
  


 {/* Categories */}
      <section className="categories">
        <h2 className="mt-4">Shop By Category</h2>

        <div className="category-container">

          <div className="category">
            <h3>Skincare</h3>
            <p>Face creams, serums and moisturizers</p>
          </div>

          <div className="category">
            <h3>Makeup</h3>
            <p>Lipstick, foundation, compact and more</p>
          </div>

          <div className="category">
            <h3>Hair Care</h3>
            <p>Shampoo, conditioner and hair oil</p>
          </div>

        </div>
      </section>



      
      {/* Featured Products */}
      <section className="products">
        <h2 className="mt-4">Featured Products</h2>

        <div className="product-container">

          <div className="card">
            <img src={image1} alt="lipstick"/>
            <h3>Lipstick</h3>
            <p>₹499</p>
          </div>

          <div className="card">
            <img src={image2} alt="foundation"/>
            <h3>Foundation</h3>
            <p>₹799</p>
          </div>

          <div className="card">
            <img src={image3} alt="cream"/>
            <h3>Face Cream</h3>
            <p>₹599</p>
          </div>

        </div>
      </section>

    
 

{/* Beauty Tips */}
      <section className="tips">
        <h2>Beauty Tips</h2>
        <p>
          Healthy skin starts with proper skincare. Always cleanse your face,
          moisturize daily and apply sunscreen before stepping out.
        </p>
      </section>
    
  
      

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

export default Home;
