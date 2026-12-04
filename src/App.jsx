import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import UserCard from "./UserCard" ;
import ProfileCard from "./ProfileCard";
import State from "./State";
import LiftingState from './LiftStateUp';
import EventHandling from './EventHandling';
import EventProps from './EventProps';
import NameList from './List';

function App(){
 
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
      <NameList /> */}
      
    </div>
  );
  
}


export default App;
