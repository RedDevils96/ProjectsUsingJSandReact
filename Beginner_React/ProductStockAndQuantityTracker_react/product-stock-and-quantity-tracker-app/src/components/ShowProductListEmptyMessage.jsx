function ShowProductListEmptyMessage({ productList }) {
    return (
        <>
            {productList.length <= 0 ?
                <h4>The Product List is empty.
                    Please add some products</h4>
                : ''}

        </>
    )
}

export default ShowProductListEmptyMessage;