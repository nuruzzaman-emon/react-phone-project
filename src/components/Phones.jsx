import React, { use, useEffect, useState } from 'react';
import Phone from './Phone';
import './Phones.css'
import Carts from '../utils/Carts';
import { addItemToCart, getFromLS, handleRemove } from '../js/localstorage';




const Phones = ({phonePromise}) => {
    const [cart,setCart] = useState([])

    const phones = use(phonePromise)

    const handleCartRemove = (id) => {
        const remainingCart = cart.filter(phone => phone.id !== id)
        setCart(remainingCart)
        handleRemove(id)

    }



    // useeffect
    useEffect(()=>{ 
        const storedCarts = [];
        const storeCartIds = getFromLS() 
        for(const id of storeCartIds){ 
            {
             const phone =   phones.find(phone => phone.id === id);
                storedCarts.push(phone)
            }
        }
        setCart(storedCarts)

    },[phones])

    const handleCart = (phone) => { 
        const newCart = [...cart,phone]
        setCart(newCart)
        // console.log(cart)
        addItemToCart(phone.id)
    }
    // console.log(phones)
    return (
        <div>
            <h1>All Phones Are Here</h1>
            <h2>Toatl Phone : {phones.length}</h2>
            <Carts items = {cart} handleCartRemove = {handleCartRemove}></Carts>
            <div className='phone-parent'>
                {
                    phones.map(phone => <Phone 
                        key={phone.id} phone={phone}
                        handleCart = {handleCart}
                        
                        ></Phone>)
                }
            </div>
        </div>
    );
};

export default Phones;