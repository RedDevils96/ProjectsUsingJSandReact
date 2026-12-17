function ToggleTaskStateComponent({ inputTask, handleToggleTask }) {
    function handleOnClick() {
        handleToggleTask();
    }
    return (
        <>
            <button onClick={handleOnClick}>
                {
                    inputTask.isDone ? "Mark UnDone" : "Done"
                }
            </button>
        </>
    )
}

export default ToggleTaskStateComponent;