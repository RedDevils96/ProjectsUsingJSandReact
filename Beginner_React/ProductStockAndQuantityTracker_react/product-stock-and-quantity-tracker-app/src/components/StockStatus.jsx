function StockStatus({ productStockStatus }) {
    return (
        <>
            {productStockStatus ? ' [In Stock] ' : ' [Out of Stock] '}
        </>
    )
}

export default StockStatus;