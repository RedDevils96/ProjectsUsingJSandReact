function ChaptersButtonsComponent({ bookTitlesAndChaptersList, setBookTitlesAndChaptersList,
    thisBookId
}) {
    function handleOnClick() {
        setBookTitlesAndChaptersList(
            bookTitlesAndChaptersList.map(
                bookTitleAndChapter => {
                    if (bookTitleAndChapter.bookId === thisBookId) {
                        return {
                            ...bookTitleAndChapter,
                            chaptersRead: bookTitleAndChapter.chaptersRead + 1,
                            inProgress: true
                        }
                    }
                    else {
                        return { ...bookTitleAndChapter }
                    }
                }
            )
        );
    }
    return (
        <>
            {' '}<button onClick={handleOnClick}>+</button>{' '}
            <button>Reset</button>{' '}
            <button>-</button>{' '}
        </>
    )
}

export default ChaptersButtonsComponent;