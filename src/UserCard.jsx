// function UserCard(){
//     return (
//     <h2 >Dya </h2>
// );
// }

// export default UserCard;

function UserCard(props){
    return (
        <div>
            <h2>{props.name} </h2>
            <p>{props.email}</p>
        </div>
    
);
}

export default UserCard;