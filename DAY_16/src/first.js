import React from "react";
import ReactDOM from "react-dom/client";
import stores from "./component/stores";
import {Provider} from "react-redux"
import CoinCreate from "./component/CoinCreate";

function App(){

    return (
        <Provider store={stores}>
            <CoinCreate></CoinCreate>
             
        </Provider>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App></App>);








// function Fetchuser(){

//     useEffect(async ()=>{

//         dispatch(LoadihgData(true));
//         try{
//         const response = await fetch(".....");
//         const data = await response.json();
//         dispatch(UpdateData(da));
//         }
//         catch(error){
//             dispatch(ErrorData("Error Occured"));
//         }
//     })
// }