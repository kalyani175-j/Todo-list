import './App.css';
import Header from './MyComponents/Header';
import Todos from './MyComponents/Todos';
import Footer from './MyComponents/Footer';
import AddTodos from './MyComponents/AddTodos';
import { About } from "./MyComponents/About";
import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import { ToastContainer,toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  let initTodo;
  if (localStorage.getItem("todos")===null) {
    initTodo = [];
  }
  else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }


  const onDelete = (todo) => {
    console.log("I am deleting the item, ", todo);
    // alert("Deleting Todo Item!");
    toast.success("Todo deleted successfully!");


    setTodos(todos.filter((e) => {
      return e !== todo;
    }));
    console.log("deleted", todos)
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const addTodo = (title, desc) => {
    console.log("I am adding todo in list", title, desc);
    let sno;
    if (todos.length === 0) {
      sno = 0;
    }
    else {
      sno = todos[todos.length - 1].sno + 1;
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
    }
    setTodos([...todos, myTodo]);
    console.log(myTodo);
    toast.success("New Task Added");
  }


  const [todos, setTodos] = useState(initTodo );
  useEffect(() => {
      localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos])



  return (
    <>
      <div className='App-bg'>
        <Router>
          <Header title="MyTodosList" searchBar={true} />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <AddTodos addTodo={addTodo} />
                  <Todos todos={todos} onDelete={onDelete} />
                </>
              }
            />
            <Route
              path="/about"
              element={<About />}
            />
          </Routes>
          <Footer />
          <ToastContainer 
            position="bottom-right"
            autoClose={1500}
            hideProgressBar={true}
          />
        </Router>
      </div>
    </>
  );
}

export default App;
