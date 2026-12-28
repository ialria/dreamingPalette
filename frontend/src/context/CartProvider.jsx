
import { useEffect, useState } from "react";
import { CartContext } from "./CartContext";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);


const addToCart = (product) => {
  setCartItems((currentItems) => {
    const type = (
      product.type ||
      product.artworkType ||
      ""
    ).toLowerCase();

    const isOriginal = type === "original";

    const existingItem = currentItems.find(
      (item) => item.id === product.id
    );

    // Original artwork can only be added once.
    if (existingItem && isOriginal) {
      return currentItems;
    }

    // Prints can have their quantity increased.
    if (existingItem) {
      return currentItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    // Add a new artwork with an initial quantity of one.
    return [...currentItems, { ...product, quantity: 1 }];
  });
};


  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };


const updateQuantity = (productId, change) => {
  setCartItems((currentItems) =>
    currentItems.map((item) => {
      if (item.id !== productId) {
        return item;
      }

      const type = (
        item.type ||
        item.artworkType ||
        ""
      ).toLowerCase();

      if (type === "original") {
        return item;
      }

      const newQuantity = item.quantity + change;

      return {
        ...item,
        quantity: Math.max(1, newQuantity),
      };
    })
  );
};


  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Display the complete updated cart in the console
  useEffect(() => {
    console.log("Updated Cart:", cartItems);
    console.log("Total Items:", cartCount);
  }, [cartItems, cartCount]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
