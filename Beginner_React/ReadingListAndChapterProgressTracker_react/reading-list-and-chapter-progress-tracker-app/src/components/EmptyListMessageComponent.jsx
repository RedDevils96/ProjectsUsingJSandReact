function EmptyListMessageComponent({ bookTitlesAndChaptersList }) {
    return (
        <>
            {(bookTitlesAndChaptersList.length === 0) ?
                <h4>Please add some books to your Reading List.</h4>
                :
                ''}
        </>
    )
}

export default EmptyListMessageComponent;