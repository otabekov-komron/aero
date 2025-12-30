// API utility functions for connecting to the FactorELD store API

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://store.factoreld.com/api/v1';
const STORE_ID = process.env.NEXT_PUBLIC_STORE_ID || 'c50b50f2-7419-4687-9fdd-d962a40b03e6';

export interface Product {
    id: number;
    title: string;
    name?: string; // For compatibility
    description: string;
    price: number;
    quantity: number;
    images: string[];
    image?: string; // For compatibility
    features?: string[];
    category?: string;
    stock?: number;
    sku?: string;
}

export interface CartItem {
    productId: number;
    quantity: number;
    product: Product;
}

export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    status: string;
    createdAt: string;
}

/**
 * Fetch all products from the FactorELD API
 */
export async function fetchProducts(): Promise<Product[]> {
    try {
        const response = await fetch(`${API_URL}/${STORE_ID}/products`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            cache: 'no-store', // Always fetch fresh data
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch products: ${response.statusText}`);
        }

        const data = await response.json();

        // Transform API data to match our Product interface
        const products = data.results || data.products || data.data || data;

        return products.map((product: any) => ({
            id: product.id,
            title: product.title,
            name: product.title, // For compatibility
            description: product.description || '',
            price: product.price || 0,
            quantity: product.quantity || 0,
            images: product.images || [],
            image: product.images && product.images[0] ? product.images[0] : '', // First image
            features: product.features || [],
            category: product.category,
            stock: product.quantity,
            sku: product.sku,
        }));
    } catch (error) {
        console.error('Error fetching products:', error);
        // Return fallback data if API fails
        return getFallbackProducts();
    }
}

/**
 * Fetch a single product by ID
 */
export async function fetchProductById(id: number | string): Promise<Product | null> {
    try {
        const response = await fetch(`${API_URL}/${STORE_ID}/products/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch product: ${response.statusText}`);
        }

        const data = await response.json();
        const product = data.product || data;

        return {
            id: product.id,
            title: product.title,
            name: product.title,
            description: product.description || '',
            price: product.price || 0,
            quantity: product.quantity || 0,
            images: product.images || [],
            image: product.images && product.images[0] ? product.images[0] : '',
            features: product.features || [],
            category: product.category,
            stock: product.quantity,
            sku: product.sku,
        };
    } catch (error) {
        console.error(`Error fetching product ${id}:`, error);
        return null;
    }
}

/**
 * Add item to cart (API call)
 */
export async function addToCart(productId: number, quantity: number = 1): Promise<boolean> {
    try {
        const response = await fetch(`${API_URL}/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId, quantity }),
        });

        if (!response.ok) {
            throw new Error(`Failed to add to cart: ${response.statusText}`);
        }

        return true;
    } catch (error) {
        console.error('Error adding to cart:', error);
        return false;
    }
}

/**
 * Get cart items
 */
export async function getCart(): Promise<CartItem[]> {
    try {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch cart: ${response.statusText}`);
        }

        const data = await response.json();
        return data.items || [];
    } catch (error) {
        console.error('Error fetching cart:', error);
        return [];
    }
}

/**
 * Create an order
 */
export async function createOrder(items: CartItem[], customerInfo: any): Promise<Order | null> {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ items, customerInfo }),
        });

        if (!response.ok) {
            throw new Error(`Failed to create order: ${response.statusText}`);
        }

        const data = await response.json();
        return data.order || data;
    } catch (error) {
        console.error('Error creating order:', error);
        return null;
    }
}

/**
 * Fallback products if API is not available
 */
function getFallbackProducts(): Product[] {
    return [
        {
            id: 1,
            title: 'ELD Pro Device',
            name: 'ELD Pro Device',
            description: 'Our flagship ELD device with advanced GPS tracking and real-time diagnostics',
            price: 299,
            quantity: 50,
            images: ['/images/eld-device-1.jpg'],
            image: '/images/eld-device-1.jpg',
            features: ['FMCSA Certified', '4G LTE Connectivity', 'Built-in GPS', '2-Year Warranty'],
            category: 'devices',
            stock: 50,
        },
        {
            id: 2,
            title: 'ELD Lite Device',
            name: 'ELD Lite Device',
            description: 'Affordable entry-level ELD solution perfect for small fleets',
            price: 199,
            quantity: 100,
            images: ['/images/eld-device-2.jpg'],
            image: '/images/eld-device-2.jpg',
            features: ['FMCSA Certified', '3G Connectivity', 'GPS Tracking', '1-Year Warranty'],
            category: 'devices',
            stock: 100,
        },
        {
            id: 3,
            title: 'ELD Enterprise Bundle',
            name: 'ELD Enterprise Bundle',
            description: 'Complete solution for large fleets with 10 devices and premium support',
            price: 2499,
            quantity: 20,
            images: ['/images/eld-bundle.jpg'],
            image: '/images/eld-bundle.jpg',
            features: ['10x ELD Pro Devices', 'Priority Support', 'Free Installation', '3-Year Warranty'],
            category: 'bundles',
            stock: 20,
        },
        {
            id: 4,
            title: 'Tablet Mount Kit',
            name: 'Tablet Mount Kit',
            description: 'Universal mounting kit for tablets and smartphones',
            price: 49,
            quantity: 200,
            images: ['/images/mount-kit.jpg'],
            image: '/images/mount-kit.jpg',
            features: ['Adjustable Arm', '360° Rotation', 'Anti-Vibration', 'Easy Installation'],
            category: 'accessories',
            stock: 200,
        },
    ];
}
