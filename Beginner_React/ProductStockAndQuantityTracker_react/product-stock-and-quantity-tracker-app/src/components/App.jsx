import AddProduct from "./AddProduct";
import ProductInput from "./ProductInput";

import { useState } from "react";
import ShowProductList from "./ShowProductList";
import ShowProductListEmptyMessage
  from "./ShowProductListEmptyMessage";
import ClearProductList from "./ClearProductList";
import ShowInStockAndOOSCount from "./ShowInStockAndOOSCount";
import ShowTotalProducts from "./ShowTotalProducts";

function App() {

  const [productInputValue, setProductInputValue] = useState('');
  const [productList, setProductList] = useState([]);
  const [productId, setProductId] = useState(0);

  return (
    <>

      <ProductInput
        productInputValue={productInputValue}
        setProductInputValue={setProductInputValue} />

      <AddProduct
        productInputValue={productInputValue}
        setProductInputValue={setProductInputValue}
        productList={productList}
        setProductList={setProductList}
        productId={productId}
        setProductId={setProductId}
      />

      <ShowProductListEmptyMessage
        productList={productList} />

      <ShowProductList
        productList={productList}
        setProductList={setProductList} />

      {productList.length > 0 ?
        <ClearProductList
          setProductList={setProductList}
          setProductId={setProductId} />
        :
        ''}

      {productList.length > 0 ?
        <ShowInStockAndOOSCount
          productList={productList}
        />
        :
        ''}

      {productList.length > 0 ?
        <ShowTotalProducts
          productList={productList}
        />
        :
        ''}

    </>
  )
}

export default App;
