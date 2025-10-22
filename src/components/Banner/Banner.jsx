import React from 'react';
import bannerImg from '../../assets/books.jpg'


const Banner = () => {
    return (
        <div className="hero bg-base-200  py-12 md:py-20 rounded-xl mt-12 ">
            <div className="hero-content flex-col lg:flex-row-reverse mx-8 md:mx-16">
                <img
                src={bannerImg}
                className="max-w-sm md:max-w-lg rounded-xl shadow-sm"
                />
                <div className='space-y-8 text-center lg:text-start'>
                <h1 className="text-4xl md:text-6xl font-bold">Books to freshen up your bookshelf</h1>
                <button className="btn bg-green-500 text-white">View The List</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;