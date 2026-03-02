import React from 'react';

const Hero = () => {
  return (
    <div style={{ width: '100%', backgroundColor: '#fff' }}>
      <div style={{
        backgroundColor: '#fbc7c7',
        margin: '0 20px', 
        borderRadius: '0 0 20px 20px',
        display: 'flex',
        padding: '60px 10%',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: '500px'
      }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ 
            fontSize: '120px', 
            margin: 0, 
            color: '#4a4a4a', 
            fontFamily: 'serif', 
            lineHeight: '0.8' 
          }}>
            Cake<br />
            <span style={{ paddingLeft: '60px' }}>Bakery</span>
          </h1>
        </div>

        {/* รูปภาพเค้ก */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <img 
            src="/images/cake-hero.png" 
            alt="Special Cake" 
            style={{ 
              width: '100%', 
              maxWidth: '450px', 
              borderRadius: '30px', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)' 
            }} 
          />
        </div>
      </div>

      {/* ปุ่มเข้าสู่ระบบ (อยู่นอกแถบสีชมพูด้านล่างซ้าย) */}
      <div style={{ padding: '20px 10%' }}>
        <p style={{ 
          fontSize: '18px', 
          color: '#555', 
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          เข้าสู่ระบบ/สมัครสมาชิก
        </p>
      </div>
    </div>
  );
};

export default Hero;