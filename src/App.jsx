import './App.css'
import Hotels from "./components/Hotels"
import HotelByName from "./components/HotelByName"
import AddHotel from "./components/AddHotel"

export default function App(){
  return(
    <main>
      <Hotels/>
      <br/>
      <HotelByName name="Sunset Resort"/>
      <br/>
      <AddHotel/>
    </main>
  )
  
}

