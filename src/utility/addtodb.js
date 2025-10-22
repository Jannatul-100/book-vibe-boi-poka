import { toast } from "react-toastify";

const getStoredReadList = () =>{
    //readlist
    const storeListStr = localStorage.getItem('read-list');
    if(storeListStr){
        const storedList = JSON.parse(storeListStr);
        return storedList;
    }
    else{
        return [];
    }
}

const addToStoredReadList = (id) =>{
    const storedList = getStoredReadList();
    if(storedList.includes(id)){
        //already exist, do not add it
        console.log(id)
    }
    else{
        storedList.push(id);
        const storeListStr = JSON.stringify(storedList);
        localStorage.setItem('read-list', storeListStr);

        //ideally trigger toast from the component
        toast('This book is added to your read list.')
    }

}


export {addToStoredReadList, getStoredReadList}