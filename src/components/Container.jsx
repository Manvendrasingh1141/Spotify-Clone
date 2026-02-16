import Left from "./Left"
import Right from "./Right"

function Container() {
  return (
    <div className="bg-black px-3 w-full flex gap-2">
      <Left />
      <Right />
    </div>
  )
}

export default Container