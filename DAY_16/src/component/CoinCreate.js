import { useDispatch, useSelector } from "react-redux";
import { FetchData } from "./slicer1";
import { useEffect } from "react";
import Cards from "./Cards";


export default function CoinCreate(){

const dispatch = useDispatch();
const {data, loading, error} = useSelector((state)=> state.slicer1);

    useEffect(()=>{
        dispatch(FetchData(20));
    },[]);

    // FetchData(20) action nhi function hai(v.imp)
    // type nhi h toh store handle nhi krega
    // middleware handle krega. 
    // FetchData(20) k andr 3 dispatch create hounge.
    // one by one dispatch chlega, dispatch saare slicers k pass jata h aur jo chlna chahte h vo chlega.(extraReducers k pss jta h kyuki function wale , type k andr particular slicer mention nhi hota)

    // Display information of 20 user
    if(loading){
        return <h1>Data is Loading</h1>
    }
    if(error){
        return <h1>Error has Occured</h1>
    }
    return(
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
    }} >
            {data.map((val)=>{
                return <Cards key={val.id} val={val}></Cards>
            })}
        </div>
    )

}

// useSelector kko use krna pdega read krne ke liye