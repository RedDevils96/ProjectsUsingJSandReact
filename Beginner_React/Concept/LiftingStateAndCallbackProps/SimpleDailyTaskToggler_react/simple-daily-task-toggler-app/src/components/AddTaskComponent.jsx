function AddTaskComponent({ handleInputTaskList }) {
    return (
        <>
            <button onClick={() => handleInputTaskList()}>Add Task</button>
        </>
    )
}

export default AddTaskComponent;