import React from 'react';
import './Phone.css'

const Phone = ({phone,handleAddPhone}) => {
    const {id,brand,colors,image,in_stock,model ,os,price,release_date}=phone
    // console.log(phone)
    return (
        <div>
            {/* <h3>Phone</h3> */}
            <div className='card'>
                <img src={image} alt={model} />
                <h4>Brand: {brand}</h4>
                <p>Model: {model}</p>
                <p>{id}</p>
                p<p>Price: ${price}</p>
                <p>Release Date: {release_date}</p>
                <p>Operating System: {os}</p>
                <p>Colors Available: {colors.join(', ')}</p>
                <p>{in_stock ? 'In Stock' : 'Out of Stock'}</p>

                <button onClick={()=>handleAddPhone(phone)}>Buy Now</button>
            </div>
        </div>
    );
};

export default Phone;