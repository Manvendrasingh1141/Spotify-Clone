import { useContext, useState } from "react";
import { Context } from "./Context";

function PlaylistsCard({ data }) {

  const { setactive, setData } = useContext(Context);
  const [el, setel] = useState(false);

  function setPlay() {
    setData(data);      
    setactive(true);  
  }

  return (
    <div
      onMouseEnter={() => setel(true)}
      onMouseLeave={() => setel(false)}
      className="relative cursor-pointer flex flex-col my-5 h-80 w-60
      hover:bg-[#1F1F1F] transition-all duration-200 hover:scale-[1.02]
      rounded-xl p-5"
    >

      {el && (
        <div
          onClick={setPlay}
          className="absolute right-6 bottom-24 bg-[#3BE477]
          transition-all duration-300 hover:scale-110
          w-12 h-12 rounded-full flex items-center justify-center"
        >
          <img
            className="w-6 h-6"
            src="https://www.svgrepo.com/show/355175/play-fill.svg"
          />
        </div>
      )}

      <img
        className="rounded-xl h-60 w-full object-cover"
        src={data.img}
        alt=""
      />

      <div className="flex flex-col gap-1 mt-2">
        <h1 className="font-bold">{data.name}</h1>
        <p>{data.description}</p>
      </div>

    </div>
  );
}

export default PlaylistsCard;
