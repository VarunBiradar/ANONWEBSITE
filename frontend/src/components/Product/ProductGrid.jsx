import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products?section=GRID').then(res => {
      setProducts(res.data);
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="product-main">
      <h2 className="title">New Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
