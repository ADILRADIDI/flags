import { useEffect, useState } from "react";

function App() {
  const [countries, setCountries] = useState([]);
  const [currentCountry, setCurrentCountry] = useState(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [message, setMessage] = useState("");

  // Charger la liste des pays depuis l'API au démarrage
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setCurrentCountry(data[Math.floor(Math.random() * data.length)]);
      });
  }, []);
  // Fonction pour verificationsss la res de l'utilisateur
  const checkAnswer = () => {
    if (!currentCountry) return;
    const correctName = currentCountry.name.common.toLowerCase().trim();
    const answer = userAnswer.toLowerCase().trim();

    if (answer === correctName) {
      setMessage("Bravo !");
    } else {
      setMessage(`Non, c'était ${currentCountry.name.common}`);
    }
  };
``
  // Fonction pour passer au drapeau suivant
  const nextFlag = () => {
    setMessage("");
    setUserAnswer("");
    setCurrentCountry(countries[Math.floor(Math.random() * countries.length)]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌍 Devine le Drapeau</h1>

      {currentCountry ? (
        <>
          <img
            src={currentCountry.flags.png}
            alt="drapeau"
            width="200"
            style={{ border: "1px solid #ccc", borderRadius: "8px" }}
          />
          <div style={{ marginTop: "20px" }}>
            <input
              type="text"
              placeholder="Nom du pays"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #aaa",
                width: "200px",
              }}
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <button
              onClick={checkAnswer}
              style={{
                marginRight: "10px",
                padding: "8px 12px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Vérifier
            </button>

            <button
              onClick={nextFlag}
              style={{
                padding: "8px 12px",
                backgroundColor: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Suivant
            </button>
          </div>

          <p style={{ marginTop: "15px", fontWeight: "bold" }}>{message}</p>
        </>
      ) : (
        <p>Chargement des drapeaux...</p>
      )}
    </div>
  );
}

export default App;
