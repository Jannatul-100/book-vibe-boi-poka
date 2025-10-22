import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredReadList } from '../../utility/addtodb';
import Book from '../Book/Book';
import { getStoredWishList } from '../../utility/wishlist';

const ListedBooks = () => {
    const [readList, setReadList] = useState([]);
    const [wishList, setWishList] = useState([]);
    const [sort, setSort] = useState('');
    const allBooks = useLoaderData();

    useEffect(()=>{
        //readlist
        const storedReadList = getStoredReadList();
        const storedReadListInt = storedReadList.map(id => parseInt(id));
        //not the best way
        console.log(storedReadList, storedReadListInt, allBooks)

        //
        const readBookList = allBooks.filter(book=> storedReadListInt.includes(book.bookId));

        setReadList(readBookList);

        //wishlist
        const storedWishList = getStoredWishList();
        const storedWishListInt = storedWishList.map(id => parseInt(id));

        //
        const wishBookList = allBooks.filter(book=> storedWishListInt.includes(book.bookId));

        setWishList(wishBookList);
    },[])

    const handleSort = sortType =>{
        setSort(sortType);

        //read list
        //pages
        if(sortType === 'Number of pages'){
            const sortedReadList = [...readList].sort((a, b) => a.totalPages - b.totalPages);
            setReadList(sortedReadList);
        }
        //ratings
        if(sortType === 'Ratings'){
            const sortedReadList = [...readList].sort((a, b) => a.rating - b.rating);
            setReadList(sortedReadList);
        }
        //published year
        if(sortType === 'Published Year'){
            const sortedReadList = [...readList].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing);
            setReadList(sortedReadList);
        }

        //wishlist
        //pages
        if(sortType === 'Number of pages'){
            const sortedWishList = [...wishList].sort((a, b) => a.totalPages - b.totalPages);
            setWishList(sortedWishList);
        }
        //ratings
        if(sortType === 'Ratings'){
            const sortedWishList = [...wishList].sort((a, b) => a.rating - b.rating);
            setWishList(sortedWishList);
        }
        //published year
        if(sortType === 'Published Year'){
            const sortedWishList = [...wishList].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing);
            setWishList(sortedWishList);
        }

    }

    return (
        <div>
            <h1 className='bg-gray-200 text-2xl text-center rounded-xl font-bold py-5 my-8'>Books</h1>
            <div className="dropdown flex justify-center mb-6">
                <div tabIndex={0} role="button" className="btn bg-green-500 text-white m-1">
                    {
                    sort ? `Sort By: ${sort}` : 'Sort By'
                    }
                </div>

                <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li onClick={() => handleSort('Ratings')}><a>Ratings</a></li>
                    <li onClick={() => handleSort('Number of pages')}><a>Number of Pages</a></li>
                    <li onClick={() => handleSort('Published Year')}><a>Published Year</a></li>
                </ul>
            </div>
            <Tabs>
                <TabList>
                <Tab>ReadList</Tab>
                <Tab>WishList</Tab>
                </TabList>

                <TabPanel>
                <h2 className='mb-4'>Books I Read: {readList.length}</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {
                        readList.map(book => <Book key={book.bookId} book={book}></Book>)
                    }
                </div>
                </TabPanel>
                <TabPanel>
                <h2 className='mb-4'>My Wishlist: {wishList.length}</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                        {
                            wishList.map(book => <Book key={book.bookId} book={book}></Book>)
                        }
                    </div>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ListedBooks;