import { Clock3, Phone, ShieldCheck, Truck } from "lucide-react";
import SiteHeader from "@/components/site-header";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className={styles.main}>
        <section className={`${styles.hero} card`}>
          <h1>Somos Quilmercedes!</h1>
          <p>
            Estamos preparando nuestra nueva experiencia online para que
            encuentres todo lo que necesitás de forma simple, clara y rápida.
          </p>
          <div className={styles.badgeRow}>
            <span className={styles.badge}>
              <Truck size={15} />
              Stock actualizado
            </span>
            <span className={styles.badge}>
              <ShieldCheck size={15} />
              Atención personalizada
            </span>
          </div>
        </section>

        <section className={styles.grid}>
          <article className={`${styles.box} card`}>
            <h2 className={styles.boxTitle}>
              <Phone size={18} color="#0363DE" />
              Contacto
            </h2>
            <p>Teléfono: 1140511654</p>
            <p>Pronto vas a poder comprar directo desde la Tienda Virtual.</p>
          </article>

          <article className={`${styles.box} card`}>
            <h2 className={styles.boxTitle}>
              <Clock3 size={18} color="#0363DE" />
              Horarios
            </h2>
            <div className={styles.hours}>
              <p>Lunes a viernes: 8:30 a 17:00</p>
              <p>Sábados: 8:30 a 12:30</p>
            </div>
          </article>
        </section>

        <section className={`${styles.box} card`}>
          <h2 className={styles.boxTitle}>¿Dónde estamos?</h2>
          <div className={styles.mapWrap}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.273042373518!2d-58.28924682341216!3d-34.74871416517177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a32dd35728d13f%3A0x832b6fbc3fb7c4e8!2sQUILMERCEDES%20S.R.L!5e0!3m2!1ses-419!2sar!4v1777398653175!5m2!1ses-419!2sar"
              width="800"
              height="600"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Quilmercedes"
              allowFullScreen
            />
          </div>
        </section>
      </main>
    </div>
  );
}
