// import { Fragment, useContext, useState } from "react";
// import { nanoid } from "nanoid";
// import { useForm } from "react-hook-form";
// import { toast } from "react-toastify";
// import { todocontext } from "./Wrapper";

// const Create = (props) => {
//     const [todos, settodos] =useContext(todocontext);
      
//     const {register , handleSubmit ,reset, formState:{errors} } = useForm();

//     const submithandler = (data)=>{
//       data.isCompleted = false;
//       data.id =nanoid();
      
//     let currToDo = [...todos];
//     currToDo.push(data);
//     settodos(currToDo);
//     toast.success("To do created!");
//       reset();
    
//   };
//       if (errors.title)console.log(errors.title.message);

//   return (
//     <div className="border p-10 w-[65%] flex flex-col gap-5 text-white">
//       <h1 className="font-thin text-5xl text-white">Create <span className="text-red-400">Tasks</span> to be Completed</h1>
//       <form
//       onSubmit={handleSubmit(submithandler)}>
//         <input
//           {...register("title", {required:"Title can not be empty!"})}
//           type="text"
//           placeholder="Enter Task"
//           className="mt-5 border-b w-full outline-0 p-2 text-xl"
//         />
//       <small className="font-thin text-red-400">{errors?.title?.message}</small>
        
//         <br />
        
//           <br />
//         <button className="rounded-md bg-transparent hover:bg-fuchsia-500 p-1.5 border border-white rounded-md px-4 mt-5 py-2">Create ToDo</button>
//         </form>
//     </div>
//   )
// }

// export default Create
import { useContext } from "react";
import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { todocontext } from "./Wrapper";

const Create = () => {
  const [todos, settodos] = useContext(todocontext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submithandler = (data) => {
    data.isCompleted = false;
    data.id = nanoid();

    let currToDo = [...todos];
    currToDo.push(data);
    settodos(currToDo);
    toast.success("To do created!");
    reset();
  };

  return (
    <div className="border border-gray-600 p-10 w-[65%] flex flex-col gap-8 text-white rounded-xl bg-gray-800/60 shadow-xl backdrop-blur-md transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
      <h1 className="font-thin text-5xl text-white border-b border-gray-700 pb-3">
        Create <span className="text-red-400 font-medium">Tasks</span> to be Completed
      </h1>

      <form
        onSubmit={handleSubmit(submithandler)}
        className="flex flex-col gap-6 mt-4"
      >
        {/* <label className="text-lg text-gray-300 tracking-wide">
          Enter Task
        </label> */}

        <input
          {...register("title", { required: "Title cannot be empty!" })}
          type="text"
          placeholder="Type your task here..."
          className="bg-gray-900/50 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:border-fuchsia-500
                     transition-all duration-200"
        />

        {errors?.title && (
          <small className="font-thin text-red-400">
            {errors.title.message}
          </small>
        )}

        <button
          type="submit"
          className="self-start px-5 py-2 mt-2 text-lg font-light text-white border border-gray-600 rounded-lg
                     hover:bg-fuchsia-500/30 hover:text-fuchsia-200 transition-all duration-200"
        >
          Create ToDo
        </button>
      </form>
    </div>
  );
};

export default Create;
