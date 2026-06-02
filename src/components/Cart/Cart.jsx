import Product from '../../shared/ui/Product/Product';

const Cart = ({ products, setProducts }) => {
    
    const removeFromCart = (clickedProduct) => {
        setProducts(products.map(p => {
            if (p.id === clickedProduct.id) {
                return {
                    ...p,
                    inCart: false
                };
            }
            return p;
        }));
    };


    const cartProducts = products.filter(
        product => product.inCart
    );
    
    return (
        <>
            <h2>Cart</h2>
            <div className="products">
                {cartProducts.map(product => (
                    <Product
                        key={product.id}
                        product={product}
                        buttonText="Remove from Cart"
                        onClick={() => removeFromCart(product)}
                    />
                ))}
            </div>

            {cartProducts.length === 0 && (
                <h2>Cart is empty</h2>
            )}
        </>
    )
}

export default Cart