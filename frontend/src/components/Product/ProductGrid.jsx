import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import ProductCard from './ProductCard';

const ProductGrid = ({ category }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let url = '/products?section=GRID';
    if (category) {
      url += `&category=${encodeURIComponent(category)}`;
    }
    
    api.get(url).then(res => {
      setProducts(res.data);
    }).catch(err => console.error(err));
  }, [category]);

  return (
    <div className="product-main">
      <h2 className="title">{category ? `${category} Products` : 'New Products'}</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
