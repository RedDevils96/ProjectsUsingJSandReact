import AddProduct from "./AddProduct";
import ProductInput from "./ProductInput";

import { useState } from "react";
import ShowProductList from "./ShowProductList";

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

      <ShowProductList
        productList={productList}
        setProductList={setProductList} />
    </>
  )
}

export default App;
