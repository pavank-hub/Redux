CreateAsyncThunk concept in which only need to write dispatch(FetchData) , ye saara kaam kr lega (dispatch(LoadingData),dispatch(UpdateData), dispatch(ErrorData))

GLOBALLY : Globally fetch . 


//////////////////////////////////////////////////////////////////////////////////////////////////////////

CreateAsyncThunk ki zarurt kyu pdi?

Multiple components k data fetch krne k liye baar baar code likhne pd rha tha.(locally fetch krta h aur globally update)
Whereas createAsyncThunk globally fetch krta hai.

//////////////////////////////////////////////////////////////////////////////////////////////////////////

<!-- CryptoCurrency Api -->

https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,litecoin

https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20


/////////////////////////////////////////////////////////////////////////////////////////////////////////

npx parcel index.html