import Home from "./Pages/Home";
import Navbar from "./Components/Navbar";
import { Route, Routes } from "react-router-dom";
import Favourite from "./Pages/Favourite";

const App = () => {
  return (
    <div className="bg-[#111] min-h-screen text-white w-full flex flex-col">
      <Navbar />
      <main className="flex-1 p-8 box-border w-full flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favourite" element={<Favourite />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
