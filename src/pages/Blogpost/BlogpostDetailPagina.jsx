
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";
import posts from "../Blogpost/data.json";
import  formatData  from "/src/helpers/data/FormatData.jsx";
import './BlogpostDetailPagina.css'
function BlogpostDetailPagina() {


    const { id } = useParams();

    const post = posts.find(
        (item) => item.id === Number(id)
    );

    return (
<>
  <h1>{post.title}  ({post.readTime}) minuten</h1>
    <p>{post.subtitle}</p>
  <p>Geschreven door {post.author} op {formatData(post.created)}</p>
  <p> {post.content}</p>

   <article className="button">
       <Link to="/">
           <button>Home</button>
       </Link>
   </article>


</>
);
}
export default BlogpostDetailPagina;