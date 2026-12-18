import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [kundenName, setKundenName] = useState("");
  const [paket, setPaket] = useState("49");
  const [extraTexte, setExtraTexte] = useState(false);
  const [extraLogo, setExtraLogo] = useState(false);
  const [extraUnterseite, setExtraUnterseite] = useState(false);
  const [ergebnis, setErgebnis] = useState(null);
  const [kundenListe, setKundenListe] = useState(() => {
    const gespeichert = localStorage.getItem("meineKunden");
    return gespeichert ? JSON.parse(gespeichert) : [];
  });
  useEffect(() => {
    localStorage.setItem("meineKunden", JSON.stringify(kundenListe));
  }, [kundenListe]);

  function rechenAngebot(e) {
    e.preventDefault();
    const grundPreis = Number(paket);
    let einmalKosten = 0;
    let aufgaben = ["Grundgerüst & Hosting einrichten"];

    if (extraTexte) {
      einmalKosten = einmalKosten + 39;
      aufgaben.push("Basis-Seite bauen & live schalten");
    }

    if (extraLogo) {
      einmalKosten = einmalKosten + 49;
      aufgaben.push("Firmenlogo erstellen & als PNG/JPG liefern");
    }

    if (extraUnterseite) {
      einmalKosten = einmalKosten + 59;
      aufgaben.push("Unterseite bauen & im Menü verlinken")
    }

    const gesamtMonat1 = grundPreis + einmalKosten;
    const steuerMonat1 = (grundPreis + einmalKosten) * 0.25;
    const steuerLaufend = grundPreis * 0.25;

    const neuerKunde = {
      id: Date.now(),
      einmalKosten: einmalKosten,
      aufgaben: aufgaben,
      gesamtMonat1: gesamtMonat1,
      steuerMonat1: steuerMonat1,
      grundPreis: grundPreis,
      kundenName: kundenName,
      steuerLaufend: steuerLaufend
    };
    setErgebnis(neuerKunde);
    setKundenListe([...kundenListe, neuerKunde]);
  }

  function kundenLoeschen(id) {
    setKundenListe(kundenListe.filter((kunde) => kunde.id !== id));
  }

  return (
    <div>
      <h1>Angebots & Aufgaben Rechner</h1>
      <form onSubmit={rechenAngebot}>
        <label htmlFor='kundenName'>Firmenname des Kunden:</label>
        <input type="text" id="kundenName" required value={kundenName} onChange={(e) => setKundenName(e.target.value)} />
        <label htmlFor="paketAuswahl">Paket Auswahl:</label>
        <select id='paketAuswahl' value={paket} onChange={(e) => setPaket(e.target.value)}>
          <option value="49">Standard 49 €</option>
          <option value="79">Pro 79 €</option>
        </select>
        <div className='checkboxZeile'>
          <input type='checkbox' id="extraTexte" checked={extraTexte} onChange={(e) => setExtraTexte(e.target.checked)} />
          <label htmlFor='extraTexte'>Komplette Texterstellung +39€</label>
        </div>
        <div className='checkboxZeile'>
          <input type='checkbox' id="logoDesign" checked={extraLogo} onChange={(e) => setExtraLogo(e.target.checked)} />
          <label htmlFor='logoDesign'>Firmenlogo erstellen +49€</label>
        </div>
        <div className='checkboxZeile'>
          <input type='checkbox' id="extraUnterseite" checked={extraUnterseite} onChange={(e) => setExtraUnterseite(e.target.checked)} />
          <label htmlFor='extraUnterseite'>Komplette Unterseitenerstellung +59€</label>
        </div>
        <button type='submit'>Angebot & Aufgaben berechnen</button>
      </form>
      {ergebnis && (<div id='ergebnisBox'>
        <h2>{ergebnis.kundenName}</h2>
        <p>{ergebnis.gesamtMonat1}€ Monat 1 (inkl. {ergebnis.einmalKosten}€ einmalkosten)</p>
        <p>Ab 2 Monat {ergebnis.grundPreis}€/Monat</p>
        <p>Steuer-Rücklage: {ergebnis.steuerMonat1.toFixed(2)}€ Erster Monat & {ergebnis.steuerLaufend.toFixed(2)}€ Laufender Monat</p>
        <h3 id="titel">Checkliste für diesen Auftrag</h3>
        <ul>
          {ergebnis.aufgaben.map((aufgabe, index) => (
            <li key={index}>{aufgabe}</li>
          ))}
        </ul>
      </div>)}
      {kundenListe.length > 0 && (
        <div>
          <h2>Gespeicherte Angebote ({kundenListe.length})</h2>
          <table>
            <thead>
              <tr>
                <th>Kunde</th>
                <th>Monat 1</th>
                <th>Laufend</th>
                <th>Aufgaben</th>
                <th>Aktion</th>
              </tr>
            </thead>
            <tbody>
              {kundenListe.map((kunde) => (
                <tr key={kunde.id}>
                  <td>{kunde.kundenName}</td>
                  <td>{kunde.gesamtMonat1}€</td>
                  <td>{kunde.grundPreis} €/Monat</td>
                  <td>
                    <ul>
                      {kunde.aufgaben.map((aufgabe, index) =>
                        <li key={index}>{aufgabe}</li>
                      )}
                    </ul>
                  </td>
                  <td>
                    <button onClick={() => kundenLoeschen(kunde.id)}>Löschen</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
export default App
