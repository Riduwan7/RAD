import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import Customized from "./Components/Customized";
import Collections from "./Components/Collections";
import Chairs from "./Components/Chairs";
import WhatWeDo from "./Components/WhatWeDo";
import ContactUs from "./Components/ContactUs";
import Footer from "./Components/Footer";
import Login from "./Components/Login";

import Kitchen from "./Components/Kitchen";
import Dining from "./Components/Dining";
import Living from "./Components/Living";
import Bedroom from "./Components/Bedroom";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomePage />
              <Customized />
              <Collections />
              <Chairs />
              <WhatWeDo />
              <ContactUs />
              <Footer />
            </>
          }
        />
        {/* NEW: Category pages */}
        <Route path="/kitchen" element={<Kitchen />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/living" element={<Living />} />
        <Route path="/bedroom" element={<Bedroom />} />

        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
