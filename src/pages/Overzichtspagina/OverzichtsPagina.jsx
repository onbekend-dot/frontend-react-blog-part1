import DropDownHomePage from "/src/pages/components/DropDownHomePage.jsx";
import posts from "/src/pages/Blogpost/data.json";
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";
//import FormatData from "/src/helpers/data/FormatData.jsx";
import SearchPage from "/src/pages/Searchpage/SearchPage.jsx";
import { useNavigate } from "react-router-dom";
import {useState} from "react";
import "./Overzichts.css";
function OverzichtsPagina() {
         const [searchTerm, setSearchTerm] = useState("");
    const { zoekterm } = useParams();

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes((searchTerm || "").toLowerCase())
    //*   post.author.toLowerCase().includes(searchTerm || "").toLowerCase()) *//
    );
    console.log(posts.title);

    console.log(filteredPosts);
    console.log(zoekterm);
    return (
        <>
        <h1>Overzichts Pagina</h1>
            <div className="dropdown-content">
                <DropDownHomePage />
            </div>

            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                />
        {filteredPosts.map((post) => (
            <p key={post.id}>{post.title}</p>
        ))}
               <h2>Zoekterm</h2>
              {filteredPosts.map((post) => (
                <article key={post.id}>
                    <h3>totaal aantal blogs{`${posts.length}`}</h3>
              <h2> <Link to={`/posts/${post.id}`} >{post.title}
                    </Link></h2>
                    <h2>{`${post.title} ${post.author} ${post.comments} reacties ${post.shares} - keer gedeeld`} </h2>
                </article>
            ))}


     </>

    );

}

export default OverzichtsPagina;