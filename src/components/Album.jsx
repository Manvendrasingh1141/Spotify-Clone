import { useState } from "react"
import PlaylistsCard from "./PlaylistsCard"
import Song1 from '../assets/Atif/TuJaaneNa.mp3';
import Song2 from '../assets/Atif/OrePiya.mp3';
import Song3 from '../assets/Atif/Janam.mp3';
import Song4 from '../assets/Atif/Jeene.mp3';
import Song5 from '../assets/Atif/Gulabi.mp3';
function Album(){ 
  const[data,setData]  = useState([
  {
    "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrHj3Y1vOULGD6rJ5YjE3WNIrVp2svaqwyXQ&s",
    "name": "Atif Aslam",
    "description": "Playlist Song 01",
    "Playlist" : {
        "TuJaaneNa":`${Song1}`,
        "OrePiya":`${Song2}`,
        "Janam":`${Song3}`,
        "Jeene":`${Song4}`,
        "Gulabi":`${Song5}`
    }
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 02",
    "Playlist" : {
        "Song1":`${Song1}`,
        "Song2":`${Song2}`,
        "Song3":`${Song3}`,
        "Song4":`${Song4}`,
        "Song5":`${Song5}`
    }
  }
])

return (
    <div className="flex overflow-x-scroll  [scrollbar-width:none] flex-row gap-5 mt-1">
        {
            data.map((d,i)=>(
                <PlaylistsCard key={i} data={d} />
            ))
        }
    </div>
)}

export default Album