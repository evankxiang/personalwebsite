const work = [
  {
    place: "Ovchinnikov Group, MIT",
    role: "undergraduate researcher",
    date: "2026–present",
    description: "I’m building models to predict how viral proteins interact with host proteins.",
  },
  {
    place: "Effluent",
    role: "machine learning engineer",
    date: "2026",
    description: "I generated synthetic RNA data to help predict harmful algal blooms and toxin release at water treatment plants.",
  },
  {
    place: "Chang Lab, UPMC",
    role: "researcher",
    date: "2024–2026",
    description: "I studied how DNA folds in lens cells to identify potential treatments for clouding after cataract surgery.",
  },
  {
    place: "Treble-Barna Lab",
    role: "research intern",
    date: "2024–2025",
    description: "I built software to study how levels of a protein called BDNF relate to behavioral changes in children after brain injuries.",
  },
];

export default function Home() {
  return (
    <>
      <div className="home-intro">
        <p>
          Hi! I&apos;m Evan, I&apos;m an undergraduate at MIT studying 6-7 (CS &amp; Bio) and 18 (Mathematics).
          I&apos;m broadly interested in biosecurity, AI safety, gene editing, and our quest to find the origin (and perhaps meaning?) of life.
        </p>
        <p>
          Outside of more serious things, I enjoy reading Borges and Ishiguro, learning various things (DJing recently!), baking bread (sourdough), and folding origami cranes.
        </p>
        <p>
          If you&apos;d like to talk, feel free to email me{" "}
          <span className="whitespace-nowrap">→&nbsp; <span className="email-address">ekx [at] mit [dot] edu</span></span>
        </p>
        <div className="social-links">
          <a href="https://linkedin.com/in/evankxiang">LinkedIn</a>
          <a href="https://github.com/evankxiang">GitHub</a>
          <a href="https://orcid.org/0009-0002-1224-9076">ORCID</a>
        </div>
      </div>

      <section className="home-section">
        <h2>research &amp; work</h2>
        {work.map(({ place, role, date, description }) => (
          <article key={place}>
            <div className="entry-head">
              <h3>{place} <span>· {role}</span></h3>
              <span className="entry-date">{date}</span>
            </div>
            <p>{description}</p>
          </article>
        ))}
      </section>

      <section className="home-section">
        <h2>awards &amp; honors</h2>
        <ul className="highlights">
          <li>
            <article className="w-full">
              <div className="entry-head">
                <span><a href="https://www.cee.org/newsevents/press-releases/cee-names-medalists-usa-biolympiad-national-finals-harvard">USA Biology Olympiad</a> National Finalist</span>
                <span className="entry-date">2024, 2025</span>
              </div>
              <p>Invited to team training camp twice, earned silver (Top 8)</p>
            </article>
          </li>
          <li>
            <span><a href="https://isef.net/project/bmed083-a-novel-signaling-pathway-to-target-lens-fibrosis">Regeneron ISEF</a> Third Grand Award</span>
            <span className="entry-date">2025</span>
          </li>
          <li>
            <span>USA Earth Science Olympiad National Finals Invitee</span>
            <span className="entry-date">2024, 2025</span>
          </li>
          <li>
            <span>HackMIT Regeneron Track Winner</span>
            <span className="entry-date">2025</span>
          </li>
        </ul>
      </section>

      <section className="home-section">
        <h2>preprint</h2>
        <article>
          <div className="entry-head">
            <a href="https://arxiv.org/abs/2412.12118">
              High-Throughput Detection of Risk Factors to Sudden Cardiac Arrest in Youth Athletes: A Smartwatch-Based Screening Platform
            </a>
            <span className="entry-date">2024</span>
          </div>
          <p>Evan Xiang, T. Wang, and V. Poddar · arXiv:2412.12118</p>
        </article>
      </section>
    </>
  );
}
