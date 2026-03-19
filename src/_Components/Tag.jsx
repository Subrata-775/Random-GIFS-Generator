import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Spinner from './Spinner';
import useGif from '../hooks/useGif';

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

function Tag() {
    const [tag, setTag] = useState('coffe')
    const { gif, loading, fetchData } = useGif(tag);
    return (
        <div className='bg-blue-500 w-1/2 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[20px]'>
            <h1 className='mt-[15px] text-2xl font-bold underline uppercase'>
                RANDOM {tag} GIF
            </h1>

            {loading ? (
                <Spinner />
            ) : (
                gif && <img src={gif} width='450' alt="Random GIF" />
            )}
            <input className='w-10/12  text-lg text-center py-2 rounded-lg mb-[20px] '
                onChange={(event) => setTag(event.target.value)}
                value={tag} />

            <button
                onClick={() => fetchData(tag)}
                className='bg-yellow-500 w-10/12 text-lg py-2 rounded-lg mb-[20px]'
            >
                Generate
            </button>
        </div>
    );
}

export default Tag;