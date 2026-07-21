// Small dark footer card — the candidacy note, deliberately not a hero. Copy
// matches reference/bond-cs-platform-v2.html verbatim.
export function AboutCard() {
  return (
    <div className="card-dark hexed footer-note">
      <b>About this build.</b> This is a working simulation (no real backend,
      fictional accounts) of the customer success loop — portal, FAQ, Slack
      triage, and Linear routing — built to show what I&apos;d ship in week one
      rather than describe in an interview. I&apos;m{" "}
      <a
        href="https://www.linkedin.com/in/kyren/"
        target="_blank"
        rel="noopener"
      >
        Kevin
      </a>{" "}
      — let&apos;s make Bond a household name together.
    </div>
  );
}
