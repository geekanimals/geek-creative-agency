import ApplyButton from "@/components/careers/ApplyButton";

const TYPE_LABEL = {
  "full-time": "Full-time",
  internship: "Internship",
  "part-time": "Part-time",
  contract: "Contract",
};

const PAY_LABEL = /^(salary|stipend|compensation|ctc|pay)$/i;

/**
 * /careers — open roles (Admin → Careers Page → Open roles) and the
 * internships box. Each role is a card: title, key facts, pay and an
 * "Apply now" button up top; "View details" opens the full job description.
 * "Label: value" lines in the role summary become the key-details box.
 */
export default function OpenRoles({ openings = [], internship }) {
  return (
    <section id="open-roles" className="roles roles-container" aria-labelledby="roles-title">
      <style href="open-roles" precedence="default">
        {styles}
      </style>

      <div className="roles__head">
        <p className="roles__eyebrow">Open roles</p>
        <h2 id="roles-title" className="roles-display roles__title">
          Join the team.
        </h2>
        <p className="roles__count">
          {openings.length
            ? `${openings.length} open ${openings.length === 1 ? "role" : "roles"}`
            : "No open roles right now"}
        </p>
      </div>

      {openings.length > 0 ? (
        <ul className="roles__list">
          {openings.map((o, i) => {
            const details = o.details || [];
            const pay = details.find((d) => PAY_LABEL.test(d.label));
            const typeLabel = TYPE_LABEL[o.type] || "Full-time";
            const facts = [
              { label: "Employment type", value: typeLabel },
              o.location && { label: "Location", value: o.location },
              o.experience && { label: "Experience", value: o.experience },
              o.team && { label: "Team", value: o.team },
              ...details,
            ].filter(Boolean);
            return (
              <li key={o.title + i} className="roles__card">
                <div className="roles__top">
                  <div className="roles__main">
                    <span className={`roles__tag ${o.type === "internship" ? "roles__tag--intern" : ""}`}>
                      {typeLabel}
                    </span>
                    <h3 className="roles-display roles__name">{o.title}</h3>
                    <ul className="roles__meta" aria-label="Role facts">
                      {o.team && <li className="roles__meta-item">{o.team}</li>}
                      {o.location && (
                        <li className="roles__meta-item">
                          <PinIcon />
                          {o.location}
                        </li>
                      )}
                      {o.experience && (
                        <li className="roles__meta-item">
                          <BriefcaseIcon />
                          {o.experience}
                        </li>
                      )}
                    </ul>
                    {pay && (
                      <p className="roles__pay">
                        <span className="roles__pay-label">{pay.label}</span>
                        <span className="roles__pay-value">{pay.value}</span>
                      </p>
                    )}
                  </div>
                  <div className="roles__actions">
                    <ApplyButton role={o.title} className="roles__btn roles__btn--solid">
                      Apply now <span aria-hidden>→</span>
                    </ApplyButton>
                  </div>
                </div>

                <details className="roles__details">
                  <summary className="roles__more">
                    <span className="roles__more-open">View full job description</span>
                    <span className="roles__more-close">Hide job description</span>
                    <span className="roles__chev" aria-hidden />
                  </summary>
                  <div className="roles__body">
                    <div className="roles__facts">
                      <h4 className="roles__sub">Key details</h4>
                      <dl className="roles__facts-grid">
                        {facts.map((f) => (
                          <div key={f.label + f.value} className="roles__fact">
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {o.summary && (
                      <div className="roles__block">
                        <h4 className="roles__sub">About the role</h4>
                        <p className="roles__text">{o.summary}</p>
                      </div>
                    )}

                    {(o.responsibilities.length > 0 || o.requirements.length > 0) && (
                      <div className="roles__cols">
                        {o.responsibilities.length > 0 && (
                          <div className="roles__block">
                            <h4 className="roles__sub">What you'll do</h4>
                            <ul className="roles__points">
                              {o.responsibilities.map((r) => (
                                <li key={r}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {o.requirements.length > 0 && (
                          <div className="roles__block">
                            <h4 className="roles__sub">What we're looking for</h4>
                            <ul className="roles__points">
                              {o.requirements.map((r) => (
                                <li key={r}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="roles__foot">
                      <p className="roles__foot-text">Interested? Send your details and resume — the role is filled in for you.</p>
                      <ApplyButton role={o.title} className="roles__btn roles__btn--solid">
                        Apply for this role <span aria-hidden>→</span>
                      </ApplyButton>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="roles__empty">
          We're not listing any roles at the moment, but we read every application. If you love building brands,
          send us your details and resume — we'll reach out when there's a fit.{" "}
          <ApplyButton role="" className="roles__inline-link">
            Apply anyway →
          </ApplyButton>
        </p>
      )}

      {internship?.show && (
        <div className="roles__intern">
          <div>
            <p className="roles__eyebrow">For students</p>
            <h3 className="roles-display roles__intern-title">{internship.heading}</h3>
            <p className="roles__intern-body">{internship.body}</p>
          </div>
          <ApplyButton role="Internship" className="roles__btn roles__btn--solid roles__btn--nowrap">
            Apply for an internship <span aria-hidden>→</span>
          </ApplyButton>
        </div>
      )}
    </section>
  );
}

function PinIcon() {
  return (
    <svg className="roles__icon" viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg className="roles__icon" viewBox="0 0 24 24" aria-hidden focusable="false">
      <rect x="3" y="7" width="18" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const styles = `
.roles-container {
  width: 100%;
  max-width: 1400px;
  margin-inline: auto;
  padding-inline: 32px;
}
@media (max-width: 639px) {
  .roles-container { padding-inline: 20px; }
}
.roles-display {
  font-family: var(--font-display), system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
}
.roles {
  padding-block: 3.5rem;
  border-top: 1px solid #eceeeb;
}
.roles__eyebrow {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #32c1df;
}
.roles__title {
  margin-top: 0.75rem;
  font-size: clamp(2rem, 5vw, 4rem);
  text-transform: uppercase;
  color: #0c0d0c;
}
.roles__count {
  margin-top: 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #5a5f5c;
}
.roles__list {
  list-style: none;
  margin: 2.25rem 0 0;
  padding: 0;
  display: grid;
  gap: 1.25rem;
}
.roles__card {
  border: 1px solid #e3e6e2;
  border-radius: 1.25rem;
  background: #fff;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
.roles__card:hover { border-color: #bfe8f2; box-shadow: 0 10px 30px -18px rgba(12, 13, 12, 0.25); }
.roles__top {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.5rem 1.5rem 1.25rem;
}
.roles__main { display: flex; flex-direction: column; align-items: flex-start; gap: 0.7rem; min-width: 0; }
.roles__tag {
  display: inline-block;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: #0c0d0c;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.roles__tag--intern { background: #32c1df; color: #0c0d0c; }
.roles__name {
  font-size: clamp(1.35rem, 2.6vw, 2rem);
  text-transform: uppercase;
  color: #0c0d0c;
  overflow-wrap: anywhere;
}
.roles__meta {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
}
.roles__meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  color: #4b504d;
}
.roles__icon { width: 1rem; height: 1rem; flex: none; color: #137c93; }
.roles__pay {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.6rem;
  margin-top: 0.15rem;
  padding: 0.55rem 0.9rem;
  border-radius: 0.75rem;
  background: #f1fafc;
  border: 1px solid #d3eff6;
}
.roles__pay-label {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #137c93;
}
.roles__pay-value { font-size: 0.95rem; font-weight: 700; color: #0c0d0c; }
.roles__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.roles__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.4rem;
  border: 1px solid #0c0d0c;
  border-radius: 9999px;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
}
.roles__btn--solid { background: #0c0d0c; color: #fff; }
.roles__btn--solid:hover { background: #32c1df; border-color: #32c1df; color: #0c0d0c; }
.roles__btn--nowrap { white-space: nowrap; flex: none; }
.roles__btn:focus-visible { outline: 2px solid #32c1df; outline-offset: 3px; }
.roles__details { border-top: 1px solid #eceeeb; }
.roles__more {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1rem 1.5rem;
  cursor: pointer;
  list-style: none;
  font-size: 0.875rem;
  font-weight: 700;
  color: #137c93;
}
.roles__more::-webkit-details-marker { display: none; }
.roles__more:hover { color: #0c0d0c; }
.roles__more:focus-visible { outline: 2px solid #32c1df; outline-offset: -2px; border-radius: 0 0 1.25rem 1.25rem; }
.roles__more-close { display: none; }
.roles__details[open] .roles__more-open { display: none; }
.roles__details[open] .roles__more-close { display: inline; }
.roles__chev {
  width: 0.55rem;
  height: 0.55rem;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  transition: transform 180ms ease;
}
.roles__details[open] .roles__chev { transform: translateY(2px) rotate(-135deg); }
.roles__body {
  display: grid;
  gap: 2rem;
  padding: 0.5rem 1.5rem 1.75rem;
}
.roles__sub {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #0c0d0c;
}
.roles__facts-grid {
  margin: 0.9rem 0 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  background: #fafbfa;
  border: 1px solid #e3e6e2;
  border-radius: 1rem;
  overflow: hidden;
}
.roles__fact { padding: 0.9rem 1.1rem; background: #fafbfa; box-shadow: 1px 0 0 #e3e6e2, 0 1px 0 #e3e6e2; }
.roles__fact dt {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6b706d;
}
.roles__fact dd { margin: 0.35rem 0 0; font-size: 0.95rem; line-height: 1.45rem; font-weight: 600; color: #0c0d0c; }
.roles__text {
  margin-top: 0.75rem;
  max-width: 75ch;
  font-size: 1rem;
  line-height: 1.7rem;
  color: #3d413f;
}
.roles__cols {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
}
.roles__points {
  margin: 0.85rem 0 0;
  padding-left: 1.1rem;
  list-style: disc;
  font-size: 0.95rem;
  line-height: 1.6rem;
  color: #3d413f;
}
.roles__points li + li { margin-top: 0.45rem; }
.roles__points li::marker { color: #32c1df; }
.roles__foot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eceeeb;
}
.roles__foot-text { font-size: 0.95rem; color: #4b504d; }
.roles__empty {
  margin-top: 2rem;
  max-width: 62ch;
  padding: 1.5rem;
  border: 1px dashed #d9dcd8;
  border-radius: 1rem;
  font-size: 1rem;
  line-height: 1.65rem;
  color: #3d413f;
}
.roles__inline-link { color: #137c93; font-weight: 700; text-decoration: none; }
.roles__inline-link:hover { text-decoration: underline; }
.roles__intern {
  margin-top: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.75rem;
  border-radius: 1.25rem;
  background: #f4fbfd;
  border: 1px solid #d3eff6;
}
.roles__intern-title {
  margin-top: 0.6rem;
  font-size: clamp(1.4rem, 3vw, 2.2rem);
  text-transform: uppercase;
  color: #0c0d0c;
}
.roles__intern-body {
  margin-top: 0.75rem;
  max-width: 62ch;
  font-size: 1rem;
  line-height: 1.65rem;
  color: #3d413f;
}
@media (min-width: 640px) {
  .roles { padding-block: 5rem; }
  .roles__facts-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .roles__foot { flex-direction: row; align-items: center; justify-content: space-between; }
  .roles__intern {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2.25rem 2.5rem;
  }
}
@media (min-width: 900px) {
  .roles__top {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;
    padding: 2rem 2rem 1.5rem;
  }
  .roles__actions { flex: none; padding-top: 0.25rem; }
  .roles__more { padding-inline: 2rem; }
  .roles__body { padding: 0.5rem 2rem 2rem; }
  .roles__facts-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .roles__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3rem; }
}
@media (prefers-reduced-motion: reduce) {
  .roles__card, .roles__chev, .roles__btn { transition: none; }
}
`;
