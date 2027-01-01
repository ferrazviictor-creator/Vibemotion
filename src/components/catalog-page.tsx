"use client";

import {
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Copy,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
import {
  categories,
  products,
  recentCategory,
  recentProducts,
  type Product,
} from "@/lib/catalog-data";
import { useAuth } from "@/components/auth-provider";
import { CardPreviewPlayer } from "@/components/card-preview-player";
import { PromptModal } from "@/components/prompt-modal";

const nav = [
  ["Início", "/"],
  ["Tutoriais", "/tutoriais"],
  ["Suporte", "/suporte"],
];

const filterItems = [
  { id: "recent", name: "Adicionados recentemente" },
  { id: "variados", name: "Variados" },
  { id: "forro-piseiro-sertanejo", name: "Forró, Piseiro e Sertanejo" },
  { id: "futurista", name: "Futurista" },
  { id: "amor-paixao-romance", name: "Amor, Paixão e Romance" },
  { id: "las-vegas", name: "Las Vegas" },
  { id: "boteco", name: "Boteco" },
  { id: "eletronica-dj", name: "Eletrônica / DJ" },
  { id: "letreiros", name: "Letreiros" },
  { id: "rock", name: "Rock" },
  { id: "e-os-guri-rs", name: "É os Guri - Rio Grande do Sul" },
  { id: "pagode", name: "Pagode - Samba" },
  { id: "retro-baile", name: "Retrô/Baile" },
];

const orderedCategories = filterItems
  .filter((item) => item.id !== "recent")
  .map((item) => categories.find((category) => category.id === item.id))
  .filter((category): category is (typeof categories)[number] => category !== undefined);

function Brand() {
  return (
    <Link href="/" className="block" aria-label="Vibe Motion">
      <Image
        src="/header-logo.png"
        alt="Vibe Motion"
        width={220}
        height={70}
        className="h-16 w-auto object-contain"
        priority
      />
    </Link>
  );
}

function Header({ showAll }: { showAll: () => void }) {
  const [open, setOpen] = useState(false);
  const { user, displayName, logout } = useAuth();

  async function exit() {
    await logout();
    window.location.href = "/";
  }

  function openHome(event: ReactMouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setOpen(false);
    showAll();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#07090C]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1220px] items-center gap-7 px-4 sm:px-6">
        <button
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center text-[#35C8FF] lg:hidden"
          aria-label="Abrir menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <div className="hidden lg:block">
          <Brand />
        </div>
        <nav className="hidden h-full lg:flex">
          {nav.map(([label, href], index) => (
            <Link
              key={href}
              href={href}
              onClick={index === 0 ? openHome : undefined}
              className={`font-tektur flex h-full items-center border-b-2 px-4 text-[.68rem] font-black uppercase tracking-[.1em] transition ${
                index === 0
                  ? "border-[#35C8FF] text-[#35C8FF]"
                  : "border-transparent text-white/55 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mx-auto lg:hidden">
          <Brand />
        </div>
        <div className="ml-auto hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <Link
                href="/perfil"
                className="font-tektur inline-flex h-10 max-w-52 items-center gap-2 rounded-full border border-white/14 px-4 text-[.65rem] font-black uppercase text-white transition hover:border-[#35C8FF]/50 hover:text-[#35C8FF]"
              >
                <CircleUserRound className="h-4 w-4" />
                <span className="truncate">{displayName}</span>
              </Link>
              <button
                onClick={exit}
                className="grid h-10 w-10 place-items-center rounded-full text-white/40 transition hover:bg-[#35C8FF]/10 hover:text-white"
                aria-label="Sair"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <Link
              href="/entrar"
              className="font-tektur inline-flex h-10 items-center gap-2 rounded-full border border-white/14 px-4 text-[.65rem] font-black uppercase tracking-[.12em] text-white transition hover:border-[#35C8FF]/50 hover:text-[#35C8FF]"
            >
              <CircleUserRound className="h-4 w-4" />
              Entrar
            </Link>
          )}
        </div>
        <Link
          href={user ? "/perfil" : "/entrar"}
          className="grid h-10 w-10 place-items-center text-white/80 lg:hidden"
          aria-label={user ? "Meu perfil" : "Entrar"}
        >
          <CircleUserRound className="h-5 w-5" />
        </Link>
      </div>
      {open ? (
        <nav className="absolute inset-x-0 top-[72px] min-h-[calc(100vh-72px)] bg-[#07090C] p-5 lg:hidden">
          <div className="grid gap-1">
            {nav.map(([label, href], index) => (
              <Link
                key={href}
                href={href}
                onClick={index === 0 ? openHome : () => setOpen(false)}
                className={
                  "font-tektur flex h-14 items-center border-b border-l-2 border-white/[.08] pl-4 text-sm font-black uppercase tracking-[.1em] transition " +
                  (index === 0
                    ? "border-l-[#35C8FF] bg-[#35C8FF]/8 text-[#35C8FF]"
                    : "border-l-transparent text-white")
                }
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="mt-8 grid gap-3">
            {user ? (
              <>
                <Link
                  href="/perfil"
                  onClick={() => setOpen(false)}
                  className="font-tektur flex h-12 items-center justify-center gap-2 rounded-full border border-white/14 text-xs font-black uppercase text-white"
                >
                  <CircleUserRound className="h-4 w-4" />
                  {displayName}
                </Link>
                <button
                  onClick={exit}
                  className="font-tektur flex h-12 items-center justify-center gap-2 text-xs font-black uppercase text-white/55"
                >
                  <LogOut className="h-4 w-4" />
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/entrar"
                  onClick={() => setOpen(false)}
                  className="font-tektur flex h-12 items-center justify-center gap-2 rounded-full border border-white/14 text-xs font-black uppercase text-white"
                >
                  <CircleUserRound className="h-4 w-4" />
                  Entrar
                </Link>
                <Link
                  href="/cadastro"
                  onClick={() => setOpen(false)}
                  className="font-tektur flex h-12 items-center justify-center text-xs font-black uppercase text-[#35C8FF]"
                >
                  Criar conta
                </Link>
              </>
            )}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function Hero({ query, change }: { query: string; change: (value: string) => void }) {
  return (
    <section className="catalog-hero-grid relative overflow-hidden border-b border-white/[.06] px-4 py-12 text-center sm:px-6 sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(8,126,255,.2),transparent_50%)]" />
      <div className="relative mx-auto max-w-[760px]">
        <p className="font-tektur text-[.6rem] font-black uppercase tracking-[.34em] text-[#35C8FF]">
          Biblioteca visual premium
        </p>
        <h1 className="font-versa mt-4 text-4xl font-black uppercase leading-[.92] sm:text-6xl">
          Nosso <span className="text-[#35C8FF]">catálogo</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/48 sm:text-base">
          Loops, aberturas e animações prontas para transformar o telão do seu show em presença de palco.
        </p>
        <label className="mx-auto mt-7 flex h-12 max-w-xl items-center gap-3 border border-white/10 bg-[#0B0E12]/90 px-4 focus-within:border-[#35C8FF]/60">
          <Search className="h-4 w-4 shrink-0 text-[#35C8FF]" />
          <input
            value={query}
            onChange={(e) => change(e.target.value)}
            placeholder="BUSQUE POR NOME, ESTILO OU CATEGORIA"
            className="font-tektur min-w-0 flex-1 bg-transparent text-[.65rem] font-bold uppercase tracking-[.08em] outline-none placeholder:text-white/28"
          />
        </label>
      </div>
    </section>
  );
}

function CategoryFocus({
  category,
  count,
  showAll,
}: {
  category: (typeof categories)[number];
  count: number;
  showAll: () => void;
}) {
  return (
    <section className="border-b border-white/[.06] bg-[#101112] px-4 py-9 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-[1220px]">
        <button
          onClick={showAll}
          className="font-tektur flex items-center gap-2 text-[.58rem] font-bold uppercase tracking-[.14em] text-white/48 transition hover:text-[#35C8FF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar ao catálogo
        </button>
        <h1 className="font-tektur mt-6 text-3xl font-black uppercase leading-none sm:text-5xl">
          {category.name}
        </h1>
        <p className="font-tektur mt-3 text-[.65rem] font-black uppercase tracking-[.12em] text-[#35C8FF]">
          {count} opções de alto impacto
        </p>
      </div>
    </section>
  );
}

function Filters({
  active,
  choose,
}: {
  active: string;
  choose: (value: string) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    moved: false,
    axis: "pending" as "pending" | "horizontal" | "vertical",
  });

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      scrollLeft: rail.scrollLeft,
      moved: false,
      axis: "pending",
    };
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail || drag.current.pointerId !== event.pointerId) return;

    const horizontalDistance = event.clientX - drag.current.startX;
    const verticalDistance = event.clientY - drag.current.startY;

    if (drag.current.axis === "pending") {
      if (Math.max(Math.abs(horizontalDistance), Math.abs(verticalDistance)) < 6) {
        return;
      }

      if (Math.abs(verticalDistance) > Math.abs(horizontalDistance)) {
        drag.current.axis = "vertical";
        return;
      }

      drag.current.axis = "horizontal";
      drag.current.moved = true;
      rail.setPointerCapture(event.pointerId);
    }

    if (drag.current.axis !== "horizontal") return;

    rail.scrollLeft = drag.current.scrollLeft - horizontalDistance;
    event.preventDefault();
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail || drag.current.pointerId !== event.pointerId) return;
    if (rail.hasPointerCapture(event.pointerId)) {
      rail.releasePointerCapture(event.pointerId);
    }
    drag.current.pointerId = -1;
    drag.current.axis = "pending";
  }

  function blockClickAfterDrag(event: ReactMouseEvent<HTMLDivElement>) {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  }

  return (
    <section
      id="categorias"
      className="sticky top-[72px] z-40 border-b border-white/[.07] bg-[#101112]/95 py-4 backdrop-blur-xl"
    >
      <div
        ref={railRef}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={blockClickAfterDrag}
        onDragStart={(event) => event.preventDefault()}
        className="mx-auto flex max-w-[1220px] cursor-grab select-none gap-2.5 overflow-x-auto px-4 active:cursor-grabbing sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ touchAction: "pan-y" }}
        aria-label="Categorias do catálogo"
      >
        {filterItems.map((item) => (
          <button
            key={item.id}
            onClick={() => choose(item.id)}
            aria-pressed={active === item.id}
            className={`font-tektur shrink-0 rounded-full border px-4 py-2.5 text-[.58rem] font-medium uppercase tracking-[.12em] transition ${
              active === item.id
                ? "border-[#35C8FF] bg-[#35C8FF] text-[#05070A]"
                : "border-white/[.13] bg-white/[.015] text-white/65 hover:border-white/30 hover:text-white"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductCard({
  product,
  isPreviewActive,
  onPlayPreview,
  onStopPreview,
  onOpenPrompts,
}: {
  product: Product;
  isPreviewActive: boolean;
  onPlayPreview: (productId: string) => void;
  onStopPreview: () => void;
  onOpenPrompts: (product: Product) => void;
}) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-[10px] border border-white/[.07] bg-[#0D0F12] transition duration-300 hover:border-[#35C8FF]/45 hover:shadow-[0_18px_45px_rgba(8,126,255,.12)]">
      <CardPreviewPlayer
        product={product}
        isActive={isPreviewActive}
        onActivate={onPlayPreview}
        onDeactivate={onStopPreview}
      />
      <div className="p-3">
        <h3 className="font-tektur truncate text-[.73rem] font-black uppercase text-white">
          {product.title}
        </h3>
        <button
          type="button"
          onClick={() => onOpenPrompts(product)}
          className="font-tektur mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-[6px] bg-[#35C8FF] px-3 text-[.58rem] font-black uppercase tracking-[.08em] text-[#05070A] transition hover:bg-white"
        >
          <Copy className="h-3.5 w-3.5" />
          <span>COPIE E COLE</span>
        </button>
      </div>
    </article>
  );
}

function Category({
  category,
  items,
  showHeading = true,
  activePreviewId,
  onPlayPreview,
  onStopPreview,
  onOpenPrompts,
}: {
  category: (typeof categories)[number];
  items: Product[];
  showHeading?: boolean;
  activePreviewId: string | null;
  onPlayPreview: (productId: string) => void;
  onStopPreview: () => void;
  onOpenPrompts: (product: Product) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const hasCarousel = items.length > 8;

  if (!items.length) return null;

  function moveCards(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.max(rail.clientWidth * 0.85, 280),
      behavior: "smooth",
    });
  }

  return (
    <section
      id={category.id}
      className="scroll-mt-40 border-b border-white/[.045] px-4 py-8 sm:px-6 sm:py-10"
    >
      <div className="mx-auto max-w-[1220px]">
        {showHeading || hasCarousel ? (
          <div className="mb-5 flex items-end justify-between gap-4">
            {showHeading ? (
              <div>
                <h2 className="font-tektur text-lg font-black uppercase sm:text-xl">
                  {category.name}
                </h2>
                <p className="font-tektur mt-1 text-[.55rem] font-bold uppercase tracking-[.12em] text-[#35C8FF]">
                  {items.length} modelos disponíveis
                </p>
              </div>
            ) : (
              <span />
            )}
            {hasCarousel ? (
              <div
                className="flex shrink-0 items-center gap-2"
                aria-label={"Navegação dos cards de " + category.name}
              >
                <button
                  type="button"
                  onClick={() => moveCards(-1)}
                  aria-label={"Voltar cards de " + category.name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/14 bg-white/[.025] text-white transition hover:border-[#35C8FF] hover:bg-[#35C8FF] hover:text-[#05070A]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveCards(1)}
                  aria-label={"Avançar cards de " + category.name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/14 bg-white/[.025] text-white transition hover:border-[#35C8FF] hover:bg-[#35C8FF] hover:text-[#05070A]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {hasCarousel ? (
          <div
            ref={railRef}
            className="grid grid-flow-col grid-rows-2 auto-cols-[calc((100%_-_0.75rem)/2)] gap-3 touch-auto overflow-x-auto overscroll-x-contain scroll-smooth pb-2 snap-x snap-proximity sm:auto-cols-[calc((100%_-_1.5rem)/3)] lg:auto-cols-[calc((100%_-_2.25rem)/4)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label={"Cards de " + category.name}
          >
            {items.map((item) => (
              <div key={item.id} className="snap-start [&>article]:h-full">
                <ProductCard
                  product={item}
                  isPreviewActive={activePreviewId === item.id}
                  onPlayPreview={onPlayPreview}
                  onStopPreview={onStopPreview}
                  onOpenPrompts={onOpenPrompts}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isPreviewActive={activePreviewId === item.id}
                onPlayPreview={onPlayPreview}
                onStopPreview={onStopPreview}
                onOpenPrompts={onOpenPrompts}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Steps() {
  const items = [
    [
      "01",
      "Escolha um visual",
      "Navegue pelo catálogo e clique em Play para assistir à prévia animada no próprio card.",
    ],
    [
      "02",
      "Copie e personalize",
      "Clique em COPIE E COLE para abrir os prompts de imagem e animação e adaptar ao seu estilo.",
    ],
    [
      "03",
      "Gere para o telão",
      "Siga o passo a passo na página Tutoriais para gerar sua imagem e animar em loop para o palco.",
    ],
  ];

  return (
    <section
      id="como-funciona"
      className="border-b border-white/[.06] px-4 py-12 sm:px-6"
    >
      <div className="mx-auto max-w-[1220px]">
        <p className="font-tektur text-[.58rem] font-black uppercase tracking-[.28em] text-[#35C8FF]">
          Passo a passo
        </p>
        <h2 className="font-versa mt-3 text-2xl font-black uppercase sm:text-4xl">
          Como funciona
        </h2>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {items.map(([number, title, text]) => (
            <article
              key={number}
              className="border border-white/[.08] bg-[#0D0F12] p-5"
            >
              <span className="font-tektur inline-grid h-8 min-w-8 place-items-center bg-[#35C8FF] px-2 text-[.6rem] font-black text-[#05070A]">
                {number}
              </span>
              <h3 className="font-tektur mt-5 text-sm font-black uppercase">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/45">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="suporte" className="bg-[#06080A] px-4 pb-12 pt-12 sm:px-6">
      <div className="mx-auto max-w-[1220px] text-center">
        <div className="inline-flex">
          <Brand />
        </div>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-6 text-white/48">
          A biblioteca de visuais 3D e prompts prontos para artistas e produtores que querem transformar qualquer telão em presença de palco.
        </p>
        <nav className="font-tektur mt-7 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[.6rem] font-black uppercase tracking-[.12em] text-white/62">
          <Link href="/tutoriais">Tutoriais</Link>
          <Link href="/#como-funciona">Como funciona</Link>
          <Link href="/suporte">Suporte</Link>
          <Link href="/entrar">Minha conta</Link>
        </nav>
        <div className="font-tektur mt-12 flex flex-col gap-3 border-t border-white/[.08] pt-5 text-[.52rem] font-bold uppercase tracking-[.1em] text-white/28 sm:flex-row sm:justify-between">
          <span>2026 Vibe Motion. Todos os direitos reservados.</span>
          <span>Conteúdo digital para grandes palcos.</span>
        </div>
      </div>
    </footer>
  );
}

export function CatalogPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const search = query.trim().toLocaleLowerCase("pt-BR");

  const filtered = useMemo(() => {
    const sourceProducts =
      active === "recent"
        ? recentProducts
        : active === "all"
          ? [...recentProducts, ...products]
          : products;

    return sourceProducts.filter((product) => {
      if (active !== "recent" && active !== "all" && product.categoryId !== active) {
        return false;
      }
      const categoryName =
        product.categoryId === "recent"
          ? recentCategory.name
          : categories.find((item) => item.id === product.categoryId)?.name ?? "";
      return (
        !search ||
        `${product.title} ${categoryName}`
          .toLocaleLowerCase("pt-BR")
          .includes(search)
      );
    });
  }, [active, search]);

  const shownCategories =
    active === "recent"
      ? [recentCategory]
      : active === "all"
        ? [recentCategory, ...orderedCategories]
        : categories.filter((item) => item.id === active);

  const focusedCategory =
    active === "recent"
      ? recentCategory
      : categories.find((item) => item.id === active);

  function showAll() {
    setQuery("");
    setActive("all");
    setActivePreviewId(null);
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function chooseCategory(value: string) {
    setQuery("");
    setActive(value);
    setActivePreviewId(null);
    window.history.replaceState(null, "", "#animacoes-diferentes");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07090C] text-white">
      <Header showAll={showAll} />
      <main>
        {focusedCategory ? (
          <CategoryFocus
            category={focusedCategory}
            count={filtered.length}
            showAll={showAll}
          />
        ) : (
          <Hero query={query} change={setQuery} />
        )}
        <div id="animacoes-diferentes">
          <Filters active={active} choose={chooseCategory} />
        </div>
        <div id="catalogo">
          {filtered.length ? (
            shownCategories.map((category) => (
              <Category
                key={category.id}
                category={category}
                items={filtered.filter((item) => item.categoryId === category.id)}
                showHeading={active === "all"}
                activePreviewId={activePreviewId}
                onPlayPreview={setActivePreviewId}
                onStopPreview={() => setActivePreviewId(null)}
                onOpenPrompts={setSelectedProduct}
              />
            ))
          ) : (
            <div className="grid min-h-72 place-items-center border-b border-white/[.06] text-center">
              <div>
                <Search className="mx-auto h-7 w-7 text-[#35C8FF]" />
                <p className="font-tektur mt-4 text-sm font-black uppercase">
                  Nenhum visual encontrado
                </p>
                <button
                  onClick={showAll}
                  className="font-tektur mt-4 text-[.6rem] font-black uppercase text-[#35C8FF]"
                >
                  Limpar filtros
                </button>
              </div>
            </div>
          )}
        </div>
        <Steps />
      </main>
      <Footer />
      <PromptModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
