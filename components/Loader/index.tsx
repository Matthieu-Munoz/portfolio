import Image from "next/image";
import styles from "./loader.module.scss";
import loaderSVG from "./loader.svg";

export function Loader() {
  return (
    <div className={styles.loader}>
      <Image
        className="contact__form__confirm__img"
        alt="Loading spinner"
        src={loaderSVG}
        width={90}
        height={90}
      />
    </div>
  );
}
