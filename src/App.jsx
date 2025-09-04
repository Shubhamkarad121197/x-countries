import { useEffect, useState } from "react";
import "./App.css";

const Card = ({ name, flag, abbr }) => {
  return (
    <>
      <div className="cardUi">
        <img
          src={flag}
          alt={`Flag of ${abbr}`}
          style={{ height: "100px", width: "100px" }}
        />

        <span className="title">{name}</span>
      </div>
    </>
  );
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const API_Url = "https://xcountries-backend.azurewebsites.net/all";

  const getCountries = async () => {
    try{
        let response = await fetch(API_Url);
    let data = await response.json();
    setCountries(data);
    }
    catch(error){
      console.error("Error fetching data: "+error)
    }
  
  };

  useEffect(() => {
    getCountries();
  }, []);

  return (
    <>
      <div className="container">
        {countries.map(({ name, flag, abbr }) => (
          <Card name={name} flag={flag} abbr={abbr} key={abbr} />
        ))}
      </div>
    </>
  );
};

export default App;
