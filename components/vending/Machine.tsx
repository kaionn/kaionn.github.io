import { BOTTOM_ROW, CONTACTS, OWNER, TOP_ROW, findProduct } from "@/lib/vending";
import type { Contact, Product } from "@/lib/vending";
import { ProductArt, CapsuleArt } from "./CanArt";
import { CORNERS, ContactLink, CoinPanel, Screw, type Corner } from "./Decor";
import { cellId, type PressHandler, type RunState } from "./shared";
import type { ProductId } from "@/lib/vending";
import type { MouseEvent } from "react";

function Shelf({
  products,
  band,
  bandId,
  hot,
  run,
  litId,
  onPress,
}: {
  products: Product[];
  band: string;
  bandId: string;
  hot: boolean;
  run: RunState | null;
  litId: ProductId | null;
  onPress: PressHandler;
}) {
  return (
    <div
      className={`vm-row ${hot ? "vm-hot" : "vm-cold"}`}
      role="group"
      aria-labelledby={bandId}
    >
      <div className="vm-band" id={bandId}>
        {band}
      </div>
      {products.map((product: Product) => {
        const running = run !== null && run.id === product.id;
        const lit = running || litId === product.id;
        const cellClass = [
          "vm-cell",
          product.type === "career" ? "is-wide" : "",
          lit ? "is-lit" : "",
          running && product.motion === "float" ? "is-float" : "",
        ].join(" ");
        return (
          <button
            type="button"
            key={product.id}
            id={cellId(product.id)}
            className={cellClass}
            onClick={(event: MouseEvent<HTMLButtonElement>) =>
              onPress(product.id, event.currentTarget)
            }
          >
            <span className="vm-bay">
              <span className="vm-can vm-can-back">
                <ProductArt product={product} />
              </span>
              <span
                key={running && run !== null ? `run-${run.seq}` : "rest"}
                className={`vm-can vm-can-front ${
                  running ? `vm-go-${product.motion}` : ""
                }`}
              >
                <ProductArt product={product} />
              </span>
            </span>
            {/* 読み上げ名は、ここから下の見えている文字がそのまま使われる */}
            <span className="vm-tag">
              <b>{product.shortName}</b>
              <i>{product.tag}</i>
            </span>
            <span className="vm-push">
              <span>押す</span>
            </span>
            {product.type === "secret" ? (
              <span className="vm-sr">おまけのメモ</span>
            ) : null}
          </button>
        );
      })}
      <div className="vm-glass" aria-hidden="true" />
    </div>
  );
}

function ContactPlate() {
  return (
    <div className="vm-nameplate">
      {CORNERS.map((corner: Corner) => (
        <Screw key={corner} corner={corner} />
      ))}
      <div className="vm-nameplate-head">
        <p className="vm-nameplate-title">管理者連絡先</p>
        <p className="vm-nameplate-en" aria-hidden="true">
          SERVICE CONTACT
        </p>
        <p className="vm-nameplate-model" aria-hidden="true">
          MODEL KL-01 / TOKYO
        </p>
      </div>
      <ul className="vm-keys" role="list">
        {CONTACTS.map((contact: Contact) => (
          <li key={contact.label}>
            <ContactLink
              contact={contact}
              text={contact.label}
              className="vm-key"
              icon
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PickupItem({ tray }: { tray: RunState }) {
  const product = findProduct(tray.id);
  if (product.motion === "flip") {
    return (
      <div className="vm-item vm-in-flip">
        <div className="vm-face">
          <ProductArt product={product} />
        </div>
        <div className="vm-face vm-face-back">
          <ProductArt product={product} flipped />
        </div>
      </div>
    );
  }
  return (
    <div
      className={`vm-item vm-in-${product.motion} ${
        product.type === "career" ? "is-pack" : ""
      }`}
    >
      {product.motion === "note" ? (
        <CapsuleArt />
      ) : (
        <ProductArt product={product} />
      )}
    </div>
  );
}

export function Machine({
  run,
  tray,
  litId,
  onPress,
}: {
  run: RunState | null;
  tray: RunState | null;
  litId: ProductId | null;
  onPress: PressHandler;
}) {
  const owner = OWNER;
  return (
    <div className="vm-machine">
      <div className="vm-plate">
        <strong>{owner.handle}</strong>
        <span>
          {owner.role} · {owner.place}
        </span>
      </div>
      <div className="vm-display">
        <div className="vm-tube" aria-hidden="true" />
        <Shelf
          products={TOP_ROW}
          band="つめた〜い｜つくったもの"
          bandId="vm-band-cold"
          hot={false}
          run={run}
          litId={litId}
          onPress={onPress}
        />
        <Shelf
          products={BOTTOM_ROW}
          band="あったか〜い｜わたしのこと"
          bandId="vm-band-hot"
          hot
          run={run}
          litId={litId}
          onPress={onPress}
        />
      </div>
      <div className="vm-service">
        <ContactPlate />
        <CoinPanel />
      </div>
      <div className="vm-pickup" aria-hidden="true">
        <div className="vm-pickup-label">取り出し口</div>
        <div className="vm-mouth">
          {tray !== null ? <PickupItem key={tray.seq} tray={tray} /> : null}
          <div className={`vm-flap ${tray !== null ? "is-open" : ""}`} />
        </div>
      </div>
    </div>
  );
}
