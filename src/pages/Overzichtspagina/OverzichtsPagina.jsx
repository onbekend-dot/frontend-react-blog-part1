//import DropDownHomePage from "/src/pages/components/DropDownHomePage.jsx";

//opdracht 2 en 3

import {useState} from "react";
import "./OverzichtsPagina.css";
import { useEffect } from "react";
import axios from "axios";



function OverzichtsPagina() {
    const [posts, setPosts] = useState([]);

    async function getData() {
        try {
            const response = await axios.get(
                "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books/2",
                {
                    headers: {
                        "accept": "*/*",
                        "novi-education-project-Id": "d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "Authorization": "Bearer d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "content-type": "application/json",
                    }
                }
            );
            console.log(response.data);

            setPosts(response.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <>
            <h1>overzichtspagina</h1>
            {posts?.map((post) => (
                <article key={post.id}>
                    <h2>{post.title}</h2>
                </article>
            ))}
        </>

    );
}
export default OverzichtsPagina;