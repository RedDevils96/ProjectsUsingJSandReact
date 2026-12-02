function ReadingStatusButton({ bookTitlesAndChaptersList, setBookTitlesAndChaptersList,
    thisBookId, thisBook
}) {
    function handleOnClick() {
        setBookTitlesAndChaptersList(
            bookTitlesAndChaptersList.map(
                bookTitleAndChapter => {
                    if (bookTitleAndChapter.bookId === thisBookId) {
                        return {
                            ...bookTitleAndChapter,
                            inProgress: !bookTitleAndChapter.inProgress
                        }
                    }
                    else {
                        return {
                            ...bookTitleAndChapter
                        }
                    }
                }
            )
        );
    }
    return (
        <>
            <button onClick={handleOnClick}>{
                thisBook.inProgress
                    ?
                    "Pause Reading"
                    :
                    "Resume Reading"}</button>
        </>
    )
}

export default ReadingStatusButton;