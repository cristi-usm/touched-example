import { useState } from "react";

export default function FormCuTouched() {
  // Starea pentru valorile din câmpuri
  const [values, setValues] = useState({ name: "", email: "" });

  // Starea "touched" marchează care câmpuri au fost vizitate
  // La început, inițializăm cu false niciun câmp nu a fost atins
  const [touched, setTouched] = useState({ name: false, email: false });

  // Aceeași funcție de validare ca în formularul celălalt
  const validate = (vals) => {
    const errors = {};
    if (!vals.name.trim()) errors.name = "Numele este obligatoriu";
    if (!vals.email.includes("@")) errors.email = "Email-ul trebuie să conțină @";
    return errors;
  };

  const errors = validate(values);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  // handleBlur — se apelează când utilizatorul părăsește inputul
  // Marcăm câmpul respectiv ca "touched" (atins/vizitat)
  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // La submit, marcăm toate câmpurile ca touched, astfel încât să se afișeze toate erorile dacă există
    setTouched({ name: true, email: true });

    if (Object.keys(errors).length === 0) {
      alert("Formular trimis cu succes! (cu touched)");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cu touched</h2>
      <p>Erorile apar doar după ce ai vizitat câmpul</p>

      <div>
        <label>Nume: </label>
        <input name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} />
        {/* Eroarea se afișează doar dacă: există o eroare (errors.name)
            și inputul a fost vizitat */}
        {touched.name && errors.name && (
          <span style={{ color: "red" }}> {errors.name}</span>
        )}
      </div>
      <br />

      <div>
        <label>Email: </label>
        <input name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} />
        {/* Aceeași logică, verificăm touched și error */}
        {touched.email && errors.email && (
          <span style={{ color: "red" }}> {errors.email}</span>
        )}
      </div>
      <br />

      <button type="submit">Trimite</button>
    </form>
  );
}
