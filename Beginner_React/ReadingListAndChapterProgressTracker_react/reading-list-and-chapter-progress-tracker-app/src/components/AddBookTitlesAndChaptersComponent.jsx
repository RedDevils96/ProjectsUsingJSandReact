function AddBookTitlesAndChaptersComponent({ bookTitlesAndChaptersList,
    setBookTitlesAndChaptersList, bookTitleInput, setBookTitleInput,
    totalChapterInput, setTotalChapterInput, bookId, setBookId }) {
    function handleOnClick() {
        setBookTitlesAndChaptersList(
            [...bookTitlesAndChaptersList,
            {
                bookId: bookId,
                bookTitle: bookTitleInput,
                bookTotalChapter: totalChapterInput,
                chaptersRead: 0,
                inProgress: false
            }
            ]
        );

        setBookId(prevId => prevId + 1);

        setBookTitleInput('');

        setTotalChapterInput('');

    }

    return (
        <>
            <button onClick={handleOnClick}>Add</button>
        </>
    )
}

export default AddBookTitlesAndChaptersComponent;