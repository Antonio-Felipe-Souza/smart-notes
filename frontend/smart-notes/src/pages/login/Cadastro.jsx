
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout, { PasswordField } from "./AuthLayout";
import styles from "./Auth.module.css";

const CADASTRO_ENDPOINT = `${import.meta.env.VITE_API_URL}/user`;

export default function Cadastro() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (senha !== confirmar) {
      setError("As senhas não são iguais. Digite a mesma senha nos dois campos.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(CADASTRO_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nome, email, password: senha }),
      });

      if (res.status === 409) {
        setError("Já existe uma conta com esse e-mail. Tente entrar.");
        return;
      }

      if (!res.ok) throw new Error();

      navigate("/login");
    } catch {
      setError(
        "Não foi possível criar a conta agora. Verifique sua conexão e tente de novo."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
    compact
      title="Vamos começar"
      subtitle="Crie sua conta, leva menos de um minuto."
      footer={
        <>
          Já tem conta? <Link to="/login">Entrar</Link>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="nome">
            Nome
          </label>
          <input
            id="nome"
            className={styles.input}
            type="text"
            autoComplete="name"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            E-mail
          </label>
          <input
            id="email"
            className={styles.input}
            type="email"
            autoComplete="email"
            placeholder="voce@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <PasswordField
          id="senha"
          label="Senha"
          autoComplete="new-password"
          minLength={8}
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <PasswordField
          id="confirmar"
          label="Confirmar senha"
          autoComplete="new-password"
          minLength={8}
          value={confirmar}
          onChange={(e) => setConfirmar(e.target.value)}
        />

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button className={styles.submit} type="submit" disabled={loading}>
          {loading ? "Criando conta…" : "Criar conta"}
        </button>
      </form>
    </AuthLayout>
  );
}
