import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
// import UserCard from "./UserCard" ;
// import ProfileCard from "./ProfileCard";
// import State from "./State";
// import LiftingState from './LiftStateUp';
// import EventHandling from './EventHandling';
// import EventProps from './EventProps';
// import NameList from './List';
import UserList from './UserList';
import UserForm from './UserForm';

import { CleanUp } from './CleanUp';
import  Apps  from './APIInt';
import useSearch from './useSearch'


function App(){
  const [users, setUsers] = useState([]);
  console.log("Users:",users);
  console.log("isARRAY", Array.isArray(users));

  const {searchTerm, setSearchTerm, filteredUsers } = useSearch(users);

  function addUser(name, email){
    const newUser={ id: Date.now(),
      name: name,
      email: email
    };
    setUsers((previousUsers)=>[...previousUsers, newUser]);
    //setUsers({...users,newUser});
    console.log(newUser);
  }
  function deleteUser(id){
    setUsers((previousUsers)=> previousUsers.filter((user)=> user.id !== id));
  }

  function editUser(updatedUser){
    setUsers((previousUsers)=>
      previousUsers.map((user) => user.id === updatedUser.id ? updatedUser: user)
    );
  }
 
  return(
    <div >
      <h1>Hello welocom</h1>
      {/* component
      <UserCard /> */}
      {/* <UserCard name="Diya"/>
      <UserCard email="Diya@gmail.com" />
      <UserCard name="Thosh"/>
      <UserCard email="thosh@gmail.com" />
      <UserCard name="Varsh"/>
      <UserCard email="varsh@gmail.com" />
      <ProfileCard /> */}
      {/* <State /> */}
      {/* <LiftingState />
      <EventHandling />
      <EventProps />
      <NameList />  */}
      <UserForm addUser ={addUser} />
      <input type ="text" placeholder ="seach users..." value={searchTerm} 
      onChange ={(e) => setSearchTerm(e.target.value)} />
      <UserList 
      users={filteredUsers}
      onDelete={deleteUser}
      onEdit ={editUser}

      />
      <CleanUp />
      
      <Apps />
      
      
    </div>
  );
  
}


export default App;
