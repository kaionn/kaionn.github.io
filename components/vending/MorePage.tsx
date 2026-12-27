import { useEffect } from "react";
import {
  CAREERS,
  CONTACTS,
  OWNER,
  SECRET,
  SKILLS_VIEW,
  TOPICS,
  WORK_LIST,
  headingId,
} from "@/lib/vending";
import type {
  BuildPart,
  CareerId,
  Career,
  Contact,
  Page,
  SkillArea,
  SkillGroup,
  SkillUse,
  TechPoint,
  Topic,
  Work,
  WorkId,
} from "@/lib/vending";
import { CanArt } from "./CanArt";
import { ContactLink, WorkLink } from "./Decor";

function SpecRow({ label, text }: { label: string; text: string }) {
  return (
    <div className="vm-spec-row">
      <dt>{label}</dt>
      <dd>{text}</dd>
    </div>
  );
}

function TechTags({ names }: { names: string[] }) {
  return (
    <ul className="vm-techs" role="list">
      {names.map((name: string) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

function CardHead({ id, name }: { id: WorkId | CareerId; name: string }) {
  return (
    <div className="vm-card-head">
      <div className="vm-card-can" aria-hidden="true">
        <CanArt id={id} />
      </div>
      <h3 id={headingId(id)} tabIndex={-1}>
        {name}
      </h3>
    </div>
  );
}

function TopicHeading({ topic, text }: { topic: Topic; text: string }) {
  return (
    <h2 id={headingId(topic)} tabIndex={-1}>
      {text}
    </h2>
  );
}

function BuildFigure({ career }: { career: Career }) {
  return (
    <div className="vm-build">
      <ul className="vm-parts" role="list">
        {career.parts.map((part: BuildPart) => (
          <li key={part.name}>
            <p className="vm-part-name">{part.name}</p>
            {part.tech.length > 0 ? <TechTags names={part.tech} /> : null}
          </li>
        ))}
      </ul>
      <p className="vm-build-note">{career.partsNote}</p>
    </div>
  );
}

function CareerSection() {
  return (
    <section aria-labelledby={headingId("career")}>
      <TopicHeading topic="career" text="経歴" />
      {CAREERS.map((career: Career) => (
        <article
          className="vm-card"
          key={career.id}
          aria-labelledby={headingId(career.id)}
        >
          <CardHead id={career.id} name={career.name} />
          <div className="vm-card-main">
            <dl className="vm-spec">
              <SpecRow label="期間" text={`${career.start} – ${career.end}`} />
              <SpecRow label="役割" text={career.role} />
              <SpecRow label="担当領域" text={career.area} />
            </dl>
            <h4 className="vm-sub">取り組みと技術構成</h4>
            <p className="vm-lead">{career.story}</p>
            <BuildFigure career={career} />
            <h4 className="vm-sub">関連スキル</h4>
            <TechTags names={career.tech} />
          </div>
        </article>
      ))}
    </section>
  );
}

function WorkCard({ work, picked }: { work: Work; picked: boolean }) {
  const playable = work.kind === "Playable Game";
  const steps = work.steps.map((step: string) => <li key={step}>{step}</li>);
  return (
    <article
      className={`vm-card ${picked ? "is-picked" : ""}`}
      aria-labelledby={headingId(work.id)}
    >
      <CardHead id={work.id} name={work.name} />
      <div className="vm-card-main">
        <p className="vm-lead is-concept">{work.concept}</p>
        <h4 className="vm-sub">{playable ? "遊び方" : "仕組み"}</h4>
        {playable ? (
          <ol className="vm-steps is-numbered" role="list">
            {steps}
          </ol>
        ) : (
          <ul className="vm-steps" role="list">
            {steps}
          </ul>
        )}
        <h4 className="vm-sub">技術的な見どころ</h4>
        <dl className="vm-points">
          {work.points.map((point: TechPoint) => (
            <div className="vm-point" key={point.seen}>
              <dt>
                <TechTags names={point.tech} />
              </dt>
              <dd>{point.seen}</dd>
            </div>
          ))}
        </dl>
        <dl className="vm-spec">
          <SpecRow label="種類" text={work.kind} />
          <SpecRow label="缶の動き" text={work.canMotion} />
        </dl>
        <WorkLink work={work} />
      </div>
    </article>
  );
}

function WorkSection({ pickedId }: { pickedId: WorkId | null }) {
  const picked = WORK_LIST.filter((work: Work) => work.id === pickedId);
  const others = WORK_LIST.filter((work: Work) => work.id !== pickedId);
  return (
    <section aria-labelledby={headingId("work")}>
      <TopicHeading topic="work" text="作品" />
      {picked.map((work: Work) => (
        <WorkCard key={work.id} work={work} picked />
      ))}
      {picked.length > 0 ? <p className="vm-group">ほかの作品</p> : null}
      {others.map((work: Work) => (
        <WorkCard key={work.id} work={work} picked={false} />
      ))}
    </section>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <article className="vm-card is-plain">
      <h3>{group.label}</h3>
      <div className="vm-card-main">
        {group.areas.flatMap((area: SkillArea) => [
          <h4 className="vm-sub" key={area.label}>
            {area.label}
          </h4>,
          <dl className="vm-points" key={`${area.label}-uses`}>
            {area.uses.map((use: SkillUse) => (
              <div className="vm-point" key={use.names.join("/")}>
                <dt>
                  <TechTags names={use.names} />
                </dt>
                <dd>
                  {use.places.length > 0 ? (
                    <p className="vm-point-place">{use.places.join(" / ")}</p>
                  ) : null}
                  <p>{use.use}</p>
                </dd>
              </div>
            ))}
          </dl>,
        ])}
        {group.rest.length > 0 ? (
          <h4 className="vm-sub">{group.restLabel}</h4>
        ) : null}
        {group.rest.length > 0 ? <TechTags names={group.rest} /> : null}
      </div>
    </article>
  );
}

function SkillSection() {
  return (
    <section aria-labelledby={headingId("skill")}>
      <TopicHeading topic="skill" text="スキル" />
      {SKILLS_VIEW.map((group: SkillGroup) => (
        <SkillCard key={group.label} group={group} />
      ))}
    </section>
  );
}

function SecretSection() {
  const secret = SECRET;
  return (
    <section aria-labelledby={headingId("secret")}>
      <TopicHeading topic="secret" text="？ 自販機の裏話" />
      <div className="vm-card is-plain">
        <ol className="vm-tales" role="list">
          {secret.notes.map((note: string, index: number) => (
            <li key={note}>
              <p className="vm-tale-no">その {index + 1}</p>
              <p className="vm-tale-text">{note}</p>
            </li>
          ))}
        </ol>
        <dl className="vm-spec">
          <SpecRow label="原材料" text={secret.ingredients.join(" / ")} />
          <SpecRow label="自販機では" text={secret.hint} />
        </dl>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section aria-labelledby={headingId("contact")}>
      <TopicHeading topic="contact" text="連絡先" />
      <div className="vm-card is-plain vm-contacts">
        <dl>
          {CONTACTS.map((contact: Contact) => (
            <div className="vm-contact" key={contact.label}>
              <dt>{contact.label}</dt>
              <dd>
                <ContactLink
                  contact={contact}
                  text={contact.display}
                  className="vm-link"
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Intro() {
  const owner = OWNER;
  return (
    <div className="vm-intro">
      <TopicHeading topic="all" text="一覧" />
      <p className="vm-intro-name">
        {owner.handle} / {owner.role} · {owner.place}
      </p>
      <p className="vm-intro-text">{owner.intro}</p>
      <p className="vm-intro-text">{owner.about}</p>
    </div>
  );
}

export function MorePage({
  page,
  onMove,
  onBack,
}: {
  page: Page;
  onMove: (page: Page) => void;
  onBack: () => void;
}) {
  /* 表示が変わるたびに先頭へ戻し、見出しへフォーカスを移して読み上げで伝える */
  useEffect(() => {
    window.scrollTo(0, 0);
    document
      .getElementById(headingId(page.work ?? page.topic))
      ?.focus({ preventScroll: true });
  }, [page]);

  const shows = (topic: Topic): boolean =>
    page.topic === "all" || page.topic === topic;

  return (
    <main className="vm-list" aria-label="くわしい表示">
      <div className="vm-list-in">
        <button type="button" className="vm-back" onClick={onBack}>
          ← 自販機に戻る
        </button>
        <nav className="vm-topics" aria-label="くわしい表示の項目">
          <ul role="list">
            {TOPICS.map((topic: { id: Topic; label: string }) => (
              <li key={topic.id}>
                <button
                  type="button"
                  className={`vm-topic ${page.topic === topic.id ? "is-on" : ""}`}
                  aria-current={page.topic === topic.id ? "page" : undefined}
                  onClick={() => onMove({ topic: topic.id, work: null })}
                >
                  {topic.label}
                  {topic.id === "secret" ? (
                    <span className="vm-sr">おまけのメモ</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {page.topic === "all" ? <Intro /> : null}
        {shows("career") ? <CareerSection /> : null}
        {shows("work") ? <WorkSection pickedId={page.work} /> : null}
        {shows("skill") ? <SkillSection /> : null}
        {shows("secret") ? <SecretSection /> : null}
        {shows("contact") ? <ContactSection /> : null}

        <div className="vm-list-end">
          <button type="button" className="vm-back" onClick={onBack}>
            ← 自販機に戻る
          </button>
        </div>
      </div>
    </main>
  );
}
