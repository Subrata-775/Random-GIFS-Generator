import React, { useState } from 'react';

import Spinner from './Spinner';
import useGif from '../hooks/useGif';

// const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

function Random() {
    // const [tag, setTag] = useState('car')
    const { gif, loading, fetchData } = useGif();
    return (
        <div className='bg-green-500 w-1/2 rounded-lg border border-black flex 
        flex-col items-center gap-y-5 mt-[20px]'>
            <h1 className='mt-[15px] text-2xl font-bold underline uppercase'>
                A RANDOM GIF
            </h1>

            {/* Conditional Rendering using Ternary Operator in React */}

            {loading ? (
                <Spinner />
            ) : (
                gif && <img src={gif} width='450' alt="Random GIF" />
            )}

            <button
                onClick={() => fetchData()}
                className='bg-white w-10/12 opacity-70 text-lg py-2 rounded-lg mb-[20px]'
            >
                Generate
            </button>
        </div>
    );
}

export default Random;