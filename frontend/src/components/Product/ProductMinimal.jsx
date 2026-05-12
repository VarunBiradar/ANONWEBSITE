import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/api';

const ProductMinimal = ({ category }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let url = '/products?section=NEW_ARRIVAL';
    if (category) {
      url += `&category=${encodeURIComponent(category)}`;
    }
    api.get(url).then(res => {
      setProducts(res.data);
    }).catch(err => console.error(err));
  }, [category]);

  return (
    <div className="product-minimal">
      <div className="product-showcase">
        <h2 className="title">{category ? `${category} New Arrivals` : 'New Arrivals'}</h2>
        <div className="showcase-wrapper has-scrollbar">
          <div className="showcase-container">
            {products.map(product => (
              <div className="showcase" key={product.id}>
                <Link to={`/product/${product.id}`} className="showcase-img-box">
                  <img src={product.imageUrl} alt={product.name} width="70" className="showcase-img" />
                </Link>
                <div className="showcase-content">
                  <Link to={`/product/${product.id}`}>
                    <h4 className="showcase-title">{product.name}</h4>
                  </Link>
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
    </div>
  );
};

export default ProductMinimal;
