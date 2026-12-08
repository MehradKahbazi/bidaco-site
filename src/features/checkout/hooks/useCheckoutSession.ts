"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  createInitialCheckoutSession,
  restoreCheckoutSession,
} from "@/features/checkout/types/checkout-session.types";

import type { CheckoutSession } from "@/features/checkout/types/checkout-session.types";

/**
 * Session storage key used to persist checkout progress.
 */
const CHECKOUT_SESSION_KEY = "bidaco:checkout:v1";

/**
 * Manages checkout session state and browser session persistence.
 *
 * @returns Session state, its synchronized reference, and session actions.
 */
export function useCheckoutSession() {
  const [session, setSession] = useState<CheckoutSession>(
    createInitialCheckoutSession,
  );

  const [isRestoring, setIsRestoring] = useState(true);

  const sessionRef = useRef<CheckoutSession>(session);

  /**
   * Updates in-memory session state and persists it to session storage.
   *
   * @param nextSession - The next checkout session.
   */
  const commitSession = useCallback((nextSession: CheckoutSession) => {
    sessionRef.current = nextSession;
    setSession(nextSession);

    try {
      window.sessionStorage.setItem(
        CHECKOUT_SESSION_KEY,
        JSON.stringify(nextSession),
      );
    } catch {
      // Keep the in-memory session when storage is unavailable.
    }
  }, []);

  /**
   * Restores a previously persisted checkout session after mounting.
   */
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const storedSession =
          window.sessionStorage.getItem(CHECKOUT_SESSION_KEY);

        if (!storedSession) {
          return;
        }

        const parsedSession: unknown = JSON.parse(storedSession);
        const restoredSession = restoreCheckoutSession(parsedSession);

        if (!restoredSession) {
          window.sessionStorage.removeItem(CHECKOUT_SESSION_KEY);
          return;
        }

        sessionRef.current = restoredSession;
        setSession(restoredSession);

        // Persist the normalized session, including its purchase mode.
        window.sessionStorage.setItem(
          CHECKOUT_SESSION_KEY,
          JSON.stringify(restoredSession),
        );
      } catch {
        try {
          window.sessionStorage.removeItem(CHECKOUT_SESSION_KEY);
        } catch {
          // Storage may be unavailable.
        }
      } finally {
        setIsRestoring(false);
      }
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  /**
   * Clears persisted checkout progress and restores the initial session.
   */
  const resetSession = useCallback(() => {
    try {
      window.sessionStorage.removeItem(CHECKOUT_SESSION_KEY);
    } catch {
      // Storage may be unavailable.
    }

    const initialSession = createInitialCheckoutSession();

    sessionRef.current = initialSession;
    setSession(initialSession);
  }, []);

  return {
    session,
    sessionRef,
    isRestoring,
    commitSession,
    resetSession,
  };
}
