import { useContext, useState } from "react";
import { Context } from "./Context";

function Card({data,i}){
    const {setactive,setdata} = useContext(Context);
    const [el,setel] = useState(false);
    
    function setPlay(idx){
        setactive(idx);
        setdata(data);
    }
    

    function show(idx){
        // console.log(idx);
        setel(true)
    }
        function remove(idx){
        // console.log(idx);
        setel(false);
    }

    return(
        <div key={i} onMouseOver={()=>show(i)} onMouseLeave={()=>remove(i)} className="relative cursor-pointer  flex flex-col my-5 h-80 w-60 hover:bg-[#1F1F1F]  rounded-xl p-5">
            {el && <div onClick={()=>setPlay(i)} className="absolute z--999 bg-[#3BE477] transition-all duration-300 ease-in-out hover:scale-110 w-13 h-13 ml-30 rounded-full mt-42">
                <div><img className="w-7 h-7 ml-3 mt-3" src="https://www.svgrepo.com/show/355175/play-fill.svg" alt="" /></div></div>}
            <div className="rounded-xl h-60 w-45">
                <img className="rounded-xl h-60 w-45" src={data.img} alt="" />
            </div>
            <div className="flex flex-col gap-1">
                <h1 className="font-bold">{data.name}</h1>
                <p>{data.description}</p>
            </div>
        </div>
    )
}

export default Card