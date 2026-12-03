
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import styles from "./Auth.module.css";

const PATTERN = [30, 55, 40, 75, 90, 60, 45, 80, 100, 70, 50, 35, 65, 85, 55, 40, 70, 95, 60, 45, 75, 50, 35, 60, 40, 55, 30, 45];
const BARS = [...PATTERN, ...PATTERN];

export default function AuthLayout({
  title,
  subtitle,
  footer,
  children,
  compact = false,
}) {
  return (
    <main className={`${styles.page} ${compact ? styles.compact : ""}`}>
      <Link to="/" className={styles.brand}>
        <img src={logo} alt="" width={32} height={32} />
        <span>Smart Notes</span>
      </Link>

      <section className={styles.card}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        {children}
        <p className={styles.switch}>{footer}</p>
      </section>

      <div className={styles.wave} aria-hidden="true">
        {BARS.map((h, i) => (
          <span key={i} className={styles.bar} style={{ "--h": `${h}%` }} />
        ))}
      </div>
    </main>
  );
}

function EyeIcon({ off }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {off ? (
        <>
          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a19.77 19.77 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 7 11 7a19.86 19.86 0 0 1-3.17 4.19" />
          <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      ) : (
        <>
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  minLength,
}) {
  const [visible, setVisible] = useState(false);
  const action = visible ? "Ocultar senha" : "Mostrar senha";

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <div className={styles.passwordWrap}>
        <input
          id={id}
          className={styles.input}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={minLength}
          required
          value={value}
          onChange={onChange}
        />

        <button
          type="button"
          className={styles.toggle}
          aria-label={action}
          title={action}
          aria-controls={id}
          onClick={() => setVisible((v) => !v)}
        >
          <EyeIcon off={visible} />
        </button>
      </div>
    </div>
  );
}
