import { useState } from "react"
import Card from "./Card"
import Song1 from '../assets/Atif/TuJaaneNa.mp3'
function Playlists_Container(){
  const[data,setData]  = useState([
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai ",
    "description": "Playlist Song 01",
    "Playlist" : {
            "TuJaaneNa":`${Song1}`,
        }
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 02"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 03"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 04"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": " Playlist Song 05"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 06"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description":"Playlist Song 07"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 08"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 09"
  },
  {
    "img": "https://m.media-amazon.com/images/M/MV5BYTVlZjNhYjktMWYyNy00MmYyLTk3ZjctMDQwMWIwYjdkODc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "name": "Morgan Bhai",
    "description": "Playlist Song 10"
  }
]
 
    )
    return(
        <div className="flex overflow-x-scroll  [scrollbar-width:none] flex-row gap-5 mt-1">
            {
                data.map((d,i)=>(
                    <Card i={i} data={d}/>
                ))
            }
        </div>
    )
}

export default Playlists_Container