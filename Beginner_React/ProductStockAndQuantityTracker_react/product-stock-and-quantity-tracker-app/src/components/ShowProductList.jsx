import QuantityButtons from "./QuantityButtons";

import StockStatus from "./StockStatus";
import StockButton from "./StockButton";
import RemoveButton from "./RemoveButton";

function ShowProductList({ productList, setProductList }) {
    function handleInStock() {

    }
    return (
        <>
            <ul>
                {productList.map(
                    product =>
                        <li key={product.id}>
                            <span style={(product.inStock ?
                                { textDecoration: 'none' }
                                :
                                { textDecoration: 'line-through' })}>
                                {product.product} :
                                {' '}{product.quantity} {' '}
                            </span>
                            <QuantityButtons
                                productList={productList}
                                productId={product.id}
                                setProductList={setProductList}
                                thisProduct={product} />
                            <StockStatus
                                productStockStatus={product.inStock} />
                            <StockButton
                                productList={productList}
                                productId={product.id}
                                setProductList={setProductList}
                                thisProduct={product} />
                            {' '}<RemoveButton
                                productList={productList}
                                setProductList={setProductList}
                                productId={product.id} />
                        </li>
                )}
            </ul>
        </>
    )
}

export default ShowProductList;