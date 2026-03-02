// src/components/Contact.jsx
import React from 'react';

const Contact = () => {
  return (
    <div style={{ padding: '50px 10%', minHeight: '60vh', textAlign: 'center' }}>
      <h2 style={{ color: '#fbc7c7', marginBottom: '30px' }}>ติดต่อเรา</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '15px' }}>
          <h3>ช่องทางออนไลน์</h3>
          <p>Email: @jaifulbakery.com</p>
          <p>Line: @jaifulbakery</p>
        </div>
        <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '15px' }}>
          <h3>ที่อยู่ร้าน</h3>
          <p>123 ถนนใจฟู แขวงเบเกอรี่</p>
          <p>เขตอร่อยมาก กรุงเทพฯ 10XXX</p>
          <p>โทร: 111-1111-111</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;