import React from 'react';
import Banner from '../components/Banner/Banner';
import CategorySection from '../components/Category/CategorySection';
import ProductSidebar from '../components/Product/ProductSidebar';
import ProductMinimal from '../components/Product/ProductMinimal';
import ProductFeatured from '../components/Product/ProductFeatured';
import ProductGrid from '../components/Product/ProductGrid';

const Home = () => {
  return (
    <>
      <Banner />
      <CategorySection />
      
      <div className="product-container">
        <div className="container">
          <ProductSidebar />
          
          <div className="product-box">
            {/* Men's Section */}
            <div className="category-segment" style={{ marginBottom: '60px' }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', borderBottom: '2px solid var(--eerie-black)', paddingBottom: '10px' }}>Men's Collection</h1>
              <ProductMinimal category="Men's" />
              <ProductFeatured category="Men's" />
              <ProductGrid category="Men's" />
            </div>

            {/* Women's Section */}
            <div className="category-segment">
              <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', borderBottom: '2px solid var(--salmon-pink)', paddingBottom: '10px' }}>Women's Collection</h1>
              <ProductMinimal category="Women's" />
              <ProductFeatured category="Women's" />
              <ProductGrid category="Women's" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
