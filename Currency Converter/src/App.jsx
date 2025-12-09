import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Heading from "./Component/Heading";
import ConverterContainer from "./Component/ConverterContainer";
import { useEffect, useState } from "react";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCountry, setFromCountry] = useState("USD");
  const [toCountry, setToCountry] = useState("PKR");
  const [currencyDetail, setCurrencyDetail] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.currencyapi.com/v3/latest?base_currency=${fromCountry}&currencies=${toCountry}`,
      { headers: { apikey: "cur_live_o3ARTwnjXXi78skUdfzDxNZ3ZpOJO5TXxptsjkdl" } }
    )
      .then(res => res.json())
      .then(data => {
        setCurrencyDetail(data.data[toCountry]); // { code, value }
      })
      .catch(console.error);
  }, [fromCountry, toCountry]);

  return (
    <>
      <Heading />
      <ConverterContainer
        amount={amount}
        setAmount={setAmount}
        setFromCountry={setFromCountry}
        setToCountry={setToCountry}
        fromCountry={fromCountry}
        toCountry={toCountry}
        currencyDetail={currencyDetail}
      />
    </>
  );
}

export default App;
