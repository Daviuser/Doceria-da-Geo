"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Check, ShoppingBag } from "lucide-react";
import {
  brl,
  defaultGrams,
  minQty,
  unitCents,
  validGrams,
} from "@/lib/pricing";
import type { Product } from "@/types";
export function Money({ cents }: { cents: number }) {
  return (
    <motion.strong key={cents} initial={{ y: 3 }} animate={{ y: 0 }}>
      {brl(cents)}
    </motion.strong>
  );
}
export function Stepper({
  value,
  set,
  min = 0,
}: {
  value: number;
  set: (n: number) => void;
  min?: number;
}) {
  return (
    <span className="step">
      <button
        aria-label="Diminuir"
        disabled={value <= min}
        onClick={() => set(value - 1)}
      >
        <Minus size={15} />
      </button>
      <motion.b key={value} initial={{ scale: 0.82 }} animate={{ scale: 1 }}>
        {value}
      </motion.b>
      <button
        aria-label="Aumentar"
        disabled={value >= 999}
        onClick={() => set(value + 1)}
      >
        <Plus size={15} />
      </button>
    </span>
  );
}
export function Card({
  p,
  add,
}: {
  p: Product;
  add: (p: Product, q: number, g?: number) => void;
}) {
  const r = p.pricing;
  const [loaded, setLoaded] = useState(false);
  const [qty, setQty] = useState(minQty(p)),
    [g, setG] = useState(defaultGrams(r)),
    [done, setDone] = useState(false);
  const valid = validGrams(r, g),
    u = valid ? unitCents(p, g) : 0;
  const range = r.mode === "gram" || r.mode === "kg" ? r : null;
  const presets =
    r.mode === "options"
      ? r.options.map((o) => o.grams)
      : range
        ? Array.from(
            {
              length: Math.min(
                4,
                1 + Math.floor((range.max - range.min) / range.step),
              ),
            },
            (_, i) => range.min + i * range.step,
          )
        : [];
  return (
    <article className="card">
      <div className="photo" data-loading={!loaded}>
        <Image
          src={p.image}
          onLoad={() => setLoaded(true)}
          alt={p.name}
          fill
          sizes="(max-width:640px) 50vw,(max-width:960px) 33vw,280px"
        />
      </div>
      <div className="details">
        <h3>{p.name}</h3>
        {p.description && <p>{p.description}</p>}
        {presets.length > 0 && (
          <div className="weights">
            {presets.map((n) => (
              <button key={n} aria-pressed={g === n} onClick={() => setG(n)}>
                {n}g
              </button>
            ))}
          </div>
        )}
        {range && (
          <label>
            Gramas por unidade
            <input
              type="number"
              min={range.min}
              max={range.max}
              step={range.custom ? 1 : range.step}
              value={g ?? ""}
              onChange={(e) =>
                setG(e.target.value ? +e.target.value : undefined)
              }
            />
            {!valid && (
              <small>
                De {range.min} a {range.max}g
                {!range.custom && " em passos de " + range.step + "g"}
              </small>
            )}
          </label>
        )}
        <div className="price">
          {p.promoCents !== undefined && r.mode !== "options" && (
            <s>
              {brl(
                range ? unitCents({ ...p, promoCents: undefined }, g) : r.cents,
              )}
            </s>
          )}{" "}
          <Money cents={u} />
          {r.mode !== "unit" && " cada"}
        </div>
        {valid && (g !== undefined || qty > 1) && (
          <small>
            {g !== undefined && qty * g + "g · "}Subtotal{" "}
            <Money cents={u * qty} />
          </small>
        )}
        <div className="actions">
          <Stepper min={minQty(p)} value={qty} set={setQty} />
          <motion.button
            whileTap={{ scale: 0.94 }}
            className="btn"
            disabled={!p.available || !valid}
            aria-label={p.available ? "Adicionar " + p.name : "Indisponível"}
            onClick={() => {
              add(p, qty, g);
              setDone(true);
              setTimeout(() => setDone(false), 1100);
            }}
          >
            {done ? <Check size={17} /> : <ShoppingBag size={16} />}
            <span aria-live="polite">
              {!p.available
                ? "Indisponível"
                : done
                  ? "Adicionado"
                  : "Adicionar"}
            </span>
          </motion.button>
        </div>
      </div>
    </article>
  );
}
