import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Spinner from './Spinner';

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

function Tag() {
    const [gif, setGif] = useState('');
    const [loading, setLoading] = useState(false);
    const [tag, setTag] = useState('coffe')

    async function fetchData() {
        try {
            setLoading(true);
            const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
            const { data } = await axios.get(url);
            const imageSource = data.data.images.downsized_large.url;
            setGif(imageSource);
        } catch (error) {
            console.error("Error fetching GIF:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    function clickHandler() {
        fetchData();
    }
    function changeHandler(event) {
        setTag(event.target.value)

    }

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
            <input className='w-10/12  text-lg text-center py-2 rounded-lg mb-[20px] ' onChange={changeHandler}
                value={tag} />

            <button
                onClick={clickHandler}
                className='bg-yellow-500 w-10/12 text-lg py-2 rounded-lg mb-[20px]'
            >
                Generate
            </button>
        </div>
    );
}

export default Tag;