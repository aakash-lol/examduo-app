export type Course = {
  id: string;
  title: string;
  dates: string;
  price: string;
  mrp: string;
  discount: string;
  exam: string;
};

export const courses: Course[] = [
  { id: '1', title: 'CHAMP-III 2026-27', dates: '28 Oct – 31 Dec 26', price: '₹2,999', mrp: '₹4,284', discount: '30% OFF', exam: 'JEE Main' },
  { id: '2', title: 'Prakhar Integrated-1 2027-28', dates: '28 Oct – 31 Dec 26', price: '₹2,999', mrp: '₹4,284', discount: '30% OFF', exam: 'JEE Advanced' },
  { id: '3', title: 'CHAMP-III 2026-27', dates: '28 Oct – 31 Dec 26', price: '₹2,999', mrp: '₹4,284', discount: '30% OFF', exam: 'NEET' },
];

export const filters = ['All', 'JEE Main', 'JEE Advanced', 'NEET', 'Target 2027', 'CUET', 'Target 2028'];
export const years = ['2026', '2025', '2024', '2023', '2022', '2021'];

export const toppers = [
  { id: 't1', name: 'Udyan Goyal', rank: 'AIR 66', exam: 'JEE Advanced 2026', photo: require('../../assets/topper1.png') },
  { id: 't2', name: 'Dhruvi Chhabra', rank: 'AIR 272', exam: 'JEE Advanced 2026', photo: require('../../assets/topper2.png') },
  { id: 't3', name: 'Keshav Bansal', rank: 'AIR 382', exam: 'JEE Advanced 2026', photo: null },
];
