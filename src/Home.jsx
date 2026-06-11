import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function Home() {
    const navigate = useNavigate();

    // useLocation to get the current URL and query parameters
    // this is useful for handling sorting or filtering based URL parameter
    const location = useLocation();

    //Example : Extracting a query parameter named 'sort'
    let search = new URLSearchParams(location.search);

    // Get the 'sort' parameter from the URL
    let sort = search.get("sort");

    //Log the sort parameter to the console for debugging 
    console.log("Sort parameter:",sort);

    const handleButtonClick = (country) => {
        navigate(`/${country}`);
    };
     let countries = [ "india", "usa", "china"]

     if(sort==="asc"){
        countries.sort((a,b)=> a.localeCompare(b));
     }
     else if (sort==="desc"){
        countries.sort((a,b)=> b.localeCompare(a));
     }
     function  sortCountries(order){
        if(order==='A-Z'){
            navigate(`/?sort=asc`);
        }
        if(order ==='Z-A'){
            navigate(`/?sort=desc`);
        }

     }
    return (
    <div>
      <div>
        <h1> Welcome too the Country Info App</h1>
        <p> Select a country to see its detail.</p>

        {/* button to sort countries */}

        <button onClick={()=> sortCountries('A-Z')}>A-Z</button>
        <button onClick={()=> sortCountries('Z-A')}>Z-A</button>
         

         {/* list oc countries */}
        <ul>
            {countries.map((country)=>(
              <li key={country}>
                <button onClick={()=>handleButtonClick(country)}>
                    {country.charAt(0).toUpperCase()+country.slice(1)}
                </button>
              </li>   
            ))}
            <li><a href="/india"> India</a></li>
            <li><a href="/china"> China</a></li>
            <li><a href="/usa"> USA</a></li>

        </ul>
       
      </div>
    </div>
  )
}

export default Home
