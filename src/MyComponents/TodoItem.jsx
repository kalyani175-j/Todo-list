import React from 'react'
const TodoItem = ({ index, todo, onDelete }) => {
  return (
    <div className="card my-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Task {index}</h5>
         {/* <h6 className="card-subtitle mb-2 text-muted">{todo.title}</h6>
         <p className="card-text">{todo.desc}</p> */}
        <div>
          <h5 className="mb-0">
            {todo.title}: <span className="text-muted">{todo.desc}</span>
          </h5>
        </div><br/>
        
        <button 
          className="btn btn-sm btn-danger"
          onClick={() => { onDelete(todo) }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
export default TodoItem
