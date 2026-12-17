function SearchInputComponent({ searchTaskInput, handleSearchTaskInput }) {
    function handleOnChange(e) {
        handleSearchTaskInput(e.target.value);
    }
    return (
        <>
            Search Tasks -
            {' '}
            <input value={searchTaskInput} onChange={handleOnChange} />
        </>
    )
}

export default SearchInputComponent;