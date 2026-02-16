import { useContext, useState } from "react"
import { Context } from "./Context"

function Left() {  

  const { albumData, setdata } = useContext(Context)
  const [active] = useState(true)

  return (
    <div className="bg-[#121212] text-white rounded-xl h-[90vh] w-[30%] p-5 flex flex-col gap-5">

      <h1 className="font-semibold text-xl">Your Library</h1>

      {albumData && (
        <div className="flex gap-3 items-center">
          <img
            src={albumData.img}
            className="w-12 h-12 rounded-lg"
          />
          <div>
            <h1 className="font-semibold">{albumData.name}</h1>
            <p className="text-sm text-gray-400">
              {albumData.description}
            </p>
          </div>
        </div>
      )}

      
      {albumData?.Playlist && (
        <div className="flex flex-col gap-2 mt-2">
          {Object.entries(albumData.Playlist).map(
            ([songName, songSrc], i) => (
              <div
                key={i}
                onClick={() =>
                  setdata({
                    name: songName,
                    src: songSrc,
                    img: albumData.img
                  })
                }
                className="px-3 py-2 rounded-md hover:bg-[#1f1f1f] cursor-pointer"
              >
                {songName}
              </div>
            )
          )}
        </div>
      )}

      {!albumData && active && (
        <>
          <div className="flex flex-row justify-between">
            <div className="bg-[#1F1F1F] p-2 px-4 rounded-3xl">
              <h1 className="font-semibold">+ Create</h1>
            </div>
          </div>

          <div className="bg-[#1F1F1F] rounded-xl p-5 flex flex-col gap-1">
            <h1 className="font-semibold">Create your first playlist</h1>
            <h1>It's easy, we'll help you</h1>
            <div className="bg-white text-black mt-4 w-fit px-4 text-center font-medium py-1 rounded-3xl">
              Create playlist
            </div>
          </div>

          <div className="bg-[#1F1F1F] rounded-xl p-5 flex flex-col gap-1">
            <h1 className="font-semibold">Let's find some podcasts to follow</h1>
            <h1>We'll keep you updated on new episodes</h1>
            <div className="bg-white text-black mt-4 w-fit px-4 text-center font-medium py-1 rounded-3xl">
              Browse Podcasts
            </div>
          </div>
        </>
      )}

    </div>
  )
}

export default Left
