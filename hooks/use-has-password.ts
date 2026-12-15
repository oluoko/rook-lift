"use client";

import { useEffect, useState } from "react";

export function useHasPassword() {
  const [hasPassword, setHasPassword] = useState<boolean | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/auth/password")
      .then((response) => response.json())
      .then((data) => live && setHasPassword(Boolean(data.has_password)))
      .catch(() => live && setHasPassword(true));
    return () => {
      live = false;
    };
  }, []);

  return { hasPassword, setHasPassword };
}
