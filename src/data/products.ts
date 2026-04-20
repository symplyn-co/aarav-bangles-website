import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  code: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Stylish Glass Bangles",
    category: "Glass",
    image: product1,
    description: "Latest glass bangles in simple and stylish designs. Perfect for daily use and regular wear.",
    code: "AB-GL-001",
  },
  {
    id: "2",
    name: "Fancy Plastic Bangles",
    category: "Plastic",
    image: product2,
    description: "Colorful plastic bangles in trendy designs. Good quality and suitable for all occasions.",
    code: "AB-PL-002",
  },
  {
    id: "3",
    name: "Designer Bangles Set",
    category: "Fancy",
    image: product3,
    description: "Attractive bangles set with modern designs. Perfect for functions and festive wear.",
    code: "AB-FN-003",
  },
  {
    id: "4",
    name: "Daily Wear Bangles",
    category: "Daily Wear",
    image: product4,
    description: "Simple and lightweight bangles for everyday use. Comfortable and easy to wear.",
    code: "AB-DW-004",
  },
  {
    id: "5",
    name: "Wedding Special Bangles",
    category: "Bridal",
    image: product5,
    description: "Beautiful bangles for weddings and special occasions. Stylish designs with good finish.",
    code: "AB-BR-005",
  },
  {
    id: "6",
    name: "Latest Fancy Collection",
    category: "Fancy",
    image: product6,
    description: "New trending bangles in different styles and colors. Best for both retail and bulk orders.",
    code: "AB-FN-006",
  },
];

export const categories = [
  { name: "Bridal", slug: "bridal" },
  { name: "Fancy", slug: "fancy" },
  { name: "Daily Wear", slug: "daily-wear" },
];
