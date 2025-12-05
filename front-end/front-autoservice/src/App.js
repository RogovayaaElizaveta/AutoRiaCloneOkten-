
import { useEffect, useState } from 'react';
import './App.css';

const  App =() => {
  const [users,setUsers] =useState([])
  useEffect( ()=>{
  axios.get('/api/users').then(({data}) =>serUsers(data))
  },[]);
  return (
    <div className="App">
      <h1>Users:</h1>
      
     {
      users.map(user=> <div key={user._id}> </div>)
     }
      
    </div>
  );
}

export default App;
