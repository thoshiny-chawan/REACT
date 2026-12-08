import {useState} from "react";

function useSearch(users){
    const [searchTerm, setSearchTerm] = useState("");

    const filteredUsers = users.filter((user) => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return{
        searchTerm,
        setSearchTerm,
        filteredUsers
    };
}

export default useSearch;