// Chạy: node playground/test-cart.ts
import { products } from "../src/data/products.ts";
import { addToCart, updateQuantity, removeFromCart, countItems, calcTotal } from "../src/utils/cart.ts";
import type { CartItem } from "../src/utils/cart.ts";
import { formatPrice } from "../src/utils/format.ts";
import { filterProducts, getCategories, searchByPriceRange, groupByCategory } from "../src/utils/product.ts";

let cart: CartItem[] = [];
cart = addToCart(cart, products[0]);      
cart = addToCart(cart, products[0], 2);   
cart = addToCart(cart, products[3]);      
console.log("Số sản phẩm:", countItems(cart));   
console.log("Tổng tiền:", formatPrice(calcTotal(cart))); 

cart = updateQuantity(cart, products[0].id, 1);
cart = removeFromCart(cart, products[3].id);
console.log(cart.map((i) => `${i.product.name} x${i.quantity}`));

console.log("Danh mục:", getCategories(products));
console.log(
  "Hộp quà, giá tăng dần:",
  filterProducts(products, { category: "Hộp quà", sort: "asc" }).map((p) => p.name)
);
console.log(
  "Tìm 'gấu', tối đa 300k:",
  filterProducts(products, { keyword: "gấu", maxPrice: 300000 }).map((p) => p.name)
);

console.log(
  "Giá từ 150k đến 450k:",
  searchByPriceRange(products, 150000, 450000).map((p) => `${p.name} (${formatPrice(p.price)})`)
);

console.log("Số lượng theo danh mục:", groupByCategory(products));