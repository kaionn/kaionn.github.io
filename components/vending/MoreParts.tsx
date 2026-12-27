import type { ReactNode } from "react";
import type { Entry, StackRow } from "@/lib/vending";

/* 詳しい表示で、どのページも同じ形で使う小さな部品 */

export function SpecRow({ label, text }: { label: string; text: string }) {
  return (
    <div className="vm-spec-row">
      <dt>{label}</dt>
      <dd>{text}</dd>
    </div>
  );
}

export function TechTags({ names }: { names: string[] }) {
  return (
    <ul className="vm-techs" role="list">
      {names.map((name: string) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

/* カードの中の 1 つのまとまり。見出しは h4（カードの見出しが h3） */
export function Block({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="vm-block">
      <h4 className="vm-sub">{title}</h4>
      {children}
    </div>
  );
}

/* 名前と説明を縦に並べる。主な機能・設計上の工夫・自己紹介で使う */
export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <dl className="vm-points is-text">
      {entries.map((entry: Entry) => (
        <div className="vm-point" key={entry.name}>
          <dt>{entry.name}</dt>
          <dd>{entry.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/* 技術構成。行ごとに、名前のタグ、説明、順番のある流れのうち、あるものだけを出す */
export function StackList({ rows }: { rows: StackRow[] }) {
  return (
    <dl className="vm-points is-text">
      {rows.map((row: StackRow) => (
        <div className="vm-point" key={row.label}>
          <dt>{row.label}</dt>
          <dd>
            {row.tech.length > 0 ? <TechTags names={row.tech} /> : null}
            {row.text !== "" ? <p>{row.text}</p> : null}
            {row.flow ? (
              <ol className="vm-steps is-numbered" role="list">
                {row.flow.map((step: string) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
