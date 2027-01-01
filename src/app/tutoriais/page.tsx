"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CircleHelp,
  CircleUserRound,
  Copy,
  Film,
  Image as ImageIcon,
  LogOut,
  Menu,
  Sparkles,
  Tv,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { copyTextToClipboard } from "@/lib/clipboard";

const nav = [
  ["Início", "/"],
  ["Tutoriais", "/tutoriais"],
  ["Suporte", "/suporte"],
];

const imageSteps = [
  [
    "01",
    "Escolha uma referência no catálogo",
    "Navegue pelas categorias, aperte Play para ver a prévia animada e clique em COPIE E COLE no modelo que combina com a música ou momento do show.",
  ],
  [
    "02",
    "Personalize o prompt de imagem",
    "No campo Prompt de geração de imagem, troque cores, cenário, horário do dia ou elementos centrais (ex.: palco, carro, chapéu, neon) para deixar o visual com a cara do artista.",
  ],
  [
    "03",
    "Defina a proporção do telão",
    "Mantenha a proporção widescreen 16:9 para a maioria dos painéis de LED ou ajuste no final do prompt para telas ultrawide (21:9) ou verticais (9:16).",
  ],
  [
    "04",
    "Gere e revise o contraste",
    "Prefira imagens com fundo escuro ou iluminação direcionada para que o artista se destaque na frente do telão sem ofuscar o palco.",
  ],
];

const videoSteps = [
  [
    "01",
    "Envie sua imagem para o gerador de vídeo",
    "Use a imagem que você gerou como quadro inicial em sua ferramenta de imagem-para-vídeo preferida (compatível com prompts de movimento).",
  ],
  [
    "02",
    "Cole o prompt de animação",
    "Copie o texto do campo Prompt de animação no card escolhido. Ele já inclui instruções de movimento suave, luzes de palco e profundidade 3D.",
  ],
  [
    "03",
    "Priorize loop contínuo",
    "Escolha durações entre 5 e 10 segundos e movimentos lentos (aproximação suave, luzes pulsando, fumaça ou partículas). Evite cortes rápidos para não cansar a plateia.",
  ],
  [
    "04",
    "Exporte e organize por música",
    "Exporte na maior resolução suportada (Full HD ou 4K) em MP4 e renomeie os arquivos por música ou bloco do show para facilitar na controladora ou software de telão.",
  ],
];

const modifiers = [
  {
    id: "loop",
    label: "Loop infinito de palco",
    text: "movimento contínuo em loop infinito sem cortes bruscos, transição suave entre o final e o início",
  },
  {
    id: "led",
    label: "Proporção LED 16:9",
    text: "formato widescreen 16:9, enquadramento amplo otimizado para painel de LED de grande porte",
  },
  {
    id: "neon",
    label: "Iluminação neon ciano",
    text: "iluminação volumétrica em ciano e azul elétrico com reflexos metálicos e alto contraste sobre fundo escuro",
  },
  {
    id: "camera",
    label: "Movimento lento de câmera",
    text: "dolly-in cinematográfico bem lento, câmera estabilizada com leve paralaxe de profundidade 3D",
  },
  {
    id: "clean",
    label: "Sem texto indesejado",
    text: "composição limpa, sem marcas d'água, sem letras deformadas e com área central livre para o palco",
  },
  {
    id: "atmosphere",
    label: "Fumaça e feixes de luz",
    text: "fumaça atmosférica realista atravessada por feixes de luz de show e partículas brilhantes sutis",
  },
];

const faqItems = [
  [
    "Qual proporção usar para telão de LED?",
    "A maioria dos painéis usa 16:9 (1920x1080 ou 3840x2160). Se o seu telão for mais largo, adicione a proporção real no final do prompt de imagem antes de gerar.",
  ],
  [
    "Por que o vídeo deve ter movimento lento?",
    "No palco ao vivo, movimentos muito rápidos competem com a iluminação e com o artista. Loops suaves de 6 a 8 segundos funcionam melhor durante toda a música.",
  ],
  [
    "Posso editar os prompts dos cards do catálogo?",
    "Sim. Ao clicar em COPIE E COLE, os campos de imagem e animação podem ser editados livremente e ficam salvos automaticamente no seu navegador (e listados no seu perfil).",
  ],
  [
    "Como deixar o logo ou nome da banda legível?",
    "Peça uma área central mais escura e limpa no prompt de imagem e aplique a logo ou letreiro por cima no seu editor ou software de telão para manter nitidez total.",
  ],
];

function Brand() {
  return (
    <Link href="/" aria-label="Vibe Motion">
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

export default function TutoriaisPage() {
  const [open, setOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { user, displayName, logout } = useAuth();

  async function exit() {
    await logout();
    window.location.href = "/";
  }

  async function handleCopyModifier(id: string, text: string) {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07090C] text-white">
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
                className={
                  "font-tektur flex h-full items-center border-b-2 px-4 text-[.68rem] font-black uppercase tracking-[.1em] transition " +
                  (index === 1
                    ? "border-[#35C8FF] text-[#35C8FF]"
                    : "border-transparent text-white/55 hover:text-white")
                }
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
                className="font-tektur inline-flex h-10 items-center gap-2 rounded-full border border-white/14 px-4 text-[.65rem] font-black uppercase text-white transition hover:border-[#35C8FF]/50 hover:text-[#35C8FF]"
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
                  onClick={() => setOpen(false)}
                  className={
                    "font-tektur flex h-14 items-center border-b border-l-2 border-white/[.08] pl-4 text-sm font-black uppercase tracking-[.1em] transition " +
                    (index === 1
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
                    className="font-tektur flex h-12 items-center justify-center gap-2 rounded-full border border-white/14 text-xs font-black uppercase"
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
                    className="font-tektur flex h-12 items-center justify-center gap-2 rounded-full border border-white/14 text-xs font-black uppercase"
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

      <main>
        <section className="catalog-hero-grid relative overflow-hidden border-b border-white/[.07] px-4 py-14 sm:px-6 sm:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_15%,rgba(53,200,255,.18),transparent_42%)]" />
          <div className="relative mx-auto max-w-[1220px]">
            <Link
              href="/"
              className="font-tektur inline-flex items-center gap-2 text-[.58rem] font-bold uppercase tracking-[.14em] text-white/48 transition hover:text-[#35C8FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar ao catálogo
            </Link>
            <p className="font-tektur mt-6 text-[.6rem] font-black uppercase tracking-[.34em] text-[#35C8FF]">
              Guia prático Vibe Motion
            </p>
            <h1 className="font-versa mt-4 max-w-4xl text-4xl font-black uppercase leading-[.92] sm:text-6xl">
              Tutoriais de <span className="text-[#35C8FF]">telão</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/52 sm:text-lg">
              Aprenda a usar os prompts de cada card para gerar imagens personalizadas e transformá-las em vídeos animados prontos para shows e palcos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#gerar-imagens"
                className="font-tektur inline-flex min-h-11 items-center gap-2 bg-[#35C8FF] px-6 text-[.62rem] font-black uppercase tracking-[.1em] text-[#05070A] transition hover:bg-white"
              >
                <ImageIcon className="h-4 w-4" />
                Gerar imagens
              </a>
              <a
                href="#animar-videos"
                className="font-tektur inline-flex min-h-11 items-center gap-2 border border-white/14 px-6 text-[.62rem] font-black uppercase tracking-[.1em] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF]"
              >
                <Film className="h-4 w-4" />
                Transformar em vídeo
              </a>
            </div>
          </div>
        </section>

        <section
          id="gerar-imagens"
          className="scroll-mt-24 border-b border-white/[.07] px-4 py-14 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-[1220px]">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#35C8FF]/35 bg-[#35C8FF]/10 text-[#35C8FF]">
                <ImageIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-tektur text-[.56rem] font-black uppercase tracking-[.26em] text-[#35C8FF]">
                  Etapa 1
                </p>
                <h2 className="font-versa mt-2 text-2xl font-black uppercase sm:text-4xl">
                  Como gerar imagens personalizadas
                </h2>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {imageSteps.map(([number, title, text]) => (
                <article
                  key={number}
                  className="border border-white/[.08] bg-[#0D0F12] p-5"
                >
                  <span className="font-tektur inline-grid h-8 min-w-8 place-items-center bg-[#35C8FF] px-2 text-[.6rem] font-black text-[#05070A]">
                    {number}
                  </span>
                  <h3 className="font-tektur mt-5 text-sm font-black uppercase text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/48">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="animar-videos"
          className="scroll-mt-24 border-b border-white/[.07] bg-[#090B0E] px-4 py-14 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-[1220px]">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#35C8FF]/35 bg-[#35C8FF]/10 text-[#35C8FF]">
                <Tv className="h-5 w-5" />
              </span>
              <div>
                <p className="font-tektur text-[.56rem] font-black uppercase tracking-[.26em] text-[#35C8FF]">
                  Etapa 2
                </p>
                <h2 className="font-versa mt-2 text-2xl font-black uppercase sm:text-4xl">
                  Transformar imagens em vídeos para telão
                </h2>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {videoSteps.map(([number, title, text]) => (
                <article
                  key={number}
                  className="border border-white/[.08] bg-[#0D0F12] p-5"
                >
                  <span className="font-tektur inline-grid h-8 min-w-8 place-items-center bg-[#35C8FF] px-2 text-[.6rem] font-black text-[#05070A]">
                    {number}
                  </span>
                  <h3 className="font-tektur mt-5 text-sm font-black uppercase text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/48">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/[.07] px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-[1220px]">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#35C8FF]/35 bg-[#35C8FF]/10 text-[#35C8FF]">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-tektur text-[.56rem] font-black uppercase tracking-[.26em] text-[#35C8FF]">
                  Copie e cole
                </p>
                <h2 className="font-versa mt-2 text-2xl font-black uppercase sm:text-4xl">
                  Atalhos rápidos de prompt
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/48">
                  Clique para copiar frases extras e colar no final dos seus prompts para melhorar o resultado no telão.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modifiers.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between gap-4 border border-white/[.08] bg-[#0D0F12] p-5 transition hover:border-[#35C8FF]/45"
                  >
                    <div>
                      <h3 className="font-tektur text-xs font-black uppercase tracking-[.08em] text-[#35C8FF]">
                        {item.label}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-white/65">
                        {item.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyModifier(item.id, item.text)}
                      className={`font-tektur inline-flex h-9 w-full items-center justify-center gap-2 text-[.56rem] font-black uppercase tracking-[.1em] transition ${
                        isCopied
                          ? "border border-[#35C8FF] bg-[#35C8FF]/15 text-[#35C8FF]"
                          : "bg-[#35C8FF] text-[#05070A] hover:bg-white"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copiar trecho
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-[1220px] gap-8 lg:grid-cols-[.72fr_1.28fr]">
            <div>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#35C8FF]/35 text-[#35C8FF]">
                <CircleHelp className="h-5 w-5" />
              </span>
              <p className="font-tektur mt-5 text-[.58rem] font-black uppercase tracking-[.28em] text-[#35C8FF]">
                Respostas rápidas
              </p>
              <h2 className="font-versa mt-3 text-3xl font-black uppercase sm:text-5xl">
                Dúvidas comuns
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
                Ajustes essenciais para tirar o melhor visual no seu painel de LED.
              </p>
              <Link
                href="/"
                className="font-tektur mt-7 inline-flex min-h-11 items-center gap-2 bg-[#35C8FF] px-6 text-[.62rem] font-black uppercase tracking-[.1em] text-[#05070A] transition hover:bg-white"
              >
                Explorar catálogo
              </Link>
            </div>
            <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
              {faqItems.map(([question, answer], index) => (
                <details key={question} className="group py-1">
                  <summary className="font-tektur flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-sm font-black uppercase">
                    <span className="flex items-center gap-4">
                      <span className="text-[.55rem] text-[#35C8FF]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {question}
                    </span>
                    <span className="text-xl font-light text-[#35C8FF] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pl-10 text-sm leading-7 text-white/48">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[.07] bg-[#06080A] px-4 py-9 sm:px-6">
        <div className="font-tektur mx-auto flex max-w-[1220px] flex-col gap-3 text-[.52rem] font-bold uppercase tracking-[.1em] text-white/28 sm:flex-row sm:justify-between">
          <span>© 2026 Vibe Motion. Todos os direitos reservados.</span>
          <span>Prompts e visuais para grandes palcos.</span>
        </div>
      </footer>
    </div>
  );
}
