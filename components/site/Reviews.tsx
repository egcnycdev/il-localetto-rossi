import data from "@/content/reviews.json";
import { MAPS } from "./parts";

function Stars({ n }: { n: number }) {
  return (
    <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden><path fill="currentColor" d="m10 1.2 2.7 5.7 6.2.8-4.5 4.3 1.1 6.2L10 15.2l-5.5 3 1.1-6.2L1.1 7.7l6.2-.8z" /></svg>
      ))}
    </span>
  );
}

/** Real excerpts from the public Google listing, with the day they were read. */
export function Reviews() {
  return (
    <section className="revs cloth" aria-labelledby="revs-h">
      <div className="wrap">
        <div className="revs-score">
          <strong>{data.rating}</strong>
          <h2 id="revs-h" className="h-lg">out of 5, from {data.count} Google reviews.</h2>
          <a className="btn-r btn-white" href={MAPS} target="_blank" rel="noopener noreferrer">Read them on Google</a>
        </div>
        {data.reviews.map((r) => (
          <figure className="rev" key={r.name}>
            <Stars n={r.stars} />
            <blockquote>“{r.text}”</blockquote>
            <figcaption><b>{r.name}</b>Google review, {r.when}</figcaption>
          </figure>
        ))}
        <p className="revs-note">Excerpts we picked from public Google reviews. Rating and count as of {data.readOn}.</p>
      </div>
    </section>
  );
}
