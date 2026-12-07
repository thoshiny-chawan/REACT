import React from 'react'

function NameList(){
    const names = ['Diya','Diva','Dia','Dua']
    
    return(
        <div>
            
            {
                 names.map(name => {console.log("Key:" ,name); return <h2 key={name}>{name}</h2>})
                
            }
        </div>

    );
};

export default NameList;