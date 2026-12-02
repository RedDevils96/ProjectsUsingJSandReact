import ChaptersButtonsComponent from "./ChaptersButtonsComponent";
import ReadingStatusButton from "./ReadingStatusButton";
import RemoveBookButtonComponent from "./RemoveBookButtonComponent";

function ShowBookProgressDetails({ bookTitlesAndChaptersList, setBookTitlesAndChaptersList }) {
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
                                <ChaptersButtonsComponent
                                    bookTitlesAndChaptersList={bookTitlesAndChaptersList}
                                    setBookTitlesAndChaptersList={setBookTitlesAndChaptersList}
                                    thisBookId={bookTileAndChapter.bookId} />
                                <ReadingStatusButton
                                    bookTitlesAndChaptersList={bookTitlesAndChaptersList}
                                    setBookTitlesAndChaptersList={setBookTitlesAndChaptersList}
                                    thisBookId={bookTileAndChapter.bookId}
                                    thisBook={bookTileAndChapter} />
                                <RemoveBookButtonComponent
                                    bookTitlesAndChaptersList={bookTitlesAndChaptersList}
                                    setBookTitlesAndChaptersList={setBookTitlesAndChaptersList}
                                    thisBookId={bookTileAndChapter.bookId} />
                            </li>
                        )
                    )
                }
            </ul>
        </>
    )
}

export default ShowBookProgressDetails;