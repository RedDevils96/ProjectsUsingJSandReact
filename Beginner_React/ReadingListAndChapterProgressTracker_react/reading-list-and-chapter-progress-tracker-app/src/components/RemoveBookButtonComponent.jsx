function RemoveBookButtonComponent({ bookTitlesAndChaptersList, setBookTitlesAndChaptersList,
    thisBookId }) {
    function handleOnClick() {
        setBookTitlesAndChaptersList(
            bookTitlesAndChaptersList.filter(
                bookTitleAndChapter =>
                    bookTitleAndChapter.bookId !== thisBookId
            )
        );
    }
    return (
        <>
            {' '}<button onClick={handleOnClick}>Remove Book</button>
        </>
    );
}

export default RemoveBookButtonComponent;