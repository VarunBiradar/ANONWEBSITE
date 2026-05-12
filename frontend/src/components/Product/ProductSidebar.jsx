import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import IonIcon from '../IonIcon';

const ProductSidebar = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  return (
    <div className="sidebar has-scrollbar" data-mobile-menu>

      <div className="sidebar-category">

        <div className="sidebar-top">
          <h2 className="sidebar-title">Category</h2>
          <button className="sidebar-close-btn" data-mobile-menu-close-btn>
            <IonIcon name="close-outline" />
          </button>
        </div>

        <ul className="sidebar-menu-category-list">

          <li className="sidebar-menu-category">
            <button className={`sidebar-accordion-menu ${activeAccordion === 1 ? 'active' : ''}`} onClick={() => toggleAccordion(1)}>
              <div className="menu-title-flex">
                <img src="/images/icons/dress.svg" alt="clothes" width="20" height="20" className="menu-title-img" />
                <p className="menu-title">Clothes</p>
              </div>
              <div>
                <IonIcon name="add-outline" className="add-icon" />
                <IonIcon name="remove-outline" className="remove-icon" />
              </div>
            </button>
            <ul className={`sidebar-submenu-category-list ${activeAccordion === 1 ? 'active' : ''}`} data-accordion>
              <li className="sidebar-submenu-category">
                <Link to="/category/all?subcategory=Shirt" className="sidebar-submenu-title">
                  <p className="product-name">Shirt</p>
                  <data value="300" className="stock" title="Available Stock">300</data>
                </Link>
              </li>
              <li className="sidebar-submenu-category">
                <Link to="/category/all?subcategory=shorts & jeans" className="sidebar-submenu-title">
                  <p className="product-name">shorts & jeans</p>
                  <data value="60" className="stock" title="Available Stock">60</data>
                </Link>
              </li>
              <li className="sidebar-submenu-category">
                <Link to="/category/all?subcategory=jacket" className="sidebar-submenu-title">
                  <p className="product-name">jacket</p>
                  <data value="50" className="stock" title="Available Stock">50</data>
                </Link>
              </li>
            </ul>
          </li>

          <li className="sidebar-menu-category">
            <button className={`sidebar-accordion-menu ${activeAccordion === 2 ? 'active' : ''}`} onClick={() => toggleAccordion(2)}>
              <div className="menu-title-flex">
                <img src="/images/icons/shoes.svg" alt="footwear" className="menu-title-img" width="20" height="20" />
                <p className="menu-title">Footwear</p>
              </div>
              <div>
                <IonIcon name="add-outline" className="add-icon" />
                <IonIcon name="remove-outline" className="remove-icon" />
              </div>
            </button>
            <ul className={`sidebar-submenu-category-list ${activeAccordion === 2 ? 'active' : ''}`} data-accordion>
              <li className="sidebar-submenu-category">
                <Link to="/category/Footwear?subcategory=Sports" className="sidebar-submenu-title">
                  <p className="product-name">Sports</p>
                  <data value="45" className="stock" title="Available Stock">45</data>
                </Link>
              </li>
              <li className="sidebar-submenu-category">
                <Link to="/category/Footwear?subcategory=Formal" className="sidebar-submenu-title">
                  <p className="product-name">Formal</p>
                  <data value="75" className="stock" title="Available Stock">75</data>
                </Link>
              </li>
            </ul>
          </li>
          
          <li className="sidebar-menu-category">
            <button className={`sidebar-accordion-menu ${activeAccordion === 3 ? 'active' : ''}`} onClick={() => toggleAccordion(3)}>
              <div className="menu-title-flex">
                <img src="/images/icons/jewelry.svg" alt="jewelry" className="menu-title-img" width="20" height="20" />
                <p className="menu-title">Jewelry</p>
              </div>
              <div>
                <IonIcon name="add-outline" className="add-icon" />
                <IonIcon name="remove-outline" className="remove-icon" />
              </div>
            </button>
            <ul className={`sidebar-submenu-category-list ${activeAccordion === 3 ? 'active' : ''}`} data-accordion>
              <li className="sidebar-submenu-category">
                <Link to="/category/Jewelry?subcategory=Earrings" className="sidebar-submenu-title">
                  <p className="product-name">Earrings</p>
                  <data value="46" className="stock" title="Available Stock">46</data>
                </Link>
              </li>
              <li className="sidebar-submenu-category">
                <Link to="/category/Jewelry?subcategory=Rings" className="sidebar-submenu-title">
                  <p className="product-name">Rings</p>
                  <data value="25" className="stock" title="Available Stock">25</data>
                </Link>
              </li>
            </ul>
          </li>

          <li className="sidebar-menu-category">
            <button className={`sidebar-accordion-menu ${activeAccordion === 4 ? 'active' : ''}`} onClick={() => toggleAccordion(4)}>
              <div className="menu-title-flex">
                <img src="/images/icons/perfume.svg" alt="perfume" className="menu-title-img" width="20" height="20" />
                <p className="menu-title">Perfume</p>
              </div>
              <div>
                <IonIcon name="add-outline" className="add-icon" />
                <IonIcon name="remove-outline" className="remove-icon" />
              </div>
            </button>
            <ul className={`sidebar-submenu-category-list ${activeAccordion === 4 ? 'active' : ''}`} data-accordion>
              <li className="sidebar-submenu-category">
                <Link to="/category/Perfume?subcategory=Perfume" className="sidebar-submenu-title">
                  <p className="product-name">Clothes Perfume</p>
                  <data value="12" className="stock" title="Available Stock">12</data>
                </Link>
              </li>
            </ul>
          </li>

        </ul>
      </div>

      <div className="product-showcase">
        <h3 className="showcase-heading">best sellers</h3>
        <div className="showcase-wrapper">
          <div className="showcase-container">
            <div className="showcase">
              <Link to="/product/1" className="showcase-img-box">
                <img src="/images/products/1.jpg" alt="baby fabric shoes" width="75" height="75" className="showcase-img" />
              </Link>
              <div className="showcase-content">
                <Link to="/product/1"><h4 className="showcase-title">baby fabric shoes</h4></Link>
                <div className="showcase-rating">
                  <IonIcon name="star" /><IonIcon name="star" /><IonIcon name="star" /><IonIcon name="star" /><IonIcon name="star" />
                </div>
                <div className="price-box">
                  <del>₹400.00</del><p className="price">₹320.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductSidebar;
