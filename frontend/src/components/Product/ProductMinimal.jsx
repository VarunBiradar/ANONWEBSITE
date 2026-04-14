import React, { useEffect, useState } from 'react';
import api from '../../api/api';

const ProductMinimal = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products?section=NEW_ARRIVAL').then(res => {
      setProducts(res.data);
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="product-minimal">
      <div className="product-showcase">
        <h2 className="title">New Arrivals</h2>
        <div className="showcase-wrapper has-scrollbar">
          <div className="showcase-container">
            {products.map(product => (
              <div className="showcase" key={product.id}>
                <a href="#" className="showcase-img-box">
                  <img src={product.imageUrl} alt={product.name} width="70" className="showcase-img" />
                </a>
                <div className="showcase-content">
                  <a href="#">
                    <h4 className="showcase-title">{product.name}</h4>
                  </a>
                  <a href="#" className="showcase-category">{product.category}</a>
                  <div className="price-box">
                    <p className="price">₹{product.price.toFixed(2)}</p>
                    {product.originalPrice > product.price && (
                      <del>₹{product.originalPrice.toFixed(2)}</del>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Other blocks for Trending & Top Rated omitted for brevity but can be added similarly */}
    </div>
  );
};

export default ProductMinimal;
