import React from 'react';

function Discipline(props) {
    if (!props.children) {
        return null;
    }
    
    return (
        <div 
            id={props.id} 
            style={props.style ? props.style : {color: 'blue'}}
        >
            <div>{props.content}</div>
            <div>{props.children}</div>
        </div>
    );
}

export default Discipline;