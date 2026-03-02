import React from 'react';
import { useNavigate } from 'react-router-dom';
import CakeCard from './CakeCard';

const MenuCategory = () => {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: 'Cake Chocolate Fudge', price: 650, reviews: 123, image: '/images/CakeChocolateFudge.jpg' },
    { id: 2, name: 'Cake Strawberry shortcake', price: 899, reviews: 150, image: '/images/CakeStrawberryshortcake.jpg' },
    { id: 3, name: 'Cake Rose Tea', price: 899, reviews: 146, image: '/images/CakeRoseTea.jpg' },
    { id: 4, name: 'Cake Banoffee', price: 599, reviews: 165, image: '/images/CakeBanoffee.jpg' },
    { id: 5, name: 'Cake Macaron', price: 899, reviews: 184, image: '/images/CakeMacaron.jpg' }
  ];

  const handleSelectCake = (cake) => {
    // ส่งข้อมูล cake ทั้งก้อนไปยังหน้า /order
    navigate('/order', { state: { cakeData: cake } });
  };

  return (
    <div style={{ padding: '40px 5%', backgroundColor: '#fff' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '20px'
      }}>
        {products.map((item) => (
          <div key={item.id} onClick={() => handleSelectCake(item)} style={{ cursor: 'pointer' }}>
            <CakeCard {...item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuCategory;