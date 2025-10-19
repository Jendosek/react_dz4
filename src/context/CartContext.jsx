import React, { useState, createContext } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (product) => {
        const newItem = {
            ...product,
            cartItemId: Date.now()
        }

        setCartItems([...cartItems, newItem]);
    }

    const removeFromCart = (cartItemId) => {
        const newCart = cartItems.filter(item => item.cartItemId !== cartItemId)
        setCartItems(newCart);
    }

    const clearCart = () => {
        setCartItems([])
    }

    return (
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, clearCart}}>
            {children}
        </CartContext.Provider>
    )
}