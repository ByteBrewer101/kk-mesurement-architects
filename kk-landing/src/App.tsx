import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { HomePage } from "./pages/homepage";
import { NavBar } from "./components/NavBar"; // Adjust the import path as needed
import ElegantTrailingPointer from "./components/TrailingPointer";



function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar /> {/* NavBar placed here so it's visible on all routes */}
        <ElegantTrailingPointer
          size={30}
          trailCount={8}
          color="#a23c26"
          opacity={1}
          smoothness={0.08}
          blendMode="normal"
          enableHoverEffects={false }
          trailDelay={30}
          className=""
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
