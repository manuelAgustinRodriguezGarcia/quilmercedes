"use client";

import { Forklift } from "lucide-react";
import { FormEvent, useState } from "react";
import SiteHeader from "@/components/site-header";
import styles from "./page.module.scss";

type FormState = {
  type: "idle" | "error" | "success";
  message: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function TiendaVirtualPage() {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>({
    type: "idle",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!emailRegex.test(email.trim())) {
      setFormState({
        type: "error",
        message: "Ingresá un email válido para avisarte cuando esté lista.",
      });
      return;
    }

    setFormState({
      type: "success",
      message: "Perfecto, te vamos a avisar apenas habilitemos la tienda virtual.",
    });
    setEmail("");
  };

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className={styles.main}>
        <section className={`${styles.hero} card`}>
          <div className={styles.iconWrap}>
            <Forklift size={52} />
          </div>
          <h1>Tienda Virtual en desarrollo</h1>
          <p>
            Estamos trabajando en la tienda virtual. Dejános tu mail y te vamos
            a avisar cuando esté lista!
          </p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label htmlFor="email">Tu email</label>
            <input
              id="email"
              type="email"
              value={email}
              placeholder="nombre@correo.com"
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby="email-feedback"
            />
            <button className="btn-primary" type="submit">
              Quiero que me avisen
            </button>
            {formState.type !== "idle" && (
              <p
                id="email-feedback"
                className={`${styles.feedback} ${
                  formState.type === "error" ? styles.error : styles.success
                }`}
              >
                {formState.message}
              </p>
            )}
          </form>
        </section>
      </main>
    </div>
  );
}
