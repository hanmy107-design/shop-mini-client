import type { Product } from "../data/products";

export type SortOrder = "asc" | "desc";

export type ProductFilter = {
  keyword?: string;
  category?: string;
  maxPrice?: number;
  sort?: SortOrder;
};

export function getCategories(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.category))];
}

export function filterProducts(
  products: Product[],
  filter: ProductFilter = {}
): Product[] {
  const { keyword = "", category, maxPrice, sort } = filter;
  const kw = removeDiacritics(keyword);

  const result = products.filter((p) => {
    const normalizedName = removeDiacritics(p.name);
    const matchKeyword = !kw || normalizedName.includes(kw);
    const matchCategory = !category || p.category === category;
    const matchPrice = maxPrice === undefined || p.price <= maxPrice;
    return matchKeyword && matchCategory && matchPrice;
  });

  if (sort === "asc") return [...result].sort((a, b) => a.price - b.price);
  if (sort === "desc") return [...result].sort((a, b) => b.price - a.price);
  return result;
}

// Tìm sản phẩm theo khoảng giá
export function searchByPriceRange(
  products: Product[],
  min: number,
  max: number
): Product[] {
  return products.filter((p) => p.price >= min && p.price <= max);
}

// Thống kê số lượng sản phẩm theo danh mục
export function groupByCategory(
  products: Product[]
): Record<string, number> {
  return products.reduce<Record<string, number>>((result, product) => {
    result[product.category] = (result[product.category] || 0) + 1;
    return result;
  }, {});
}

export function removeDiacritics(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}