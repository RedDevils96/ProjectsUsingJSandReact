function ClearListComponent({ bookTitlesAndChaptersList,
    setBookTitlesAndChaptersList, setBookId }) {
    function handleOnClick() {
        setBookTitlesAndChaptersList([]);
        setBookId(1);
    }
    return (
        <>
            <button onClick={handleOnClick}>Clear Books</button>
        </>
    )
}

export default ClearListComponent;