import React from 'react';
import './cart.css'


const Carts = ({items,handleCartRemove}) => {
    // console.log(items)
    return (
        <div>
            <h3>Total carts : {items.length}</h3>
            <div className='cart'>
                {
                items.map((item,index) => 
                    <div className='child-cart' key={index}>
                        <p>{item.name}</p>
                        <img src={item.img} alt="" />
                        <button onClick={()=>handleCartRemove(item.id)}>X</button>
                    </div>
                )
            }
            </div>
        </div>
    );
};

export default Carts;