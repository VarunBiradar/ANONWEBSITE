import React, { useState } from 'react';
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
                <a href="#" className="sidebar-submenu-title">
                  <p className="product-name">Shirt</p>
                  <data value="300" className="stock" title="Available Stock">300</data>
                </a>
              </li>
              <li className="sidebar-submenu-category">
                <a href="#" className="sidebar-submenu-title">
                  <p className="product-name">shorts & jeans</p>
                  <data value="60" className="stock" title="Available Stock">60</data>
                </a>
              </li>
              <li className="sidebar-submenu-category">
                <a href="#" className="sidebar-submenu-title">
                  <p className="product-name">jacket</p>
                  <data value="50" className="stock" title="Available Stock">50</data>
                </a>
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
                <a href="#" className="sidebar-submenu-title">
                  <p className="product-name">Sports</p>
                  <data value="45" className="stock" title="Available Stock">45</data>
                </a>
              </li>
              <li className="sidebar-submenu-category">
                <a href="#" className="sidebar-submenu-title">
                  <p className="product-name">Formal</p>
                  <data value="75" className="stock" title="Available Stock">75</data>
                </a>
              </li>
            </ul>
          </li>
          
          {/* Other hardcoded lists can go here - truncating for brevity */}

        </ul>
      </div>

      <div className="product-showcase">
        <h3 className="showcase-heading">best sellers</h3>
        <div className="showcase-wrapper">
          <div className="showcase-container">
            <div className="showcase">
              <a href="#" className="showcase-img-box">
                <img src="/images/products/1.jpg" alt="baby fabric shoes" width="75" height="75" className="showcase-img" />
              </a>
              <div className="showcase-content">
                <a href="#"><h4 className="showcase-title">baby fabric shoes</h4></a>
                <div className="showcase-rating">
                  <IonIcon name="star" /><IonIcon name="star" /><IonIcon name="star" /><IonIcon name="star" /><IonIcon name="star" />
                </div>
                <div className="price-box">
                  <del>₹5.00</del><p className="price">₹4.00</p>
                </div>
              </div>
            </div>
            {/* Showcase items... */}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductSidebar;
