import type { Product } from "../data/products";

const DATA_URL = "/data/products.json";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(DATA_URL);
  if (!res.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${res.status})`);
  }
  const data: Product[] = await res.json();
  return data.filter((p) => p.stock > 0);
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}