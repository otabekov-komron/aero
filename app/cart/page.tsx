'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore();

    const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'https://store.factoreld.com';

    if (items.length === 0) {
        return (
            <main className="cart-page">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link href="/store" className="back-link">
                            <ArrowLeft size={20} />
                            <span>Back to Store</span>
                        </Link>

                        <div className="cart-empty">
                            <ShoppingBag size={80} />
                            <h1>Your Cart is Empty</h1>
                            <p>Add some products to get started!</p>
                            <Link href="/store" className="btn btn--primary">
                                Continue Shopping
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </main>
        );
    }

    return (
        <main className="cart-page">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Link href="/store" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Store</span>
                    </Link>

                    <div className="cart-header">
                        <h1>Shopping Cart</h1>
                        <button onClick={clearCart} className="btn btn--secondary">
                            Clear Cart
                        </button>
                    </div>

                    <div className="cart-content">
                        <div className="cart-items">
                            {items.map((item, index) => {
                                const productImage = item.product.images?.[0]
                                    ? `${API_BASE}${item.product.images[0]}`
                                    : item.product.image || '';

                                return (
                                    <motion.div
                                        key={item.product.id}
                                        className="cart-item"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                    >
                                        <div className="cart-item__image">
                                            {productImage ? (
                                                <img src={productImage} alt={item.product.title} />
                                            ) : (
                                                <div className="placeholder-image">
                                                    <ShoppingBag size={40} />
                                                </div>
                                            )}
                                        </div>

                                        <div className="cart-item__details">
                                            <Link href={`/product/${item.product.id}`}>
                                                <h3>{item.product.title}</h3>
                                            </Link>
                                            <p className="cart-item__price">
                                                ${item.product.price.toFixed(2)} each
                                            </p>
                                        </div>

                                        <div className="cart-item__quantity">
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                disabled={item.quantity >= item.product.quantity}
                                                aria-label="Increase quantity"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>

                                        <div className="cart-item__total">
                                            ${(item.product.price * item.quantity).toFixed(2)}
                                        </div>

                                        <button
                                            className="cart-item__remove"
                                            onClick={() => removeItem(item.product.id)}
                                            aria-label="Remove item"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="cart-summary">
                            <h2>Order Summary</h2>

                            <div className="cart-summary__line">
                                <span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                                <span>${getTotalPrice().toFixed(2)}</span>
                            </div>

                            <div className="cart-summary__line">
                                <span>Tax (0%)</span>
                                <span>$0.00</span>
                            </div>

                            <div className="cart-summary__line">
                                <span>Shipping</span>
                                <span>$20.00</span>
                            </div>

                            <div className="cart-summary__line cart-summary__total">
                                <span>Total</span>
                                <span>${(getTotalPrice() + 20).toFixed(2)}</span>
                            </div>

                            <div className="cart-summary__actions">
                                <Link href="/checkout">
                                <motion.button
                                    className="btn btn--primary btn--large"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Proceed to Checkout
                                </motion.button>
                            </Link>

                            <Link href="/store" className="btn btn--secondary btn--large">
                                Continue Shopping
                            </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
