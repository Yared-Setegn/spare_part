import React, { useEffect, useState } from 'react';
import api from '../services/api';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        api.get('/products')
            .then(res => {
                const json = res.data;
                const productsData = Array.isArray(json) ? json : (json.data || []);
                if (mounted) setProducts(productsData);
            })
            .catch(async err => {
                console.error('Error fetching products via api.get:', err);
                // Try fallback ports
                const ports = [5000, 5001, 5002, 5003];
                let got = false;
                for (const port of ports) {
                  try {
                    const url = `http://localhost:${port}/api/products`;
                    const r = await fetch(url);
                    if (!r.ok) throw new Error(`Status ${r.status}`);
                    const j = await r.json();
                    const list = j?.data || (Array.isArray(j) ? j : []);
                    if (mounted) setProducts(Array.isArray(list) ? list : []);
                    got = true;
                    break;
                  } catch (e) {
                    console.warn('ProductList fallback failed for port', port, e.message || e);
                  }
                }
                if (!got && mounted) setError(err);
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });

        return () => { mounted = false; };
    }, []);

    if (loading) return <div>Loading products...</div>;
    if (error) return <div>Error loading products. Check console for details.</div>;

    return (
        <div>
            <h2>Available Products</h2>
            <ul>
                {products.map(product => (
                    <li key={product._id}>{product.name} - ${product.price}</li>
                ))}
            </ul>
            {products.length === 0 && <p>No products available.</p>}
        </div>
    );
};

export default ProductList;