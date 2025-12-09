import { useEffect, useState } from "react";
import { FaExchangeAlt } from "react-icons/fa";

const ConverterContainer = ({
  amount,
  setAmount,
  setFromCountry,
  setToCountry,
  fromCountry,
  toCountry,
  currencyDetail,
}) => {
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.currencyapi.com/v3/currencies", {
      headers: { apikey: "cur_live_o3ARTwnjXXi78skUdfzDxNZ3ZpOJO5TXxptsjkdl" },
    })
      .then(res => res.json())
      .then(dataObj => {
        const arr = Object.entries(dataObj.data).map(([code, details]) => ({
          code,
          name: details.name,
        }));
        setCurrencies(arr);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const swapCurrencies = () => {
    setFromCountry(toCountry);
    setToCountry(fromCountry);
  };

  const converted =
    currencyDetail && amount && !Number.isNaN(Number(amount))
      ? Number(amount) * currencyDetail.value
      : null;

  return (
    <div className="main">
      <div className="formContainer">
        <select
          value={fromCountry}
          onChange={(e) => setFromCountry(e.target.value)}
          className="form-select"
          aria-label="From currency"
          disabled={loading}
        >
          {currencies.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} - {c.name}
            </option>
          ))}
        </select>

        <FaExchangeAlt
          onClick={swapCurrencies}
          style={{ cursor: "pointer" }}
          title="Swap currencies"
        />

        <select
          value={toCountry}
          onChange={(e) => setToCountry(e.target.value)}
          className="form-select"
          aria-label="To currency"
          disabled={loading}
        >
          {currencies.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} - {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <input
          type="number"
          min="0"
          className="form-control"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      {loading ? (
        <h2 className="loading">🔄 Loading currencies...</h2>
      ) : currencyDetail && converted !== null && !Number.isNaN(converted) ? (
        <h2>
          {Number(amount).toLocaleString()} <span>{fromCountry}</span> ={" "}
          <span>{converted.toFixed(3)}</span> <span>{toCountry}</span>
        </h2>
      ) : (
        <h2>💱 Enter amount to see conversion</h2>
      )}
    </div>
  );
};

export default ConverterContainer;