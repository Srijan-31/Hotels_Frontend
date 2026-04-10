import { useState } from "react";

const AddHotel=()=>{

    const [formData,setFormData]=useState({
        name: "",
        category: "",
        location:"",
        rating:"",
        website:"",
        phoneNumber:"",
        checkInTime:"",
        checkOutTime:"",
        amenities:"",
        priceRange:"",
        reservationsNeeded:false,
        isParkingAvailable:false,
        isWifiAvailable:false,
        isPoolAvailable:false,
        isSpaAvailable:false,
        isRestaurantAvailable:false,
        photos:"",
    })
    const handleChange=(e)=>{
        const{name,value,type,checked}=e.target
        setFormData((prevData)=>({
            ...prevData,[name]: type==="checkbox"? checked: name==="rating"?parseInt(value):value,
        }))
    }

    const handleSubmit=async (event)=>{
        event.preventDefault()
        const formattedData={
            ...formData,
             category: formData.category ? [formData.category] : [],
            amenities: formData.amenities?formData.amenities.split(", "):[],
            photos: formData.photos?formData.photos.split(", "):[]

        }
        console.log(formattedData)
        try{
            const response=await fetch("https://hotel-backend-gray.vercel.app/hotels",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(formattedData)
                }
            )
            if(!response.ok){
                throw "Failed to add hotel."
            }
            const data=await response.json()
            console.log("Added Hotel",data)
        }catch(error){
            console.log(error)
        }
    }


    return(
        <div>
            <h2>Add new Hotel</h2>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <br/>
                <input type="text" name="name" value={formData.name} onChange={handleChange}/>
                <br/>
                <br/>
                <label>Category:</label>
                <br/>
                <select name="category" value={formData.category} onChange={handleChange}>
                    {/* 'Budget', 'Mid-Range', 'Luxury', 'Boutique', 'Resort','Other' */}
                    <option value="">Select Category</option>
                    <option value="Budget">Budget</option> 
                    <option value="Mid-Range">Mid-Range</option> 
                    <option value="Luxury">Luxury</option> 
                    <option value="Boutique">Boutique</option> 
                    <option value="Resort">Resort</option> 
                    <option value="Other">Other</option> 
                </select>
                <br/>
                <br/>
                <label>Location:</label>
                <br/>
                <input type="text" name="location" value={formData.location} onChange={handleChange} />
                <br/>
                <br/>
                <label>Rating:</label>
                <br/>
                <input type="number" name="rating" value={formData.rating} onChange={handleChange} />
                <br/>
                <br/>
                <label>Website:</label>
                <br/>
                <input type="text" name="website" value={formData.website} onChange={handleChange} />
                <br/>
                <br/>
                <label>Phone Number:</label>
                <br/>
                <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange}/>
                <br/>
                <br/>
                <label>Check in Time:</label>
                <br/>
                <input type="text" name="checkInTime" value={formData.checkInTime} onChange={handleChange} />
                <br/>
                <br/>
                <label>Check out Time:</label>
                <br/>
                <input type="text" name="checkOutTime" value={formData.checkOutTime} onChange={handleChange}/>
                <br/>
                <br/>
                <label>Amenities</label>
                <br/>
                <input type="text" name="amenities" value={formData.amenities} onChange={handleChange}/>
                <br />
                <br />
                <label>Price Range:</label>
                <select name="priceRange" value={formData.priceRange} onChange={handleChange}>
                    {/* '$$ (11-30)', '$$$ (31-60)', '$$$$ (61+)','Other' */}
                    <option value="">Select Price Range</option>
                    <option value="$$ (11-30)">$$ (11-30)</option>
                    <option value="$$$ (31-60)">$$$ (31-60)</option>
                    <option value="$$$$ (61+)">$$$$ (61+)</option>
                    <option value="Other">Other</option>
                </select>
                <br/>
                <br/>
                <label>Reservation Needed:</label>
                <input type="checkbox" name="reservationsNeeded" checked={formData.reservationsNeeded} onChange={handleChange} />
                <br/>
                <br/>
                <label>Parking:</label>
                
                <input type="checkbox" name="isParkingAvailable" checked={formData.isParkingAvailable} onChange={handleChange}/>
                <br/>
                <br/>
                <label>isWifiAvailable:</label>
                
                <input type="checkbox" name="isWifiAvailable" checked={formData.isWifiAvailable} onChange={handleChange}/>
                <br/>
                <br/>
                <label>Pool available:</label>
                
                <input type="checkbox" name="isPoolAvailable" checked={formData.isPoolAvailable} onChange={handleChange}/>
                <br/>
                <br/>
                <label>Spa Available:</label>
                
                <input type="checkbox" name="isSpaAvailable" checked={formData.isSpaAvailable} onChange={handleChange}/>
                <br/> 
                <br/>
                <label>Restaurant Available:</label>
                
                <input type="checkbox" name="isRestaurantAvailable" checked={formData.isRestaurantAvailable} onChange={handleChange}/>
                <br/> 
                <br/>
                <label>Photos:</label>
                
                <input type="text" name="photos" value={formData.photos} onChange={handleChange}/>
                <br/>
                <br/>
                <button>Submit</button> 
            </form>
        </div>
    )
}

export default AddHotel