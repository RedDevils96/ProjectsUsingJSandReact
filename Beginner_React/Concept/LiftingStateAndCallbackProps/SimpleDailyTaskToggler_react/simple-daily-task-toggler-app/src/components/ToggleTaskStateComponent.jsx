function ToggleTaskStateComponent({ inputTask, handleToggleTask }) {
    function handleOnClick() {
        handleToggleTask();
    }
    return (
        <>
            <button onClick={handleOnClick}>
                {
                    inputTask.isDone ? "Un-Done" : "Done"
                }
            </button>
        </>
    )
}

export default ToggleTaskStateComponent;