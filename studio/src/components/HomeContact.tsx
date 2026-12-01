import Link from "next/link";
import { BtnArrow } from "@/src/components/BtnArrow";
import { site } from "@/src/content/site";
import { sprintClose } from "@/src/content/sprint";

export function HomeContact() {
  return (
    <section id="contact" className="frame-contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{sprintClose.title}</h2>
      <p>{sprintClose.line}</p>
      <Link href={site.bookHref} className="btn btn--solid frame-contact__cta">
        Book a sprint
        <BtnArrow />
      </Link>
      <p className="frame-contact__alt">
        Or email{" "}
        <a href={`mailto:${site.email}?subject=Fit%20call`}>{site.email}</a>
      </p>
    </section>
  );
}
