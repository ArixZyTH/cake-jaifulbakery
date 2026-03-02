import React from 'react';
import { useNavigate } from 'react-router-dom';

const CakeCard = ({ image, name, price, reviews }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    // เมื่อคลิกที่การ์ด ให้ส่งข้อมูล cake ไปที่หน้า /order
    navigate('/order', { state: { cakeData: { image, name, price, reviews } } });
  };

  return (
    <div onClick={handleCardClick} style={{
      backgroundColor: '#fff', borderRadius: '20px', padding: '15px',
      textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
      cursor: 'pointer', width: '100%', boxSizing: 'border-box'
    }}>
      <img 
        src={image} 
        alt={name}
        onError={(e) => { e.target.src = "https://via.placeholder.com/150?text=Cake"; }} // กันรูปแตก
        style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: '12px' }} 
      />
      <div style={{ backgroundColor: '#fbc7c7', borderRadius: '20px', padding: '5px', margin: '10px 0', fontSize: '13px', fontWeight: 'bold' }}>
        {name}
      </div>
      <div style={{ color: '#FFD700', fontSize: '12px' }}>
        ★★★★★ <span style={{ color: '#888' }}>({reviews} รีวิว)</span>
      </div>
      <div style={{ fontWeight: 'bold', marginTop: '10px' }}>ราคา {price} บาท</div>
      <button style={{ width: '100%', marginTop: '10px', borderRadius: '20px', border: 'none', padding: '8px', backgroundColor: '#9e9e9e', color: '#fff' }}>
        🛒 เพิ่มลงตะกร้า
      </button>
    </div>
  );
};

export default CakeCard; // ห้ามลืมบรรทัดนี้!