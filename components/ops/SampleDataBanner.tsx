import { InfoIcon } from "./icons";

export function SampleDataBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div className="ops-sample" role="note">
      <InfoIcon />
      <div>
        <strong>Sample data.</strong>{" "}
        {children ??
          "Every figure on this screen is illustrative demo data — not live from the restaurant's systems."}
      </div>
    </div>
  );
}

export function SampleTag() {
  return (
    <span className="ops-sample-tag">
      <InfoIcon />
      Sample
    </span>
  );
}
