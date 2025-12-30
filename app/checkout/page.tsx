'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, Shield } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import toast, { Toaster } from 'react-hot-toast';

interface TaxRateResponse {
    tax_rate: number;
    state: string;
}

interface EmailValidationResponse {
    is_valid: boolean;
}

export default function CheckoutPage() {
    const router = useRouter();
    const { items, getTotalPrice, clearCart, removeItem } = useCartStore();
    const [email, setEmail] = useState('');
    const [emailValid, setEmailValid] = useState<boolean | null>(null);
    const [emailValidating, setEmailValidating] = useState(false);
    const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
    const [submitting, setSubmitting] = useState(false);

    // Shipping address fields
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');
    const [country, setCountry] = useState('United States');
    const [zipCode, setZipCode] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    // Tax calculation
    const [taxRate, setTaxRate] = useState(0);
    const [taxState, setTaxState] = useState('');
    const [taxLoading, setTaxLoading] = useState(false);

    const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'https://store.factoreld.com';

    // Redirect to cart if cart is empty
    useEffect(() => {
        if (items.length === 0) {
            router.push('/cart');
        }
    }, [items, router]);

    // Validate email
    const validateEmail = async (emailValue: string) => {
        if (!emailValue || !emailValue.includes('@')) {
            setEmailValid(false);
            return;
        }

        try {
            setEmailValidating(true);
            const response = await fetch('https://store.factoreld.com/api/v1/validate-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: emailValue }),
            });

            const data: EmailValidationResponse = await response.json();
            setEmailValid(data.is_valid);

            if (data.is_valid) {
                toast.success('Email is valid!');
            } else {
                toast.error('Invalid email address');
            }
        } catch (error) {
            console.error('Email validation error:', error);
            setEmailValid(false);
            toast.error('Failed to validate email');
        } finally {
            setEmailValidating(false);
        }
    };

    // Fetch tax rate when ZIP code changes
    const fetchTaxRate = async (zip: string) => {
        if (!zip || zip.length < 5) {
            setTaxRate(0);
            setTaxState('');
            return;
        }

        try {
            setTaxLoading(true);
            const response = await fetch(`https://store.factoreld.com/api/v1/tax-rates?zip_code=${zip}`);

            if (response.ok) {
                const data: TaxRateResponse = await response.json();
                setTaxRate(data.tax_rate);
                setTaxState(data.state);
                setState(data.state);
            } else {
                setTaxRate(0);
                setTaxState('');
            }
        } catch (error) {
            console.error('Tax rate fetch error:', error);
            setTaxRate(0);
            setTaxState('');
        } finally {
            setTaxLoading(false);
        }
    };

    // Handle ZIP code change
    const handleZipCodeChange = (value: string) => {
        setZipCode(value);
        if (value.length === 5) {
            fetchTaxRate(value);
        }
    };

    // Calculate totals
    const subtotal = getTotalPrice();
    const shippingCost = shippingMethod === 'standard' ? 20 : 79;
    const taxAmount = (subtotal * taxRate) / 100;
    const total = subtotal + taxAmount + shippingCost;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!emailValid) {
            toast.error('Please enter a valid email address');
            return;
        }

        if (!zipCode || zipCode.length < 5) {
            toast.error('Please enter a valid ZIP code');
            return;
        }

        try {
            setSubmitting(true);
            toast.loading('Processing your order...');

            // Prepare order data
            const orderData = {
                shipping_method: shippingMethod,
                first_name: firstName,
                last_name: lastName,
                address1: address1,
                address2: address2,
                city: city,
                country: 'usa',
                email: email,
                items: items.map(item => ({
                    product: item.product.id,
                    quantity: item.quantity
                })),
                phone_number: phoneNumber,
                state: state,
                tax_fee: taxAmount,
                tax_rate_percentage: taxRate,
                zip_code: zipCode
            };

            // Submit order
            const response = await fetch('https://store.factoreld.com/api/v1/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (!response.ok) {
                throw new Error('Failed to create order');
            }

            const data = await response.json();

            if (data.url) {
                toast.dismiss();
                toast.success('Order created! Redirecting to payment...');
                // Clear cart before redirecting to Stripe
                clearCart();
                // Open Stripe checkout in new tab
                window.open(data.url, '_blank');
                // Redirect to home or success page
                setTimeout(() => {
                    router.push('/');
                }, 2000);
            } else {
                throw new Error('No checkout URL received');
            }
        } catch (error) {
            console.error('Order submission error:', error);
            toast.dismiss();
            toast.error('Failed to process order. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (items.length === 0) {
        return null;
    }

    return (
        <main className="checkout-page">
            <Toaster position="top-center" />
            <div className="checkout-header">
                <Link href="/" className="checkout-logo">
                    <Image src="/logo.png" alt="Logo" width={120} height={40} />
                </Link>
            </div>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="checkout-layout">
                        <div className="checkout-form-section">
                            <form onSubmit={handleSubmit}>
                                {/* Email Section */}
                                <div className="checkout-section">
                                    <div className="checkout-section-header">
                                        <h2>1. Your Email</h2>
                                        <button type="button" className="edit-btn">Edit</button>
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="email"
                                            placeholder="Email address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            onBlur={() => validateEmail(email)}
                                            className={emailValid === false ? 'input-error' : ''}
                                            required
                                        />
                                        {emailValidating && <p className="input-hint">Validating...</p>}
                                        {emailValid === false && <p className="input-error-text">Invalid email address</p>}
                                    </div>
                                </div>

                                {/* Delivery Methods */}
                                <div className="checkout-section">
                                    <div className="checkout-section-header">
                                        <h2>2. Delivery Methods</h2>
                                    </div>

                                    <div className="delivery-methods">
                                        <label className={`delivery-option ${shippingMethod === 'standard' ? 'selected' : ''}`}>
                                            <input
                                                type="radio"
                                                name="shipping"
                                                value="standard"
                                                checked={shippingMethod === 'standard'}
                                                onChange={(e) => setShippingMethod(e.target.value as 'standard')}
                                            />
                                            <span className="delivery-option-label">Standard Shipping</span>
                                            <span className="delivery-option-price">$20.00</span>
                                        </label>

                                        <label className={`delivery-option ${shippingMethod === 'express' ? 'selected' : ''}`}>
                                            <input
                                                type="radio"
                                                name="shipping"
                                                value="express"
                                                checked={shippingMethod === 'express'}
                                                onChange={(e) => setShippingMethod(e.target.value as 'express')}
                                            />
                                            <span className="delivery-option-label">Express Shipping</span>
                                            <span className="delivery-option-price">$79.00</span>
                                        </label>
                                    </div>

                                    {/* Shipping Address */}
                                    <div className="shipping-address">
                                        <h3>Shipping Address</h3>

                                        <div className="form-row">
                                            <input
                                                type="text"
                                                placeholder="First Name"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                required
                                            />
                                            <input
                                                type="text"
                                                placeholder="Last Name"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <input
                                            type="text"
                                            placeholder="Address 1"
                                            value={address1}
                                            onChange={(e) => setAddress1(e.target.value)}
                                            required
                                        />

                                        <input
                                            type="text"
                                            placeholder="Address 2"
                                            value={address2}
                                            onChange={(e) => setAddress2(e.target.value)}
                                        />

                                        <select
                                            value={country}
                                            onChange={(e) => setCountry(e.target.value)}
                                            required
                                        >
                                            <option value="United States">United States</option>
                                        </select>

                                        <div className="form-row">
                                            <input
                                                type="text"
                                                placeholder="ZIP Code"
                                                value={zipCode}
                                                onChange={(e) => handleZipCodeChange(e.target.value)}
                                                maxLength={5}
                                                required
                                            />
                                            <input
                                                type="text"
                                                placeholder="City"
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                                required
                                            />
                                            <input
                                                type="text"
                                                placeholder="State"
                                                value={state}
                                                onChange={(e) => setState(e.target.value)}
                                                readOnly={taxState !== ''}
                                                required
                                            />
                                        </div>

                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        className="btn btn--primary btn--large continue-btn"
                                        whileHover={{ scale: submitting ? 1 : 1.02 }}
                                        whileTap={{ scale: submitting ? 1 : 0.98 }}
                                        disabled={!emailValid || !zipCode || zipCode.length < 5 || submitting}
                                    >
                                        {submitting ? 'Processing...' : 'Continue'}
                                    </motion.button>
                                </div>
                            </form>
                        </div>

                        {/* Order Summary */}
                        <div className="checkout-summary">
                            <h2>Order Summary</h2>

                            <div className="checkout-summary-items">
                                {items.map((item) => {
                                    const productImage = item.product.images?.[0]
                                        ? `${API_BASE}${item.product.images[0]}`
                                        : item.product.image || '';

                                    return (
                                        <div key={item.product.id} className="summary-item">
                                            <div className="summary-item-image">
                                                {productImage ? (
                                                    <img src={productImage} alt={item.product.title} />
                                                ) : (
                                                    <div className="placeholder-image">
                                                        <Package size={24} />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="summary-item-details">
                                                <h4>{item.product.title}</h4>
                                                <p className="summary-item-price">${item.product.price.toFixed(2)}</p>
                                            </div>
                                            <div className="summary-item-quantity">{item.quantity}</div>
                                            <button
                                                type="button"
                                                className="summary-item-remove"
                                                onClick={() => removeItem(item.product.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="checkout-summary-totals">
                                <div className="summary-line">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>

                                <div className="summary-line">
                                    <span>Tax ({taxRate}%)</span>
                                    <span>${taxAmount.toFixed(2)}</span>
                                </div>

                                <div className="summary-line">
                                    <span>Shipping</span>
                                    <span>${shippingCost.toFixed(2)}</span>
                                </div>

                                <div className="summary-line summary-total">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="secure-checkout">
                                <Shield size={20} />
                                <span>SECURE SSL CHECKOUT</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
