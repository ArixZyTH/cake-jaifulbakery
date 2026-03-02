import React from 'react';
import { useCart } from './CartContext'; // ตรวจสอบว่า Import มาจากไฟล์ที่ถูกต้อง
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  // คำนวณยอดรวมราคาทั้งหมด
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const handleCheckout = () => {
  if (cartItems.length === 0) return;

  const confirmOrder = window.confirm("ยืนยันการสั่งซื้อและชำระเงินใช่หรือไม่?");
  if (confirmOrder) {
    alert("🎉 ชำระเงินสำเร็จ! ขอบคุณที่อุดหนุนใจฟูเบเกอรี่ค่ะ");
    clearCart(); // ล้างตะกร้าหลังจากชำระเงิน
    navigate('/'); // กลับไปหน้าแรก
  }
};

  return (
    <div style={{ padding: '50px 10%', minHeight: '70vh' }}>
      <h2 style={{ backgroundColor: '#fbc7c7', padding: '15px', textAlign: 'center', borderRadius: '10px' }}>ตะกร้าสินค้า</h2>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h3>ยังไม่มีสินค้าในตะกร้า</h3>
          <button onClick={() => navigate('/products')}>ไปเลือกดูสินค้า</button>
        </div>
      ) : (
        <div style={{ marginTop: '20px' }}>
          {cartItems.map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #eee', padding: '15px 0' }}>
              <img src={item.image} alt={item.name} style={{ width: '100px', borderRadius: '10px' }} />
              <div style={{ flex: 1, marginLeft: '20px' }}>
                <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{item.name}</div>
                <div style={{ color: '#666' }}>ขนาด: {item.size}</div>
                <div style={{ color: '#666' }}>ข้อความ: {item.message || '-'}</div>
                <div style={{ fontWeight: 'bold', marginTop: '5px' }}>{item.quantity} x {item.price} บาท</div>
              </div>
              <button onClick={() => removeFromCart(item.name, item.size)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>🗑️ ลบ</button>
            </div>
          ))}

          <div style={{ textAlign: 'right', marginTop: '30px' }}>
            <h2 style={{ fontSize: '24px' }}>ยอดรวมทั้งหมด: {totalPrice} บาท</h2>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button onClick={() => navigate('/products')} style={{ padding: '10px 20px' }}>เลือกซื้อต่อ</button>
              <button 
              onClick={handleCheckout} 
              style={{ padding: '10px 20px', backgroundColor: '#fbc7c7', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
              >
              ชำระเงิน
</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;