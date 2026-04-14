import React from 'react';
import Banner from '../components/Banner/Banner';
import CategorySection from '../components/Category/CategorySection';
import ProductSidebar from '../components/Product/ProductSidebar';
import ProductMinimal from '../components/Product/ProductMinimal';
import ProductFeatured from '../components/Product/ProductFeatured';
import ProductGrid from '../components/Product/ProductGrid';
import Testimonial from '../components/Testimonial/Testimonial';
import BlogSection from '../components/Blog/BlogSection';

const Home = () => {
  return (
    <>
      <Banner />
      <CategorySection />
      
      <div className="product-container">
        <div className="container">
          <ProductSidebar />
          
          <div className="product-box">
            <ProductMinimal />
            <ProductFeatured />
            <ProductGrid />
          </div>
        </div>
      </div>
      
      <Testimonial />
      <BlogSection />
    </>
  );
};

export default Home;
