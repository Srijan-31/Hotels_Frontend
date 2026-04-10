import useFetch from "../useFetch"

const HotelByName =({name})=>{
    const{data,loading,error}=useFetch(`https://hotel-backend-gray.vercel.app/hotels/${name}`)
    // console.log(data)
    if(loading) return <p>Loading...</p>
    return(
        <div>
            <h1>{data?.name}</h1>
            <p><strong>Location: </strong>{data?.location}</p>
            <p><strong>Rating: </strong>{data?.rating}</p>
            <p><strong>Price Range: </strong>{data?.priceRange}</p>
        </div>
    )
}
export default HotelByName