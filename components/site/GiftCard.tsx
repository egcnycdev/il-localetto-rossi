import Image from "next/image";
import "./gift.css";

export const DESIGNS = {
  rosso: "Red room",
  tovaglia: "Tablecloth",
  pasta: "Pasta night",
  dolce: "Save room",
} as const;
export type Design = keyof typeof DESIGNS;

/** The card itself. Sizes itself to whatever box it sits in, 16 by 10. */
export function GiftCard({ design, amount, sample, priority }: { design: Design; amount?: number; sample?: boolean; priority?: boolean }) {
  const plate = design === "pasta" ? "arrabbiata" : design === "dolce" ? "limone" : null;
  return (
    <div className={`gc gc-${design}`}>
      <div className="gc-in">
        {plate && (
          <Image
            className="gc-plate"
            src={`/images/plates/${plate}.webp`}
            alt=""
            width={plate === "limone" ? 1300 : 1255}
            height={plate === "limone" ? 1082 : 1300}
            sizes="(max-width: 899px) 70vw, 420px"
            quality={82}
            priority={priority}
          />
        )}
        <div className="gc-face">
          <p className="gc-name"><span>Il Localetto</span> <span>Rossi</span></p>
          <p className="gc-foot">
            <span className="gc-kind">Gift card</span>
            {amount !== undefined && <span className="gc-amt"><small>$</small>{amount}</span>}
          </p>
        </div>
        {sample && <span className="gc-stamp">Sample, no value</span>}
      </div>
    </div>
  );
}
