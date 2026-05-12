import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../api/api';
import ProductCard from '../components/Product/ProductCard';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get subcategory from query params if it exists
  const queryParams = new URLSearchParams(location.search);
  const subcategory = queryParams.get('subcategory');

  useEffect(() => {
    setLoading(true);
    
    let url = `/products?`;
    if (categoryName && categoryName !== 'all') {
      url += `category=${encodeURIComponent(categoryName)}&`;
    }
    if (subcategory) {
      url += `subcategory=${encodeURIComponent(subcategory)}`;
    }

    api.get(url)
      .then(res => {
        setProducts(res.data);
      })
      .catch(err => {
        console.error("Error fetching products", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryName, subcategory]);

  return (
    <div className="product-container" style={{ padding: '60px 0', minHeight: '60vh' }}>
      <div className="container">
        <h2 className="title" style={{ fontSize: '2rem', marginBottom: '30px', textTransform: 'capitalize' }}>
          {subcategory ? subcategory : categoryName} Products
        </h2>
        
        {loading ? (
          <p>Loading...</p>
        ) : products.length > 0 ? (
          <div className="product-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-category" style={{ textAlign: 'center', padding: '50px 0' }}>
            <h3 style={{ color: 'var(--sonic-silver)' }}>No products found in this category.</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
