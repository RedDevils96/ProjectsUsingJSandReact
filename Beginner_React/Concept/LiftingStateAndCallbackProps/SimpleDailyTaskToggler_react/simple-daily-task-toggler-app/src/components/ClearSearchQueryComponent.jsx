function ClearSearchQueryComponent({ clearSearchQuery }) {
    function handleOnClick() {
        clearSearchQuery();
    }

    return (
        <>
            <button onClick={handleOnClick}>Clear Search Query</button>
        </>
    )
}

export default ClearSearchQueryComponent;