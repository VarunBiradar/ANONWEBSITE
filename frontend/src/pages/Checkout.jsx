import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    paymentMethod: 'upi',
    upiId: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setProcessing(true);
    
    // Simulate a payment process
    setTimeout(() => {
      setProcessing(false);
      clearCart();
      navigate('/order-success');
    }, 2000);
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '30px', borderBottom: '1px solid var(--cultured)', paddingBottom: '10px' }}>Checkout</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Left Column: Forms */}
        <div style={{ flex: '2', minWidth: '300px' }}>
          
          {/* Shipping Details */}
          <section style={{ marginBottom: '40px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Shipping Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid var(--cultured)', borderRadius: '5px' }} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid var(--cultured)', borderRadius: '5px' }} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Street Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid var(--cultured)', borderRadius: '5px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid var(--cultured)', borderRadius: '5px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>Postal Code</label>
                <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid var(--cultured)', borderRadius: '5px' }} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid var(--cultured)', borderRadius: '5px' }} />
              </div>
            </div>
          </section>

          {/* Payment Details */}
          <section>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Payment Method</h3>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '15px', border: '1px solid var(--cultured)', borderRadius: '10px', cursor: 'pointer', flex: '1', backgroundColor: formData.paymentMethod === 'upi' ? '#f0f9ff' : 'white', borderColor: formData.paymentMethod === 'upi' ? 'var(--ocean-green)' : 'var(--cultured)' }}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="upi" 
                  checked={formData.paymentMethod === 'upi'} 
                  onChange={handleChange} 
                />
                <span style={{ fontWeight: 'bold' }}>UPI</span>
              </label>
              
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '15px', border: '1px solid var(--cultured)', borderRadius: '10px', cursor: 'pointer', flex: '1', backgroundColor: formData.paymentMethod === 'cod' ? '#f0f9ff' : 'white', borderColor: formData.paymentMethod === 'cod' ? 'var(--ocean-green)' : 'var(--cultured)' }}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="cod" 
                  checked={formData.paymentMethod === 'cod'} 
                  onChange={handleChange} 
                />
                <span style={{ fontWeight: 'bold' }}>Cash on Delivery</span>
              </label>
            </div>

            <div style={{ padding: '20px', border: '1px solid var(--cultured)', borderRadius: '10px', backgroundColor: '#fcfcfc' }}>
              {formData.paymentMethod === 'upi' ? (
                <div>
                  <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Enter your UPI ID</label>
                  <input 
                    type="text" 
                    name="upiId" 
                    placeholder="yourname@bank" 
                    value={formData.upiId || ''} 
                    onChange={handleChange} 
                    required 
                    style={{ width: '100%', padding: '12px', border: '1px solid var(--cultured)', borderRadius: '5px' }} 
                  />
                  <p style={{ fontSize: '0.85rem', color: 'var(--sonic-silver)', marginTop: '10px' }}>
                    You will receive a payment request on your UPI app.
                  </p>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '10px' }}>
                  <p style={{ fontWeight: 'bold', color: 'var(--ocean-green)', fontSize: '1.1rem' }}>Pay at your doorstep!</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--sonic-silver)' }}>Please keep the exact change ready for a faster delivery.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <div style={{ flex: '1', minWidth: '300px', backgroundColor: 'var(--cultured)', padding: '30px', borderRadius: '10px', alignSelf: 'flex-start' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Order Summary</h3>
          
          <div style={{ marginBottom: '20px' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>{item.name} (x{item.quantity})</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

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

          <button 
            type="submit"
            disabled={processing}
            style={{
              width: '100%',
              backgroundColor: 'var(--eerie-black)',
              color: 'white',
              padding: '15px',
              border: 'none',
              borderRadius: '5px',
              marginTop: '30px',
              cursor: processing ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '1rem',
              opacity: processing ? 0.7 : 1
            }}
          >
            {processing ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
