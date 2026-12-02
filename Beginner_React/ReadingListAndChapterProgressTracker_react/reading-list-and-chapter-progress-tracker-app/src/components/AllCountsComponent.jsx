function AllCountsComponent({ bookTitlesAndChaptersList }) {
    return (
        <>
            <h5>Total Books : {' '} {bookTitlesAndChaptersList.length} </h5>

            <h5>Total Chapters Read : {' '} {
                bookTitlesAndChaptersList.reduce(
                    (sum, bookTitle) => {
                        return sum + bookTitle.chaptersRead
                    }, 0
                )
            }</h5>

            <h5>Active Reading Books : {' '} {
                bookTitlesAndChaptersList.reduce(
                    (sum, bookTitle) => {
                        if (bookTitle.inProgress) {
                            return sum + 1;
                        }
                        return sum;
                    }, 0
                )
            }</h5>
        </>
    )
}

export default AllCountsComponent;