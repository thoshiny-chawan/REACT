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
import RouterApp from './ReactRouter'
import Contact from './Contact'
import {createBrowserRouter, createRoutesFromElements,Form,Route, RouterProvider} 
from "react-router-dom";
import Home from './pages/Home'
import AppLayout from './AppLayout'
import UserProfile from './UserProfile'
import DashBoard from './Dashboard'
import Profile from './NestProfile'
import Setting from './nestSetting'
import { BioProvider } from './ContextAPI'
import {ConHome} from './ContextHome'
import { ReactMemo } from './ReactMemo'
import Validation from './Reactform'
// function Button({label, disable}){
//   return <button>{label} {disable}</button>;
  
// }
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
  // const RouterApp = () =>{
    // const router = createBrowserRouter([
    //     {
    //       path:"/",
    //       element:<AppLayout />,
    //       children:[
    //         {
    //         path:"/contact",
    //         element:<Contact />,
    //     },
    //     {
    //       path:"/home",
    //       element:<Home />,
    //     },
    //     {
    //       path:"/user/:id",
    //       element:<UserProfile/>
    //     }

    //       ]

    //     },
      
        
    // ]);
    // return <RouterProvider router ={router} />;
// //  };

//     const router = createBrowserRouter(
//       createRoutesFromElements(
   
//           <Route path="/home" element = {<Home />} />

//       )
//     )
//    const App = () =>{

//     return <RouterProvider router ={router} />;
//  };

// const NestRoute =() =>{
  // const nested = createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route path="/dashboard" element={<DashBoard/>}>
  //       <Route path="profile" element={<Profile />} />
  //       <Route path="Setting" element={<Setting/>} />
  //     </Route>
  //   )
  // )
  // return <RouterProvider router = {nested} />;

// };

 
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
      {/* <CleanUp /> */}
      
      <Apps />
      {/* <RouterApp/> */}
      {/* <BioProvider>
        <ConHome/>
      </BioProvider> */}
      {/* <Button label = "save" disable="true"/>
      <br/> 
      <Button label = "Cancel" disable="false"/>
       */}

       <ReactMemo/>
       <Validation />
      
      

      
      
    </div>
  );
  
}


export default App;
