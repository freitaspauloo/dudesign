import Link from "next/link";
import { getCaseBySlug } from "@/src/content/cases";
import { Fragment } from "react";
import { homeFacts, homeFeaturedProjects, homeTimeline } from "@/src/content/home";
import { BtnArrow } from "./BtnArrow";
import { ProjectThumb } from "./ProjectThumb";
import { Reveal } from "./motion/Reveal";

/** The facts strip sits between the startup work and the enterprise work. */
const FACTS_AFTER = "/work/aligned-ai";

function HomeFacts() {
  return (
    <dl className="work-facts">
      {homeFacts.map((fact) => (
        <div key={fact.label} className="work-facts__item">
          <dt>{fact.label}</dt>
          {fact.figure ? <dd className="work-facts__figure">{fact.figure}</dd> : null}
          <dd>{fact.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Homepage work as context cards: the media, then who it was for, what the
 * surface is, one line on the job, and the tags. Copy comes from each case
 * file so the homepage and the case study never disagree.
 */
export function HomeWorkCards() {
  const cards = homeFeaturedProjects.map((project) => {
    const slug = project.href.replace(/^\/work\//, "");
    const caseStudy = getCaseBySlug(slug);
    const name =
      homeTimeline.find((entry) => entry.href === project.href)?.company ?? caseStudy?.client ?? project.client;

    return {
      project,
      name,
      category: caseStudy?.cardTitle ?? project.title,
      summary: caseStudy?.surfaceLine ?? caseStudy?.subtitle,
      timeline: caseStudy?.timeline ?? caseStudy?.year,
      tags: caseStudy?.tags ?? [],
    };
  });

  return (
    <section className="frame-work work-cards" aria-label="Selected work">
      <Reveal targets=".work-card" stagger={0.08}>
        <div className="work-cards__list">
          {cards.map(({ project, name, category, summary, timeline, tags }) => (
            <Fragment key={project.href}>
            <Link href={project.href} className="work-card">
              <div className="work-card__media frame-work__media" data-cursor="case-study">
                <ProjectThumb
                  src={project.image.src}
                  alt={project.image.alt}
                  fit={project.image.fit}
                  video={project.image.video}
                  bonsai={project.image.bonsai}
                />
              </div>

              <div className="work-card__body">
                <div className="work-card__head">
                  <h3 className="work-card__name">{name}</h3>
                  {project.logos && project.logos.length > 0 ? (
                    <span className="work-card__logos" aria-hidden="true">
                      {project.logos.map((logo) => (
                        <img
                          key={logo.src}
                          src={logo.src}
                          alt=""
                          className={logo.mark ? "is-mark" : logo.badge ? "is-badge" : undefined}
                        />
                      ))}
                    </span>
                  ) : null}
                </div>

                {project.stat ? <p className="work-card__stat">{project.stat}</p> : null}
                <p className="work-card__category">
                  {category}
                  {timeline ? <span className="work-card__meta"> · {timeline}</span> : null}
                </p>
                {summary ? <p className="work-card__summary">{summary}</p> : null}

                <div className="work-card__foot">
                  {tags.length > 0 ? (
                    <ul className="work-card__tags" aria-label="Scope">
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                  <span className="work-card__cta" aria-label="View case study">
                    <BtnArrow />
                  </span>
                </div>
              </div>
            </Link>
            {project.href === FACTS_AFTER ? <HomeFacts /> : null}
            </Fragment>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
