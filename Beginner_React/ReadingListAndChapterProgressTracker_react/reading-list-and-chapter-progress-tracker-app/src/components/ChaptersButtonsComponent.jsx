function ChaptersButtonsComponent({ bookTitlesAndChaptersList, setBookTitlesAndChaptersList,
    thisBookId
}) {
    function handleOnClick(e) {
        handleOnAddClick(e.target.innerText);
    }

    function handleOnAddClick(sign) {
        setBookTitlesAndChaptersList(
            bookTitlesAndChaptersList.map(
                bookTitleAndChapter => {
                    if (bookTitleAndChapter.bookId === thisBookId) {
                        return {
                            ...bookTitleAndChapter,
                            chaptersRead:
                                ((sign === '+')
                                    ?
                                    (bookTitleAndChapter.chaptersRead + 1)
                                    :
                                    (sign == '-')
                                        ?
                                        (bookTitleAndChapter.chaptersRead > 0) ?
                                            (bookTitleAndChapter.chaptersRead - 1)
                                            :
                                            0
                                        :
                                        0)
                            ,
                            inProgress: (
                                ((sign === '+')
                                    ?
                                    true
                                    :
                                    (sign == '-')
                                        ?
                                        (bookTitleAndChapter.chaptersRead - 1 > 0)
                                            ?
                                            true
                                            :
                                            false
                                        :
                                        false
                                )
                            )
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
            <button onClick={handleOnClick}>Reset</button>{' '}
            <button onClick={handleOnClick}>-</button>{' '}
        </>
    )
}

export default ChaptersButtonsComponent;