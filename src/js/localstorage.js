

const getFromLS = () => { 
    const storedCart = localStorage.getItem('cart');
    if(storedCart){
        const cart = JSON.parse(storedCart)
        return cart;
    }
    return [];
}


const saveItemToLC = (cart) => { 
    const cartString = JSON.stringify(cart);
    localStorage.setItem('cart',cartString)

}

const addItemToCart = (id) => {
    const cart = getFromLS();
    const newCart = [...cart,id]

    saveItemToLC(newCart)

}

const handleRemove = (id) => { 
    const cart = getFromLS();
    // console.log(cart)
    const remainingCart = cart.filter(itemId => itemId !== id)
    saveItemToLC(remainingCart)

}

export { 
    addItemToCart,getFromLS,handleRemove
}