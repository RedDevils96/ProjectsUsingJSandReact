import DeleteComponent from "./DeleteComponent";
import ToggleTaskStateComponent from "./ToggleTaskStateComponent";
function ShowTasksComponent({ inputTask, handleDeleteTaskList,
    handleTaskState
}) {
    function handleDelete() {
        handleDeleteTaskList(inputTask.taskId);
    }

    function handleToggleTask() {
        handleTaskState(inputTask.taskId);
    }

    return (
        <>
            <li>{inputTask.task}
                {' '}
                <ToggleTaskStateComponent
                    inputTask={inputTask}
                    handleToggleTask={handleToggleTask} />
                {' '}
                <DeleteComponent
                    handleDelete={handleDelete} />
            </li>
        </>
    )
}

export default ShowTasksComponent;