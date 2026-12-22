export default function Blog() {
  return (
    <>
      <h1 className="sr-only">Blog</h1>
      <p style={{ marginTop: "1.5rem" }}>
        <em style={{ fontFamily: "var(--serif)", fontSize: "1.5rem" }}>TBD</em>
        <span aria-hidden="true" style={{ color: "var(--muted)" }}>{" — "}</span>
        <a href="https://substack.com/@evanxiang">
          Substack <span aria-hidden="true">↗</span>
        </a>
      </p>
    </>
  );
}
