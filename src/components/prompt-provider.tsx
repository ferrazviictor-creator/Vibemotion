"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/lib/catalog-data";

export type SavedPromptEntry = {
  productId: string;
  productCode: string;
  title: string;
  categoryId: string;
  thumbnail: string;
  imagePrompt: string;
  animationPrompt: string;
  updatedAt: string;
};

type PromptPair = {
  imagePrompt: string;
  animationPrompt: string;
};

type PromptContextValue = {
  savedPrompts: SavedPromptEntry[];
  getPrompts: (product: Product) => PromptPair & { isCustomized: boolean };
  savePrompts: (product: Product, prompts: PromptPair) => void;
  resetPrompts: (productId: string) => void;
};

const PromptContext = createContext<PromptContextValue | null>(null);
const storageKey = "vibe-motion-custom-prompts";

function readStoredPrompts(): Record<string, SavedPromptEntry> {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, SavedPromptEntry>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStoredPrompts(entries: Record<string, SavedPromptEntry>) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function PromptProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<Record<string, SavedPromptEntry>>({});

  useEffect(() => {
    queueMicrotask(() => {
      setEntries(readStoredPrompts());
    });
  }, []);

  const getPrompts = useCallback(
    (product: Product) => {
      const saved = entries[product.id];
      if (!saved) {
        return {
          imagePrompt: product.imagePrompt,
          animationPrompt: product.animationPrompt,
          isCustomized: false,
        };
      }

      return {
        imagePrompt: saved.imagePrompt,
        animationPrompt: saved.animationPrompt,
        isCustomized:
          saved.imagePrompt !== product.imagePrompt ||
          saved.animationPrompt !== product.animationPrompt,
      };
    },
    [entries],
  );

  const savePrompts = useCallback((product: Product, prompts: PromptPair) => {
    setEntries((current) => {
      const isDefault =
        prompts.imagePrompt === product.imagePrompt &&
        prompts.animationPrompt === product.animationPrompt;

      const next = { ...current };

      if (isDefault) {
        delete next[product.id];
      } else {
        next[product.id] = {
          productId: product.id,
          productCode: product.code,
          title: product.title,
          categoryId: product.categoryId,
          thumbnail: product.thumbnail,
          imagePrompt: prompts.imagePrompt,
          animationPrompt: prompts.animationPrompt,
          updatedAt: new Date().toISOString(),
        };
      }

      writeStoredPrompts(next);
      return next;
    });
  }, []);

  const resetPrompts = useCallback((productId: string) => {
    setEntries((current) => {
      if (!current[productId]) return current;
      const next = { ...current };
      delete next[productId];
      writeStoredPrompts(next);
      return next;
    });
  }, []);

  const savedPrompts = useMemo(
    () =>
      Object.values(entries).sort(
        (left, right) =>
          new Date(right.updatedAt).getTime() -
          new Date(left.updatedAt).getTime(),
      ),
    [entries],
  );

  const value = useMemo<PromptContextValue>(
    () => ({
      savedPrompts,
      getPrompts,
      savePrompts,
      resetPrompts,
    }),
    [getPrompts, resetPrompts, savePrompts, savedPrompts],
  );

  return (
    <PromptContext.Provider value={value}>{children}</PromptContext.Provider>
  );
}

export function usePrompts() {
  const context = useContext(PromptContext);

  if (!context) {
    throw new Error("usePrompts must be used inside PromptProvider");
  }

  return context;
}
