import './App.css';
import Task from './components/Task';
import React, { useState, useEffect } from 'react';
import AddTaskForm from './components/Form';
import { v4 as uuidv4 } from 'uuid';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import {getTasks, addTask, deleteTask, updateTask} from "./api/tasky-api";


function App() {


const [ taskState, setTaskState ] = useState({tasks: []});

useEffect(() => {
    getTasks().then(tasks => {
      setTaskState({tasks: tasks});
    });
  }, []);	


    const doneHandler = (taskIndex) => {
      const tasks = [...taskState.tasks];
      tasks[taskIndex].done = !tasks[taskIndex].done;
      updateTask(tasks[taskIndex]);
      setTaskState({tasks});
    }

   const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    const id=tasks[taskIndex]._id;
    tasks.splice(taskIndex, 1);
    deleteTask(id);
    setTaskState({tasks});
  }


    const formChangeHandler = (event) => {
    let form = {...formState};

    switch(event.target.name) {
      case "title":
          form.title = event.target.value;
          break;
      case "description":
          form.description = event.target.value;
          break;
      case "deadline":
          form.deadline = event.target.value;
          break;
      default:
          form = formState;
    }
    setFormState(form);
  }
  //console.log(formState);

   const [ formState, setFormState ] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "low"
  });
   // console.log(formState);


      const formSubmitHandler = async (event) => {
    event.preventDefault();
    const tasks = taskState.tasks?[...taskState.tasks]:[];
    const form = {...formState};
    const newTask = await addTask(form);
    tasks.push(newTask);
    setTaskState({tasks});
  }



return (
<div className="Container">
{/* App Header */}
<Container component="main">
  <Typography
    component="h1"
    variant="h2"
    align="center"
    gutterBottom
    sx={{
      backgroundColor: 'maroon',
      textAlign: 'center',
      color: 'yellow',
      padding: '20px',
      margin: '20px 0 40px 0',
      borderRadius: '4px'
    }}
  >
    Tasky
  </Typography>
</Container>
{/* End App Header */}

<Container maxWidth="md" component="main">
    <Grid
      container
      spacing={5}
      sx={{
        justifyContent: "center"
      }}
      >

{taskState.tasks.map((task, index) => (
<Task
title={task.title}
description={task.description}
deadline={task.deadline}
key={task.id}
done={task.done}
priority={task.priority}
markDone={() => doneHandler(index)}
deleteTask = {() => deleteHandler(index)}
/>
))}
</Grid>
</Container>

<Container
  component="footer"
  sx={{
    borderTop: (theme) => `1px solid ${theme.palette.divider}`,
    my: 6,
    py: 6,
  }}
>
  <Grid container sx={{
    justifyContent: "center"
  }}>

    <Alert severity="warning">You've done enough. Chillax.</Alert>

    <AddTaskForm submit={formSubmitHandler} 
                 change={formChangeHandler} 
                 />
         </Grid>
     </Container>            
</div>

);
}

export default App;
