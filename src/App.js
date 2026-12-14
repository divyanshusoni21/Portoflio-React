import { BrowserRouter, Routes, Route } from "react-router-dom";
import PortfolioPage from "./components/PortfolioPage";
import { BlogDetailPage } from "./components/Blogs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/blogs" element={<PortfolioPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        <Route path="/on-camera" element={<PortfolioPage />} />
        <Route path="/on-camera/:videoSlug" element={<PortfolioPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
