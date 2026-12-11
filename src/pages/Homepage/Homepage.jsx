
import DropDownHomePage from "/src/pages/components/DropDownHomePage.jsx";
import './Homepage.css'
import  SearchPage  from "/src/pages/SearchPage/SearchPage.jsx";




function Homepage() {
    return (
        <>

        <h1>Home page</h1>



            <div className="dropdown-content">
                <DropDownHomePage />
            </div>
        <h2>zoeken</h2>

             <div className="SearchPage">
                 <SearchPage />

             </div>










         </>

    );
}






















export default Homepage;