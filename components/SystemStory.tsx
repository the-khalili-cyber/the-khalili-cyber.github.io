import type { SystemStory as SystemStoryData } from "../content/portfolio";

export function SystemStory({
  story,
  index,
}: {
  story: SystemStoryData;
  index: number;
}) {
  return (
    <article className="system-story" id={story.id}>
      <header className="story-header">
        <div>
          <span className="reference">{story.reference}</span>
          <span className="confidentiality">SELECTED EXPERIENCE / GENERALIZED</span>
        </div>
        <span className="story-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3>{story.title}</h3>
        <p>{story.context}</p>
      </header>

      <div className="story-body">
        <section>
          <h4>Constraints</h4>
          <ul>
            {story.constraints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h4>Engineering decisions</h4>
          <ul>
            {story.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h4>System produced</h4>
          <ul>
            {story.system.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="story-footer">
        <div>
          <span className="reference">OUTCOME / EVIDENCE</span>
          <p>{story.evidence}</p>
        </div>
        <ul aria-label="Supporting technologies">
          {story.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
