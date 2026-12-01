import QuantityButtons from "./QuantityButtons";

import StockStatus from "./StockStatus";
import StockButton from "./StockButton";

function ShowProductList({ productList, setProductList }) {
    return (
        <>
            <ul>
                {productList.map(
                    product =>
                        <li key={product.id}>
                            {product.product} :
                            {' '}{product.quantity} {' '}
                            <QuantityButtons
                                productList={productList}
                                productId={product.id}
                                setProductList={setProductList} />
                            <StockStatus
                                productStockStatus={product.inStock} />
                            <StockButton
                                productList={productList}
                                productId={product.id}
                                setProductList={setProductList}
                                thisProduct={product} />
                        </li>
                )}
            </ul>
        </>
    )
}

export default ShowProductList;