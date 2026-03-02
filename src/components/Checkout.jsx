import React from 'react';
import { useCart } from './CartContext';

const Checkout = () => {
  const { cartItems } = useCart();
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={{ padding: '50px 10%' }}>
      <h2>รายละเอียดการสั่งซื้อ</h2>
      <div style={{ display: 'flex', gap: '50px' }}>
        {/* ฟอร์มกรอกที่อยู่ */}
        <form style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="text" placeholder="ชื่อ-นามสกุล" style={{ padding: '10px' }} />
          <input type="text" placeholder="เบอร์โทรศัพท์" style={{ padding: '10px' }} />
          <textarea placeholder="ที่อยู่ในการจัดส่ง" style={{ padding: '10px', height: '100px' }} />
        </form>

        {/* สรุปยอดเงิน */}
        <div style={{ flex: 1, border: '1px solid #ddd', padding: '20px' }}>
          <h3>ยอดชำระ: {totalPrice} บาท</h3>
          <p>ช่องทางการโอนเงิน: PromptPay 08X-XXX-XXXX</p>
          <button style={{ width: '100%', padding: '15px', backgroundColor: '#fbc7c7', border: 'none' }}>
            ยืนยันและส่งหลักฐาน
          </button>
        </div>
      </div>
    </div>
  );
};
export default Checkout;