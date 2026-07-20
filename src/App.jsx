import { useEffect, useState } from "react";
import api from "./api/axios";

const App=()=>{
  const [datas ,setDatas] = useState([])
  const[formData,setFormData]=useState({
    name :'',
    email:'',
    course:''
  })
  const [editId,setEditId]=useState(null)

  
  const fetchData=async ()=>{
    const res= await api.get("/students")
     setDatas(res.data)
   }


  useEffect(()=>{
    fetchData()
  }, [datas])

  const deleteData=async(id)=>{
    const is_confirm=window.confirm("Are You  sure thid data delete ?")
    if(is_confirm){

      await api.delete(`/students/${id}`)
      // fetchData()
    }
    
  }
  const  handleChange=(e)=>{
    const{name,value}=e.target;
    setFormData({...formData,[name]:value
      
    })


  }
  // console.log(formData)
  const handleSubmit=async(e)=>{
    e.preventDefault()
    if(editId){
      await api.put(`/students/${editId}`,formData)
      setEditId(null)
      
    }else{
    const res=await api.post("/students",formData)
     setFormData({
      name : '',
      email :'',
      course :''


    })
    alert('data updated ..')
    // console.log(res)
    alert(' new student created succesfullly')
    // fetchData()
  }
   
  }
  const editData=(student)=>{
    setFormData({
      name : student.name,
      email : student.email,
      course : student.course
    })
    setEditId(student.id)
  }


  return (  
    <div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="">Name</label>
        <input 
        type="text"
        placeholder="Enter Your Name"
        name="name"
        value={formData.name}
        onChange={handleChange}

     /><br /> <br />
     <label htmlFor="">Email :</label>
        <input 
        type="email"
        placeholder="Enter Your email"
        name="email"
        value={formData.email}
        onChange={handleChange}

     /><br /> <br />
        <label htmlFor="">Course :</label>
        <input 
        type="text"
        placeholder="Enter Your course"
        name="course"
        value={formData.course}
        onChange={handleChange}

     /><hr /><br /> <br />
     <button type="submit">{editId ? "update" : 'create'}</button>








      </form>
      <ul>
        {
          datas.map((item)=>(
            <li key={item.id}>
              <p>{item.id}</p>
              <p>{item.name}</p>
              <p>{item.email}</p>
              <p>{item.course}</p>
              <button onClick={()=>deleteData(item.id)}>Delete</button>
              <button onClick={()=>editData(item)}>edit</button>
              <hr />
            </li>
          ))
        }
      </ul>
      
    </div>
  )
}

export default App;


