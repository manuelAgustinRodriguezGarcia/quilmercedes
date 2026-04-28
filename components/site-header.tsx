import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";
import styles from "./site-header.module.scss";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>Quilmercedes</div>
      <div className={styles.actions}>
        <ThemeToggle />
        <Link href="/tienda-virtual" className="btn-primary">
          <ShoppingCart size={18} />
          Tienda Virtual
        </Link>
      </div>
    </header>
  );
}
