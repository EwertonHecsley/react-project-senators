import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import SenatorDetails from "./pages/senatorDetail/SenatorDetails"

function App() {
  return (
    <>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/senator/:id" element={<SenatorDetails />} />
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
