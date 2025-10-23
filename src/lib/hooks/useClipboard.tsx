"use client";
import React from 'react';
import { useState, useEffect } from 'react';
export function useClipboard(timeout: number = 2000): [boolean, (text: string) => Promise<boolean>] {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const copy = async (text: string) => {
    if (!navigator?.clipboard) {
      console.warn("Clipboard API not available");
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      return true;
    } catch (error) {
      console.error("Failed to copy text: ", error);
      setIsCopied(false);
      return false;
    }
  };

  useEffect(() => {
    if (!isCopied) return;

    const timer = setTimeout(() => {
      setIsCopied(false);
    }, timeout);

    return () => clearTimeout(timer);
  }, [isCopied, timeout]);

  return [isCopied, copy];
}