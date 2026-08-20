// ============================================================
// e-Uparjan Sprint 1 — useFormPersistence Hook
// Persists form values to sessionStorage so the wizard
// survives a browser refresh within the same tab session.
// ============================================================

import { useEffect } from 'react';
import type { UseFormReturn, FieldValues } from 'react-hook-form';

/**
 * Persists react-hook-form values to sessionStorage.
 *
 * @param form      - The react-hook-form instance
 * @param storageKey - Unique key for sessionStorage
 *
 * Usage:
 *   const form = useForm<PersonalDetailsFormValues>({ ... });
 *   useFormPersistence(form, 'euparjan_step1');
 */
export const useFormPersistence = <T extends FieldValues>(
  form:       UseFormReturn<T>,
  storageKey: string
): void => {
  const { watch, reset } = form;

  // Restore persisted values on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as T;
        reset(parsed, { keepDefaultValues: false });
      }
    } catch {
      // Silently ignore parse errors
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Save values on every change
  useEffect(() => {
    const subscription = watch((values) => {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(values));
      } catch {
        // Storage quota exceeded — ignore
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, storageKey]);
};
