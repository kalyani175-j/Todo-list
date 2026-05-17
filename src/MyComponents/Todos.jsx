import React from 'react'
import TodoItem from './TodoItem'

const Todos = (props) => {
  return (
    <div className='container'><hr/>
      <u><h3 className='my-3'>Your Task</h3></u><br/>
      {props.todos.length===0? "---No todos to display---" :
      props.todos.map((todo, index) => {
        console.log(todo.sno);
        return (<TodoItem index={index+1} todo={todo} key={todo.sno} onDelete={props.onDelete}/>)
      })
    }

    </div>
  )
}

export default Todos


// import React from 'react'
// import TodoItem from './TodoItem'

// // var i=1;
// const Todos = (props) => {
//   return (
//     <div className='container'><hr/>
//       <u><h3 className='my-3'>Todos List</h3></u><br/><br/>
//       {props.todos.length===0? "---No todos to display---" :
//       props.todos.map((todo, index) => {
//         console.log(todo.sno);
//         return (
//           <>
//           {/* <div> */}
//           <div key={index}>
//             {/* <h3>{index + 1}</h3> */}
//             <TodoItem index={index+1} todo={todo} key={todo.sno} onDelete={props.onDelete}/>
//             {/* <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete}/> */}
//             <br/><hr/><br/>
//           </div>
//           </>
//         )
//       })
//     }

//     </div>
//   )
// }

// export default Todos
