'use client';

interface NavbarBottomProps {
    currentTab: 'menu' | 'cart' | 'history' | 'profile';
    setCurrentTab: (tab: 'menu' | 'cart' | 'history' | 'profile') => void;
    cartCount: number;
}

export default function NavbarBottom({ currentTab, setCurrentTab, cartCount }: NavbarBottomProps) {
    const navItems = [
        { id: 'menu' as const, label: 'Menu', icon: '🏠' },
        { id: 'cart' as const, label: 'Keranjang', icon: '🛒', badge: cartCount },
        { id: 'history' as const, label: 'Riwayat', icon: '🕒' },
        { id: 'profile' as const, label: 'Profil', icon: '👤' }
    ];

    return (
        // FIX UTAMA: z-index diturunkan ke z-40 agar berada di bawah modal hitam (z-50)
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-40">
            <div className="max-w-md mx-auto flex justify-around items-center h-16">
                {navItems.map((item) => {
                    const isActive = currentTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setCurrentTab(item.id)}
                            className="flex flex-col items-center justify-center w-full h-full relative text-center"
                        >
                            <div className="relative text-xl">
                                {item.icon}
                                {item.badge && item.badge > 0 ? (
                                    <span className="absolute -top-1.5 -right-2.5 bg-red-600 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                                        {item.badge}
                                    </span>
                                ) : null}
                            </div>
                            <span className={`text-[10px] mt-1 font-bold ${isActive ? 'text-red-600' : 'text-gray-400'}`}>
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}