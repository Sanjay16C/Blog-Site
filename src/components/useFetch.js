import {useState,useEffect} from 'react';

const useFetch = (url) => {
    const [data,addBlogs] = useState(null);
    const [pending,addpending] = useState(true);
    const [error,handleerror] = useState(null);
   

    useEffect(() => {
        fetch(url)
        .then(res =>{
            if(!res.ok) throw Error('Could not fetch the data');
            return res.json();
        })
        .then(data =>{
            addBlogs(data);
            addpending(false);
        })
        .catch(err =>{
            handleerror(err.message);
            addpending(false);
        })
    }, [url]);

    return {data,pending,error};
}
 
export default useFetch;