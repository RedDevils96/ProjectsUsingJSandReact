function ProductInput({ productInputValue, setProductInputValue }) {
    function handleOnChange(e) {
        setProductInputValue(e.target.value);
    }

    return (
        <>
            <label>
                Enter your input =
                <input value={productInputValue} onChange={handleOnChange} />
            </label>
        </>
    )
}

export default ProductInput;