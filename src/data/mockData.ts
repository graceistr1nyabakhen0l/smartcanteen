export interface Topping {
    id: string;
    name: string;
    price: number;
}

export interface MenuItem {
    id: string;
    name: string;
    price: number;
    category: string;
    stallName: string;
    toppings?: {         // Jalur opsional pakai tanda tanya (?)
        id: string;
        name: string;
        price: number;
    }[];
}

export const MOCK_STALLS = [
    { id: 's1', name: 'Stan Bu Ani', desc: 'Spesialis Bakso Malang & Soto Ayam', icon: '🍲' },
    { id: 's2', name: 'Stan Pak Joko', desc: 'Aneka Jus Segar & Minuman Dingin', icon: '🍹' },
    { id: 's3', name: 'Stan Mang Udin', desc: 'Gorengan, Batagor, & Camilan', icon: '🥟' }
];

export const mockMenuItems: MenuItem[] = [
    {
        id: 'm1',
        name: 'Bakso Malang Komplit',
        price: 12000,
        category: 'MAKANAN',
        stallName: 'Stan Bu Ani',
        toppings: [
            { id: 't1', name: 'Ekstra Pentol Besar', price: 3000 },
            { id: 't2', name: 'Ekstra Siomay Kering', price: 1500 },
            { id: 't3', name: 'Tambah Tahu Bakso', price: 2000 }
        ]
    },
    {
        id: 'm2',
        name: 'Soto Ayam Lamongan',
        category: 'MAKANAN',
        price: 10000,
        stallName: 'Stan Bu Ani'
    },
    {
        id: 'm3',
        name: 'Es Teh Manis Jumbo',
        category: 'MINUMAN',
        price: 3000,
        stallName: 'Stan Pak Joko'
    },
    {
        id: 'm4',
        name: 'Jus Alpukat Sehat',
        category: 'MINUMAN',
        price: 7000,
        stallName: 'Stan Pak Joko'
    }
];