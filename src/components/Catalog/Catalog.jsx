import { useState } from 'react';
import Product from '../../shared/ui/Product/Product';


const Products = ({ products, setProducts }) => {
    const addToCart = (clickedProduct) => {
        setProducts(products.map(p => {
            if (p.id === clickedProduct.id) {
                return {
                    ...p,
                    inCart: !p.inCart
                };
            }

            return p;
        }));
    };

    return (
        <>
            <h2>Products</h2>
            <div className="products">
                {products.map(product => (
                    <Product
                        key={product.id}
                        product={product}
                        buttonText={
                            product.inCart
                                ? 'In Cart'
                                : 'Add to Cart'
                        }
                        disabled={product.inCart}
                        onClick={() => addToCart(product)}
                    />
                ))}
            </div>
        </>
    )
}

export default Products