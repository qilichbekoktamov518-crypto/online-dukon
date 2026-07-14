import React, { useState } from 'react';
import './App.css';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';

function App() {
  // Do'konimizdagi mahsulotlar ro'yxati (Lokal rasmlar bilan)
  const mahsulotlar = [
    { id: 1, nomi: "Zamonaviy Krossovka", narxi: "450 000 so'm", rasm: reactLogo },
    { id: 2, nomi: "Erkaklar Kostyumi", narxi: "850 000 so'm", rasm: viteLogo },
    { id: 3, nomi: "Aqlli Qo'l Soati", narxi: "320 000 so'm", rasm: reactLogo }
  ];

  // Savat va foydalanuvchi ma'lumotlari uchun o'zgaruvchilar
  const [savatSoni, setSavatSoni] = useState(0);
  const [ism, setIsm] = useState('');
  const [telefon, setTelefon] = useState('');

  return (
    <div className="app-container">
      {/* Do'kon sarlavhasi va Savat qismi */}
      <header className="header">
        <h1>Telegram Mini Do'kon</h1>
        <div className="savat-belgisi">
          🛒 Savat: <span>{savatSoni} ta</span>
        </div>
      </header>

      {/* Mahsulotlar joylashadigan qism */}
      <main className="mahsulotlar-grid">
        {mahsulotlar.map((tovar) => (
          <div key={tovar.id} className="karta">
            <img src={tovar.rasm} alt={tovar.nomi} className="mahsulot-rasm" />
            <h3>{tovar.nomi}</h3>
            <p className="narx">{tovar.narxi}</p>
            <button className="btn-savat" onClick={() => setSavatSoni(savatSoni + 1)}>
              Savatga qo'shish
            </button>
          </div>
        ))}
      </main>

      {/* Buyurtma berish formasi */}
      <section className="buyurtma-formasi">
        <h2>Buyurtma rasmiylashtirish</h2>
        <input 
          type="text" 
          placeholder="Ismingizni yozing" 
          value={ism} 
          onChange={(e) => setIsm(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Telefon raqamingiz" 
          value={telefon} 
          onChange={(e) => setTelefon(e.target.value)} 
        />
        <button className="btn-yuborish" onClick={() => alert(`Rahmat ${ism}! Buyurtmangiz qabul qilindi. Tez orada aloqaga chiqamiz.`)}>
          Buyurtma berish
        </button>
      </section>
    </div>
  );
}

export default App;
