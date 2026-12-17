function InputTaskComponent({ inputtedTask, handleInputTask }) {
    function handleOnChange(e) {
        handleInputTask(e.target.value);
    }

    return (
        <>
            <input value={inputtedTask} onChange={handleOnChange} />
        </>
    );
}

export default InputTaskComponent;