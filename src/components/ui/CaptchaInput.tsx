// ============================================================
// e-Uparjan Sprint 1 — CaptchaInput Component
// Reusable mock-captcha used on all login pages
// ============================================================

import React, { useState, useCallback, forwardRef } from 'react';
import { RefreshCw } from 'lucide-react';
import { Input } from './Input';
import { cn } from '@/utils/helpers';

interface CaptchaInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  error?:    string;
  onChange?: (value: string) => void;
}

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const makeCaptcha = () =>
  Array.from({ length: 6 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('');

/**
 * Renders the striped captcha image + refresh button + text input.
 * Exposes `getCaptchaText()` via a ref so parent can validate.
 *
 * Usage (uncontrolled via react-hook-form):
 *   const captchaRef = useRef<CaptchaHandle>(null);
 *   ...register('captcha')  + <CaptchaInput ref={captchaRef} {...register('captcha')} />
 *   // validate: data.captcha !== captchaRef.current?.getText()
 */

export interface CaptchaHandle {
  getText:   () => string;
  refresh:   () => void;
}

export const CaptchaInput = forwardRef<HTMLInputElement, CaptchaInputProps>(
  ({ error, onChange, className, ...props }, ref) => {
    const [captchaText, setCaptchaText] = useState(makeCaptcha);

    const refresh = useCallback(() => {
      setCaptchaText(makeCaptcha());
    }, []);

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gov-gray-700 block">
          Captcha Verification <span className="text-red-600" aria-label="required">*</span>
        </label>

        {/* Captcha display row */}
        <div className="flex items-center gap-3">
          <div
            role="img"
            aria-label={`Captcha code: ${captchaText.split('').join(' ')}`}
            className={cn(
              'flex-1 rounded border border-gov-gray-300 px-4 py-2',
              'font-mono text-lg font-bold tracking-[0.35em] text-center select-none',
              'text-gov-gray-800'
            )}
            style={{
              background:
                'repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6 2px,#e5e7eb 2px,#e5e7eb 4px)',
            }}
          >
            {captchaText}
          </div>

          <button
            type="button"
            onClick={refresh}
            className={cn(
              'flex-shrink-0 p-2 rounded border border-gov-gray-300',
              'text-gov-gray-500 hover:text-gov-blue-600 hover:border-gov-blue-400',
              'transition-colors focus-visible:outline-2 focus-visible:outline-gov-blue-600'
            )}
            aria-label="Refresh captcha"
            title="Get a new captcha"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        {/* Text input — stores captcha in hidden state for parent validation */}
        <input type="hidden" name="__captchaAnswer" value={captchaText} />

        <Input
          ref={ref}
          label=""
          placeholder="Type the characters shown above"
          maxLength={6}
          className={cn('uppercase tracking-widest', className)}
          error={error}
          aria-label="Enter captcha characters"
          autoComplete="off"
          spellCheck={false}
          {...props}
        />

        <p className="text-xs text-gov-gray-400">
          Can't read it?{' '}
          <button
            type="button"
            onClick={refresh}
            className="text-gov-blue-600 hover:underline focus:outline-none"
          >
            Get a new captcha
          </button>
        </p>
      </div>
    );
  }
);

CaptchaInput.displayName = 'CaptchaInput';

// ─── Standalone hook for captcha state management ─────────────

export const useCaptcha = () => {
  const [captchaText, setCaptchaText] = useState(makeCaptcha);

  const refresh = useCallback(() => setCaptchaText(makeCaptcha()), []);

  const validate = useCallback(
    (input: string) => input.trim().toUpperCase() === captchaText,
    [captchaText]
  );

  return { captchaText, refresh, validate };
};
