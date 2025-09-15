import React from 'react'

const Home = (props) => {
  let x="300px"
  let y="300px"
  return (
    <>
    <h1>Home</h1>
    <img src="myimages\farmer.jpg" alt="" height={x}  width={y}/>
    <h1>{props.name}</h1>
    </>
  )
}

export default Home