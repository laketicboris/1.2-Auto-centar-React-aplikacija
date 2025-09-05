import React from "react";
import Navbar from "./components/navbar.jsx";
import Locations from "./components/locations.jsx";
import Cars from "./components/cars.jsx";
import Footer from "./components/footer.jsx";
import "./styles/main.scss";

const App = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Locations />
        <Cars />
      </main>
      <Footer />
    </div>
  );
};

export default App;