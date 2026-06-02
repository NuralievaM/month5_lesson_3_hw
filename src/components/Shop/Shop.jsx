import { useState } from 'react';
import productsData from '../../data/products.json';
import Cart from '../Cart/Cart';
import Products from '../Catalog/Catalog';


const Shop = () => {
    const [products, setProducts] = useState(productsData);

    return (
        <div>
            <Products
                products={products}
                setProducts={setProducts} />
            <Cart
                products={products}
                setProducts={setProducts} />
        </div>
    )
}

export default Shop