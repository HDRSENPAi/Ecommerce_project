// composables/useCart.ts
import { reactive, computed, watch } from "vue";

export type Product = {
  img: string;
  title: string;
  price: number;
  qty: number;
};

const saved = localStorage.getItem("products");
const products = reactive<Product[]>(saved ? JSON.parse(saved) : []);

watch(
  products,
  () => {
    localStorage.setItem("products", JSON.stringify(products));
  },
  { deep: true }
);

// Computed properties
const prodNum = computed(() => products.reduce((acc, p) => acc + p.qty, 0));

function addToCart(product: Omit<Product, "qty">) {
  const existing = products.find((p) => p.title === product.title);
  if (existing) existing.qty++;
  else products.push({ ...product, qty: 1 });
}

function updateQty(title: string, delta: number) {
  const product = products.find((p) => p.title === title);
  if (product) {
    product.qty += delta;
    if (product.qty <= 0) {
      const index = products.indexOf(product);
      products.splice(index, 1);
    }
  }
}

const deleteAll = () => products.splice(0);

const totalPrice = computed(() =>
  products.reduce((total, p) => total + p.price * p.qty, 0)
);

export const useCart = () => {
  return {
    products,
    prodNum,
    totalPrice,
    addToCart,
    updateQty,
    deleteAll,
  };
};
