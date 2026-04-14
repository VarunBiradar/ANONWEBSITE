import React, { useEffect, useState } from 'react';
import IonIcon from '../IonIcon';
import api from '../../api/api';

const ProductFeatured = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products?section=DEAL_OF_DAY').then(res => {
      setProducts(res.data);
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="product-featured">
      <h2 className="title">Deal of the day</h2>
      <div className="showcase-wrapper has-scrollbar">
        {products.map(product => (
          <div className="showcase-container" key={product.id}>
            <div className="showcase">
              <div className="showcase-banner">
                <img src={product.imageUrl} alt={product.name} className="showcase-img" />
              </div>
              <div className="showcase-content">
                <div className="showcase-rating">
                  {[1,2,3,4,5].map(star => (
                    <IonIcon key={star} name={star <= product.rating ? "star" : "star-outline"} />
                  ))}
                </div>
                <h3 className="showcase-title">
                  <a href="#" className="showcase-title">{product.name}</a>
                </h3>
                <p className="showcase-desc">
                  Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor
                </p>
                <div className="price-box">
                  <p className="price">₹{product.price.toFixed(2)}</p>
                  <del>₹{product.originalPrice.toFixed(2)}</del>
                </div>
                <button className="add-cart-btn">add to cart</button>
                <div className="showcase-status">
                  <div className="wrapper">
                    <p>already sold: <b>{product.soldCount}</b></p>
                    <p>available: <b>{product.availableCount}</b></p>
                  </div>
                  <div className="showcase-status-bar" style={{width: `${(product.soldCount / product.availableCount) * 100}%`}}></div>
                </div>
                <div className="countdown-box">
                  <p className="countdown-desc">Hurry Up! Offer ends in:</p>
                  <div className="countdown">
                    <div className="countdown-content"><p className="display-number">360</p><p className="display-text">Days</p></div>
                    <div className="countdown-content"><p className="display-number">24</p><p className="display-text">Hours</p></div>
                    <div className="countdown-content"><p className="display-number">59</p><p className="display-text">Min</p></div>
                    <div className="countdown-content"><p className="display-number">00</p><p className="display-text">Sec</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductFeatured;
