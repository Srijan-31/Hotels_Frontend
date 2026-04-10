import useFetch from "../useFetch"
import { useState } from "react"
const Hotels=()=>{
    const[successMessage,setSuccessMessage]=useState("")
    const {data,loading,error}=useFetch("https://hotel-backend-gray.vercel.app/hotels")
    // console.log(data)

    const handleDelete=async (hotelId)=>{
        try{
            const response=await fetch(`https://hotel-backend-gray.vercel.app/hotels/${hotelId}`,
                {method: "DELETE"},
            )
            if(!response.ok){
                throw "Failed to delete the hotel"
            }
            const data=await response.json()
            if(data){
                setSuccessMessage("Hotel added successfully.")
            }
        }catch(error){
            console.log(error)
        }
    }

    return(
        <div>
            <h1>All hotels</h1>
            <ul>
                {data?.map(hotel=>(
                    <li key={hotel._id}>{hotel.name}<button onClick={()=>handleDelete(hotel._id)}>Delete</button></li>
                ))}
            </ul>
            <p>{successMessage}</p>
        </div>
    )
}

export default Hotels