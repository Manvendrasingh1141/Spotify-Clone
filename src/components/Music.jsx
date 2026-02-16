import { useEffect, useRef, useState } from "react"

function Music({ d }) {

  const audioRef = useRef(null)
  const [music, setMusic] = useState({
    isplay: false,
    strt: 0,
    total: 0
  })

  useEffect(() => {
    if (!d?.src || !audioRef.current) return

    audioRef.current.src = d.src
    audioRef.current.load()
    audioRef.current.play()

    setMusic(m => ({
      ...m,
      isplay: true,
      strt: 0
    }))
  }, [d])

  function playMusic(playing) {
    const audio = audioRef.current
    if (!audio) return

    if (playing) audio.play()
    else audio.pause()

    setMusic(m => ({ ...m, isplay: playing }))
  }

  function format(t) {
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
  }

  return (
    <div className="bg-[#1f1f1f] w-[90%] h-[90%] rounded-xl mx-auto text-center">

      <div className="rounded-xl mx-auto pt-10">
        <img
          className="rounded-xl h-60 mx-auto"
          src={d?.img}
          alt=""
        />
      </div>

      <div className="flex flex-col gap-1 mt-2 text-white">
        <h1 className="font-bold">{d?.name}</h1>
      </div>

      <div className="my-10 flex flex-col items-center">

        <audio
          ref={audioRef}
          onTimeUpdate={() =>
            setMusic(m => ({
              ...m,
              strt: audioRef.current.currentTime
            }))
          }
          onLoadedMetadata={() =>
            setMusic(m => ({
              ...m,
              total: audioRef.current.duration
            }))
          }
        />

        <div className="flex gap-2 text-white items-center">

          <p>{format(music.strt)}</p>

          <input
            type="range"
            className="w-150"
            min={0}
            max={music.total || 0}
            value={music.strt}
            onChange={(e) => {
              const t = Number(e.target.value)
              audioRef.current.currentTime = t
              setMusic(m => ({ ...m, strt: t }))
            }}
          />

          <p>{format(music.total)}</p>
        </div>
        <div className="flex gap-7 mt-5">
          <button className="bg-white rounded-full text-black w-10 h-10">
            back
          </button>
          <button
            onClick={() => playMusic(!music.isplay)}
            className="bg-white rounded-full text-black w-10 h-10"
          >
            
            {music.isplay ? "pause" : "play"}
          </button>
          <button className="bg-white rounded-full text-black w-10 h-10">
            front
          </button>

        </div>

      </div>
    </div>
  )
}

export default Music
