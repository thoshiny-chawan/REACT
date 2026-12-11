import Button from "./Button";

function UserList({users, onEdit,onDelete}){
    console.log("UsersList:",users);
  console.log("isARRAYList", Array.isArray(users));
    return(
        <div>
            <h2>User List ({users.length})</h2>
            {users.length=== 0?(<p>No users found</p>):
            (users.map((user)=>( 
                <div key={user.id}>

                    <h3>{user.name}</h3>
                    <p>{user.email}</p>

                    {/* <button onClick={() => {
                        const newName = prompt("Enter newname", user.name);
                        const newEmail = prompt("Enter Email", user.email);
                        if(newName !== null && newEmail !==- null){
                     onEdit({...user,name: newName,email: newEmail})};}}>Edit</button> */}

                     <Button text= "Edit" className="edit-btn" onClick={() => {
                        const newName = prompt("Enter newname", user.name);
                        const newEmail = prompt("Enter Email", user.email);
                        if(newName !== null && newEmail !==- null){
                     onEdit({...user,name: newName,email: newEmail})};}} />

                    {/* <button onClick ={() => onDelete(user.id)}>Delete</button> */}
                    <Button text="D" className="delete-btn" onClick={() => onDelete(user.id)} />
                

            </div>
        )))}
        </div>
        
    );
};
export default UserList;