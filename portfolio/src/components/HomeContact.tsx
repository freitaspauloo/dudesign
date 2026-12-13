import { BtnArrow } from "@/src/components/BtnArrow";
import { site } from "@/src/content/site";

export function HomeContact() {
  return (
    <section id="contact" className="frame-contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Building a product? Write me.</h2>
      <a
        href={`mailto:${site.email}?subject=Senior%20product%20design`}
        className="btn btn--solid frame-contact__cta"
      >
        Email me
        <BtnArrow />
      </a>
    </section>
  );
}
