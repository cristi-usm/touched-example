import { useState } from "react";

export default function FormFaraTouched() {
  // Starea pentru valorile din câmpuri
  const [values, setValues] = useState({ name: "", email: "" });

  // Funcție simplă de validare
  // Returnează un obiect cu erorile găsite
  const validate = (vals) => {
    const errors = {};
    if (!vals.name.trim()) errors.name = "Numele este obligatoriu";
    if (!vals.email.includes("@")) errors.email = "Email-ul trebuie să conțină @";
    return errors;
  };

  // Calculăm erorile la fiecare render
  const errors = validate(values);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // La submit, verificăm dacă există erori
    if (Object.keys(errors).length === 0) {
      alert("Formular trimis cu succes! (fără touched)");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Fără touched</h2>
      <p>Erorile apar imediat, chiar dacă nu ai atins câmpul</p>

      <div>
        <label>Nume: </label>
        <input name="name" value={values.name} onChange={handleChange} />
        {/* Eroarea se afișează mereu când există,
            indiferent dacă utilizatorul a vizitat câmpul sau nu */}
        {errors.name && <span style={{ color: "red" }}> {errors.name}</span>}
      </div>
      <br />

      <div>
        <label>Email: </label>
        <input name="email" value={values.email} onChange={handleChange} />
        {/* La fel, eroarea apare instant */}
        {errors.email && <span style={{ color: "red" }}> {errors.email}</span>}
      </div>
      <br />

      <button type="submit">Trimite</button>
    </form>
  );
}
