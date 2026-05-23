'use client';

interface ProfileTabProps {
    userData: {
        name: string;
        class: string;
        role: string;
    };
    sisaSaldo: number; // SINKRONISASI SALDO GLOBAL
    onOpenSettings: () => void;
}

export default function ProfileTab({ userData, sisaSaldo, onOpenSettings }: ProfileTabProps) {
    return (
        <div className="max-w-md mx-auto space-y-4 pb-4 animate-fade-in relative">

            {/* 1. KARTU IDENTITAS */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center relative overflow-hidden mt-2">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 to-red-800 shadow-sm"></div>
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-2xl mx-auto mb-3 border border-red-100 shadow-inner">
                    👤
                </div>
                <h3 className="font-bold text-base text-gray-800 tracking-wide">{userData.name}</h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5 uppercase tracking-wider">
                    {userData.class} • Akun {userData.role === 'siswa' ? 'Siswa' : 'Kantin'}
                </p>
                <div className="mt-2 inline-block bg-green-50 text-green-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-green-100">
                    ● Akun Aktif
                </div>

                {/* TOMBOL EDIT PROFIL DI DALAM KARTU */}
                <div className="mt-4 pt-3 border-t border-gray-50">
                    <button
                        onClick={onOpenSettings}
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-red-600 bg-red-50 px-4 py-2 rounded-xl border border-red-100 hover:bg-red-100 active:scale-95 transition-all"
                    >
                        ✏️ Edit Profil Kamu
                    </button>
                </div>
            </div>

            {/* 2. KARTU SISA SALDO (Tambahan Biar Sinkronisasi Saldo Muncul di Layar) */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-700 relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Sisa Saldo Kantin
                </p>
                <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xs font-bold text-slate-300">Rp</span>
                    <span className="text-2xl font-black tracking-tight">
                        {sisaSaldo.toLocaleString('id-ID')}
                    </span>
                </div>
            </div>

            {/* 3. MENU NAVIGASI PROFIL */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-100">
                <button
                    onClick={onOpenSettings}
                    className="w-full flex justify-between items-center px-4 py-3.5 hover:bg-gray-50 text-left transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <span className="text-base text-gray-500">⚙️</span>
                        <span className="text-xs font-bold text-gray-700">Pengaturan Akun</span>
                    </div>
                    <span className="text-gray-400 text-[10px]">➔</span>
                </button>

                <button className="w-full flex justify-between items-center px-4 py-3.5 hover:bg-gray-50 text-left transition-colors">
                    <div className="flex items-center gap-3">
                        <span className="text-base text-gray-500">🛡️</span>
                        <span className="text-xs font-bold text-gray-700">Kebijakan Privasi</span>
                    </div>
                    <span className="text-gray-400 text-[10px]">➔</span>
                </button>

                <button className="w-full flex justify-between items-center px-4 py-3.5 hover:bg-red-50 text-left transition-colors group">
                    <div className="flex items-center gap-3">
                        <span className="text-base">🚪</span>
                        <span className="text-xs font-bold text-red-600">Keluar Akun</span>
                    </div>
                    <span className="text-red-400 text-[10px]">➔</span>
                </button>
            </div>

            <p className="text-[10px] text-center text-gray-400 font-medium tracking-wide pt-2">
                SmartCanteen Moklet v1.0.0
            </p>
        </div>
    );
}