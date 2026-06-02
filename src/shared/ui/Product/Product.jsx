import './Product.css'

const Product = ({ product, buttonText, onClick, disabled = false }) => {
    return (
        <>
                <div className="product" >
                    <h3>{product.name}</h3>
                    <img src={product.img} alt={product.name} />
                    <button onClick={onClick} disabled={disabled}>
                        {buttonText}
                    </button>
                </div>
        </>
    )
}

export default Product