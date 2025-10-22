import React from 'react';
import { Link } from 'react-router-dom';
import star from '../../assets/star.png';

const Book = ({book}) => {

    const {bookId, image, bookName, author, tags, category, rating, totalPages, yearOfPublishing} = book;

    return (
        <Link to={`/books/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm p-6">
                <figure className='bg-gray-200 py-6 rounded-xl'>
                    <img
                    src={image}
                    className='h-[200px]'
                    alt={bookName} />
                </figure>
                <div className="card-body">
                    <div className='flex justify-start gap-4'>
                        {
                            tags.map((tag, index) => <button key={index} className='btn btn-xs border-none rounded-full bg-green-100 text-green-600'>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title font-bold">
                    {bookName}
                    </h2>
                    <p className='font-bold text-gray-500'>By: {author}</p>
                    <div className='border-t-2 border-dashed text-gray-200 my-2'></div>
            
                    <p className='text-gray-400'>Number of Pages: <span className='font-bold'> {totalPages}</span></p>
                    <p className='text-gray-400'>Published Year: <span className='font-bold'>{yearOfPublishing}</span></p>
                
                    <div className="card-actions justify-between">
                        <div className='font-bold text-gray-500'>
                        {category}
                        </div>
                        
                    <div className='flex items-center gap-2 text-gray-500'>                                            
                        <p className='font-bold'>{rating}</p>
                        <img className='w-4 h-4' src={star} alt=''></img>
                    </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;