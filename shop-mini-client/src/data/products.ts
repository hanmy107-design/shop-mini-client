export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "DreamBox Hộp Quà Starlight",
    price: 290000,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
    category: "Hộp quà",
    stock: 14,
  },
  {
    id: 2,
    name: "Đèn Ngủ",
    price: 360000,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    category: "Decor",
    stock: 7,
  },
  {
    id: 3,
    name: "Máy Phát Nhạc Chill Retro",
    price: 540000,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
    category: "Đồ công nghệ",
    stock: 0,
  },
  {
    id: 4,
    name: "Sổ Tay & Sticker Dreamland",
    price: 125000,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80",
    category: "Văn phòng phẩm",
    stock: 25,
  },
  {
    id: 5,
    name: "Nến Thơm Hương Vân Mây",
    price: 175000,
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=600&q=80",
    category: "Thư giãn",
    stock: 11,
  },
  {
    id: 6,
    name: "Gấu Bông Thỏ Mơ Màng ",
    price: 230000,
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSHkM6lM4HI79q3uSuRYoPIjg6ODM08o9ZUL9sSDREZ3SebjHofvriokn3rnSiK55bN7IlJ1H7opUPTOtIsHdShuJKTEKstWhLwVIPXQOsS7N8aiITCl7yI&usqp=CAc",
    category: "Quà tặng",
    stock: 9,
  },
  {
    id: 7,
    name: "Hộp Quà Sinh Nhật Pastel",
    price: 320000,
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=600&q=80",
    category: "Hộp quà",
    stock: 12,
  },
  {
    id: 8,
    name: "Gương Để Bàn Viền Đèn LED",
    price: 265000,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80",
    category: "Decor",
    stock: 6,
  },
];