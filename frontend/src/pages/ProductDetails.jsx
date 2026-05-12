import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import IonIcon from '../components/IonIcon';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    // Fetch Product Details
    api.get(`/products/${id}`)
      .then(res => {
        setProduct(res.data);
        // Fetch Related Products (same category)
        if (res.data && res.data.category) {
          api.get(`/products?category=${res.data.category}`)
            .then(relatedRes => {
              // Filter out the current product from related products
              const filtered = relatedRes.data.filter(p => p.id !== res.data.id);
              setRelatedProducts(filtered);
            })
            .catch(err => console.error("Error fetching related products", err));
        }
      })
      .catch(err => console.error("Error fetching product details", err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (!product) return <div className="container"><p>Product not found.</p></div>;

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleGoToCart = () => {
    navigate('/cart');
  };

  return (
    <div className="product-details-container container" style={{ padding: '40px 0' }}>
      <div className="product-details-content" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Product Image */}
        <div className="product-image" style={{ flex: '1', minWidth: '300px' }}>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            style={{ width: '100%', borderRadius: '10px', objectFit: 'cover' }} 
          />
        </div>

        {/* Product Info */}
        <div className="product-info" style={{ flex: '1', minWidth: '300px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>{product.name}</h2>
          <p className="showcase-category" style={{ color: 'var(--salmon-pink)', marginBottom: '15px' }}>
            {product.category}
          </p>
          
          <div className="showcase-rating" style={{ marginBottom: '15px', color: 'var(--sandy-brown)' }}>
            {[1,2,3,4,5].map(star => (
              <IonIcon key={star} name={star <= product.rating ? "star" : "star-outline"} />
            ))}
          </div>

          <div className="price-box" style={{ fontSize: '1.5rem', marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
            <p className="price" style={{ color: 'var(--eerie-black)', fontWeight: 'bold' }}>₹{product.price.toFixed(2)}</p>
            {product.originalPrice > product.price && (
              <del style={{ color: 'var(--sonic-silver)', fontSize: '1.2rem' }}>₹{product.originalPrice.toFixed(2)}</del>
            )}
          </div>

          <div className="product-description" style={{ marginBottom: '30px', color: 'var(--sonic-silver)', lineHeight: '1.6' }}>
            <p>{product.description || "No description available for this product."}</p>
          </div>

          {/* Action Buttons */}
          <div className="product-actions" style={{ display: 'flex', gap: '15px' }}>
            <button 
              onClick={handleAddToCart}
              style={{
                backgroundColor: 'var(--salmon-pink)',
                color: 'white',
                padding: '12px 25px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={e => e.target.style.backgroundColor = 'var(--eerie-black)'}
              onMouseOut={e => e.target.style.backgroundColor = 'var(--salmon-pink)'}
            >
              Add to Cart
            </button>
            <button 
              onClick={handleGoToCart}
              style={{
                backgroundColor: 'var(--eerie-black)',
                color: 'white',
                padding: '12px 25px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={e => e.target.style.backgroundColor = 'var(--salmon-pink)'}
              onMouseOut={e => e.target.style.backgroundColor = 'var(--eerie-black)'}
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="related-products" style={{ marginTop: '60px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: '1px solid var(--cultured)', paddingBottom: '10px' }}>
            Related Products
          </h3>
          <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
            {relatedProducts.map(relProduct => (
              <div className="showcase" key={relProduct.id} style={{ border: '1px solid var(--cultured)', borderRadius: '10px', padding: '15px', display: 'flex', flexDirection: 'column' }}>
                <Link to={`/product/${relProduct.id}`} className="showcase-img-box" style={{ marginBottom: '10px', textAlign: 'center' }}>
                  <img src={relProduct.imageUrl} alt={relProduct.name} style={{ width: '100%', height: '200px', objectFit: 'contain' }} />
                </Link>
                <div className="showcase-content" style={{ display: 'flex', flexDirection: 'column', flex: '1' }}>
                  <Link to={`/product/${relProduct.id}`}>
                    <h4 className="showcase-title" style={{ fontSize: '1rem', marginBottom: '5px', color: 'var(--eerie-black)' }}>{relProduct.name}</h4>
                  </Link>
                  <p className="showcase-category" style={{ fontSize: '0.8rem', color: 'var(--salmon-pink)', marginBottom: '10px' }}>{relProduct.category}</p>
                  
                  <div className="price-box" style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p className="price" style={{ fontWeight: 'bold' }}>₹{relProduct.price.toFixed(2)}</p>
                    <button 
                      onClick={() => addToCart(relProduct)}
                      style={{
                        backgroundColor: 'var(--salmon-pink)',
                        color: 'white',
                        border: 'none',
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <IonIcon name="bag-add-outline" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
