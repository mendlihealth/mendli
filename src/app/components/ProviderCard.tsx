import Image from "next/image";
import { PROVIDER_PORTRAIT } from "../constants";
import styles from "./HomeContent.module.css";

export function ProviderCard() {
  return (
    <figure className={styles.provider}>
      <div className={styles.portrait}>
        <Image
          src={PROVIDER_PORTRAIT}
          alt="Jenna Toupin, Board-Certified Family Nurse Practitioner"
          fill
          sizes="(max-width: 480px) 90vw, 420px"
        />
      </div>
      <figcaption>
        <p>Jenna Toupin, FNP-BC</p>
        <p>Founder and practitioner, Mendli Health</p>
      </figcaption>
    </figure>
  );
}
