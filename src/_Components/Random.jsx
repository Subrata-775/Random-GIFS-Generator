import React from 'react'
import { useState } from 'react';

function Random() {
    const [gif, setGif] = useState('');
    function clickHandler() {

    }
    return (
        <div className='bg-green-500 w-1/2 rounded-lg 
        border border-black h-[450px] flex flex-col items-center
        gap-y-5 mt-[20px]'>
            <h1 className='text-2xl font-bold underline uppercase'>A RANDOM GIF</h1>
            <img src={gif} width='450' />
            <button onClick={clickHandler}
                className='bg-white w-10/12 opacity-70 text-lg py-2 rounded-lg '>
                Generate
            </button>

        </div>
    )
}

export default Random