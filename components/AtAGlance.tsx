import { atAGlance } from "../content/portfolio";

export function AtAGlance() {
  return (
    <aside className="glance" aria-labelledby="glance-title">
      <header className="glance-header">
        <span>PROFILE SUMMARY / 01</span>
        <h2 id="glance-title">At a glance</h2>
      </header>
      <dl>
        {atAGlance.map((item, index) => (
          <div key={item.label}>
            <dt>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </dt>
            <dd>
              <strong>{item.value}</strong>
              <small>{item.note}</small>
            </dd>
          </div>
        ))}
      </dl>
      <footer>
        <span>CURRENT</span>
        <p>Full Stack Developer (AI &amp; Automation) · CryoCord Sdn Bhd</p>
      </footer>
    </aside>
  );
}
