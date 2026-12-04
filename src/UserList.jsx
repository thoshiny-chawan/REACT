function UserList({users, onEdit,onDelete}){
    return(
        <div>
            <h2>User List ({users.length})</h2>
            {users.length=== 0?(<P>No users found</P>):(users.map((user)=>(<div key={user.id}>
                 <div>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            </div>)))}
        </div>
    )
}