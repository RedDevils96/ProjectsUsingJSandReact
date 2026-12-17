import { useState } from "react";
import InputTaskComponent from "./InputTaskComponent";
import AddTaskComponent from "./AddTaskComponent";
import ShowTasksComponent from "./ShowTasksComponent";
import SearchInputComponent from "./SearchInputComponent";
import ClearSearchQueryComponent from "./ClearSearchQueryComponent";
import FilterTaskComponent from "./FilterTaskComponent";

function App() {
  const [inputtedTask, setInputtedTask] = useState('');
  const [inputTasksList, setInputTasksList] = useState([]);
  const [taskId, setTaskId] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTaskState, setFilteredTaskState] = useState('All');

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
    setInputtedTask('');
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

  function handleSearchTaskInput(searchQuery) {
    setSearchQuery(searchQuery);
  }

  function clearSearchQuery() {
    setSearchQuery('');
  }

  function handleSelectedTaskState(filteredTaskState) {
    setFilteredTaskState(filteredTaskState);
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
      <br />
      {inputTasksList.length !== 0 ?
        <>
          <FilterTaskComponent
            filteredTaskState={filteredTaskState}
            handleSelectedTaskState={handleSelectedTaskState} />

          <br />

          <SearchInputComponent
            searchTaskInput={searchQuery}
            handleSearchTaskInput={handleSearchTaskInput} />

          <ClearSearchQueryComponent
            clearSearchQuery={clearSearchQuery} />

          <ul>
            {
              inputTasksList.map(
                inputTask => {
                  return (
                    filteredTaskState === 'All' ?
                      (
                        searchQuery !== '' ?
                          (
                            ((inputTask.task.toLowerCase()).includes(searchQuery.toLowerCase())) ?
                              <ShowTasksComponent key={inputTask.taskId}
                                inputTask={inputTask}
                                handleDeleteTaskList={handleDeleteTaskList}
                                handleTaskState={handleTaskState} />
                              :
                              ''
                          )
                          :
                          (
                            <ShowTasksComponent key={inputTask.taskId}
                              inputTask={inputTask}
                              handleDeleteTaskList={handleDeleteTaskList}
                              handleTaskState={handleTaskState} />
                          )
                      )
                      :
                      (
                        filteredTaskState === 'Done' ?
                          (
                            searchQuery !== '' ?
                              (
                                ((inputTask.task.toLowerCase()).includes(searchQuery.toLowerCase())
                                  && inputTask.isDone === false) ?
                                  <ShowTasksComponent key={inputTask.taskId}
                                    inputTask={inputTask}
                                    handleDeleteTaskList={handleDeleteTaskList}
                                    handleTaskState={handleTaskState} />
                                  :
                                  ''
                              )
                              :
                              (
                                inputTask.isDone === false ?
                                  <ShowTasksComponent key={inputTask.taskId}
                                    inputTask={inputTask}
                                    handleDeleteTaskList={handleDeleteTaskList}
                                    handleTaskState={handleTaskState} />
                                  :
                                  ''
                              )
                          )
                          :
                          (
                            searchQuery !== '' ?
                              (
                                ((inputTask.task.toLowerCase()).includes(searchQuery.toLowerCase())
                                  && inputTask.isDone === true) ?
                                  <ShowTasksComponent key={inputTask.taskId}
                                    inputTask={inputTask}
                                    handleDeleteTaskList={handleDeleteTaskList}
                                    handleTaskState={handleTaskState} />
                                  :
                                  ''
                              )
                              :
                              (
                                inputTask.isDone === true ?
                                  <ShowTasksComponent key={inputTask.taskId}
                                    inputTask={inputTask}
                                    handleDeleteTaskList={handleDeleteTaskList}
                                    handleTaskState={handleTaskState} />
                                  :
                                  ''
                              )
                          )
                      )
                  )
                }
              )
            }
          </ul>
          <h5>Total Tasks = {inputTasksList.length}</h5>
          <h5>Total Pending Tasks = {
            inputTasksList.reduce(
              (sum, task) => {
                if (!task.isDone) {
                  return sum + 1
                }
                return sum
              }, 0
            )
          }</h5>
        </>
        :
        'Please add something to tasks. Your Tasks are empty!'
      }
    </>
  )
}

export default App;
