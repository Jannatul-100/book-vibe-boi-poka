import { toast } from "react-toastify";

const getStoredWishList = () =>{
    //wishlist
    const storeListStr = localStorage.getItem('wish-list');
    if(storeListStr){
        const storedList = JSON.parse(storeListStr);
        return storedList;
    }
    else{
        return [];
    }
}

const addToStoredWishList = (id) =>{
    const storedList = getStoredWishList();
    if(storedList.includes(id)){
        //already exist, do not add it
        console.log(id)
    }
    else{
        storedList.push(id);
        const storeListStr = JSON.stringify(storedList);
        localStorage.setItem('wish-list', storeListStr);
    
        //ideally trigger toast from the component
        toast('This book is added to your wish list.')
    }

}

export {addToStoredWishList, getStoredWishList}