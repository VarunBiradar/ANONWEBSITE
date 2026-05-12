import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import IonIcon from '../IonIcon';
import { CartContext } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="showcase">

      <div className="showcase-banner">
        <Link to={`/product/${product.id}`}>
          <img src={product.imageUrl} alt={product.name} width="300" className="product-img default" />
          <img src={product.hoverImageUrl || product.imageUrl} alt={product.name} width="300" className="product-img hover" />
        </Link>

        {product.badge && (
          <p className={`showcase-badge ${product.badgeColor || 'black'}`}>{product.badge}</p>
        )}

        <div className="showcase-actions">
          <button className="btn-action">
            <IonIcon name="heart-outline" />
          </button>

          <button className="btn-action">
            <IonIcon name="eye-outline" />
          </button>

          <button className="btn-action">
            <IonIcon name="repeat-outline" />
          </button>

          <button className="btn-action" onClick={() => addToCart(product)}>
            <IonIcon name="bag-add-outline" />
          </button>
        </div>
      </div>

      <div className="showcase-content">
        <a href="#" className="showcase-category">{product.category}</a>

        <Link to={`/product/${product.id}`}>
          <h3 className="showcase-title">{product.name}</h3>
        </Link>

        <div className="showcase-rating">
          {[1,2,3,4,5].map(star => (
            <IonIcon key={star} name={star <= product.rating ? "star" : "star-outline"} />
          ))}
        </div>

        <div className="price-box">
          <p className="price">₹{product.price.toFixed(2)}</p>
          {product.originalPrice > product.price && (
            <del>₹{product.originalPrice.toFixed(2)}</del>
          )}
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
