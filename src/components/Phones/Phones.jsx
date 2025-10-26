import React, { use, useState } from 'react';
import Phone from '../Phone/Phone';
import './Phones.css'
import { addToLocalStorage, getLocalStorageData } from '../utilities/localStorage';
import { useEffect } from 'react';

const Phones = ({smartPhonePromise}) => {
    const [phoneData,setphoneData]=useState([])

    // console.log(smartPhonePromise)
    const smartPhoneApiData=use(smartPhonePromise)
    // console.log(smartPhoneApiData)

    const handleAddPhone=(phone)=>{
        console.log(phone)
        const newPhone=[...phoneData,phone]
        console.log(newPhone)
        setphoneData(newPhone)

        // add to localStorage
        addToLocalStorage(phone.id)
    }

    useEffect(()=>{
        const getLocalStorageInfo=getLocalStorageData()
        const phoneModels=[]
        for(const id of getLocalStorageInfo){
            const phoneItem=smartPhoneApiData.find(phone=>phone.id===id)
            if(phoneItem){
                phoneModels.push(phoneItem)
            }
        }
        setphoneData(phoneModels)
    },[smartPhoneApiData])

    const handleRemoveLocalStorage=()=>{
        const newPhoneData=[]
        setphoneData(newPhoneData)
    }


    return (
        <div>
            <h1>Totall Phones {smartPhoneApiData.length}</h1>

            <div className='card-container'>
                {
                    phoneData.map((phone,id)=><div key={id}>
                        <h3>Selected Phone: {phone.model}</h3>
                        image: <img src={phone.image} alt={phone.model} width="600px" />
                        <button onClick={handleRemoveLocalStorage}>cencle</button>
                    </div>)
                }
            </div>
            <br />
            <br />
            <div className='card-container'>
                {
                smartPhoneApiData.map((phone,id)=>
                    <Phone key={id} phone={phone} handleAddPhone={handleAddPhone}></Phone>
                )

                }
            </div>
            
            
        </div>
    );
};

export default Phones;