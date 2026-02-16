import Container from "./components/Container"
import Navbar from "./components/Navbar"

function App(){
  return(
    <div className="h-screen w-screen flex flex-col">
      <Navbar/>
      <Container/>
    </div>
  )
}
export default App 