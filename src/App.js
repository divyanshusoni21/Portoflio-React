import { BrowserRouter, Routes, Route } from "react-router-dom";
import PortfolioPage from "./components/PortfolioPage";
import { BlogsListPage, BlogDetailPage } from "./components/Blogs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/blogs" element={<BlogsListPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
