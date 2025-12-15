import React from "react";

const Item=(props)=>{
    return(
        <li className="item">
            <span className="item-div">
                <input type="checkbox" />
                <span>{props.text}</span> 
            </span>
            <p>...</p>
        </li>
    );
};

export default Item;