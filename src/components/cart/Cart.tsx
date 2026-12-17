"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, X, Trash2 } from "lucide-react";
import { store } from "@/config/store";
import { brl, unitCents } from "@/lib/pricing";
import { message } from "@/services/whatsapp";
import { validate, type Order } from "@/validators/order";
import { Money, Stepper } from "../catalog/Card";
import type { CartItem, Product } from "@/types";
type Props = {
  items: CartItem[];
  products: Product[];
  total: number;
  change: (k: string, q: number) => void;
  close: () => void;
};
export function Cart({ items, products, total, change, close }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mobile] = useState(
    () =>
      typeof window !== "undefined" && matchMedia("(max-width:640px)").matches,
  );
  const hidden = mobile ? { y: "100%" } : { x: "100%" };
  useEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true });
    };
  }, []);
  const [checkout, setCheckout] = useState(false);
  const [error, setError] = useState("");
  const [o, setO] = useState<Order>({
    name: "",
    phone: "",
    mode: store.pickup ? "Retirada" : "Entrega",
    address: "",
    payment: "",
    notes: "",
  });
  const field = (k: keyof Order, label: string) => (
    <label>
      {label}
      <input
        value={o[k]}
        onChange={(e) => setO({ ...o, [k]: e.target.value })}
      />
    </label>
  );
  async function send() {
    const err = validate(o);
    if (err) return setError(err);
    const text = message(o, items, products);
    if (!store.open) return setError("A loja está fechada no momento.");
    if (store.whatsapp)
      return void window.open(
        `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener",
      );
    try {
      await navigator.clipboard.writeText(text);
      setError("WhatsApp ainda não configurado. O pedido foi copiado.");
    } catch {
      setError("WhatsApp ainda não configurado.");
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-label="Carrinho"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <motion.div
        className="shade"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
      />
      <motion.aside
        className="drawer"
        initial={hidden}
        animate={{ x: 0, y: 0 }}
        exit={hidden}
        transition={{ type: "spring", stiffness: 350, damping: 36 }}
      >
        <header>
          <h2>{checkout ? "Finalizar pedido" : "Seu pedido"}</h2>
          <button aria-label="Fechar" onClick={close}>
            <X />
          </button>
        </header>
        {!items.length ? (
          <p>Seu carrinho está vazio. Escolha um doce no cardápio.</p>
        ) : !checkout ? (
          <AnimatePresence>
            {items.map((i) => {
              const p = products.find((x) => x.id === i.id)!;
              const u = unitCents(p, i.grams);
              return (
                <motion.div
                  layout
                  className="item"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 18 }}
                  key={i.key}
                >
                  <Image src={p.image} alt="" width={72} height={54} />
                  <div>
                    <b>{p.name}</b>
                    <small>
                      {brl(u)} cada
                      {i.grams
                        ? ` · ${i.grams}g · total ${i.grams * i.qty}g`
                        : ""}
                    </small>
                    <Stepper value={i.qty} set={(q) => change(i.key, q)} />
                  </div>
                  <div>
                    <Money cents={u * i.qty} />
                    <button
                      aria-label={`Remover ${p.name}`}
                      onClick={() => change(i.key, 0)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        ) : (
          <>
            {field("name", "Nome")}
            {field("phone", "Telefone")}
            <label>
              Recebimento
              <select
                value={o.mode}
                onChange={(e) =>
                  setO({ ...o, mode: e.target.value as Order["mode"] })
                }
              >
                {store.pickup && <option>Retirada</option>}
                {store.delivery && <option>Entrega</option>}
              </select>
            </label>
            {o.mode === "Entrega" && field("address", "Endereço")}
            {store.payments.length ? (
              <label>
                Pagamento
                <select
                  value={o.payment}
                  onChange={(e) => setO({ ...o, payment: e.target.value })}
                >
                  <option value="">A combinar</option>
                  {store.payments.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            ) : (
              <p>Pagamento a combinar com a loja.</p>
            )}
          </>
        )}
        {items.length > 0 && (
          <footer>
            <label>
              Observações
              <textarea
                value={o.notes}
                onChange={(e) => setO({ ...o, notes: e.target.value })}
              />
            </label>
            <div className="row">
              <span>Total dos itens</span>
              <Money cents={total} />
            </div>
            {error && <p role="alert">{error}</p>}
            <button
              className="btn"
              onClick={() =>
                checkout
                  ? send()
                  : (setCheckout(true),
                    dialog.current?.querySelector("aside")?.scrollTo(0, 0))
              }
            >
              {checkout ? "Enviar pelo WhatsApp" : "Continuar"}
              {checkout ? (
                <MessageCircle size={18} />
              ) : (
                <ArrowRight size={18} />
              )}
            </button>
            {checkout && (
              <button onClick={() => (setCheckout(false), setError(""))}>
                Voltar ao carrinho
              </button>
            )}
          </footer>
        )}
      </motion.aside>
    </dialog>
  );
}
