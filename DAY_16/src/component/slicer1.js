import {createAsyncThunk} from "@reduxjs/toolkit";
import {createSlice} from "@reduxjs/toolkit";

// createAsyncThunk , ye khud dispatch ko create krta hai.
// args = argument if FetchData(10) then 10 is my args.
// type is userdefined ,ex : Coin/fetch
// payload = data;
// overall , Action = { type, payload};

const FetchData = createAsyncThunk(
    // Action : type : payload
    'Coin/fetch', // slicer name mention nhi krte kyuki hum chahte h ki ye multiple slicers k pass jye tki uss data ko multiple jgh use kr ske.
    // {type: 'Coin/fetch/pending', payload: undefined}
   
    async(args, thunkAPI)=>{

        try{
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`);
            const data = await response.json();
            return data;
        }
        // {type: 'Coin/fetch/fullfiled', payload:data}
        catch(error){
            return thunkAPI.rejectWithValue(error.message); 
        }
        //{type: 'Coin/fetch/rejected, payload:error_message}
    }
)

// thunkAPI hi kr rha hai ye niche wala saara kaam
// thunkAPI mandatory nhi h, kuch b likh skte ho  
// {type: 'Coin/fetch/pending', payload: undefined}
// {type: 'Coin/fetch/fullfiled', payload:data}
//{type: 'Coin/fetch/rejected', payload:error_message}

// now slicer1 creation

const slicer1 = createSlice({
    name: 'slicer1',
    initialState: {data:[], loading:false, error:null},
    reducers: {},
    extraReducers: (builder)=>{
        builder
        .addCase(FetchData.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(FetchData.fulfilled,(state,action)=>{
            state.data = action.payload;
            state.loading = false;
        })
        .addCase(FetchData.rejected,(state,action)=>{
            state.error = action.payload;
            state.loading = false;
        })
    }
})

// type: 'Coin/fetch/pending'
// type: 'Coin/fetch/fulfilled'
// type: 'Coin/fetch/rejected'
// aynchronous task will be written in extraReducer : (builder)=>{ 
// builder
// .addCase
// }

export default slicer1.reducer;
export {FetchData};
// reducers empty h toh action bhejne(export) ki zarurt hi nhi