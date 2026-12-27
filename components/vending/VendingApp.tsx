"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { playBeep, playMotion } from "@/lib/vending-audio";
import {
  FIRST_OPEN_MS,
  OWNER,
  QUICK_OPEN_MS,
  findProduct,
  pageFor,
} from "@/lib/vending";
import type { Page, Product, ProductId } from "@/lib/vending";
import "./vending.css";
import { SharedDefs } from "./CanArt";
import { AlleyWall } from "./Decor";
import { DetailPanel, IdleCaption } from "./DetailPanel";
import { Machine } from "./Machine";
import { MorePage } from "./MorePage";
import {
  OPEN_LIST_ID,
  cellId,
  type DetailState,
  type PressHandler,
  type RunState,
} from "./shared";

const REDUCE_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduceMotion(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCE_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function readReduceMotion(): boolean {
  return window.matchMedia(REDUCE_MOTION_QUERY).matches;
}

/* 静的書き出しの HTML は false で描く。ハイドレーションのあとに OS の設定へ切り替わる */
function readReduceMotionOnServer(): boolean {
  return false;
}

export default function VendingApp() {
  /* null のあいだは自販機を出す */
  const [page, setPage] = useState<Page | null>(null);
  /* 「動き控えめ」は OS の設定が初期値。ボタンを押したら、その手動の選択を優先する */
  const osCalm = useSyncExternalStore(
    subscribeReduceMotion,
    readReduceMotion,
    readReduceMotionOnServer,
  );
  const [manualCalm, setManualCalm] = useState<boolean | null>(null);
  const calm = manualCalm ?? osCalm;
  /* 画面に出ない読み上げ用の通知。n は、同じ文言が続いても読み上げさせるための通し番号 */
  const [status, setStatus] = useState<{ text: string; n: number }>({
    text: "",
    n: 0,
  });
  const [sound, setSound] = useState<boolean>(false);
  const [quick, setQuick] = useState<boolean>(false);
  const [run, setRun] = useState<RunState | null>(null);
  const [tray, setTray] = useState<RunState | null>(null);
  const [detail, setDetail] = useState<DetailState | null>(null);

  const timerRef = useRef<number | null>(null);
  const seqRef = useRef<number>(0);
  const noteRef = useRef<number>(-1);
  const dispensedRef = useRef<boolean>(false);
  const lastButtonRef = useRef<HTMLButtonElement | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const returnRef = useRef<{ focusId: string; scrollY: number } | null>(null);

  const announce = useCallback((text: string): void => {
    setStatus((last) => ({ text, n: last.n + 1 }));
  }, []);

  const clearTimer = useCallback((): void => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  /* クリック処理の中からだけ呼ぶ。音はおまけなので、失敗しても缶と詳細は必ず出す */
  const playSafely = useCallback((play: (ctx: AudioContext) => void): void => {
    try {
      const ctx = audioRef.current ?? new AudioContext();
      audioRef.current = ctx;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => undefined);
      }
      play(ctx);
    } catch {
      /* 音なしで続ける */
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimer();
      const ctx = audioRef.current;
      audioRef.current = null;
      try {
        ctx?.close().catch(() => undefined);
      } catch {
        /* 片付けの失敗は表示に影響しない */
      }
    };
  }, [clearTimer]);

  const press = useCallback<PressHandler>(
    (id: ProductId, button: HTMLButtonElement | null): void => {
      clearTimer();
      if (button !== null) {
        lastButtonRef.current = button;
      }

      const product = findProduct(id);
      const isRepeat = dispensedRef.current;
      dispensedRef.current = true;
      seqRef.current += 1;
      const seq = seqRef.current;

      if (product.type === "secret") {
        noteRef.current = (noteRef.current + 1) % product.notes.length;
      }
      const next: DetailState = {
        id,
        seq,
        note: Math.max(0, noteRef.current),
      };

      if (sound) {
        const landing = product.motion === "float" ? 0.09 : 0.4;
        playSafely((ctx: AudioContext): void => {
          playBeep(ctx);
          playMotion(ctx, product.motion, calm || isRepeat ? 0.09 : landing);
        });
      }

      setQuick(isRepeat);
      setTray({ id, seq });

      const opened = `${
        product.type === "secret" ? "ひみつの缶" : product.name
      }を購入しました。詳細を表示しています。`;

      if (calm) {
        setRun(null);
        setDetail(next);
        announce(opened);
        return;
      }

      setRun({ id, seq });
      timerRef.current = window.setTimeout(
        () => {
          timerRef.current = null;
          setRun(null);
          setDetail(next);
          announce(opened);
        },
        isRepeat ? QUICK_OPEN_MS : FIRST_OPEN_MS,
      );
    },
    [announce, calm, clearTimer, playSafely, sound],
  );

  const closeDetail = useCallback((): void => {
    clearTimer();
    setRun(null);
    setTray(null);
    setDetail(null);
    lastButtonRef.current?.focus({ preventScroll: true });
  }, [clearTimer]);

  const toggleSound = (): void => {
    if (!sound) {
      playSafely(playBeep);
    }
    setSound(!sound);
  };

  const openPage = (next: Page, focusId: string): void => {
    returnRef.current = { focusId, scrollY: window.scrollY };
    clearTimer();
    setRun(null);
    setTray(null);
    setDetail(null);
    setPage(next);
    announce("詳しい表示を開きました。");
  };

  const backToMachine = (): void => {
    setPage(null);
    announce("自販機に戻りました。");
  };

  /* 自販機へ戻ったら、開く前の位置と、開くときに使ったボタンへ返す */
  useEffect(() => {
    const target = returnRef.current;
    if (page !== null || target === null) {
      return;
    }
    returnRef.current = null;
    window.scrollTo(0, target.scrollY);
    document.getElementById(target.focusId)?.focus({ preventScroll: true });
  }, [page]);

  const rootClass = [
    "vm-root",
    calm ? "vm-calm" : "",
    quick ? "is-quick" : "",
  ].join(" ");

  return (
    <div className={rootClass}>
      <SharedDefs />
      <p className="vm-sr" role="status" aria-live="polite" aria-atomic="true">
        <span key={status.n}>{status.text}</span>
      </p>

      <header className="vm-top">
        <h1>{OWNER.handle}</h1>
        <div className="vm-tools">
          <button
            type="button"
            className={`vm-tool ${sound ? "is-on" : ""}`}
            onClick={toggleSound}
          >
            {sound ? "音 ON" : "音 OFF"}
          </button>
          <button
            type="button"
            className={`vm-tool ${calm ? "is-on" : ""}`}
            aria-pressed={calm}
            onClick={() => setManualCalm(!calm)}
          >
            動き控えめ
          </button>
          {/* 詳しい表示では、すぐ下に「← 自販機に戻る」があるので出さない */}
          {page === null ? (
            <button
              type="button"
              id={OPEN_LIST_ID}
              className="vm-tool vm-tool-list"
              onClick={() =>
                openPage({ topic: "all", work: null }, OPEN_LIST_ID)
              }
            >
              一覧で見る
            </button>
          ) : null}
        </div>
      </header>

      {page !== null ? (
        <MorePage
          page={page}
          onMove={setPage}
          onBack={backToMachine}
        />
      ) : (
        <main className="vm-stage">
          <div className="vm-wall" aria-hidden="true">
            <AlleyWall />
          </div>
          <div className="vm-ground" aria-hidden="true" />
          <div className="vm-layout">
            <div className="vm-spot">
              <Machine
                run={run}
                tray={tray}
                litId={detail !== null ? detail.id : null}
                onPress={press}
              />
              <div className="vm-floor" aria-hidden="true">
                <div className="vm-floor-wide" />
                <div className="vm-floor-mirror" />
              </div>
            </div>
            <div className="vm-side">
              {detail !== null ? (
                <DetailPanel
                  key={detail.seq}
                  detail={detail}
                  onClose={closeDetail}
                  onMore={(product: Product) =>
                    openPage(pageFor(product), cellId(product.id))
                  }
                  onPress={press}
                />
              ) : (
                <IdleCaption />
              )}
              {detail !== null ? (
                <button
                  type="button"
                  className="vm-backdrop"
                  tabIndex={-1}
                  aria-label="詳細を閉じる"
                  onClick={closeDetail}
                />
              ) : null}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
