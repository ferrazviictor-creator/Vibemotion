"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Info,
  Video,
  X,
} from "lucide-react";
import type { Product } from "@/lib/catalog-data";
import { usePrompts } from "@/components/prompt-provider";
import { copyTextToClipboard } from "@/lib/clipboard";

type PromptModalProps = {
  product: Product | null;
  onClose: () => void;
};

type CopiedTarget = "image" | "video" | null;

const externalVideoGeneratorUrl =
  process.env.NEXT_PUBLIC_VIDEO_GENERATOR_URL?.trim() ?? "";

function isValidExternalUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function PromptModal({ product, onClose }: PromptModalProps) {
  const { getPrompts, savePrompts } = usePrompts();
  const [copiedTarget, setCopiedTarget] = useState<CopiedTarget>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, product]);

  useEffect(() => {
    if (!copiedTarget) return;
    const timer = window.setTimeout(() => setCopiedTarget(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedTarget]);

  if (!product) return null;

  const { imagePrompt, animationPrompt } = getPrompts(product);
  const hasExternalUrl = isValidExternalUrl(externalVideoGeneratorUrl);

  async function handleCopy(target: Exclude<CopiedTarget, null>, text: string) {
    setNotice("");
    if (!text.trim()) {
      setNotice("Ainda não há prompt cadastrado neste campo.");
      return;
    }

    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedTarget(target);
    } else {
      setNotice("Não foi possível copiar automaticamente. Selecione o texto e use Ctrl+C.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-[600px] overflow-y-auto rounded-[16px] border border-white/[.1] bg-[#0B0D10] p-5 shadow-[0_32px_100px_rgba(0,0,0,.78)] sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[.08] pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Info
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-[#35C8FF]"
            />
            <h2
              id="prompt-modal-title"
              className="font-tektur truncate text-base font-black uppercase tracking-[.06em] text-white sm:text-lg"
            >
              PROMPT DO PRODUTO
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/60 transition hover:bg-white/[.06] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-[10px] border border-white/[.08] bg-[#101318] px-4 py-3.5">
          <p className="font-tektur text-xs font-bold text-white/85 sm:text-sm">
            Produto:{" "}
            <span className="font-black uppercase text-[#35C8FF]">
              {product.title}
            </span>
          </p>
        </div>

        <div className="mt-5 space-y-5 rounded-[12px] border border-white/[.08] bg-[#0F1216] p-4 sm:p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="prompt-image-field"
                className="font-tektur inline-flex min-w-0 items-center gap-2 text-xs font-black uppercase tracking-[.04em] text-white sm:text-sm"
              >
                <ImageIcon
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#35C8FF]"
                />
                <span className="truncate">COPIE E GERE A IMAGEM</span>
              </label>
              <button
                type="button"
                onClick={() => handleCopy("image", imagePrompt)}
                className="font-tektur inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[7px] bg-[#35C8FF] px-3.5 text-[.62rem] font-black text-[#05070A] transition hover:bg-white"
              >
                {copiedTarget === "image" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="prompt-image-field"
              rows={5}
              value={imagePrompt}
              onChange={(event) =>
                savePrompts(product, {
                  imagePrompt: event.target.value,
                  animationPrompt,
                })
              }
              className="w-full resize-none overflow-y-auto rounded-[8px] border border-white/[.08] bg-[#16191F] p-3.5 font-mono text-xs leading-6 text-white/90 outline-none transition focus:border-[#35C8FF]/60 sm:text-[13px]"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="prompt-video-field"
                className="font-tektur inline-flex min-w-0 items-center gap-2 text-xs font-black uppercase tracking-[.04em] text-white sm:text-sm"
              >
                <Video
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#35C8FF]"
                />
                <span className="truncate">COPIE E GERE O VÍDEO</span>
              </label>
              <button
                type="button"
                onClick={() => handleCopy("video", animationPrompt)}
                className="font-tektur inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[7px] bg-[#35C8FF] px-3.5 text-[.62rem] font-black text-[#05070A] transition hover:bg-white"
              >
                {copiedTarget === "video" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="prompt-video-field"
              rows={5}
              value={animationPrompt}
              onChange={(event) =>
                savePrompts(product, {
                  imagePrompt,
                  animationPrompt: event.target.value,
                })
              }
              className="w-full resize-none overflow-y-auto rounded-[8px] border border-white/[.08] bg-[#16191F] p-3.5 font-mono text-xs leading-6 text-white/90 outline-none transition focus:border-[#35C8FF]/60 sm:text-[13px]"
            />
          </div>
        </div>

        {notice ? (
          <p className="mt-3 text-center text-xs text-[#35C8FF]" role="status">
            {notice}
          </p>
        ) : null}

        <div className="mt-5 border-t border-white/[.08] pt-5">
          {hasExternalUrl ? (
            <a
              href={externalVideoGeneratorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-tektur flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-r from-[#087EFF] to-[#35C8FF] px-4 text-xs font-black uppercase tracking-[.08em] text-[#05070A] transition hover:brightness-110"
            >
              <ExternalLink className="h-4 w-4" />
              <span>IR PARA GERADOR DE VÍDEO EXTERNO</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Configure NEXT_PUBLIC_VIDEO_GENERATOR_URL para ativar o link externo.",
                )
              }
              className="font-tektur flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-r from-[#087EFF] to-[#35C8FF] px-4 text-xs font-black uppercase tracking-[.08em] text-[#05070A] transition hover:brightness-110"
            >
              <ExternalLink className="h-4 w-4" />
              <span>IR PARA GERADOR DE VÍDEO EXTERNO</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
