// import { Fragment, useContext } from "react";
// import './Read.css'
// import { toast } from "react-toastify";
// import { todocontext } from "./Wrapper";

// const Read = () => {
//   const [todos, settodos] = useContext(todocontext);
//     const deleteHandler = (id)=>{
//       settodos(todos.filter(todo => todo.id!=id))
//       toast.error("Task deleted!");
//     }

//     const renderToDos = todos.map((todo)=>{
//     return <li className="flex items-center justify-between bg-gray-700 hover:bg-gray-600 transition-all duration-200 
//                  text-white px-4 py-3 rounded-lg shadow-md border border-gray-600 mb-2" key={todo.id}>{todo.title}  <span onClick={()=>deleteHandler(todo.id)}>Delete</span></li>
//   })
//   return (

//           <div className="border p-10 w-[35%] flex flex-col gap-5 text-white">

//       <h1 className="font-thin text-5xl text-white"><span className="text-pink-300">Pending</span> Tasks</h1>
//         <br />
//         <ol>
//           {renderToDos}
//         </ol>
//     </div>
//   )
// }

// export default Read
import { useContext } from "react"; 
import './Read.css'
import { toast } from "react-toastify";
import { todocontext } from "./Wrapper";

const Read = () => {
  const [todos, settodos] = useContext(todocontext);

  const deleteHandler = (id) => {
    settodos(todos.filter(todo => todo.id !== id));
    toast.error("Task deleted!");
  };

  const renderToDos = todos.map((todo) => (
    <li
      key={todo.id}
      className="flex items-center justify-between bg-gray-700/70 hover:bg-gray-600/70 transition-all duration-200
                 text-white px-5 py-3 rounded-xl shadow-[0_2px_6px_rgba(0,0,0,0.4)] border border-gray-600 group"
    >
      <span className="text-lg font-light tracking-wide group-hover:text-pink-200 transition-colors duration-150">
        {todo.title}
      </span>
      <button
        onClick={() => deleteHandler(todo.id)}
        className="text-red-400 hover:text-red-300 font-medium text-sm uppercase tracking-wide transition-colors duration-150"
      >
        Delete
      </button>
    </li>
  ));

  return (
    <div className="border border-gray-600 p-10 w-[35%] flex flex-col gap-6 text-white rounded-xl bg-gray-800/60 shadow-xl backdrop-blur-md">
      <h1 className="font-thin text-5xl text-white border-b border-gray-700 pb-3">
        <span className="text-pink-300 font-medium">Pending</span> Tasks
      </h1>
      <ol className="list-none flex flex-col gap-3 mt-4">
        {todos.length > 0 ? renderToDos : (
          <p className="text-gray-400 italic text-center mt-5">No pending tasks 🎉</p>
        )}
      </ol>
    </div>
  );
};

export default Read;
