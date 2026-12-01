function QuantityButtons({ productList, productId, setProductList }) {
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
            quantity: (product.quantity - 1)
        }
    }

    function handleResetClick(product) {
        return {
            ...product,
            quantity: 0
        }
    }

    return (
        <>
            <button onClick={handleOnClick}>+</button>
            <button onClick={handleOnClick}>Reset</button>
            <button onClick={handleOnClick}>-</button>
        </>
    )
}

export default QuantityButtons;