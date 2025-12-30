'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Package, ShoppingCart, Check } from 'lucide-react';
import { fetchProductById, Product } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';

export default function ProductPage() {
    const params = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);
    const [mounted, setMounted] = useState(false);

    const addItem = useCartStore((state) => state.addItem);
    const totalItems = useCartStore((state) => state.getTotalItems());

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        async function loadProduct() {
            if (!params.id) return;

            try {
                setLoading(true);
                const data = await fetchProductById(params.id as string);
                setProduct(data);
            } catch (error) {
                console.error('Error loading product:', error);
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
    }, [params.id]);

    const handleAddToCart = () => {
        if (product) {
            addItem(product, quantity);
            setAddedToCart(true);
            setTimeout(() => setAddedToCart(false), 2000);
        }
    };

    if (loading) {
        return (
            <main className="product-page">
                <div className="container">
                    <div className="loading-state">
                        <Package size={48} className="loading-icon" />
                        <p>Loading product...</p>
                    </div>
                </div>
            </main>
        );
    }

    if (!product) {
        return (
            <main className="product-page">
                <div className="container">
                    <div className="error-state">
                        <p>Product not found</p>
                        <Link href="/store" className="btn btn--primary">
                            Back to Store
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const stripHTML = (html: string) => {
        const tmp = document.createElement('DIV');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    };

    const cleanDescription = stripHTML(product.description);
    const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'https://store.factoreld.com';
    const productImage = product.images?.[0]
        ? `${API_BASE}${product.images[0]}`
        : product.image || '';

    return (
        <main className="product-page">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="store-top-nav">
                        <Link href="/store" className="back-link">
                            <ArrowLeft size={20} />
                            <span>Back to Store</span>
                        </Link>

                        <Link href="/cart" className="cart-link">
                            <ShoppingCart size={20} />
                            <span>Cart</span>
                            {mounted && totalItems > 0 && (
                                <span className="cart-badge">{totalItems}</span>
                            )}
                        </Link>
                    </div>

                    <div className="product-detail">
                        <div className="product-detail__image">
                            {productImage ? (
                                <img src={productImage} alt={product.title} />
                            ) : (
                                <div className="placeholder-image">
                                    <Package size={120} />
                                </div>
                            )}
                        </div>

                        <div className="product-detail__info">
                            <h1>{product.title}</h1>

                            <div className="product-detail__price">
                                ${product.price.toFixed(2)}
                            </div>

                            {product.quantity > 0 ? (
                                <p className="product-detail__stock in-stock">
                                    In Stock ({product.quantity} available)
                                </p>
                            ) : (
                                <p className="product-detail__stock out-of-stock">
                                    Out of Stock
                                </p>
                            )}

                            <div className="product-detail__description">
                                <h2>Description</h2>
                                <p>{cleanDescription}</p>
                            </div>

                            {product.features && product.features.length > 0 && (
                                <div className="product-detail__features">
                                    <h2>Features</h2>
                                    <ul>
                                        {product.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <Check size={20} />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="product-detail__actions">
                                <div className="quantity-selector">
                                    <label>Quantity:</label>
                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            disabled={quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span>{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                                            disabled={quantity >= product.quantity}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <motion.button
                                    className="btn btn--primary btn--large"
                                    onClick={handleAddToCart}
                                    disabled={product.quantity === 0 || addedToCart}
                                    whileHover={{ scale: product.quantity > 0 ? 1.02 : 1 }}
                                    whileTap={{ scale: product.quantity > 0 ? 0.98 : 1 }}
                                >
                                    {addedToCart ? (
                                        <>
                                            <Check size={20} />
                                            Added to Cart
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCart size={20} />
                                            {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
