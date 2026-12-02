function TotalChaptersInputComponent({ totalChapterInput, setTotalChapterInput }) {
    function handleOnChange(e) {
        setTotalChapterInput(e.target.value);
    }
    return (
        <>
            <label>
                Enter total number of chapters in the book :
                {' '}<input value={totalChapterInput} onChange={handleOnChange} />
            </label>
        </>
    )
}

export default TotalChaptersInputComponent;