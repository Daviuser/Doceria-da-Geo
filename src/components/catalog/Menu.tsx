"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDown,
  Search,
  ShoppingBag,
  LayoutGrid,
  CakeSlice,
  Candy,
  Gem,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { unitCents } from "@/lib/pricing";
import { Card, Money } from "./Card";
import { Cart } from "../cart/Cart";
import type { Product } from "@/types";
const norm = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const logo = "/images/logo.webp";

function Hero() {
  const reduce = useReducedMotion();
  return (
    <>
      <section className="hero">
        <div className="wrap spread">
          <div className="copy">
            <h1>
              {["Doces para", "a sua festa"].map((line, i) => (
                <span key={line}>
                  <motion.span
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.52,
                      delay: 0.18 + i * 0.08,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <p>
              Escolha seus doces personalizados e doces finos e envie o pedido
              pelo WhatsApp.
            </p>
            <a href="#cardapio" className="btn">
              Ver cardápio <ArrowDown size={17} />
            </a>
          </div>
          <div className="shots">
            {["tradicionais-5", "personalizados-c-4"].map((n, i) => (
              <figure key={n}>
                <motion.div
                  initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{
                    delay: 0.24 + i * 0.09,
                    duration: 0.54,
                    ease: "easeOut",
                  }}
                >
                  <Image
                    src={"/images/" + n + ".webp"}
                    alt={i ? "Doces com ursinhos" : "Doces de chocolate"}
                    fill
                    sizes="(max-width:650px) 45vw, 320px"
                    priority
                  />
                </motion.div>
              </figure>
            ))}
            <svg
              className="heart"
              viewBox="0 0 90 74"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <path d="M50 66C27 48 -3 30 10 16Q24 2 44 37C50 -12 93 0 76 32Q70 44 46 68" />
            </svg>
            <svg
              className="rays"
              viewBox="0 0 60 60"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path d="M8 29L13 5M22 36L44 13M31 49L55 42" />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
export function Menu({
  products,
  categories,
}: {
  products: Product[];
  categories: { id: string; name: string }[];
}) {
  const [cat, setCat] = useState("todos"),
    [q, setQ] = useState(""),
    [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(scrollY > 24);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  const { items, add, change } = useCart(products);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce(
    (s, i) =>
      s +
      unitCents(
        products.find((p) => p.id === i.id)!,
        i.grams,
      ) *
        i.qty,
    0,
  );
  const list = products.filter(
    (p) =>
      (cat === "todos" || p.category === cat) &&
      norm(p.name).includes(norm(q.trim())),
  );
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: 0.23,
        ease: "easeOut",
        layout: { type: "spring", stiffness: 360, damping: 34 },
      }}
    >
      <div id="inicio">
        <header className={"top " + (scrolled ? "raised" : "")}>
          <div className="wrap row">
            <a href="#inicio" className="brand">
              <Image src={logo} width={56} height={57} priority alt="" />
              Doceria da Geo
            </a>
            <nav>
              <a href="#inicio">Início</a>
              <a href="#cardapio">Cardápio</a>
            </nav>
            <button
              className="bag"
              aria-label={"Carrinho, " + count + " itens"}
              onClick={() => setOpen(true)}
            >
              <ShoppingBag size={18} />
              <span>Meu pedido</span>
              <motion.b
                key={count}
                initial={{ scale: 0.74 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                {count}
              </motion.b>
            </button>
          </div>
        </header>
        <main>
          <Hero />
          <section id="cardapio" className="wrap">
            <div className="row heading">
              <h2>Cardápio</h2>
              <label className="search">
                <Search size={19} />
                <input
                  id="busca"
                  type="search"
                  placeholder="Buscar doce..."
                  aria-label="Buscar"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </label>
            </div>
            <div className="filters">
              {[{ id: "todos", name: "Todos" }, ...categories].map((c, i) => {
                const Icon = [LayoutGrid, CakeSlice, Candy, Gem][i] ?? Candy;
                return (
                  <button
                    key={c.id}
                    aria-pressed={cat === c.id}
                    onClick={(e) => {
                      setCat(c.id);
                      const el = e.currentTarget;
                      el.parentElement!.scrollTo({
                        left: el.offsetLeft - 12,
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      });
                      const section = document.getElementById("cardapio")!;
                      if (section.getBoundingClientRect().top < 0)
                        section.scrollIntoView();
                    }}
                  >
                    {cat === c.id && <motion.span layoutId="active" />}
                    <Icon size={16} />
                    {c.name}
                  </button>
                );
              })}
            </div>
            <div className="catalog">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <motion.div
                    layout="position"
                    key={p.id}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      transition: { delay: (i % 4) * 0.035 },
                    }}
                    viewport={{ once: true, margin: "80px" }}
                    exit={{ opacity: 0, scale: 0.98 }}
                  >
                    <Card p={p} add={add} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {!list.length && (
              <p role="status">
                Nenhum doce encontrado. Tente outra busca ou categoria.
              </p>
            )}
          </section>
        </main>
        <AnimatePresence>
          {count > 0 && (
            <motion.button
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="bar row"
              onClick={() => setOpen(true)}
            >
              <ShoppingBag size={20} /> Ver pedido ({count}){" "}
              <Money cents={total} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {open && (
          <Cart
            items={items}
            products={products}
            total={total}
            change={change}
            close={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
