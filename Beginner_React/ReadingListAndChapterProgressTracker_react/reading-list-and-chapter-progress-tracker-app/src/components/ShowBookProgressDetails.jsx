function ShowBookProgressDetails({ bookTitlesAndChaptersList }) {
    return (
        <>
            <ul>
                {
                    bookTitlesAndChaptersList.map(
                        bookTileAndChapter => (
                            <li key={bookTileAndChapter.bookId}>
                                {bookTileAndChapter.bookTitle} -
                                {''} Chapter Read : {' '}
                                {bookTileAndChapter.chaptersRead}
                                /
                                {bookTileAndChapter.bookTotalChapter}
                            </li>
                        )
                    )
                }
            </ul>
        </>
    )
}

export default ShowBookProgressDetails;