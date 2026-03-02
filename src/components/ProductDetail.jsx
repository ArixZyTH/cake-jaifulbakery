// src/components/ProductDetail.jsx
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from './CartContext'; 

const ProductDetail = () => {
  const location = useLocation();
  const { addToCart } = useCart(); 
  
  // รับข้อมูลสินค้าจากหน้าที่แล้ว
  const cake = location.state?.cakeData || { name: 'Cake', price: 0, image: '/images/cake-hero.png' };

  const [message, setMessage] = useState('');
  const [size, setSize] = useState('1 ปอนด์');

  const handleAddToCart = () => {
    const finalProduct = {
      ...cake,
      message: message,
      size: size,
      quantity: 1
    };
    addToCart(finalProduct); 
    alert(`เพิ่ม ${cake.name} ลงตะกร้าแล้ว!`);
  };

  return (
    <div style={{ display: 'flex', padding: '50px', gap: '30px' }}>
      <img src={cake.image} style={{ width: '300px', borderRadius: '15px' }} alt={cake.name} />
      <div>
        <h1>{cake.name}</h1>
        <div style={{ margin: '20px 0' }}>
          <label>เลือกขนาด:</label>
          <div onChange={(e) => setSize(e.target.value)}>
            <input type="radio" value="1 ปอนด์" name="size" defaultChecked /> 1 ปอนด์
            <input type="radio" value="2 ปอนด์" name="size" style={{ marginLeft: '10px' }} /> 2 ปอนด์
          </div>
        </div>
        <input 
          type="text" 
          placeholder="ระบุข้อความบนหน้าเค้ก..." 
          onChange={(e) => setMessage(e.target.value)} 
          style={{ display: 'block', margin: '15px 0', padding: '10px', width: '100%' }}
        />
        <h2 style={{ color: '#fbc7c7' }}>ราคา {cake.price} บาท</h2>
        <button 
          onClick={handleAddToCart}
          style={{ padding: '15px 40px', backgroundColor: '#fbc7c7', border: 'none', cursor: 'pointer', borderRadius: '20px', fontWeight: 'bold' }}
        >
          เพิ่มลงตะกร้า
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;