
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState([]);

    // Add Product
    const addToCart = (product, quantity) => {

        const exist = cartItems.find(
            item => item._id === product._id
        );

        if (exist) {

            setCartItems(
                cartItems.map(item =>
                    item._id === product._id
                        ? {
                              ...item,
                              quantity: item.quantity + quantity,
                          }
                        : item
                )
            );

        } else {

            setCartItems([
                ...cartItems,
                {
                    ...product,
                    quantity,
                },
            ]);

        }
    };

    // Remove Product

    const removeFromCart = (id) => {

        setCartItems(
            cartItems.filter(item => item._id !== id)
        );

    };

    // Increase Quantity

    const increaseQty = (id) => {

        setCartItems(

            cartItems.map(item =>
                item._id === id
                    ? {
                          ...item,
                          quantity: item.quantity + 1,
                      }
                    : item
            )

        );

    };

    // Decrease Quantity

    const decreaseQty = (id) => {

        setCartItems(

            cartItems.map(item =>
                item._id === id
                    ? {
                          ...item,
                          quantity:
                              item.quantity > 1
                                  ? item.quantity - 1
                                  : 1,
                      }
                    : item
            )

        );

    };

    // Clear Cart

    const clearCart = () => {

        setCartItems([]);

    };

    return (

        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQty,
                decreaseQty,
                clearCart,
            }}
        >

            {children}

        </CartContext.Provider>

    );

};

export const useCart = () => useContext(CartContext);