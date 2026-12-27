import type { ProductId } from "@/lib/vending";

export interface RunState {
  id: ProductId;
  seq: number;
}

export interface DetailState {
  id: ProductId;
  seq: number;
  note: number;
}

/* 詳しい表示から戻ったときに、フォーカスを返す先を探すための id */
export const OPEN_LIST_ID = "vm-open-list";

export function cellId(id: ProductId): string {
  return `vm-cell-${id}`;
}

export type PressHandler = (
  id: ProductId,
  button: HTMLButtonElement | null,
) => void;
