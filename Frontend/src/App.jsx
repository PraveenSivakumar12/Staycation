import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./pages/Home";
import AddHotelPage from "./pages/Addhotel";
import HotelDetailsPage from "./pages/HotelDetailsPage";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="hotels/:id" element={<HotelDetailsPage />} />
          <Route path="add-hotel" element={<AddHotelPage />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
