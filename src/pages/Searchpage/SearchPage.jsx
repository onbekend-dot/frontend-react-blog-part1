import { useState } from "react";
import './SearchPage.css';
//import { Routes, Route } from "react-router-dom";
//import Home from "/src/pages/Homepage/Homepage.jsx";
//import OverzichtsPagina from "/src/pages/Overzichtspagina/OverzichtsPagina.jsx";
import "/src/pages/SearchPage/SearchPage.css";
//import DropDownHomePage from "/src/pages/components/DropDownHomePage.jsx";
//import App from "../../App.jsx";
//import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
  function SearchPage() {
      const [searchTerm, setSearchTerm] = useState("");
      const [state, setState] = useState("");
      const navigate = useNavigate();
      const [message, setMessage] = useState("");
      //  const [title, setTitle] = useState("");
       const [author, setAuthor] = useState("");
      //   const [subTitel, setSubtitel] = useState("");



      function handleChange(evt) {
          const {name, value} = evt.target;

          setState({
              ...state,
              [name]: value,
          })
      }


      function handleSubmit(evt) {
          evt.preventDefault();
          navigate(`/overzichtsPagina/${searchTerm}`);
          console.log(searchTerm);
          console.log(message);

          console.log(state);
      }



      return (
          <>
              <h1>zoekveld</h1>
              <form className="search-Form" onSubmit={handleSubmit}>
                  <article className="search-page">
                      <label>Search</label>
                      <input
                          type="text"
                          required
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search..."
                      />
                  </article>
                  <article className="search-page">
                      <label>Author</label>
                      <input
                          title="author"
                          type="text"
                          required
                          value={state.author}
                          onChange={handleChange}
                      />
                  </article>
                  <article className="search-page">
                      <label>Message</label>
                      <input
                          title="Message"
                          type="text"
                          required
                          minLength={3}
                          maxLength={2000}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                      />
                  </article>
                  <article className="button">
                      <form onSubmit={handleSubmit}></form>
                      <button type="submit">Submit</button>
                  </article>
              </form>

          </>

      );
  }

  export default SearchPage;





