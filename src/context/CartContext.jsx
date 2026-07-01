import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // ==========================
  // STATE
  // ==========================

  const [cart, setCart] = useState([]);

  const [customer, setCustomer] = useState({
    nama: "",
    nomor: "",
    alamat: "",
    catatan: "",
    metode: "pickup",
  });

  // ==========================
  // TAMBAH PRODUK
  // ==========================

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item.id === product.id);

      if (exist) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty + product.qty,
                catatan: product.catatan || item.catatan,
              }
            : item
        );
      }

      return [...prevCart, product];
    });
  };

  // ==========================
  // HAPUS PRODUK
  // ==========================

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // ==========================
  // TAMBAH QTY
  // ==========================

  const increase = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item
      )
    );
  };

  // ==========================
  // KURANG QTY
  // ==========================

  const decrease = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: Math.max(1, item.qty - 1),
            }
          : item
      )
    );
  };

  // ==========================
  // KOSONGKAN KERANJANG
  // ==========================

  const clearCart = () => {
    setCart([]);
  };

  // ==========================
  // CUSTOMER
  // ==========================

  const updateCustomer = (data) => {
    setCustomer((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const resetCustomer = () => {
    setCustomer({
      nama: "",
      nomor: "",
      alamat: "",
      catatan: "",
      metode: "pickup",
    });
  };

  // ==========================
  // TOTAL
  // ==========================

  const totalItem = useMemo(() => {
    return cart.reduce((total, item) => total + item.qty, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce(
      (total, item) => total + item.qty * Number(item.harga),
      0
    );
  }, [cart]);

  const ongkir = customer.metode === "delivery" ? 5000 : 0;

  const grandTotal = subtotal + ongkir;

  // ==========================
  // VALUE
  // ==========================

  return (
    <CartContext.Provider
      value={{
        // cart
        cart,
        addToCart,
        removeItem,
        increase,
        decrease,
        clearCart,

        // customer
        customer,
        updateCustomer,
        resetCustomer,

        // total
        totalItem,
        subtotal,
        ongkir,
        grandTotal,

        // kompatibilitas dengan kode lama
        totalHarga: subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);