function StockButton({ productList, productId, setProductList, thisProduct }) {
    function handleOnClick(e) {
        setProductList(
            productList.map(
                product => {
                    if (product.id === productId) {
                        if (e.target.innerText === "Move In Stock") {
                            return {
                                ...product,
                                quantity: 1,
                                inStock: !product.inStock
                            }
                        }
                        else {
                            return {
                                ...product,
                                quantity: 0,
                                inStock: !product.inStock
                            }
                        }
                    }
                    else {
                        return {
                            ...product
                        }
                    }
                }
            )
        )
    }
    return (
        <>
            <button onClick={handleOnClick}>
                {thisProduct.inStock ? "Move out of Stock" : "Move In Stock"}
            </button>
        </>
    )
}

export default StockButton;