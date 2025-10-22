import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { addToStoredReadList } from '../../utility/addtodb';
import { addToStoredWishList } from '../../utility/wishlist';

const BookDetails = () => {

    const {bookId} = useParams();
    const id = parseInt(bookId);
    const data = useLoaderData();

    const book = data.find(book => book.bookId === id);

    const {bookId: currentBookId, image, bookName, author, tags, category, review, totalPages, rating, publisher, yearOfPublishing} = book;

    const handleRead = (id) =>{
        /**
         * understant what to store or save : bookId
         * where to store: database
         * array, list, collection
         * check if the book is already in the readlist
         * if not, then add the book to the list
         * if yes, do no add the book
         */

        addToStoredReadList(id);
    }
    const handleWishlist = (id) =>{

        addToStoredWishList(id);
    }

    return (

        <div className="card lg:card-side bg-base-100 my-12">
            <figure className='w-1/2'>
                <img
                className='bg-gray-200  w-full p-20 rounded-lg'
                src={image} 
                alt="" />
            </figure>

            <div className="card-body w-1/2 ml-4">
                <h1 className='text-5xl font-bold mb-4'>{bookName}</h1>
                <p className='font-bold text-xl text-gray-500'>By: {author}</p>

                <div className='divider my-0'></div>

                <p className='font-bold text-gray-500 text-xl'>{category}</p>

                <div className='divider my-0'></div>

                <p className='font-bold'>Review: <span className='text-gray-500 font-normal'>{review}</span></p>

                <div className='flex  gap-4 '>
                    <p className='font-bold'>Tag</p>
                    {
                        tags.map((tag, index) => <button key={index} className='btn btn-sm border-none rounded-full bg-green-100 text-green-600'>#{tag}</button>)
                    }
                </div>
                <div className='divider my-0'></div>

                <div className='text-gray-500 space-y-2 mb-6'>       
                    <p>Number of Pages: <span className='text-black font-bold '>{totalPages}</span></p>
                    <p>Publisher: <span className='text-black font-bold'>{publisher}</span></p>
                    <p>Year of Publishing: <span className='text-black font-bold'>{yearOfPublishing}</span></p>
                    <p>Rating: <span className='text-black font-bold'>{rating}</span></p>
                </div>

                <div className='flex'>
                    <button onClick={()=> handleRead(bookId)} className='btn btn-accent mr-4 btn-outline'>Read</button>
                    <button onClick={()=> handleWishlist(bookId)} className='btn btn-accent'>Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;