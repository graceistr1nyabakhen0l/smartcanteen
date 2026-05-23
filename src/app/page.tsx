'use client';

import { useState } from 'react';
import NavbarBottom from '../components/NavbarBottom';
import ProfileTab from '../components/ProfileTab';
import SettingsTab from '../components/SettingsTab';
import MenuTab from '../components/MenuTab';
import KeranjangTab from '../components/KeranjangTab';
import RiwayatTab from '../components/RiwayatTab';

export default function Home() {
  // 1. STATE GLOBAL
  const [userData, setUserData] = useState({
    name: 'Gibran Rakabuming',
    class: 'XI IRPL 2',
    role: 'siswa' as 'siswa' | 'kantin'
  });
  const [sisaSaldo, setSisaSaldo] = useState<number>(50000);
  const [cart, setCart] = useState<any[]>([]);
  const [allOrders, setAllOrders] = useState<any[]>([]);

  // Navigasi State Tab
  const [currentTab, setCurrentTab] = useState<'menu' | 'cart' | 'history' | 'profile'>('menu');
  const [isSubSettings, setIsSubSettings] = useState<boolean>(false);

  // Hitung akumulasi jumlah barang di keranjang
  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSaveProfile = (newData: { name: string; class: string; role: 'siswa' | 'kantin' }) => {
    setUserData(newData);
  };

  // 2. ROUTER SWITCH KONTEN TAB
  const renderContent = () => {
    switch (currentTab) {
      case 'menu':
        return (
          <MenuTab
            userData={userData}
            sisaSaldo={sisaSaldo}
            setSisaSaldo={setSisaSaldo}
            cart={cart}
            setCart={setCart}
          />
        );
      case 'cart':
        return (
          <KeranjangTab
            cart={cart}
            setCart={setCart}
            sisaSaldo={sisaSaldo}
            setSisaSaldo={setSisaSaldo}
            setAllOrders={setAllOrders}
            setCurrentTab={setCurrentTab}
            allOrders={allOrders}  
            userData={userData}    
          />

        );
      case 'history':
        return <RiwayatTab orders={allOrders} />;
      case 'profile':
        if (isSubSettings) {
          return (
            <SettingsTab
              userData={userData}
              onSave={handleSaveProfile}
              onBack={() => setIsSubSettings(false)}
            />
          );
        }
        return (
          <ProfileTab
            userData={userData}
            sisaSaldo={sisaSaldo}
            onOpenSettings={() => setIsSubSettings(true)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start">
      {/* CASING HP LAYOUT */}
      <main className="w-full max-w-md min-h-screen bg-gray-50 pb-24 text-gray-800 font-sans shadow-2xl flex flex-col relative">

        {/* HEADER */}
        <header className="bg-gradient-to-r from-red-600 to-red-800 text-white p-4 sticky top-0 z-10 shadow-md">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-black tracking-wider">SmartCanteen</h1>
              <p className="text-[10px] opacity-90 font-light tracking-widest uppercase">SMK Telkom Malang</p>
            </div>
            <div className="bg-white text-red-600 px-3 py-1.5 rounded-xl text-xs font-black shadow-sm truncate max-w-[150px]">
              👤 {userData.name.split(' ')[0]}
            </div>
          </div>
        </header>

        {/* KONTEN */}
        <section className="flex-1 p-4 overflow-y-auto">
          {renderContent()}
        </section>

        {/* NAVBAR BAWAH */}
        <div className="fixed bottom-0 left-0 right-0 flex justify-center z-40 pointer-events-none">
          <div className="w-full max-w-md pointer-events-auto">
            <NavbarBottom
              currentTab={currentTab}
              setCurrentTab={setCurrentTab}
              cartCount={totalCartCount}
            />
          </div>
        </div>

      </main>
    </div>
  );
}