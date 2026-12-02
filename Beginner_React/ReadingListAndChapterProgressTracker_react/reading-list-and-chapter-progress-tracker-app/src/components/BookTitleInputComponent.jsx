function BookTitleInputComponent({ bookTitleInput, setBookTitleInput }) {
    function handleOnChange(e) {
        setBookTitleInput(e.target.value);
    }

    return (
        <>
            <label>
                Enter Book Title :
                {' '}<input value={bookTitleInput} onChange={handleOnChange} />
            </label>
        </>
    )
}

export default BookTitleInputComponent;