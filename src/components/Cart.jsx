import React, { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
    const { cartItems, removeFromCart, clearCart } = useContext(CartContext)

    const total = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.price, 0);
    }, [cartItems]);

    return (
        <div>
            <h2>Кошик {cartItems.length}</h2>
            <h3>Загальна сума: ${total}</h3>
            <button onClick={() => clearCart()}>Очистити кошик</button>
            <ul>
                {cartItems.map(item => (
                    <li key={item.cartItemId}>{item.name} - {item.price}
                        <button onClick={() => removeFromCart(item.cartItemId)}>Видалити</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}