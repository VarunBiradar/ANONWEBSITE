import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import IonIcon from '../components/IonIcon';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center', minHeight: '50vh' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Your Cart is Empty</h2>
        <p style={{ color: 'var(--sonic-silver)', marginBottom: '30px' }}>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" style={{
          backgroundColor: 'var(--salmon-pink)',
          color: 'white',
          padding: '12px 25px',
          borderRadius: '5px',
          fontWeight: 'bold',
          textTransform: 'uppercase'
        }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 0', minHeight: '60vh' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '30px', borderBottom: '1px solid var(--cultured)', paddingBottom: '10px' }}>Shopping Cart</h2>
      
      <div className="cart-content" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Cart Items List */}
        <div className="cart-items" style={{ flex: '2', minWidth: '300px' }}>
          {cartItems.map(item => (
            <div key={item.id} className="cart-item" style={{ 
              display: 'flex', 
              gap: '20px', 
              padding: '20px', 
              border: '1px solid var(--cultured)', 
              borderRadius: '10px',
              marginBottom: '15px',
              alignItems: 'center'
            }}>
              <Link to={`/product/${item.id}`} style={{ width: '100px', height: '100px', flexShrink: '0' }}>
                <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </Link>
              
              <div className="item-details" style={{ flex: '1' }}>
                <Link to={`/product/${item.id}`}>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '5px', color: 'var(--eerie-black)' }}>{item.name}</h4>
                </Link>
                <p style={{ color: 'var(--salmon-pink)', fontSize: '0.9rem', marginBottom: '10px' }}>{item.category}</p>
                <p style={{ fontWeight: 'bold' }}>₹{item.price.toFixed(2)}</p>
              </div>

              <div className="item-quantity" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid var(--cultured)', background: 'none', cursor: 'pointer' }}
                >-</button>
                <span style={{ fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid var(--cultured)', background: 'none', cursor: 'pointer' }}
                >+</button>
              </div>

              <div className="item-total" style={{ fontWeight: 'bold', fontSize: '1.1rem', minWidth: '80px', textAlign: 'right' }}>
                ₹{(item.price * item.quantity).toFixed(2)}
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--bittersweet)', 
                  cursor: 'pointer', 
                  fontSize: '1.5rem',
                  marginLeft: '10px'
                }}
                title="Remove Item"
              >
                <IonIcon name="trash-outline" />
              </button>
            </div>
          ))}
          
          <button 
            onClick={clearCart}
            style={{ 
              marginTop: '20px',
              padding: '10px 20px',
              border: '1px solid var(--bittersweet)',
              backgroundColor: 'transparent',
              color: 'var(--bittersweet)',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Clear Cart
          </button>
        </div>

        {/* Cart Summary */}
        <div className="cart-summary" style={{ flex: '1', minWidth: '300px', backgroundColor: 'var(--cultured)', padding: '30px', borderRadius: '10px', alignSelf: 'flex-start' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Order Summary</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span>Subtotal</span>
            <span style={{ fontWeight: 'bold' }}>₹{cartTotal.toFixed(2)}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #ddd', fontSize: '1.2rem' }}>
            <span style={{ fontWeight: 'bold' }}>Total</span>
            <span style={{ fontWeight: 'bold', color: 'var(--salmon-pink)' }}>₹{cartTotal.toFixed(2)}</span>
          </div>

          <Link 
            to="/checkout"
            style={{
              width: '100%',
              display: 'block',
              textAlign: 'center',
              backgroundColor: 'var(--eerie-black)',
              color: 'white',
              padding: '15px',
              border: 'none',
              borderRadius: '5px',
              marginTop: '30px',
              cursor: 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '1rem'
            }}
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
