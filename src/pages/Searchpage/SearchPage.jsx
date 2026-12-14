import {useEffect, useState} from "react";
import './SearchPage.css';
import "/src/pages/SearchPage/SearchPage.css";
import { useNavigate } from "react-router-dom";
import DropDownHomePage from "../components/DropDownHomePage.jsx";
import axios from "axios";


  function SearchPage() {
    //  const [posts, setPosts] = useState([]);
      const [searchTerm, setSearchTerm] = useState("");
      const [state, setState] = useState("");
    //  const navigate = useNavigate();
      const [message, setMessage] = useState("");
   //   const [books, setBooks] = useState("");
       //const [author, setAuthor] = useState("");
      //   const [subTitel, setSubtitel] = useState("");
   const[data, setData] = useState("");
const [config, setConfig] = useState({});

      function handleChange(evt) {
          const {name, value} = evt.target;

          setState({
              ...state,
              [name]: value,
          })
      }


      async function handleSubmit(evt) {
          evt.preventDefault();
          try {
              const response = await axios.post(
                  "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books/",


                  {
                      headers: {
                          "accept": "*/*",
                          "novi-education-project-Id": "d972e0bf-451c-44f7-ab9d-f29deda38dea",
                          "Authorization": "Bearer d972e0bf-451c-44f7-ab9d-f29deda38dea",
                      }
                  }
              );

              {/*    navigate(`/overzichtsPagina/${searchTerm}`);vraag deel 1*/
              }
              console.log(response.data);
          } catch (error) {
              console.error(error);
          }
      }



      return (
          <>
              <div className="dropdown-content">
                  <DropDownHomePage />
              </div>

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
                          value={state.author}
                          onChange={handleChange}
                      />
                  </article>
                  <article className="search-page">
                      <label>Message</label>
                      <input
                          title="Message"
                          type="text"
                          minLength={3}
                          maxLength={2000}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                      />
                  </article>
                  <article className="button">
                      <form onSubmit={handleSubmit}></form>
                      <button type="submit">Zoeken</button>
                  </article>
              </form>

          </>

      );
  }

  export default SearchPage;





