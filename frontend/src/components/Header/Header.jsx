import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import IonIcon from '../IonIcon';
import { CartContext } from '../../context/CartContext';

const Header = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <header>
      <div className="header-top">
        <div className="container">
          <ul className="header-social-container">
            <li><a href="#" className="social-link"><IonIcon name="logo-facebook" /></a></li>
            <li><a href="#" className="social-link"><IonIcon name="logo-twitter" /></a></li>
            <li><a href="#" className="social-link"><IonIcon name="logo-instagram" /></a></li>
            <li><a href="#" className="social-link"><IonIcon name="logo-linkedin" /></a></li>
          </ul>
          <div className="header-alert-news">
            <p><b>Free Shipping</b> This Week Order Over - ₹55</p>
          </div>
          <div className="header-top-actions">
            <select name="currency" defaultValue="usd">
              <option value="usd">INR ₹</option>
              <option value="eur">EUR &euro;</option>
            </select>
            <select name="language" defaultValue="en-US">
              <option value="en-US">English</option>
              <option value="es-ES">Espa&ntilde;ol</option>
              <option value="fr">Fran&ccedil;ais</option>
            </select>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <a href="#" className="header-logo">
            <img src="/images/logo/logo.svg" alt="Anon's logo" width="120" height="36" />
          </a>
          <div className="header-search-container">
            <input type="search" name="search" className="search-field" placeholder="Enter your product name..." />
            <button className="search-btn"><IonIcon name="search-outline" /></button>
          </div>
          <div className="header-user-actions">
            <button className="action-btn"><IonIcon name="person-outline" /></button>
            <button className="action-btn"><IonIcon name="heart-outline" /><span className="count">0</span></button>
            <Link to="/cart" className="action-btn">
              <IonIcon name="bag-handle-outline" />
              <span className="count">{cartCount}</span>
            </Link>
          </div>
        </div>
      </div>

      <nav className="desktop-navigation-menu">
        <div className="container">
          <ul className="desktop-menu-category-list">
            <li className="menu-category"><Link to="/" className="menu-title">Home</Link></li>
            <li className="menu-category"><a href="#" className="menu-title">Categories</a></li>
            <li className="menu-category"><Link to="/category/Men's" className="menu-title">Men's</Link></li>
            <li className="menu-category"><Link to="/category/Women's" className="menu-title">Women's</Link></li>
            <li className="menu-category"><Link to="/category/Jewelry" className="menu-title">Jewelry</Link></li>
            <li className="menu-category"><Link to="/category/Perfume" className="menu-title">Perfume</Link></li>
            <li className="menu-category"><a href="#" className="menu-title">Blog</a></li>
            <li className="menu-category"><a href="#" className="menu-title">Hot Offers</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
