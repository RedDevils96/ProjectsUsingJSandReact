function QuantityButtons({ productList, productId, setProductList,
    thisProduct }) {
    function handleOnClick(e) {
        setProductList(productList.map(
            product => {
                if (product.id === productId) {
                    if (e.target.innerText === '+') {
                        return handleAddClick(product);
                    }
                    else if (e.target.innerText === '-') {
                        return handleSubClick(product);
                    }
                    else {
                        return handleResetClick(product);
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

    function handleAddClick(product) {
        return {
            ...product,
            quantity: (product.quantity + 1)
        }
    }

    function handleSubClick(product) {
        return {
            ...product,
            quantity: (product.quantity > 0) ? (product.quantity - 1) : product.quantity,
            inStock: (product.quantity - 1 > 0) ? true : false
        }
    }

    function handleResetClick(product) {
        return {
            ...product,
            quantity: 0,
            inStock: false
        }
    }

    return (
        <>
            <button disabled={!thisProduct.inStock}
                onClick={handleOnClick}>+</button>
            {' '}<button disabled={!thisProduct.inStock}
                onClick={handleOnClick}>Reset</button>
            {' '}<button disabled={!thisProduct.inStock}
                onClick={handleOnClick}>-</button>
        </>
    )
}

export default QuantityButtons;