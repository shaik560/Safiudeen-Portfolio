import { useEffect } from "react";
import ArrowButton from "./ArrowButton";

export default function CaseStudyModal({ project, onClose }) {
  // Close on Escape and lock page scroll while the modal is open.
  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const {
    title, role, tags, overview, problem, process, solution, stats, link,
    type, tools, goals, insights, flow, decisions, outcome, learnings, screens,
  } = project;

  return (
    <div className="modal" role="presentation" onClick={onClose}>
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal__close" type="button" onClick={onClose} aria-label="Close case study">
          ×
        </button>

        <div className="chip-list">
          {tags.map((tag) => (
            <span key={tag} className="chip">{tag}</span>
          ))}
        </div>

        <h3 id="case-title">{title}</h3>
        <p className="modal__role">{role}</p>

        {(type || tools?.length) && (
          <dl className="case-meta">
            {type && (<div><dt>Type</dt><dd>{type}</dd></div>)}
            <div><dt>Role</dt><dd>{role}</dd></div>
            {tools?.length > 0 && (<div><dt>Tools</dt><dd>{tools.join(", ")}</dd></div>)}
          </dl>
        )}

        <h4>Overview</h4>
        <p>{overview}</p>

        <h4>Problem</h4>
        <p>{problem}</p>

        {goals?.length > 0 && (
          <>
            <h4>Goals</h4>
            <ul>{goals.map((g) => <li key={g}>{g}</li>)}</ul>
          </>
        )}

        {insights?.length > 0 && (
          <>
            <h4>Key insights</h4>
            <ul>{insights.map((i) => <li key={i}>{i}</li>)}</ul>
          </>
        )}

        <h4>Process</h4>
        <ul>
          {process.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>

        {flow?.length > 0 && (
          <>
            <h4>User flow</h4>
            <ol className="flow" aria-label="User flow">
              {flow.map((step) => <li key={step} className="flow__step">{step}</li>)}
            </ol>
          </>
        )}

        {decisions?.length > 0 && (
          <>
            <h4>Design decisions</h4>
            <div className="decisions">
              {decisions.map((d) => (
                <article key={d.title} className="decision">
                  <strong>{d.title}</strong>
                  <p><span>Why</span> {d.why}</p>
                  {d.tradeoff && <p><span>Trade-off</span> {d.tradeoff}</p>}
                </article>
              ))}
            </div>
          </>
        )}

        <h4>Solution</h4>
        <p>{solution}</p>

        {screens?.length > 0 && (
          <div className="screens">
            {screens.map((shot) => (
              <figure key={shot.src}>
                <img src={shot.src} alt={shot.alt} loading="lazy" />
                {shot.caption && <figcaption>{shot.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {outcome && (
          <>
            <h4>Outcome</h4>
            <p>{outcome}</p>
          </>
        )}

        <div className="stat-row">
          {stats.map(({ value, label }) => (
            <div key={label} className="stat">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {learnings?.length > 0 && (
          <>
            <h4>Learnings &amp; next steps</h4>
            <ul>{learnings.map((l) => <li key={l}>{l}</li>)}</ul>
          </>
        )}

        {link && (
          <ArrowButton href={link.href} className="modal__link" target="_blank" rel="noreferrer">
            {link.label}
          </ArrowButton>
        )}
      </div>
    </div>
  );
}
