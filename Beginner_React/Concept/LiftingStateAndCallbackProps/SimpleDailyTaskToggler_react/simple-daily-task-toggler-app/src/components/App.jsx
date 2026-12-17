import { useState } from "react";
import InputTaskComponent from "./InputTaskComponent";
import AddTaskComponent from "./AddTaskComponent";
import ShowTasksComponent from "./ShowTasksComponent";

function App() {
  const [inputtedTask, setInputtedTask] = useState('');
  const [inputTasksList, setInputTasksList] = useState([]);
  const [taskId, setTaskId] = useState(0);

  function handleInputTask(input) {
    setInputtedTask(input);
  }

  function handleInputTaskList() {
    setInputTasksList(
      prev =>
        [...prev,
        {
          taskId: taskId,
          task: inputtedTask,
          isDone: false
        }]
    );
    setTaskId(prev => prev + 1);
  }

  function handleDeleteTaskList(thisTaskId) {
    setInputTasksList(
      inputTasksList.filter(
        inputTask =>
          inputTask.taskId !== thisTaskId
      )
    );
  }

  function handleTaskState(thisTaskId) {
    setInputTasksList(
      inputTasksList.map(
        inputTask => {
          if (inputTask.taskId === thisTaskId) {
            return {
              ...inputTask,
              isDone: !inputTask.isDone
            }
          }
          else {
            return {
              ...inputTask
            };
          }
        }
      )
    )
  }

  return (
    <>
      <InputTaskComponent
        inputtedTask={inputtedTask}
        handleInputTask={handleInputTask}
      />
      {' '}
      <AddTaskComponent
        handleInputTaskList={handleInputTaskList} />

      <ul>
        {
          inputTasksList.map(
            inputTask =>
              <ShowTasksComponent key={inputTask.taskId}
                inputTask={inputTask}
                handleDeleteTaskList={handleDeleteTaskList}
                handleTaskState={handleTaskState} />
          )
        }
      </ul>
    </>
  )
}

export default App;
