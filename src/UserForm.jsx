import { useState } from "react";

function UserForm({addUser,editUser,updateUsers,cancelEdit}){
    const [name, setName] =useState("");
    const [email, setEmail] = useState("");

    function handleSubmit(event){
        event.preventDefault();

        if(name.trim() === "" || email.trim() === "" ){
            alert("please enter all details");
            return;
        }
        if(editUser){
            updateUsers(name,email);

        }else{
            addUser(name,email);
        }
        setName("");
        setEmail("");
    }


function handleEdit(user){
    setName(user.name);
    setEmail(user.email);
}
if(editUser && name === "" && email === ""){
    handleEdit(editUser);
}

function handleCancel(){
    setName("");
    setEmail("");
    cancelEdit();
}
return(
    <form onSubmit={handleSubmit}>
        <input 
        type="text"
        placeholder="enter name"
        value={name}
        onChange={(event)=> setName(event.target.value)}
        />
        <input 
        type="email"
        placeholder="enter email"
        value={email}
        onChange={(event)=> setEmail(event.target.value)}
        />

        <button type="submit"> {editUser ? "Update user" :"Add User"}</button>

        {editUser && ( <button type="button" onClick={handleCancel}>Cancel</button>)}
    </form>
);
}

export default UserForm;
