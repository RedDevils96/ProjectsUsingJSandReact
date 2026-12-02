function ShowInStockAndOOSCount({ productList }) {
    return (
        <>
            <h5>
                Products in Stock = {
                    (productList.filter(
                        product => product.inStock === true
                    )).length
                }
            </h5>

            <h5>
                Products out of Stock = {
                    (productList.filter(
                        product => product.inStock === false
                    )).length
                }
            </h5>
        </>
    )
}

export default ShowInStockAndOOSCount;