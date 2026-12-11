

import { Link } from "react-router-dom";



function DropDownHomePage() {
    return (
        <>
            <div className="header-dropdown">
<h1> TEST TEST</h1>
                <button className="header-dropdown-button">menu</button>

                <div className="header-dropdown-content">
                    <Link to="/">Home</Link>
                    <Link to="/NieuwePostPagina">NieuwePostPagina</Link>
                    <Link to="/OverzichtsPagina">Overzichtspagina</Link>
                    <Link to="/SearchPage">Zoekpagina</Link>
                    <Link to="BooksPage">BooksPage</Link>

                </div>
            </div>
        </>

        );
            }



            export default DropDownHomePage;