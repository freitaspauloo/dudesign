import Link from "next/link";
import { BtnArrow } from "@/src/components/BtnArrow";
import { site } from "@/src/content/site";
import { sprintClose } from "@/src/content/sprint";

export function HomeContact() {
  return (
    <section id="contact" className="frame-contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{sprintClose.title}</h2>
      <Link href={site.bookHref} className="btn btn--solid frame-contact__cta">
        Book a sprint
        <BtnArrow />
      </Link>
    </section>
  );
}
