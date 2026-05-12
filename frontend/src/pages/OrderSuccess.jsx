import React from 'react';
import { Link } from 'react-router-dom';
import IonIcon from '../components/IonIcon';

const OrderSuccess = () => {
  return (
    <div className="container" style={{ padding: '80px 0', textAlign: 'center', minHeight: '60vh' }}>
      <div style={{ 
        width: '100px', 
        height: '100px', 
        backgroundColor: 'var(--ocean-green)', 
        color: 'white', 
        borderRadius: '50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        fontSize: '4rem',
        margin: '0 auto 30px'
      }}>
        <IonIcon name="checkmark-circle-outline" />
      </div>
      
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Order Successful!</h2>
      <p style={{ color: 'var(--sonic-silver)', fontSize: '1.2rem', marginBottom: '40px' }}>
        Thank you for your purchase. Your payment has been processed successfully.
        <br />
        You will receive a confirmation email shortly.
      </p>
      
      <Link 
        to="/" 
        style={{
          backgroundColor: 'var(--salmon-pink)',
          color: 'white',
          padding: '15px 30px',
          borderRadius: '5px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textDecoration: 'none',
          display: 'inline-block'
        }}
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
