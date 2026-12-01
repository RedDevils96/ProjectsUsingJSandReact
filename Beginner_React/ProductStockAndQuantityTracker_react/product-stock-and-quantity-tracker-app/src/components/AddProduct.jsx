function AddProduct({ productInputValue, setProductInputValue,
    productList, setProductList,
    productId, setProductId }) {
    function handleOnClick() {
        setProductList(
            [...productList,
            {
                id: productId,
                product: productInputValue,
                quantity: 1,
                inStock: true
            }
            ]
        );

        setProductId(prev => prev + 1);

        setProductInputValue('');
    }
    return (
        <>
            <button onClick={handleOnClick}>Add Product</button>
        </>
    )
}

export default AddProduct;