import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import icon from '../assets/images/icon.jpg';


import image1 from '../assets/images/p1.jpg';
import image2 from '../assets/images/p2.avif';
import image3 from '../assets/images/p3.jpg';

import image4 from '../assets/images/p4.avif';
import image5 from '../assets/images/p5.avif';
import image6 from '../assets/images/p6.jpg';

function Products() {


const products = [
    {
      id: 1,
      name: "Matte Lipstick",
      price: "₹499",
      image:image1
    },
    {
      id: 2,
      name: "Liquid Foundation",
      price: "₹799",
      image:image2
    },
    {
      id: 3,
      name: "Face Cream",
      price: "₹599",
      image:image3
    },
    {
      id: 4,
      name: "Compact Powder",
      price: "₹399",
      image:image4
    },
    {
      id: 5,
      name: "Eyeliner",
      price: "₹299",
      image:image5
    },
    {
      id: 6,
      name: "Perfume",
      price: "₹999",
      image:image6
    }
  ];

  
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
           
      
     

  

    <div className="products-page">

      <h1>Our Cosmetic Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name}/>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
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

export default Products;
