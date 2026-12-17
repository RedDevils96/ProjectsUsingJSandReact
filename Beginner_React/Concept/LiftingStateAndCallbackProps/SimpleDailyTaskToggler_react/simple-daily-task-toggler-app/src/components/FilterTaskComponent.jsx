function FilterTaskComponent({ filteredTaskState, handleSelectedTaskState }) {
    function handleOnChange(e) {
        handleSelectedTaskState(e.target.value);
    }
    return (
        <>
            <label>
                Select task by Status :
                <select value={filteredTaskState}
                    onChange={handleOnChange} >
                    <option value="All">All</option>
                    <option value="Done">Done</option>
                    <option value="Un-Done">Un-Done</option>
                </select>
            </label>
        </>
    )
}

export default FilterTaskComponent;