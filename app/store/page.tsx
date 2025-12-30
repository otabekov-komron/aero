'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ShoppingCart, Package, Truck, Shield, Plus, Minus, Search, X } from 'lucide-react';
import TiltCard from '@/components/TiltCard';
import { fetchProducts, Product } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import toast, { Toaster } from 'react-hot-toast';

interface Bundle {
    id: number;
    bundle_name: string;
    best_match: boolean;
    vehicle_type: string;
    year_range: { start: number; end: number };
    bundle_products: Array<{
        id: number;
        product: Product;
        quantity: number;
    }>;
}

export default function Store() {
    const [products, setProducts] = useState<Product[]>([]);
    const [bundles, setBundles] = useState<Bundle[]>([]);
    const [showBundles, setShowBundles] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
    const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
    const [vinNumber, setVinNumber] = useState('');
    const [vinSearching, setVinSearching] = useState(false);
    const [vehicleInfo, setVehicleInfo] = useState<{ type: string; year: string } | null>(null);
    const vinInputRef = useRef<HTMLInputElement>(null);
    const addItem = useCartStore((state) => state.addItem);
    const totalItems = useCartStore((state) => state.getTotalItems());

    const handleClearSearch = () => {
        setVinNumber('');
        setVehicleInfo(null);
        setBundles([]);
        setShowBundles(false);
        setError(null);
    };

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleVinSearch = async () => {
        if (!vinNumber || vinNumber.length < 17) {
            toast.error('Please enter a valid 17-character VIN number');
            return;
        }

        try {
            setVinSearching(true);
            setError(null);

            // Decode VIN using NHTSA API
            const vinResponse = await fetch(
                `https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/${vinNumber}?format=json`
            );
            const vinData = await vinResponse.json();

            if (!vinData.Results) {
                toast.error('Invalid VIN number');
                setVinSearching(false);
                return;
            }

            // Extract vehicle type (VariableId: 26) and model year (VariableId: 29)
            const vehicleTypeObj = vinData.Results.find((item: any) => item.VariableId === 26);
            const modelYearObj = vinData.Results.find((item: any) => item.VariableId === 29);

            const vehicleType = vehicleTypeObj?.Value;
            const modelYear = modelYearObj?.Value;

            if (!vehicleType || !modelYear) {
                toast.error('Could not determine vehicle type or year from VIN');
                setVinSearching(false);
                return;
            }

            setVehicleInfo({ type: vehicleType, year: modelYear });

            // Fetch bundles from FactorELD API
            setLoading(true);
            const bundlesResponse = await fetch(
                `https://store.factoreld.com/api/v1/91277885-2173-4555-a2b8-fcd8cd8d74f6/bundles?vehicle_type=${vehicleType}&year_range=${modelYear}`
            );

            if (!bundlesResponse.ok) {
                toast.error('No products available for this vehicle');
                setLoading(false);
                setVinSearching(false);
                return;
            }

            const bundlesData = await bundlesResponse.json();
            const fetchedBundles = bundlesData.results || bundlesData.bundles || bundlesData.data || bundlesData;

            if (!fetchedBundles || fetchedBundles.length === 0) {
                toast.error('No products available for this vehicle');
                setBundles([]);
                setShowBundles(false);
            } else {
                setBundles(fetchedBundles);
                setShowBundles(true);
                toast.success('Found matching products for your vehicle!');
            }
        } catch (err) {
            console.error('Error searching by VIN:', err);
            toast.error('Failed to search products for this vehicle');
        } finally {
            setLoading(false);
            setVinSearching(false);
        }
    };

    useEffect(() => {
        async function loadProducts() {
            try {
                setLoading(true);
                const data = await fetchProducts();
                setProducts(data);
                setError(null);
            } catch (err) {
                setError('Failed to load products');
                console.error('Error loading products:', err);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);
    return (
        <main className="store-page">
            <Toaster position="top-center" />
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="store-top-nav">
                        <Link href="/" className="back-link">
                            <ArrowLeft size={20} />
                            <span>Back to Home</span>
                        </Link>

                        <Link href="/cart" className="cart-link">
                            <ShoppingCart size={20} />
                            <span>Cart</span>
                            {mounted && totalItems > 0 && (
                                <span className="cart-badge">{totalItems}</span>
                            )}
                        </Link>
                    </div>

                    <div className="store-header">
                        <h1>ELD Store</h1>
                        <p>Shop our complete range of ELD devices, accessories, and services</p>
                    </div>

                    <div className="vin-search-container">
                        <div className="vin-search-input" onClick={() => vinInputRef.current?.focus()}>
                            <Search size={20} className="search-icon" />
                            <input
                                ref={vinInputRef}
                                type="text"
                                placeholder="Type your truck VIN number here we will find a perfect ELD solution for your truck!"
                                value={vinNumber}
                                onChange={(e) => setVinNumber(e.target.value.toUpperCase())}
                                onKeyDown={(e) => e.key === 'Enter' && handleVinSearch()}
                                maxLength={17}
                            />
                            {vinNumber && (
                                <motion.button
                                    className="clear-btn"
                                    onClick={handleClearSearch}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Clear search"
                                >
                                    <X size={20} />
                                </motion.button>
                            )}
                            <motion.button
                                className="btn btn--primary search-btn"
                                onClick={handleVinSearch}
                                disabled={vinSearching || vinNumber.length < 17}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {vinSearching ? 'Searching...' : 'Search'}
                            </motion.button>
                        </div>
                    </div>

                    {vehicleInfo && (
                        <div className="vehicle-model-display">
                            <div className="vehicle-model-item">
                                <span className="vehicle-model-value">{vehicleInfo.type}</span>
                            </div>
                            <div className="vehicle-model-item">
                                <span className="vehicle-model-value">Cascadia</span>
                            </div>
                            <div className="vehicle-model-item">
                                <span className="vehicle-model-value">{vehicleInfo.year}</span>
                            </div>
                        </div>
                    )}

                    

                    {loading && (
                        <div className="loading-state">
                            <Package size={48} className="loading-icon" />
                            <p>Loading products...</p>
                        </div>
                    )}

                    {error && (
                        <div className="error-state">
                            <p>{error}</p>
                        </div>
                    )}

                    {!loading && !error && showBundles && (
                        <>
                            <div className="bundles-container">
                                {bundles.map((bundle, index) => {
                                    const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'https://store.factoreld.com';

                                    // Check if all products in bundle are out of stock
                                    const availableProducts = bundle.bundle_products.filter((bp) => {
                                        const product = bp.product as any;
                                        return !product.sticker &&
                                               product.category?.toLowerCase() !== 'sticker' &&
                                               !product.title?.toLowerCase().includes('sticker');
                                    });
                                    const allOutOfStock = availableProducts.every(bp => bp.product.quantity === 0);

                                    return (
                                        <motion.div
                                            key={bundle.id}
                                            className="bundle-card"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                        >
                                            {bundle.best_match && (
                                                <div className="best-match-badge">
                                                    ⭐ BEST MATCH
                                                </div>
                                            )}

                                        <div className="bundle-products">
                                            {bundle.bundle_products
                                                .filter((bundleProduct) => {
                                                    const product = bundleProduct.product as any;
                                                    // Exclude sticker products
                                                    return !product.sticker &&
                                                           product.category?.toLowerCase() !== 'sticker' &&
                                                           !product.title?.toLowerCase().includes('sticker');
                                                })
                                                .map((bundleProduct) => {
                                                    const product = bundleProduct.product;
                                                    const productImage = product.images?.[0]
                                                        ? `${API_BASE}${product.images[0]}`
                                                        : '';

                                                    return (
                                                        <div key={bundleProduct.id} className="bundle-product-item">
                                                            <div className="bundle-product-image">
                                                                {productImage ? (
                                                                    <img src={productImage} alt={product.title} />
                                                                ) : (
                                                                    <div className="placeholder-image">
                                                                        <Package size={48} />
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <h4>{product.title}</h4>
                                                            <p className="product-price">${product.price.toFixed(2)}</p>
                                                        </div>
                                                    );
                                                })}
                                        </div>

                                        <motion.button
                                            className="btn btn--primary bundle-add-btn"
                                            onClick={() => {
                                                bundle.bundle_products
                                                    .filter((bundleProduct) => {
                                                        const product = bundleProduct.product as any;
                                                        // Exclude sticker products
                                                        return !product.sticker &&
                                                               product.category?.toLowerCase() !== 'sticker' &&
                                                               !product.title?.toLowerCase().includes('sticker');
                                                    })
                                                    .forEach((bundleProduct) => {
                                                        addItem(bundleProduct.product, bundleProduct.quantity);
                                                    });
                                            }}
                                            disabled={allOutOfStock}
                                            whileHover={{ scale: allOutOfStock ? 1 : 1.05 }}
                                            whileTap={{ scale: allOutOfStock ? 1 : 0.95 }}
                                        >
                                            {allOutOfStock ? 'Sold Out' : 'Add to cart'}
                                        </motion.button>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="products-grid">
                            {products.map((product, index) => {
                                // Strip HTML tags from description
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
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <TiltCard className="product-card" tiltAmount={8}>
                                            <Link href={`/product/${product.id}`} className="product-link">
                                                <div className="product-image-slider">
                                                    <div className="product-image">
                                                        {productImage ? (
                                                            <img src={productImage} alt={product.title} />
                                                        ) : (
                                                            <div className="placeholder-image">
                                                                <Package size={64} />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="product-info">
                                                    <h3 className="product-title">{product.title}</h3>
                                                    <p className="product-description">{cleanDescription}</p>
                                                    <div className="product-bottom">
                                                        <div className="product-footer">
                                                            <div className="product-price">${product.price.toFixed(2)}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                            {selectedProduct === product.id ? (
                                                <div className="product-card-counter">
                                                    <motion.button
                                                        className="counter-btn"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            const currentQty = quantities[product.id] || 1;
                                                            if (currentQty > 1) {
                                                                setQuantities({ ...quantities, [product.id]: currentQty - 1 });
                                                            }
                                                        }}
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <Minus size={16} />
                                                    </motion.button>
                                                    <span className="counter-value">{quantities[product.id] || 1}</span>
                                                    <motion.button
                                                        className="counter-btn"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            const currentQty = quantities[product.id] || 1;
                                                            setQuantities({ ...quantities, [product.id]: currentQty + 1 });
                                                        }}
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <Plus size={16} />
                                                    </motion.button>
                                                    <motion.button
                                                        className="btn btn--primary add-to-cart-confirm"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            addItem(product, quantities[product.id] || 1);
                                                            setSelectedProduct(null);
                                                            setQuantities({ ...quantities, [product.id]: 1 });
                                                        }}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        Add
                                                    </motion.button>
                                                </div>
                                            ) : (
                                                <motion.button
                                                    className="btn btn--primary product-card-add-btn"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setSelectedProduct(product.id);
                                                        if (!quantities[product.id]) {
                                                            setQuantities({ ...quantities, [product.id]: 1 });
                                                        }
                                                    }}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    disabled={product.quantity === 0}
                                                >
                                                    {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                                </motion.button>
                                            )}
                                        </TiltCard>
                                    </motion.div>
                                );
                            })}
                        </div>
                        </>
                    )}

                    {!loading && !error && !showBundles && (
                        <div className="products-grid">
                            {products.map((product, index) => {
                                // Strip HTML tags from description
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
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <TiltCard className="product-card" tiltAmount={8}>
                                            <Link href={`/product/${product.id}`} className="product-link">
                                                <div className="product-image-slider">
                                                    <div className="product-image">
                                                        {productImage ? (
                                                            <img src={productImage} alt={product.title} />
                                                        ) : (
                                                            <div className="placeholder-image">
                                                                <Package size={64} />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="product-info">
                                                    <h3 className="product-title">{product.title}</h3>
                                                    <p className="product-description">{cleanDescription}</p>
                                                    <div className="product-bottom">
                                                        <div className="product-footer">
                                                            <div className="product-price">${product.price.toFixed(2)}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                            {selectedProduct === product.id ? (
                                                <div className="product-card-counter">
                                                    <motion.button
                                                        className="counter-btn"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            const currentQty = quantities[product.id] || 1;
                                                            if (currentQty > 1) {
                                                                setQuantities({ ...quantities, [product.id]: currentQty - 1 });
                                                            }
                                                        }}
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <Minus size={16} />
                                                    </motion.button>
                                                    <span className="counter-value">{quantities[product.id] || 1}</span>
                                                    <motion.button
                                                        className="counter-btn"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            const currentQty = quantities[product.id] || 1;
                                                            setQuantities({ ...quantities, [product.id]: currentQty + 1 });
                                                        }}
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <Plus size={16} />
                                                    </motion.button>
                                                    <motion.button
                                                        className="btn btn--primary add-to-cart-confirm"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            addItem(product, quantities[product.id] || 1);
                                                            setSelectedProduct(null);
                                                            setQuantities({ ...quantities, [product.id]: 1 });
                                                        }}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        Add
                                                    </motion.button>
                                                </div>
                                            ) : (
                                                <motion.button
                                                    className="btn btn--primary product-card-add-btn"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setSelectedProduct(product.id);
                                                        if (!quantities[product.id]) {
                                                            setQuantities({ ...quantities, [product.id]: 1 });
                                                        }
                                                    }}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    disabled={product.quantity === 0}
                                                >
                                                    {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                                </motion.button>
                                            )}
                                        </TiltCard>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}

                    <section className="store-info">
                        <h2>Why Shop With Us?</h2>
                        <div className="info-grid">
                            <div className="info-item">
                                <h3>FMCSA Certified</h3>
                                <p>All our ELD devices are fully certified and compliant with FMCSA regulations.</p>
                            </div>
                            <div className="info-item">
                                <h3>Expert Support</h3>
                                <p>24/7 customer support to help you choose the right products for your fleet.</p>
                            </div>
                            <div className="info-item">
                                <h3>Volume Discounts</h3>
                                <p>Special pricing available for orders of 5+ devices. Contact our sales team.</p>
                            </div>
                            <div className="info-item">
                                <h3>Secure Checkout</h3>
                                <p>Bank-level encryption and secure payment processing for your peace of mind.</p>
                            </div>
                        </div>
                    </section>

                    <section className="store-contact">
                        <h2>Need Help Choosing?</h2>
                        <p>Our team is here to help you find the perfect ELD solution for your fleet.</p>
                        <div className="contact-options">
                            <Link href="/#contact" className="btn btn--primary">
                                Contact Sales
                            </Link>
                            <a href="tel:1-800-ELD-HELP" className="btn btn--secondary">
                                Call 1-800-ELD-HELP
                            </a>
                        </div>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}
