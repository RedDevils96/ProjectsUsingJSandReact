function ClearProductList({ setProductList, setProductId }) {

    function handleOnClick() {
        setProductList([]);
        setProductId(0);
    }

    return (
        <>
            <button onClick={handleOnClick}>Clear Product List</button>
        </>
    )
}

export default ClearProductList;