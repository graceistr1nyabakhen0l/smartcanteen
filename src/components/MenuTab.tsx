'use client';

import { useState } from 'react';
import { mockMenuItems, MenuItem } from '../data/mockData';

// Data daftar stan kantin moklet
const MOCK_STALLS = [
    { id: 's1', name: 'Stan Bu Ani', desc: 'Spesialis Bakso Malang & Soto Ayam', icon: '🍲' },
    { id: 's2', name: 'Stan Pak Joko', desc: 'Aneka Jus Segar & Minuman Dingin', icon: '🍹' },
    { id: 's3', name: 'Stan Mang Udin', desc: 'Gorengan, Batagor, & Camilan', icon: '🥟' }
];

interface Topping {
    id: string;
    name: string;
    price: number;
}

interface CartItem {
    menuItem: MenuItem;
    quantity: number;
    selectedToppings: Topping[];
    notes: string;
    itemTotalPrice: number;
}

interface MenuTabProps {
    userData: { name: string; class: string; role: string };
    sisaSaldo: number;
    setSisaSaldo: React.Dispatch<React.SetStateAction<number>>;
    cart: CartItem[];
    setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

export default function MenuTab({ userData, sisaSaldo, setSisaSaldo, cart, setCart }: MenuTabProps) {
    const [selectedStall, setSelectedStall] = useState<string | null>(null);

    // State Pengaturan Modal Pesanan internal MenuTab
    const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);
    const [modalQuantity, setModalQuantity] = useState<number>(1);
    const [modalNotes, setModalNotes] = useState<string>('');
    const [modalToppings, setModalToppings] = useState<Topping[]>([]);

    const openOrderModal = (item: MenuItem) => {
        const existing = cart.find(c => c.menuItem.id === item.id);
        setActiveModalItem(item);
        setModalQuantity(existing ? existing.quantity : 1);
        setModalNotes(existing ? existing.notes : '');
        setModalToppings(existing ? existing.selectedToppings : []);
    };

    const handleToggleTopping = (topping: any) => {
        setModalToppings((prev) => {
            const isAlreadySelected = prev.some((t) => t.id === topping.id);
            if (isAlreadySelected) {
                return prev.filter((t) => t.id !== topping.id);
            } else {
                return [...prev, { id: topping.id, name: topping.name, price: topping.price }];
            }
        });
    };

    const calculateCurrentModalPrice = () => {
        if (!activeModalItem) return 0;
        const basePrice = activeModalItem.price;
        const toppingsPrice = modalToppings.reduce((total, t) => total + t.price, 0);
        return (basePrice + toppingsPrice) * modalQuantity;
    };

    const saveToCart = () => {
        if (!activeModalItem) return;

        setCart((prevCart) => {
            const filtered = prevCart.filter(c => c.menuItem.id !== activeModalItem.id);
            if (modalQuantity > 0) {
                return [
                    ...filtered,
                    {
                        menuItem: activeModalItem,
                        quantity: modalQuantity,
                        selectedToppings: modalToppings,
                        notes: modalNotes,
                        itemTotalPrice: calculateCurrentModalPrice()
                    }
                ];
            }
            return filtered;
        });

        setActiveModalItem(null);
    };

    return (
        <>
            {/* TAMPILAN 1: PILIH STAN KANTIN TERLEBIH DAHULU */}
            {!selectedStall ? (
                <>
                    <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 border border-gray-100 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-red-600"></div>
                        <h2 className="font-bold text-gray-800 text-base">Halo, {userData.name.split(' ')[0]}! 👋</h2>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                            Mau jajan apa hari ini? Silakan pilih stan kantin favoritmu di bawah ini untuk melihat menu.
                        </p>
                    </div>

                    {/* WIDGET SISA SALDO DI BERANDA */}
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 rounded-2xl shadow-md text-white flex justify-between items-center mb-6 border border-gray-700">
                        <div>
                            <p className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">Sisa Saldo Kantin</p>
                            <div className="flex items-baseline gap-1 mt-0.5">
                                <span className="text-xs font-bold text-gray-300">Rp</span>
                                <span className="text-xl font-black tracking-tight">{sisaSaldo.toLocaleString('id-ID')}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                                setSisaSaldo(prev => prev + 20000);
                                alert('Simulasi Top Up Berhasil: +Rp 20.000');
                            }}
                            className="bg-white/10 hover:bg-white/20 active:scale-95 transition-all px-3 py-1.5 rounded-xl text-[11px] font-bold border border-white/10 flex items-center gap-1"
                        >
                            ➕ Top Up
                        </button>
                    </div>

                    <h3 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-red-700 rounded-full"></span>
                        Pilih Stan Kantin
                    </h3>

                    <div className="space-y-3">
                        {MOCK_STALLS.map((stall) => (
                            <button
                                key={stall.id}
                                onClick={() => setSelectedStall(stall.name)}
                                className="w-full bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 text-left transition-all active:scale-[0.98] hover:border-red-600/30"
                            >
                                <span className="text-3xl p-2 bg-red-50 rounded-xl">{stall.icon}</span>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-gray-800 text-sm">{stall.name}</h4>
                                    <p className="text-xs text-gray-500 truncate mt-0.5">{stall.desc}</p>
                                </div>
                                <span className="text-gray-400 font-bold text-lg">➔</span>
                            </button>
                        ))}
                    </div>
                </>
            ) : (
                /* TAMPILAN 2: DAFTAR MENU BERDASARKAN STAN */
                <>
                    <button
                        onClick={() => setSelectedStall(null)}
                        className="mb-4 text-xs font-bold text-red-700 flex items-center gap-1 bg-red-50 px-3 py-1.5 rounded-xl border border-red-600/10"
                    >
                        ⬅ Kembali Pilih Stan
                    </button>

                    <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 border border-gray-100">
                        <h2 className="font-black text-gray-800 text-lg">{selectedStall}</h2>
                        <p className="text-xs text-gray-500">Menyediakan menu segar dan higienis siap santap di jam istirahat.</p>
                    </div>

                    <div className="space-y-4">
                        {mockMenuItems
                            .filter((item) => item.stallName.includes(selectedStall || ''))
                            .map((item) => {
                                const inCart = cart.find(c => c.menuItem.id === item.id);
                                return (
                                    <div key={item.id} className="bg-white p-3 rounded-2xl shadow-sm flex gap-4 items-center border border-gray-100">
                                        <div className="w-20 h-20 bg-amber-50 rounded-xl flex items-center justify-center text-3xl border border-amber-100">
                                            {item.id === 'm1' && '🍲'}
                                            {item.id === 'm2' && '🍜'}
                                            {item.id === 'm3' && '🍹'}
                                            {item.id === 'm4' && '🥑'}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">{item.category}</span>
                                            <h4 className="font-bold text-gray-800 text-sm truncate mt-0.5">{item.name}</h4>
                                            <div className="flex justify-between items-center mt-2">
                                                <span className="font-black text-red-600 text-base">
                                                    Rp {item.price.toLocaleString('id-ID')}
                                                </span>

                                                <button
                                                    onClick={() => openOrderModal(item)}
                                                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${inCart
                                                            ? 'bg-red-600 text-white'
                                                            : 'bg-white text-red-600 border border-red-600/30 hover:bg-red-600 hover:text-white'
                                                        }`}
                                                >
                                                    {inCart ? `Ubah (${inCart.quantity}x)` : 'Tambah'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </>
            )}

            {/* POP-UP MODAL QUANTITY & TOPPING */}
            {activeModalItem && (
                <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 animate-fade-in">
                    <div className="bg-white w-full max-w-md rounded-t-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
                        <div className="flex justify-between items-center pb-2 border-b">
                            <h3 className="font-bold text-gray-800 text-base">Tambahkan Menu</h3>
                            <button onClick={() => setActiveModalItem(null)} className="text-gray-400 text-lg">✕</button>
                        </div>

                        <div>
                            <h4 className="font-black text-gray-800 text-base">{activeModalItem.name}</h4>
                            <p className="text-xs text-gray-400">{selectedStall}</p>
                            <p className="text-lg font-black text-red-600 mt-1">Rp {activeModalItem.price.toLocaleString('id-ID')}</p>
                        </div>

                        {/* OPSI TOPPING */}
                        {activeModalItem.toppings && activeModalItem.toppings.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Pilih Topping Tambahan</p>
                                <div className="space-y-2 bg-gray-50 p-3 rounded-xl border">
                                    {activeModalItem.toppings.map((topping: any) => (
                                        <label key={topping.id} className="flex justify-between items-center text-xs cursor-pointer py-1">
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={modalToppings.some((t) => t.id === topping.id)}
                                                    onChange={() => handleToggleTopping(topping)}
                                                    className="rounded text-red-600 focus:ring-red-500 w-4 h-4"
                                                />
                                                <span className="font-medium text-gray-700">{topping.name}</span>
                                            </div>
                                            <span className="text-gray-500 font-bold">+ Rp {topping.price.toLocaleString('id-ID')}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* KOTAK CATATAN */}
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Catatan Pesanan</p>
                            <textarea
                                value={modalNotes}
                                onChange={(e) => setModalNotes(e.target.value)}
                                placeholder="Contoh: Sendoknya dua, kuah dipisah ya..."
                                className="w-full text-xs p-3 bg-gray-50 rounded-xl border focus:outline-none focus:ring-1 focus:ring-red-500 min-h-[60px]"
                            />
                        </div>

                        {/* ATUR QUANTITY */}
                        <div className="flex justify-between items-center pt-2">
                            <span className="text-xs font-bold text-gray-700">Jumlah Pesanan</span>
                            <div className="flex items-center gap-4 bg-gray-100 px-3 py-1.5 rounded-xl">
                                <button
                                    onClick={() => setModalQuantity(prev => Math.max(0, prev - 1))}
                                    className="font-black text-gray-600 hover:text-red-600 text-sm"
                                >
                                    ➖
                                </button>
                                <span className="font-bold text-sm w-4 text-center">{modalQuantity}</span>
                                <button
                                    onClick={() => setModalQuantity(prev => prev + 1)}
                                    className="font-black text-gray-600 hover:text-red-600 text-sm"
                                >
                                    ➕
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={saveToCart}
                            className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-xl font-bold text-xs shadow-md active:scale-[0.99] transition-all"
                        >
                            {modalQuantity === 0 ? 'Hapus dari Keranjang' : `Tambahkan ke Keranjang • Rp ${calculateCurrentModalPrice().toLocaleString('id-ID')}`}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}