import React from 'react'

const App = () => {
  const submitHandler = (e)=>{
    e.preventDefault();
    console.log("form submited");
    
  }
  return (
    <div className='h-screen lg:flex  bg-black text-white p-4'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex gap-2 lg:w=1/2 items-start  p-4  flex-col ' >
      
         <input 
        type="text" 
        placeholder='Enter notes heading'
        className='px-5 font-medium py-2 border-2 outline-none rounded w-full'
        />
        <textarea 
        type="text" 
        className=' h-35 border-2 font-medium  rounded px-5 py-5 flex items-start  w-full outline-none' 
        placeholder='Write details'
        />
        <button className='bg-white w-full text-black px-5 py-2 rounded'>Add notes</button>
       
      </form>
      <div className='flex flex-wrap py-3 lg:w-1/2 bg-gray-600 '>
        <div className="h-32 w-32 bg-white mx-4 rounded"></div>
      </div>
    </div>
  )
}

export default App