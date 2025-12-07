import React, { useState } from "react";

const App = () => {
  const [title, settitle] = useState("");
  const [Details, setDetails] = useState("")
  const [task, settask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault();
   
   let copyTask =[...task];
   
    copyTask.push({title , Details});
  settask(copyTask);
 
  
    settitle('');
    setDetails('')
  };
const deleteNote = (idx)=>{
  const copyTask = [...task];
  copyTask.splice(idx ,1);
  settask(copyTask);
}

  return (
    <div className="h-full lg:flex lg:h-screen  bg-black justify-around text-white p-5 ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-2 lg:w-1/2 items-start  p-8 m-3 flex-col "
      >
        <h1 className="text-3xl font-bold mb-2">Add Notes</h1>
        {/* pehela input */}
        <input
          type="text"
          placeholder="Enter notes heading"
          className="px-5 font-medium py-2 border-2 outline-none rounded w-full"
          value={title}
          onChange={(e)=>{
          settitle(e.target.value);
           
          
          }}
        />

        {/* detailed wala input */}
        <textarea
          type="text"
          className=" h-35 border-2 font-medium  rounded px-5 py-5 flex items-start  w-full outline-none"
          placeholder="Write details"
          value = {Details}
          onChange={(e)=>{
            setDetails(e.target.value);
            // console.log(e.target.value);
            
          }}
        />
        <button className="bg-white active:bg-gray-400 w-full text-black px-5 py-2 rounded">
          Add notes
        </button>
      </form>
      <div className="p-5 lg:w-1/2 lg:border-l-2">
        <h1 className=" m-2 p-2 text-5xl font-extrabold">Recent notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-2 h-[90%] overflow-auto">
        {task.map((e,idx)=>{

          return  <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover mx-2 rounded-2xl text-black pt-9 pb-4 px-4">

          <div>
            <h3 className="leading-tight text-2xl font-bold text-wrap">{e.title}</h3>
            <p className="leading-tight text-xl font-medium text-gray-500">{e.Details}</p>
          </div>
          <button onClick={()=>{
            deleteNote(idx)
          }} className="w-full bg-red-500 cursor-pointer active:bg-red-600 text-white p-1 rounded font-bold text-xs">Delete</button>
          </div>
          
       })}
          {/* */}
        </div>
      </div>
    </div>
  );
};

export default App;
