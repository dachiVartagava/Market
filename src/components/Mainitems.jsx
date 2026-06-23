import React, { useState } from 'react';
import { ThumbsUp, ShoppingCart, ChartLine } from 'lucide-react';
import firstimage from './fotos/iMac.png'
import secondimage from './fotos/iphone.png'
export default function Mainitems(){
    const [isliked,setisliked] = useState(false);
    const [bgColor,setBgColor] = useState('trasparent')
    const checklike = () => {
        if(isliked == false){
            setisliked(!isliked);
            setBgColor('blue');
        }else if(isliked == true){
            setisliked(isliked);
            setBgColor('white');
        }
        
    };
    return(
        <div className='itemsmain'>
            <div className='fristitem'>
                <img
                className='firstimage'
                src={firstimage}
                alt="ბარათის სურათი"/>
                <p className='descrip'>იყიდება iMac შემეხმიანეთ 599......</p>
                <div className='purchaseiteems'>
                    <ThumbsUp className='like' onClick={checklike} style={{ backgroundColor: bgColor,overflow:'hidden'}} />
                    <ShoppingCart className='like' onClick={checklike} style={{ backgroundColor: bgColor,overflow:'hidden'}}/>
                </div>
            </div>
            <div className='fristitem'>
                <img
                className='secondimage'
                src={secondimage}
                alt="ბარათის სურათი"/>
                <p className='descrip'>იყიდება iphone fold შემეხმიანეთ 599......</p>
                <div className='purchaseiteems'>
                    <ThumbsUp className='like' onClick={checklike} style={{ backgroundColor: bgColor,overflow:'hidden'}} />
                    <ShoppingCart className='like' onClick={checklike} style={{ backgroundColor: bgColor,overflow:'hidden'}}/>
                </div>
            </div>
        </div>
    );
}