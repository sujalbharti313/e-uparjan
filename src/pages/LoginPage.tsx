// ============================================================
// e-Uparjan Sprint 1 — Farmer Login Page
// ============================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LogIn, HelpCircle, Eye, EyeOff, Wheat } from 'lucide-react';
import { Input }      from '@/components/ui/Input';
import { Button }     from '@/components/ui/Button';
import { Card }       from '@/components/ui/Card';
import { Alert }      from '@/components/ui/Alert';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { useCaptcha } from '@/components/ui/CaptchaInput';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

// ─── Schema ───────────────────────────────────────────────────

const loginSchema = z.object({
  registrationNumber: z
    .string()
    .min(1, 'Registration number is required.')
    .regex(/^[A-Za-z0-9-]+$/, 'Enter a valid registration number.'),
  password: z
    .string()
    .min(1, 'Password / OTP is required.')
    .min(4, 'Password must be at least 4 characters.'),
  captcha: z
    .string()
    .min(1, 'Captcha is required.')
    .regex(/^[A-Z0-9]{6}$/, 'Enter the 6-character captcha as shown.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// ─── Component ────────────────────────────────────────────────

export const LoginPage: React.FC = () => {
  const navigate       = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError,   setLoginError]   = useState('');
  const [isLoading,    setIsLoading]    = useState(false);
  const { captchaText, refresh: refreshCaptcha, validate: validateCaptcha } = useCaptcha();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormValues) => {
    setLoginError('');
    if (!validateCaptcha(data.captcha)) {
      setLoginError('Captcha does not match. Please try again.');
      refreshCaptcha();
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    // Sprint 4: redirect to farmer dashboard (mock login — no real auth)
    navigate('/farmer/dashboard');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Banner */}
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb items={[{ label: 'Farmer Login' }]} className="text-gov-blue-200 mb-2" />
          <h1 className="text-2xl font-bold">Farmer Login</h1>
          <p className="text-gov-blue-200 text-sm mt-1">
            {PORTAL_NAME} — {GOVERNMENT_NAME}
          </p>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-md mx-auto">
          <Card padding="lg" className="border-t-4 border-t-gov-blue-700">

            {/* Card header */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 bg-gov-blue-700 rounded-full flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                <Wheat size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gov-blue-900">Kisan Login</h2>
                <p className="text-xs text-gov-gray-500">Enter your credentials to continue</p>
              </div>
            </div>

            {loginError && (
              <Alert variant="warning" className="mb-4">{loginError}</Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Farmer login form">
              <div className="space-y-4">
                <Input
                  label="Registration Number"
                  placeholder="e.g. EU-2024-XXXXXXXX"
                  required
                  error={errors.registrationNumber?.message}
                  autoComplete="username"
                  {...register('registrationNumber')}
                />

                <div className="relative">
                  <Input
                    label="Password / OTP"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password or OTP"
                    required
                    error={errors.password?.message}
                    autoComplete="current-password"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-8 text-gov-gray-400 hover:text-gov-gray-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Captcha */}
                <div>
                  <label className="text-sm font-medium text-gov-gray-700 block mb-1">
                    Captcha Verification <span className="text-red-600">*</span>
                  </label>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="flex-1 bg-gov-gray-100 border border-gov-gray-300 rounded px-4 py-2 text-center font-mono text-lg font-bold tracking-[0.3em] select-none text-gov-gray-700"
                      role="img"
                      aria-label={`Captcha: ${captchaText.split('').join(' ')}`}
                      style={{ background: 'repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6 2px,#e5e7eb 2px,#e5e7eb 4px)' }}
                    >
                      {captchaText}
                    </div>
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      className="p-2 border border-gov-gray-300 rounded text-gov-gray-500 hover:text-gov-blue-600 hover:border-gov-blue-400 transition-colors"
                      aria-label="Refresh captcha"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
                    </button>
                  </div>
                  <Input
                    label=""
                    placeholder="Type the captcha above"
                    maxLength={6}
                    className="uppercase tracking-widest"
                    error={errors.captcha?.message}
                    autoComplete="off"
                    aria-label="Enter captcha characters"
                    {...register('captcha')}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  size="lg"
                  loading={isLoading}
                  icon={<LogIn size={18} />}
                >
                  Login
                </Button>

                <div className="flex items-center justify-between text-sm">
                  <Link
                    to="/forgot-password"
                    className="text-gov-blue-600 hover:underline flex items-center gap-1"
                  >
                    <HelpCircle size={14} aria-hidden="true" />
                    Forgot Password / OTP?
                  </Link>
                  <Link to="/register" className="text-gov-green-600 hover:underline font-medium">
                    New Registration
                  </Link>
                </div>
              </div>
            </form>
          </Card>

          <div className="mt-4 text-center text-xs text-gov-gray-500">
            For login issues, call Kisan Helpline:{' '}
            <a href="tel:18001801551" className="text-gov-blue-600 hover:underline font-medium">
              1800-180-1551
            </a>{' '}
            (Toll Free, Mon–Sat, 9 AM – 6 PM)
          </div>
        </div>
      </div>
    </motion.div>
  );
};
