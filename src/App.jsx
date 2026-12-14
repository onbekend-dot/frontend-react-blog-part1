import './App.css'
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Homepage/Homepage.jsx";
import NieuwePostPagina from "./pages/Nieuwepost/NieuwePostPagina.jsx";
import OverzichtsPagina from "./pages/Overzichtspagina/OverzichtsPagina.jsx";
import FoutmeldingenPagina from "./pages/Foutmeldingen/FoutmeldingenPagina.jsx";
import BlogpostDetailPagina from "./pages/Blogpost/BlogpostDetailPagina.jsx";

//import { Link } from "react-router-dom";
//import  FormatData  from "/src/helpers/data/FormatData.jsx";
import SearchPage from "./pages/SearchPage/SearchPage.jsx";
import  BooksPage from "./pages/BooksPage/BooksPage.jsx";

function App() {
    return (
     <>

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/NieuwePostPagina" element={<NieuwePostPagina />} />
            <Route path="/OverzichtsPagina" element={<OverzichtsPagina />} />
            <Route path="/FoutmeldingenPagina" element={<FoutmeldingenPagina />} />
            <Route path="/SearchPage" element={<SearchPage />} />
            <Route path="/overzichtsPagina/:zoekterm" element={<OverzichtsPagina />} />
             <Route path="/posts/:id" element={<BlogpostDetailPagina />} />
            <Route path="/BooksPage" element={<BooksPage />} />

           </Routes>






    </>

    );
}

export default App;
