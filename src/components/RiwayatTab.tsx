'use client';

import React, { useState } from 'react';
import { Clock, RefreshCw, Truck, CheckCircle, XCircle } from 'lucide-react';

interface RiwayatTabProps {
    orders: any[];
}

export default function RiwayatTab({ orders }: RiwayatTabProps) {
    // State untuk menyimpan filter status yang sedang aktif (default: 'Diproses')
    const [activeFilter, setActiveFilter] = useState<string>('Diproses');

    // 1. HITUNG JUMLAH PESANAN PER STATUS SECARA DINAMIS
    const getCount = (status: string) => {
        return orders.filter((order) => order.status === status).length;
    };

    const statusItems = [
        { id: 1, label: 'Belum Bayar', icon: <Clock className="w-5 h-5 text-white" />, statusKey: 'Belum Bayar', count: getCount('Belum Bayar') },
        { id: 2, label: 'Diproses', icon: <RefreshCw className="w-5 h-5 text-white" />, statusKey: 'Diproses', count: getCount('Diproses') },
        { id: 3, label: 'Dikirim', icon: <Truck className="w-5 h-5 text-white" />, statusKey: 'Dikirim', count: getCount('Dikirim') },
        { id: 4, label: 'Selesai', icon: <CheckCircle className="w-5 h-5 text-white" />, statusKey: 'Selesai', count: getCount('Selesai') },
        { id: 5, label: 'Dibatalkan', icon: <XCircle className="w-5 h-5 text-white" />, statusKey: 'Dibatalkan', count: getCount('Dibatalkan') },
    ];

    // 2. FILTER DAFTAR ORDERS BERDASARKAN FILTER YANG DIPILIH USER
    const filteredOrders = orders.filter((order) => order.status === activeFilter);

    // 3. HELPER UNTUK MENENTUKAN WARNA BADGE STATUS
    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Belum Bayar':
                return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'Diproses':
                return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'Dikirim':
                return 'bg-purple-50 text-purple-700 border-purple-200';
            case 'Selesai':
                return 'bg-green-50 text-green-700 border-green-200';
            case 'Dibatalkan':
                return 'bg-red-50 text-red-700 border-red-200';
            default:
                return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="w-full max-w-md mx-auto space-y-4">
            {/* Status Bar (Bisa Diklik Untuk Filter) */}
            <div className="w-full bg-white py-4 px-2 rounded-2xl shadow-sm border border-gray-100 my-2">
                <div className="grid grid-cols-5 gap-1">
                    {statusItems.map((item) => {
                        const isActive = activeFilter === item.statusKey;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveFilter(item.statusKey)}
                                className="flex flex-col items-center justify-center cursor-pointer group relative focus:outline-none transition-all"
                            >
                                {/* Lingkaran Icon Berganti Warna saat Aktif */}
                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-all ${isActive
                                            ? 'bg-gradient-to-br from-red-600 to-red-700 scale-105 ring-4 ring-red-50'
                                            : 'bg-gradient-to-br from-gray-400 to-gray-500 opacity-60 group-hover:opacity-100'
                                        }`}
                                >
                                    {item.icon}
                                </div>

                                {/* Badge Angka/Count di pojok icon */}
                                {item.count > 0 && (
                                    <span className="absolute top-0 right-2 bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black min-w-[16px] text-center border border-white shadow-sm">
                                        {item.count}
                                    </span>
                                )}

                                {/* Label teks di bawah icon */}
                                <span
                                    className={`text-[9px] font-bold text-center mt-1.5 leading-tight transition-colors ${isActive ? 'text-red-600 font-black' : 'text-gray-500'
                                        }`}
                                >
                                    {item.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Konten Riwayat Dinamis Berdasarkan Filter Status */}
            <div className="space-y-3">
                <div className="flex justify-between items-center px-1">
                    <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">
                        Status: {activeFilter}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-bold">
                        {filteredOrders.length} Pesanan
                    </span>
                </div>

                {filteredOrders.length === 0 ? (
                    <div className="text-center text-gray-400 py-12 text-xs flex flex-col items-center gap-2 bg-white rounded-2xl border border-dashed border-gray-200">
                        <span className="text-3xl">📦</span>
                        Belum ada transaksi dengan status "{activeFilter}".
                    </div>
                ) : (
                    filteredOrders.map((order) => (
                        <div key={order.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2 animate-fade-in">
                            <div className="flex justify-between items-center border-b pb-1.5">
                                <span className="text-xs font-black text-gray-700">{order.id}</span>
                                {/* Badge Status Dinamis */}
                                <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-black border ${getStatusStyle(order.status)}`}>
                                    {order.status === 'Diproses' && '⏳ '}
                                    {order.status === 'Belum Bayar' && '💳 '}
                                    {order.status === 'Dikirim' && '🛵 '}
                                    {order.status === 'Selesai' && '✅ '}
                                    {order.status === 'Dibatalkan' && '❌ '}
                                    {order.status} ({order.date})
                                </span>
                            </div>

                            {/* Daftar Makanan yang dibeli */}
                            <div className="space-y-1">
                                {order.items.map((it: any, i: number) => (
                                    <p key={i} className="text-xs text-gray-600 font-medium">
                                        • {it.menuItem.name} <span className="font-bold text-gray-800">x{it.quantity}</span>
                                    </p>
                                ))}
                            </div>

                            {/* Total Pembayaran */}
                            <div className="flex justify-between items-center pt-1 border-t text-xs">
                                <span className="text-gray-400 font-medium">Total (+ Admin)</span>
                                <span className="font-black text-red-600">Rp {order.total.toLocaleString('id-ID')}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}