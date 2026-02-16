import { useContext } from "react"
import Playlists_Container from "./Playlists_Container"
import Music from "./Music"
import { Context } from "./Context"
import Album from "./Album"

function Right() {
  const { active, musicData } = useContext(Context)
  const showBrowse = !active && !musicData

  return (
    <div className="bg-[#121212] overflow-y-scroll [scrollbar-width:none]
    rounded-xl h-[90vh] w-[70%] text-white px-5 py-10">

      {showBrowse && (
        <>
          <div className="text-4xl font-bold pt-5">Trending Songs</div>
          <Playlists_Container />

          <div className="text-4xl font-bold pt-5">Trending Playlists</div>
          <Album />
        </>
      )}
      {musicData && <Music d={musicData} />}
    </div>
  )
}

export default Right
