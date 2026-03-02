import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const linkStyle = {
    textDecoration: 'none',
    color: '#333',
    fontSize: '18px',
    padding: '0 20px',
  };

  const separatorStyle = {
    width: '1px',
    height: '25px',
    backgroundColor: '#333',
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 40px',
      backgroundColor: '#fff', 
      borderBottom: '1px solid #eee',
      height: '70px'
    }}>
      
      <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
  
        <img 
          src="/images/logo.jpg" 
          alt="Logo" 
          style={{ width: '60px', height: '60px', borderRadius: '100%', objectFit: 'cover' }} 
        />
        <span style={{ marginLeft: '10px', fontWeight: 'bold', color: '#333', fontSize: '20px' }}>
          Jai Fu Bakery
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={separatorStyle}></div>
        <Link to="/" style={linkStyle}>Home</Link>
        <div style={separatorStyle}></div>
        
        <Link to="/order" style={linkStyle}>Order Now</Link>
        <div style={separatorStyle}></div>
        
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <div style={separatorStyle}></div>
        
        <Link to="/products" style={linkStyle}>Products</Link>
        <div style={separatorStyle}></div>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '22px' }}>
        <span style={{ cursor: 'pointer' }}>🔔</span>
        <Link to="/cart" style={{ textDecoration: 'none', position: 'relative' }}>
          🛒
        
          <span style={{
            position: 'absolute', top: '-10px', right: '-10px',
            backgroundColor: '#fbc7c7', fontSize: '12px',
            padding: '2px 6px', borderRadius: '50%', color: '#333'
          }}>0</span>
        </Link>
        <span style={{ cursor: 'pointer' }}>☰</span>
      </div>
      
    </nav>
  );
};

export default Navbar;