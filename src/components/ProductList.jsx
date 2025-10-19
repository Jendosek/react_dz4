import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductList() {
    const products = [
        { id: 1, name: "Ноутбук", price: 1200 },
        { id: 2, name: "Навушники", price: 150 },
        { id: 3, name: "Мишка", price: 80 },
    ];

    const { addToCart } = useContext(CartContext)

    return (
        <div>
            <h2>Список товарів</h2>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>
                        {product.name} - ${product.price}
                        <button onClick={() => addToCart(product)}>Додати в кошик</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}