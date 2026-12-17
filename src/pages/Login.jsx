import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Field from "../components/Field.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../getErrorMessage.js";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isNew, setIsNew] = useState(false);
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = ({ target }) =>
    setValues((old) => ({ ...old, [target.name]: target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      await (isNew ? register(values) : login(values));
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err));
      setSending(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>{isNew ? "Create an account" : "Log in"}</h1>
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={values.email}
        onChange={handleChange}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        minLength={isNew ? 8 : undefined}
        autoComplete={isNew ? "new-password" : "current-password"}
        required
        value={values.password}
        onChange={handleChange}
      />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="row">
        <button type="submit" disabled={sending}>
          {sending ? "Please wait..." : isNew ? "Create account" : "Log in"}
        </button>
        <button type="button" className="plain" onClick={() => setIsNew(!isNew)}>
          {isNew ? "I already have an account" : "I am new here"}
        </button>
      </div>
    </form>
  );
}
