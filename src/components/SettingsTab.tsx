'use client';

import { useState } from 'react';

interface SettingsTabProps {
    userData: {
        name: string;
        class: string;
        role: string;
    };
    onSave: (newData: { name: string; class: string; role: 'siswa' | 'kantin' }) => void;
    onBack: () => void;
}

export default function SettingsTab({ userData, onSave, onBack }: SettingsTabProps) {
    const [inputName, setInputName] = useState(userData.name);
    const [inputClass, setInputClass] = useState(userData.class);
    const [notification, setNotification] = useState(true);

    const handleSaveTrigger = () => {
        if (!inputName.trim() || !inputClass.trim()) {
            alert('Nama dan Kelas tidak boleh kosong!');
            return;
        }
        onSave({
            name: inputName,
            class: inputClass,
            role: userData.role as 'siswa' | 'kantin'
        });
        alert('Pengaturan berhasil disimpan!');
        onBack();
    };

    return (
        <div className="space-y-5 animate-fade-in">
            {/* Tombol Back (Warna Di-Aman-kan) */}
            <button
                onClick={onBack}
                className="text-xs font-bold text-red-700 flex items-center gap-1 bg-red-50 px-3 py-1.5 rounded-xl border border-red-600/10"
            >
                ⬅ Kembali ke Profil
            </button>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                <h3 className="font-black text-gray-800 text-base border-b pb-2">Edit Informasi Profil</h3>

                {/* Input Nama */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Nama Lengkap</label>
                    <input
                        type="text"
                        value={inputName}
                        onChange={(e) => setInputName(e.target.value)}
                        className="w-full text-xs p-3 bg-gray-50 border rounded-xl focus:outline-none focus:border-red-600/40 text-gray-800 font-medium"
                        placeholder="Masukkan nama lengkap..."
                    />
                </div>

                {/* Input Kelas */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Kelas / Penempatan</label>
                    <input
                        type="text"
                        value={inputClass}
                        onChange={(e) => setInputClass(e.target.value)}
                        className="w-full text-xs p-3 bg-gray-50 border rounded-xl focus:outline-none focus:border-red-600/40 text-gray-800 font-medium"
                        placeholder="Contoh: XI IRPL 2..."
                    />
                </div>
            </div>

            {/* Preferensi Aplikasi */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                <h3 className="font-black text-gray-800 text-base border-b pb-2">Preferensi Aplikasi</h3>

                <div className="flex justify-between items-center">
                    <div>
                        <h4 className="text-xs font-bold text-gray-800">Notifikasi Antrean</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">Kirim pemberitahuan saat makanan siap diambil</p>
                    </div>
                    <input
                        type="checkbox"
                        checked={notification}
                        onChange={() => setNotification(!notification)}
                        className="w-4 h-4 rounded text-red-600 focus:ring-red-600 border-gray-300 cursor-pointer"
                    />
                </div>
            </div>

            {/* Tombol Aksi Simpan */}
            <button
                onClick={handleSaveTrigger}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition-all active:scale-[0.99] text-center"
            >
                💾 Simpan Perubahan
            </button>
        </div>
    );
}