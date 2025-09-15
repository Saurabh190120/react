import React from 'react'
import Mycomp from './Mycomp'

const About = (props) => {
  let data1=props.data
  return (<>
    <h1> about section</h1>
    <h1>{data1}</h1>
  <img src={data1} alt="" />
    <Mycomp data2={data1}/>
    </>
  )
}

export default About