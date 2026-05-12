import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import IonIcon from '../IonIcon';
import api from '../../api/api';
import { CartContext } from '../../context/CartContext';

const ProductFeatured = ({ category }) => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let url = '/products?section=DEAL_OF_DAY';
    if (category) {
      url += `&category=${encodeURIComponent(category)}`;
    }
    api.get(url).then(res => {
      setProducts(res.data);
    }).catch(err => console.error(err));
  }, [category]);

  return (
    <div className="product-featured">
      <h2 className="title">{category ? `${category} Deal of the day` : 'Deal of the day'}</h2>
      <div className="showcase-wrapper has-scrollbar">
        {products.map(product => (
          <div className="showcase-container" key={product.id}>
            <div className="showcase">
              <div className="showcase-banner">
                <Link to={`/product/${product.id}`}>
                  <img src={product.imageUrl} alt={product.name} className="showcase-img" />
                </Link>
              </div>
              <div className="showcase-content">
                <div className="showcase-rating">
                  {[1,2,3,4,5].map(star => (
                    <IonIcon key={star} name={star <= product.rating ? "star" : "star-outline"} />
                  ))}
                </div>
                <h3 className="showcase-title">
                  <Link to={`/product/${product.id}`} className="showcase-title">{product.name}</Link>
                </h3>
                <p className="showcase-desc">
                  {product.description || "Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor"}
                </p>
                <div className="price-box">
                  <p className="price">₹{product.price.toFixed(2)}</p>
                  <del>₹{product.originalPrice.toFixed(2)}</del>
                </div>
                <button className="add-cart-btn" onClick={() => addToCart(product)}>add to cart</button>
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
