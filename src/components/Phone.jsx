import React from 'react';
import './Phone.css'

const Phone = ({phone,handleCart}) => {
    // console.log(phone)
    return (
        <div className='phone-card'>
            <img src={phone.img} alt="img coming soon" />
            <h3>Name: {phone.name}</h3>
            <h3>Brand: {phone.seller}</h3>
            <h3>Price: {phone.price}</h3>
            <button onClick={()=>{handleCart(phone)}}>Add To Cart</button>
        </div>
    );
};

export default Phone;