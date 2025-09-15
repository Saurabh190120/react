

function App() {
  const myfun=(e)=>{
    alert(e.type)
  }
 let arr =[1,2,3,4,5,6,7,8,9,10]

  return (
     <>
      <h1 onClick={myfun} style={{color :"red",backgroundColor:"cyan",cursor:"pointer"}}>hello</h1>
      <img src="" alt="" /> 
      {
        arr.map((e)=>(
         <h1>{e}</h1>
        ))
      }
  </>
  )
}

export default App
