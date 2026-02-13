import { User, UserRole, Job } from './types';

export const MOCK_USER_HOMEOWNER: User = {
    id: 'u1',
    name: 'أحمد عبد الله',
    email: 'ahmed@example.com',
    role: UserRole.HOMEOWNER,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDCmJu90Rvrid0XtvjRQqccy7_nKmvS92sfcBSBXpmRACONkRZXv00u1t9AHW2jKsbBsy-BL2mhHJ3ALlMV5aMKCs9TwV9YVIrId7ahlOxnCSVrBNdFqeE5VnTv1YJTXwI0ft21wT4pSTt4wTNdoD9PAtwQIMXtVlONmJSKh-AZYgsPtmp1gwL79agDtaTgwscNEcE6ZgfWdHdQH3aO8_ewIHekAePydPSvDR-q48p43m4RRSQj2xHWZw1rUmQLc3MH3jNjLy74A',
    location: 'الخرطوم، السودان'
};

export const MOCK_USER_CRAFTSMAN: User = {
    id: 'c1',
    name: 'أحمد النجار',
    email: 'carpenter@example.com',
    role: UserRole.CRAFTSMAN,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEEdjXKs38IGRogOy5EJlRl-xNU9YraZktL1UblZyruRcWanBlgzo7Oj3gyolUDQfe1GbCf4VYirHVE80uQ7liQTR8uzQ21Mg1U5DwvMq1efYrv3ssNsjcMulsiDiDPjrMbU9c7LLzZ_a2ffsoTQM9iRokciS5hqJlL0Vo7F-2ndr1ojBOsxYFw1T7zJHVQsMPejqQQrkSR3otdFTxJ2O893DR3pZat0lkoT-K8DgsDvCDRcnI_AOE6FrvDdAY5lZQcoNlO66Pyg',
    location: 'أم درمان، السودان',
    isVerified: true
};

export const CATEGORIES = [
    { id: 'ac', name: 'تكييف', icon: 'ac_unit', color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'plumbing', name: 'سباكة', icon: 'plumbing', color: 'text-green-600', bg: 'bg-green-50' },
    { id: 'electric', name: 'كهرباء', icon: 'bolt', color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'carpentry', name: 'نجارة', icon: 'carpenter', color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 'painting', name: 'دهانات', icon: 'format_paint', color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'cleaning', name: 'نظافة', icon: 'cleaning_services', color: 'text-teal-600', bg: 'bg-teal-50' },
];

export const MOCK_JOBS: Job[] = [
    {
        id: 'j1',
        title: 'إصلاح تسرب طارئ',
        category: 'plumbing',
        status: 'completed',
        date: '24 أكتوبر 2023',
        price: 15000,
        craftsmanName: 'محمد أحمد',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjgM9iWqRKbKH7euxko2e6qNdRi6XKLPgB2UHRT46EscPfZbtUOCNnEVhCHLSFKDCoQYp9XNuUVnIpU1_oTP41nBTgno9evHlHQKRZq71P6xf_31vCZ3X_nVQnMPf6BqE3inRIMk5U34zxYltrFwSBIRAC5nbu2nazrdNhzxBnxPwQIlHYDtnoJD3Z-OEPGSZtGI623vuEAxTL-vcuEV-5jECDmJ4qwLQWB1QYMxz3DI9xgnr-Uj3qgLDCwK2RYRfFq6h5rCGC3A'
    },
    {
        id: 'j2',
        title: 'تركيب إضاءة',
        category: 'electric',
        status: 'cancelled',
        date: '12 سبتمبر 2023',
        price: 6000,
        craftsmanName: 'كهرباء النيلين'
    }
];