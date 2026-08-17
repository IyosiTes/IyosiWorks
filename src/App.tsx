import { BrowserRouter, Routes, Route } from "react-router-dom";

import SiteShell from "./components/layout/SiteShell";
import Home from "./pages/Home";
import Work from "./pages/Work";
import About from "./pages/About";
import Stack from "./pages/Stack";
import Now from "./pages/Now";
import Contact from "./pages/Contact";
import  Mekwerab from "./components/projects/MekwerabProject"

function App() {
  return (
    <BrowserRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/now" element={<Now />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/work/mekwerab" element={<Mekwerab />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  );
}

export default App;
