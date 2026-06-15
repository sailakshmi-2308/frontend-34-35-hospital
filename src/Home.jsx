import React,{useState,useEffect, useMemo} from 'react'
import axios from 'axios'
import "./Home.css"
import Doctorcard from './Doctorcard'

export default function Home() {
  const [doctor,setDoctor]=useState([])
   const [search,setSearch]=useState("")

  useEffect(()=>{
     loadData();
  },[])

  // const filterDoctors= doctor.filter((doc)=>(
  //         doc.name.toLowerCase().includes(search.toLowerCase())

  // ))

  const filterDoctors= useMemo(()=>{
    return doctor.filter((doc)=>(
          doc.name.toLowerCase().includes(search.toLowerCase())

   ))

  },[search,doctor])

   

  console.log(filterDoctors)

  async function loadData(){

    const result=await axios.get("https://doc-back.onrender.com/doctors")
    console.log(result.data);
    setDoctor(result.data)

    console.log("doctorrrrr:", doctor)


  }

  function deleteDoctor(deleteid){
    axios.delete(`https://doc-back.onrender.com/doctors/${deleteid}`)
    .then((res)=>{
      console.log(res.data);
      alert("deleted successfully")
    });
    loadData()


  }

 
  return (
    <div>
     this is my  Homeeee

      <input type="text"
      placeholder='enter search doctor' 
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      />


<div className="card-parent">
     {

      filterDoctors.length===0?
      (<h1>Doctor Not Found</h1>):

      (filterDoctors.map((i)=>(
        <div key={i.id}>
          {/* <div className="card-child">
            <p><b>Doctor-Name:</b>{i.name}</p>
            <p><b>Salary:</b>{i.salary}</p>
            <p><b>Gender:</b>{i.gender}</p>
            <p><b>Age:</b>{i.age}</p>
            <p><b>specialization:</b>{i.specialization}</p>
            <button>View</button>
            <button>Edit</button>
            <button>Delete</button>
          </div> */}
          <Doctorcard 
          id={i.id}
          name={i.name}
          salary={i.salary}
          gender={i.gender}
          age={i.age}
          specialization={i.specialization}
          deleteDoctor={deleteDoctor}
          />
        </div>
      )))
     }
     </div>
    </div>
  )
}
