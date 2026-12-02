function ShowInStockAndOOSCount({ productList }) {
    return (
        <>
            <br />
            Products in Stock = {
                (productList.filter(
                    product => product.inStock === true
                )).length
            }
            <br />Products out of Stock = {
                (productList.filter(
                    product => product.inStock === false
                )).length
            }
        </>
    )
}

export default ShowInStockAndOOSCount;