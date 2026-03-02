import React from 'react';

const Footer = () => {
  return (
    <footer className="footer" style={{ padding: '40px', backgroundColor: '#f9f9f9', marginTop: '50px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div>
          <h4>Navigation</h4>
          <p>Home</p><p>Login</p><p>About</p>
        </div>
        <div>
          <h4>Get Help</h4>
          <p>Email: @jaifubakery.com</p>
          <p>Call: 111-1111-111</p>
        </div>
      </div>
      <p style={{ textAlign: 'center', marginTop: '20px' }}>© 2024 Jai Fu Bakery</p>
    </footer>
  );
};

export default Footer; 