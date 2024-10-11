import React from "react";
import Home from "./Pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import RecreationalDancePage from "./Pages/RecreationalDancePage";
import CompetativeTeamPage from "./Pages/CompetativeTeamPage";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recreational-dance" element={<RecreationalDancePage />} />
        <Route path="/competitive-team" element={<CompetativeTeamPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
