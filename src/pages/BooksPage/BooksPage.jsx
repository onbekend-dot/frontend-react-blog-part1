
import axios from "axios";
import DropDownHomePage from "/src/pages/components/DropDownHomePage.jsx";
import "/src/pages/BooksPage/BooksPage.css";
import "./BooksPage.css";

const  newBook = {
    "title": "Wat gebruiker heeft ingevuld",
    "subtitle": "Wat gebruiker heeft ingevuld",
    "content": "Wat gebruiker heeft ingevuld, in dit geval minder dan 100 woorden",
    "author": "Voornaam achternaam",
    "created": "2023-09-21T09:30:00Z",
    "readTime": 1,
    "comments": 0,
    "shares": 0
};
const updatedBook = {
    authorId: 1,
    available: true,
    genreId: 1,
    id: 1,
    isbn: "9781234567890",
    price: 19.99,
    title: "FoundationII"
};

function BooksPage() {

    async function getData(endpoint) {
        try {
            const response = await axios.get(
                endpoint,
                {
                    headers: {
                        "accept": "*/*",
                        "novi-education-project-Id": "d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "Authorization": "Bearer d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "content-type": "application/json",
                    }
                }
            );

            console.log(response);
        } catch (e) {
            console.error(e);
        }
    }

    async function postData(endpoint) {
        try {
            const response = await axios.post(
                endpoint,
                newBook,
                {
                    headers: {
                        "accept": "*/*",
                        "novi-education-project-Id": "d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "Authorization": "Bearer d972e0bf-451c-44f7-ab9d-f29deda38dea",

                    }

                }
            );
            console.log(response.data);
        } catch (e) {
            console.error(e);
        }
    }

    async function deleteData(endpoint) {
        try {
            const response = await axios.delete(
                endpoint,

                {
                    headers: {
                        "accept": "*/*",
                        "novi-education-project-id": "d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "Authorization": "Bearer d972e0bf-451c-44f7-ab9d-f29deda38dea",

                    }

                }
            );
            console.log(response.data);
        } catch (e) {
            console.error(e);
        }
    }

    async function updateData(endpoint) {
        try {
            const response = await axios.put(
                endpoint,
                updatedBook,

                {
                    headers: {
                        "accept": "*/*",
                        "novi-education-project-id": "d972e0bf-451c-44f7-ab9d-f29deda38dea",
                        "Authorization": "Bearer d972e0bf-451c-44f7-ab9d-f29deda38dea",

                    }

                }
            );
            console.log(response.data);
        } catch (e) {
            console.error(e);
        }
    }



        return (
            <>
                <h1>BooksPage</h1>
                <div className="dropdown-content">
                    <DropDownHomePage/>
                </div>
                <h1>zoekveld</h1>



                <div className="get-button">
                    <button type="button"
                            style={{
                                h1: "BooksPage",
                                height: "30px",
                                width: "20%",
                                backgroundColor: "blue",
                            }}
                            onClick={() => getData(
                                "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books",)}>Haal posts op

                    </button>
                </div>
                <div className="get-button">
                    <button type="button"
                            style={{
                                height: "30px",
                                width: "20%",
                                backgroundColor: "blue",
                            }}
                            onClick={() => getData(
                                "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books/6",)}
                    >Haal posts met id6 op

                    </button>
                </div>

                <div className="post-button">
                    <button type="button"
                            style={{

                                height: "30px",
                                width: "20%",
                                backgroundColor: "green",
                            }}
                            onClick={() => postData(
                                "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books",
                                )}
                    >file toevoegen
                    </button>
                </div>


                <div className="delete-button">
                    <button type="button"
                            style={{
                                height: "30px",
                                width: "20%",
                                backgroundColor: "red",
                            }}
                            onClick={() => deleteData(
                                "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books/16",
                                deleteData)}
                    >post 16 verwijderen

                    </button>
                </div>
                <div className="put-button">
                    <button type="button"
                            style={{
                                height: "30px",
                                width: "20%",
                                backgroundColor: "blue",
                            }}
                            onClick={() => updateData(
                                "https://novi-backend-api-wgsgz.ondigitalocean.app/api/books/1",
                                updateData)}
                    >post subtitel wijzigen

                    </button>
                </div>
            </>
        );
}
export default BooksPage;