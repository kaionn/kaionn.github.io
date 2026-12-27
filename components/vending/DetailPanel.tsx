import { useEffect, useRef, useState } from "react";
import { CAREERS, OWNER, findProduct } from "@/lib/vending";
import type { Career, Product } from "@/lib/vending";
import { CanArt, CapsuleArt, ProductArt } from "./CanArt";
import { Barcode, WorkLink } from "./Decor";
import type { DetailState, PressHandler } from "./shared";

function CareerEntry({ career }: { career: Career }) {
  return (
    <div className="vm-job">
      <div className="vm-job-head">
        <h3>{career.name}</h3>
        <span className="vm-job-period">
          {career.start} – {career.end}
        </span>
      </div>
      <p className="vm-job-duty">{career.duty}</p>
    </div>
  );
}

/* 購入直後のパネルの中身。要約 1 行と補足 1 行だけ。続きは「くわしく見る」の先に置く */
function Brief({ lead, sub }: { lead: string; sub: string }) {
  return (
    <div className="vm-brief">
      <p className="vm-brief-lead">{lead}</p>
      <p className="vm-brief-sub">{sub}</p>
    </div>
  );
}

function CareerTimeline() {
  return (
    <ol className="vm-career" role="list">
      {CAREERS.map((career: Career) => (
        <li key={career.id}>
          <div className="vm-career-can" aria-hidden="true">
            <CanArt id={career.id} />
          </div>
          <CareerEntry career={career} />
        </li>
      ))}
    </ol>
  );
}

function DetailContents({
  product,
  note,
}: {
  product: Product;
  note: number;
}) {
  if (product.type === "career") {
    return <CareerTimeline />;
  }
  return (
    <div className="vm-detail-body">
      <div className="vm-detail-can" aria-hidden="true">
        {product.type === "secret" ? (
          <CapsuleArt />
        ) : (
          <ProductArt product={product} flipped={product.motion === "flip"} />
        )}
      </div>
      {product.type === "work" ? (
        <Brief
          lead={product.summary}
          sub={`原材料: ${product.ingredients.join(" / ")}`}
        />
      ) : null}
      {product.type === "skill" ? (
        <Brief lead={product.summary} sub={product.sample} />
      ) : null}
      {product.type === "secret" ? (
        <Brief
          lead={product.notes[note] ?? ""}
          sub={`メモ ${note + 1} / ${product.notes.length}`}
        />
      ) : null}
    </div>
  );
}

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex="0"]';

export function DetailPanel({
  detail,
  onClose,
  onMore,
  onPress,
}: {
  detail: DetailState;
  onClose: () => void;
  onMore: (product: Product) => void;
  onPress: PressHandler;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState<boolean>(false);
  const product = findProduct(detail.id);

  useEffect(() => {
    /* 読み上げのために見出しへ移すだけで、ページは送らない */
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  /* 中身があふれたときだけ、キーボードでも送れるようにする */
  useEffect(() => {
    const measure = (): void => {
      const area = scrollRef.current;
      setScrollable(area !== null && area.scrollHeight > area.clientHeight + 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      const panel = panelRef.current;
      if (event.key !== "Tab" || panel === null) {
        return;
      }
      /* 見出しや背面にいるときは -1。Tab は先頭、Shift+Tab は末尾へ入る */
      const stops = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      const current = stops.findIndex(
        (stop: HTMLElement) => stop === document.activeElement,
      );
      const last = stops.length - 1;
      const forward = current === last ? 0 : current + 1;
      const backward = current <= 0 ? last : current - 1;
      event.preventDefault();
      stops[event.shiftKey ? backward : forward]?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className={`vm-detail ${product.type === "career" ? "is-career" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vm-detail-title"
      ref={panelRef}
    >
      <div className="vm-detail-head">
        <div className="vm-detail-title">
          <p className="vm-eyebrow">缶の裏の成分表示</p>
          <h2 id="vm-detail-title" ref={headingRef} tabIndex={-1}>
            {product.name}
          </h2>
        </div>
        <button type="button" className="vm-close" onClick={() => onClose()}>
          閉じる
        </button>
      </div>
      <div
        className="vm-detail-scroll"
        ref={scrollRef}
        role={scrollable ? "group" : undefined}
        aria-label={scrollable ? "詳細の中身" : undefined}
        tabIndex={scrollable ? 0 : undefined}
      >
        <DetailContents product={product} note={detail.note} />
        <Barcode />
      </div>
      <div className="vm-detail-foot">
        <button
          type="button"
          className="vm-cta vm-cta-more"
          onClick={() => onMore(product)}
        >
          くわしく見る
        </button>
        {product.type === "work" ? <WorkLink work={product} /> : null}
        {product.type === "secret" ? (
          <button
            type="button"
            className="vm-cta"
            onClick={() => onPress("secret", null)}
          >
            もう一度押す
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function IdleCaption() {
  const owner = OWNER;
  return (
    <div className="vm-idle">
      <p className="vm-idle-name">{owner.handle}</p>
      <p className="vm-idle-role">
        {owner.role} · {owner.place}
      </p>
      <p className="vm-idle-text">
        上の段はつくったもの、下の段は経歴とスキル、それからおまけです。
        <br />
        ボタンを押すと、ここに中身が出ます。
      </p>
    </div>
  );
}
