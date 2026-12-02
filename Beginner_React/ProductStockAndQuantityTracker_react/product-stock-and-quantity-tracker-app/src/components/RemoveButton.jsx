function RemoveButton({ productList, setProductList, productId }) {
    function handleOnClick() {
        setProductList(productList.filter(
            product => product.id !== productId
        )
        );
    }

    return (
        <>
            <button onClick={handleOnClick}>Remove</button>
        </>
    )
}

export default RemoveButton;