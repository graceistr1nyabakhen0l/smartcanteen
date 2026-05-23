'use client';

import React, { useState } from 'react';

interface KeranjangTabProps {
    cart: any[];
    setCart: React.Dispatch<React.SetStateAction<any[]>>;
    sisaSaldo: number;
    setSisaSaldo: React.Dispatch<React.SetStateAction<number>>;
    setAllOrders: React.Dispatch<React.SetStateAction<any[]>>;
    allOrders: any[];
    userData: any;
    setCurrentTab: (tab: 'menu' | 'cart' | 'history' | 'profile') => void;
    setSelectedProduct?: React.Dispatch<React.SetStateAction<any>>;
}

export default function KeranjangTab({
    cart,
    setCart,
    sisaSaldo,
    setSisaSaldo,
    setAllOrders,
    setCurrentTab,
    setSelectedProduct
}: KeranjangTabProps) {

    // 1. STATE UTAMA
    const [orderType, setOrderType] = useState<'takeaway' | 'delivery'>('takeaway');
    const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'E-Wallet'>('Cash');
    const [onlineProvider, setOnlineProvider] = useState<string>('GoPay');

    // State Baru untuk Lokasi Pengantaran
    const [selectedRoom, setSelectedRoom] = useState<string>('Ruang 1');
    const [customRoom, setCustomRoom] = useState<string>('');

    // Generate daftar Ruang 1 sampai Ruang 44 otomatis
    const daftarRuang = Array.from({ length: 44 }, (_, i) => `Ruang ${i + 1}`);
    // Generate daftar Lab 1 sampai Lab 7 otomatis
    const daftarLab = Array.from({ length: 7 }, (_, i) => `Lab ${i + 1}`);

    // Gabungkan semua list lokasi sesuai request
    const opsiRuangan = [
        ...daftarRuang,
        ...daftarLab,
        'UKS',
        'Aula',
        'Lapangan Manatahan',
        'Lapangan Basket',
        'Ruang Guru',
        'Ruang TU',
        'Ruang Kesiswaan',
        'Ruang Kurikulum',
        'Perpustakaan',
        'Ruang Hubin',
        'Lainnya (Tulis Sendiri)'
    ];

    // Mengubah tipe order
    const handleOrderTypeChange = (type: 'takeaway' | 'delivery') => {
        setOrderType(type);
        if (type === 'delivery') {
            setPaymentMethod('E-Wallet'); // Wajib online kalau diantar
        }
    };

    const onlineProviders = [
        { id: 'gopay', name: 'GoPay', icon: '🟢' },
        { id: 'shopeepay', name: 'ShopeePay', icon: '🟠' },
        { id: 'dana', name: 'Dana', icon: '🔵' },
        { id: 'mbanking', name: 'M-Banking', icon: '🏦' },
    ];

    // 2. KALKULASI TOTAL BIAYA
    const subtotalBelanja = cart.reduce((sum, item) => sum + item.itemTotalPrice, 0);
    const biayaAdmin = orderType === 'delivery' ? 1000 : 0;
    const totalPembayaran = subtotalBelanja + biayaAdmin;

    // 3. HANDLER AKSI ITEM
    const handleRemoveItem = (indexToRemove: number) => {
        const konfirmasi = confirm("Apakah kamu yakin ingin menghapus menu ini dari keranjang?");
        if (konfirmasi) {
            setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
        }
    };

    const handleEditItem = (item: any, indexToRemove: number) => {
        if (setSelectedProduct) {
            setSelectedProduct(item.menuItem);
        }
        setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
        alert(`Dialihkan ke Menu Utama untuk mengatur ulang "${item.menuItem.name}".`);
        setCurrentTab('menu');
    };

    // 4. FUNGSI CHECKOUT
    const handleCheckout = () => {
        // Validasi jika memilih "Lainnya" tapi input teks kosong
        if (orderType === 'delivery' && selectedRoom === 'Lainnya (Tulis Sendiri)' && !customRoom.trim()) {
            alert('Silakan tulis nama ruangan/lokasi pengantaran kamu terlebih dahulu!');
            return;
        }

        if (paymentMethod === 'E-Wallet' && sisaSaldo < totalPembayaran) {
            alert(`Maaf, Saldo ${onlineProvider} kamu tidak mencukupi untuk melakukan transaksi sebesar Rp ${totalPembayaran.toLocaleString('id-ID')}!`);
            return;
        }

        if (paymentMethod === 'E-Wallet') {
            setSisaSaldo((prev) => prev - totalPembayaran);
        }

        // Tentukan teks lokasi pengantaran final
        const lokasiFinal = selectedRoom === 'Lainnya (Tulis Sendiri)' ? customRoom : selectedRoom;
        const infoLayanan = orderType === 'delivery' ? `Diantar ke ${lokasiFinal}` : 'Ambil Sendiri (Take Away)';

        const initialStatus = paymentMethod === 'Cash' ? 'Belum Bayar' : 'Diproses';
        const namaPaymentTerpilih = paymentMethod === 'E-Wallet' ? `Online (${onlineProvider})` : 'Cash (Bayar Kasir)';

        const newOrder = {
            id: `ORD-${Date.now().toString().slice(-5)}`,
            items: [...cart],
            total: totalPembayaran,
            date: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            status: initialStatus,
            orderType: infoLayanan, // <-- SEKARANG MENYIMPAN INFORMASI RUANGAN SECARA DETAIL
            paymentMethod: namaPaymentTerpilih
        };

        setAllOrders((prev) => [newOrder, ...prev]);
        setCart([]);

        if (paymentMethod === 'Cash') {
            alert('📦 Pesanan terkirim! Silakan bayar Cash langsung di kasir kantin saat mengambil.');
        } else {
            alert(`📦 Transaksi Sukses via ${onlineProvider}! Pesanan akan segera diantar ke ${lokasiFinal}.`);
        }

        setCurrentTab('history');
    };

    if (cart.length === 0) {
        return (
            <div className="w-full max-w-md mx-auto p-4 text-center text-gray-400 mt-12 text-sm flex flex-col items-center gap-3">
                <span className="text-4xl">🛒</span>
                Keranjang belanja kamu masih kosong.
            </div>
        );
    }

    return (
        <div className="space-y-4 animate-fade-in pb-6">
            <h3 className="font-bold text-gray-800 text-base mb-2">Daftar Belanjaan Kamu</h3>

            {/* List Item Belanjaan */}
            <div className="space-y-3">
                {cart.map((item, index) => (
                    <div key={index} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">
                                    {item.menuItem.name} <span className="text-xs text-red-600 font-black">({item.quantity}x)</span>
                                </h4>
                                {item.selectedToppings.length > 0 && (
                                    <p className="text-[10px] text-gray-400 mt-0.5">
                                        ➕ Topping: {item.selectedToppings.map((t: any) => t.name).join(', ')}
                                    </p>
                                )}
                                {item.notes && (
                                    <p className="text-[10px] text-amber-600 italic mt-0.5">
                                        📝 "{item.notes}"
                                    </p>
                                )}
                            </div>
                            <span className="font-black text-gray-800 text-sm whitespace-nowrap">
                                Rp {item.itemTotalPrice.toLocaleString('id-ID')}
                            </span>
                        </div>

                        <div className="flex justify-end gap-2 pt-2 border-t border-gray-50">
                            <button
                                onClick={() => handleEditItem(item, index)}
                                className="text-[11px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100"
                            >
                                ✏️ Edit
                            </button>
                            <button
                                onClick={() => handleRemoveItem(index)}
                                className="text-[11px] font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg hover:bg-red-100"
                            >
                                🗑️ Batal
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* OPSI LAYANAN (TAKEAWAY / DELIVERY) */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Opsi Ojek/Pengambilan:</label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => handleOrderTypeChange('takeaway')}
                            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${orderType === 'takeaway'
                                    ? 'bg-red-50 border-red-500 text-red-600 ring-2 ring-red-100'
                                    : 'bg-gray-50 border-gray-200 text-gray-500'
                                }`}
                        >
                            🏃‍♂️ Ambil Sendiri / Males Antri
                        </button>
                        <button
                            type="button"
                            onClick={() => handleOrderTypeChange('delivery')}
                            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${orderType === 'delivery'
                                    ? 'bg-red-50 border-red-500 text-red-600 ring-2 ring-red-100'
                                    : 'bg-gray-50 border-gray-200 text-gray-500'
                                }`}
                        >
                            🛵 Diantar ke Kelas (+Rp1.000)
                        </button>
                    </div>
                </div>

                {/* PILIHAN RUANGAN / SCROLL DROPDOWN (Hanya muncul jika memilih Diantar) */}
                {orderType === 'delivery' && (
                    <div className="pt-3 border-t border-gray-100 space-y-2 animate-fade-in">
                        <label className="text-xs font-bold text-gray-700 block">
                            📍 Pilih Lokasi Pengantaran:
                        </label>
                        <select
                            value={selectedRoom}
                            onChange={(e) => setSelectedRoom(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-800 px-3 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-500 transition-all cursor-pointer"
                        >
                            {opsiRuangan.map((ruang, idx) => (
                                <option key={idx} value={ruang}>
                                    {ruang}
                                </option>
                            ))}
                        </select>

                        {/* Input Teks Tambahan jika memilih 'Lainnya (Tulis Sendiri)' */}
                        {selectedRoom === 'Lainnya (Tulis Sendiri)' && (
                            <input
                                type="text"
                                placeholder="Contoh: Lab Komputer Gedung B, Depan Tangga..."
                                value={customRoom}
                                onChange={(e) => setCustomRoom(e.target.value)}
                                className="w-full bg-white border border-gray-200 text-gray-800 px-3 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-500 transition-all mt-1"
                            />
                        )}
                    </div>
                )}
            </div>

            {/* OPSI METODE UTAMA */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Metode Pembayaran:</label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            disabled={orderType === 'delivery'}
                            onClick={() => setPaymentMethod('Cash')}
                            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${orderType === 'delivery' ? 'opacity-40 cursor-not-allowed' : ''
                                } ${paymentMethod === 'Cash' && orderType !== 'delivery'
                                    ? 'bg-amber-50 border-amber-500 text-amber-700 ring-2 ring-amber-100'
                                    : 'bg-gray-50 border-gray-200 text-gray-500'
                                }`}
                        >
                            💵 Cash di Kasir
                        </button>
                        <button
                            type="button"
                            onClick={() => setPaymentMethod('E-Wallet')}
                            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${paymentMethod === 'E-Wallet'
                                    ? 'bg-green-50 border-green-500 text-green-700 ring-2 ring-green-100'
                                    : 'bg-gray-50 border-gray-200 text-gray-500'
                                }`}
                        >
                            💳 E-Wallet / Online
                        </button>
                    </div>
                </div>

                {/* SUB-OPSI PROVIDER ONLINE */}
                {paymentMethod === 'E-Wallet' && (
                    <div className="pt-2 border-t border-gray-100 space-y-1.5 animate-fade-in">
                        <label className="text-[11px] font-bold text-gray-400 block">Pilih Provider Online Wallet / Bank:</label>
                        <div className="grid grid-cols-2 gap-2">
                            {onlineProviders.map((prov) => (
                                <button
                                    key={prov.id}
                                    type="button"
                                    onClick={() => setOnlineProvider(prov.name)}
                                    className={`py-2 px-3 text-left text-xs font-bold rounded-xl border transition-all flex items-center gap-2 ${onlineProvider === prov.name
                                            ? 'bg-blue-50 border-blue-500 text-blue-600 ring-2 ring-blue-50'
                                            : 'bg-gray-50 border-gray-100 text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    <span>{prov.icon}</span>
                                    <span>{prov.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {orderType === 'delivery' && (
                    <p className="text-[10px] text-red-500 font-medium italic mt-1">
                        *Layanan antar ke kelas wajib menggunakan pembayaran E-Wallet/Online.
                    </p>
                )}
            </div>

            {/* RINGKASAN PEMBAYARAN */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                <div className="flex justify-between text-xs text-gray-500">
                    <span>Subtotal Pesanan</span>
                    <span>Rp {subtotalBelanja.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                    <span>Biaya Ongkir & Admin</span>
                    <span className={biayaAdmin > 0 ? 'text-gray-700 font-bold' : 'text-green-600 font-bold'}>
                        {biayaAdmin > 0 ? `Rp ${biayaAdmin.toLocaleString('id-ID')}` : 'GRATIS'}
                    </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 border-b pb-2">
                    <span>Metode yang Dipilih</span>
                    <span className="text-slate-700 font-bold text-[10px] uppercase">
                        {orderType === 'delivery'
                            ? `🛵 Ke ${selectedRoom === 'Lainnya (Tulis Sendiri)' ? customRoom || '...' : selectedRoom}`
                            : '🏃 Ambil'} ({paymentMethod === 'E-Wallet' ? onlineProvider : 'Cash'})
                    </span>
                </div>
                <div className="flex justify-between items-center pt-2">
                    <span className="text-xs font-bold text-gray-800">Total Pembayaran</span>
                    <span className="text-base font-black text-red-600">
                        Rp {totalPembayaran.toLocaleString('id-ID')}
                    </span>
                </div>
            </div>

            {/* TOMBOL BAYAR */}
            <button
                onClick={handleCheckout}
                className={`w-full text-white py-3.5 rounded-xl font-bold text-xs shadow-md active:scale-[0.99] transition-all mt-2 ${paymentMethod === 'Cash'
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600'
                        : 'bg-gradient-to-r from-red-600 to-red-700'
                    }`}
            >
                {paymentMethod === 'Cash'
                    ? '🛎️ Pesan Sekarang (Bayar di Kasir)'
                    : `💳 Bayar Sekarang via ${onlineProvider}`}
            </button>
        </div>
    );
}