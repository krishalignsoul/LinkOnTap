import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container/Container";
import { ROUTES } from "@/constants/routes";
import { aboutFounders } from "@/content/LandingPanel/About/about";
import styles from "./Founders.module.css";

export default function Founders() {
  const { headline, label, description, sampleNotice, members, contactPrompt, contactLabel } =
    aboutFounders;

  return (
    <section className={styles.section} aria-labelledby="founders-heading">
      <Container>
        <h2 id="founders-heading" className={styles.heading}>{headline}</h2>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h3>{label}</h3>
            <p>{description}</p>
            {sampleNotice && <small>{sampleNotice}</small>}
          </div>
          <div className={styles.profiles}>
            {members.map(({ name, role, image, bio }) => (
              <article key={name} className={styles.card}>
                <Image
                  className={styles.portrait}
                  src={image}
                  width={960}
                  height={720}
                  sizes="(max-width: 639px) 92vw, (max-width: 959px) 45vw, 29vw"
                  alt=""
                />
                <div className={styles.identity}>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </div>
                <details className={styles.profile}>
                  <summary>
                    <span>
                      <span className={styles.view}>View profile</span>
                      <span className={styles.hide}>Hide profile</span>
                      <span className="sr-only"> for {name}</span>
                    </span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </summary>
                  <p>{bio}</p>
                </details>
              </article>
            ))}
          </div>
          <p className={styles.contact}>
            {contactPrompt}{" "}
            <Link href={ROUTES.contact}>
              {contactLabel} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
