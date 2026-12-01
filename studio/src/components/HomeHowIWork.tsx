import { sprintPrinciples, sprintPromises } from "@/src/content/sprint";

/* Principles only. The step-by-step lives in "The sprint" further down. */
const items = [...sprintPromises, ...sprintPrinciples];

export function HomeHowIWork() {
  return (
    <section id="how-i-work" className="frame-how" aria-labelledby="how-i-work-heading">
      <h2 id="how-i-work-heading">How we work</h2>
      <ol className="frame-how__list">
        {items.map((item, index) => (
          <li key={item.title}>
            <span className="frame-how__index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
