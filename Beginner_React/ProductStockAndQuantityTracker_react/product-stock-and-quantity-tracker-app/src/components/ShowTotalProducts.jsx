function ShowTotalProducts({ productList }) {
    return (
        <>
            <h5>
                Total products in Stock =
                {
                    productList.reduce(
                        (sum, product) => {
                            if (product.inStock) {
                                return sum + product.quantity;
                            }
                            return sum;
                        }, 0
                    )
                }
            </h5>
        </>
    )
}

export default ShowTotalProducts;