"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Copy,
  LogOut,
  PencilLine,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { usePrompts, type SavedPromptEntry } from "@/components/prompt-provider";
import { PromptModal } from "@/components/prompt-modal";
import { getCategoryById, getProductById, type Product } from "@/lib/catalog-data";
import { copyTextToClipboard } from "@/lib/clipboard";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function SavedPromptCard({
  entry,
  onEdit,
  onReset,
}: {
  entry: SavedPromptEntry;
  onEdit: (product: Product) => void;
  onReset: (productId: string) => void;
}) {
  const [copied, setCopied] = useState<"image" | "animation" | null>(null);
  const category = getCategoryById(entry.categoryId);
  const product = getProductById(entry.productId);

  async function handleCopy(target: "image" | "animation", text: string) {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(target);
      window.setTimeout(() => {
        setCopied((current) => (current === target ? null : current));
      }, 2000);
    }
  }

  return (
    <article className="hover-border-card rounded-[10px] border border-cyan-100/10 bg-[#1B1D20] p-5 transition">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cyan-100/10 pb-4">
        <div className="flex items-center gap-3">
          <Image
            src={entry.thumbnail}
            alt={entry.title}
            width={112}
            height={63}
            className="aspect-video w-24 rounded-[6px] object-cover"
          />
          <div>
            <h3 className="text-sm font-black uppercase text-white">
              {entry.title}
            </h3>
            <p className="mt-1 text-xs text-cyan-50/45">
              {category?.name ?? "Catálogo"} · Atualizado em {formatDate(entry.updatedAt)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div className="rounded-[8px] bg-[#101214] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-tektur text-[.56rem] font-black uppercase tracking-[.14em] text-[#35C8FF]">
              Prompt de imagem
            </span>
            <button
              type="button"
              onClick={() => handleCopy("image", entry.imagePrompt)}
              className="font-tektur inline-flex items-center gap-1 text-[.55rem] font-black uppercase text-white/70 transition hover:text-[#35C8FF]"
            >
              {copied === "image" ? (
                <>
                  <Check className="h-3 w-3 text-[#35C8FF]" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copiar
                </>
              )}
            </button>
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-cyan-50/65">
            {entry.imagePrompt}
          </p>
        </div>

        <div className="rounded-[8px] bg-[#101214] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-tektur text-[.56rem] font-black uppercase tracking-[.14em] text-[#35C8FF]">
              Prompt de animação
            </span>
            <button
              type="button"
              onClick={() => handleCopy("animation", entry.animationPrompt)}
              className="font-tektur inline-flex items-center gap-1 text-[.55rem] font-black uppercase text-white/70 transition hover:text-[#35C8FF]"
            >
              {copied === "animation" ? (
                <>
                  <Check className="h-3 w-3 text-[#35C8FF]" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copiar
                </>
              )}
            </button>
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-cyan-50/65">
            {entry.animationPrompt}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {product ? (
          <button
            type="button"
            onClick={() => onEdit(product)}
            className="font-tektur inline-flex min-h-10 items-center justify-center gap-2 bg-[#35C8FF] px-4 text-[.58rem] font-black uppercase tracking-[.1em] text-[#05070A] transition hover:bg-white"
          >
            <PencilLine className="h-3.5 w-3.5" />
            Editar prompt
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => onReset(entry.productId)}
          className="font-tektur inline-flex min-h-10 items-center justify-center gap-2 border border-cyan-100/14 px-4 text-[.58rem] font-black uppercase tracking-[.1em] text-cyan-50/70 transition hover:border-[#35C8FF]/55 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restaurar padrão
        </button>
      </div>
    </article>
  );
}

export default function PerfilPage() {
  const router = useRouter();
  const { user, hydrated, displayName, logout } = useAuth();
  const { savedPrompts, resetPrompts } = usePrompts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (hydrated && !user) {
      router.replace("/entrar?returnTo=/perfil");
    }
  }, [hydrated, router, user]);

  if (!hydrated || !user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#05070A] px-4 text-white">
        <p className="font-mono text-sm uppercase tracking-[0.18em] text-[#35C8FF]">
          Carregando perfil...
        </p>
      </main>
    );
  }

  const initial = (displayName || user.email).charAt(0).toUpperCase();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#05070A] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-cyan-50/55 transition hover:text-[#35C8FF]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Voltar ao catálogo
        </Link>

        <section className="mt-8 rounded-[10px] border border-cyan-100/10 bg-[#1B1D20] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="grid h-20 w-20 place-items-center rounded-full border border-[#35C8FF]/40 bg-[#087EFF]/18 text-3xl font-black text-[#35C8FF] shadow-[0_0_30px_rgba(8,126,255,.18)]">
                {initial}
              </div>
              <div>
                <h1 className="display-font text-4xl font-black uppercase leading-none text-white">
                  Meu Perfil
                </h1>
                <p className="mt-3 text-sm text-cyan-50/62">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border border-cyan-100/14 px-5 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:border-[#35C8FF]/55 hover:text-[#35C8FF]"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Sair
            </button>
          </div>

          <div className="my-8 h-px bg-cyan-100/10" />

          <h2 className="text-xl font-black uppercase tracking-[0.08em]">
            Meus Prompts Personalizados
          </h2>

          {savedPrompts.length === 0 ? (
            <div className="mt-7 grid min-h-64 place-items-center rounded-[10px] border border-cyan-100/10 bg-[#101214] p-8 text-center">
              <div>
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#35C8FF]/35 bg-[#087EFF]/16 text-[#35C8FF]">
                  <Sparkles aria-hidden="true" className="h-8 w-8" />
                </div>
                <p className="mt-6 text-lg font-bold text-cyan-50/76">
                  Você ainda não personalizou nenhum prompt.
                </p>
                <p className="mt-2 text-sm text-cyan-50/45">
                  Abra qualquer card com COPIE E COLE e edite o texto para salvá-lo aqui.
                </p>
                <Link
                  href="/"
                  className="shine-button mt-7 min-h-12 px-6 text-xs uppercase tracking-[0.14em]"
                >
                  Explorar catálogo
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-7 grid gap-5 lg:grid-cols-2">
              {savedPrompts.map((entry) => (
                <SavedPromptCard
                  key={entry.productId}
                  entry={entry}
                  onEdit={setEditingProduct}
                  onReset={resetPrompts}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <PromptModal
        product={editingProduct}
        onClose={() => setEditingProduct(null)}
      />
    </main>
  );
}
