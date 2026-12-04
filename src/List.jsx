import React from 'react'

function NameList(){
    const names = ['Diya','Diva','Dia','Dua']
    
    return(
        <div>
            
            {
                 names.map(name => <h2 key={0}>{name}</h2>)
            }
        </div>

    );
};

export default NameList;