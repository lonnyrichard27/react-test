import type { Product, ProductsResponse } from "@/types/product";

export const mockProducts: Product[] = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    description: "Popular mascara known for its volumizing effect.",
    price: 9.99,
    discountPercentage: 7.17,
    rating: 4.94,
    stock: 5,
    brand: "Essence",
    category: "beauty",
    thumbnail: "https://dummyjson.com/image/i/products/1/thumbnail.jpg",
    images: ["https://dummyjson.com/image/i/products/1/1.jpg"],
    tags: ["beauty", "mascara"],
    meta: {
      createdAt: "2024-05-23T08:56:21.618Z",
      updatedAt: "2024-05-23T08:56:21.618Z",
    },
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    description: "A versatile eyeshadow palette with a built-in mirror.",
    price: 19.99,
    discountPercentage: 5.5,
    rating: 3.28,
    stock: 44,
    brand: "Glamour Beauty",
    category: "beauty",
    thumbnail: "https://dummyjson.com/image/i/products/2/thumbnail.jpg",
    images: ["https://dummyjson.com/image/i/products/2/1.jpg"],
    tags: ["beauty", "eyeshadow"],
    meta: {
      createdAt: "2024-05-23T08:56:21.618Z",
      updatedAt: "2024-05-23T08:56:21.618Z",
    },
  },
  {
    id: 3,
    title: "Powder Canister",
    description: "Finely milled face powder in a convenient canister.",
    price: 14.99,
    discountPercentage: 18.14,
    rating: 3.82,
    stock: 59,
    brand: "Velvet Touch",
    category: "beauty",
    thumbnail: "https://dummyjson.com/image/i/products/3/thumbnail.jpg",
    images: [],
    tags: ["beauty", "face powder"],
    meta: {
      createdAt: "2024-05-23T08:56:21.618Z",
      updatedAt: "2024-05-23T08:56:21.618Z",
    },
  },
];

export const mockProductsResponse: ProductsResponse = {
  products: mockProducts,
  total: 3,
  skip: 0,
  limit: 10,
};
