// ============================================================
// e-Uparjan Sprint 1 — Forgot Password / OTP Page
// ============================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { KeyRound, MessageSquare, ArrowLeft, CheckCircle } from 'lucide-react';
import { Input }      from '@/components/ui/Input';
import { Button }     from '@/components/ui/Button';
import { Card }       from '@/components/ui/Card';
import { Alert }      from '@/components/ui/Alert';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PORTAL_NAME, GOVERNMENT_NAME } from '@/constants';

// ─── Step 1: request OTP ─────────────────────────────────────

const requestSchema = z.object({
  mobile: z
    .string()
    .min(1, 'Mobile number is required.')
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.'),
});

// ─── Step 2: verify OTP + new password ───────────────────────

const resetSchema = z
  .object({
    otp:             z.string().length(6, 'OTP must be exactly 6 digits.').regex(/^\d{6}$/, 'OTP must be numeric.'),
    newPassword:     z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match.',
    path:    ['confirmPassword'],
  });

type RequestValues = z.infer<typeof requestSchema>;
type ResetValues   = z.infer<typeof resetSchema>;

export const ForgotPasswordPage: React.FC = () => {
  const [step,     setStep]     = useState<'request' | 'verify' | 'done'>('request');
  const [mobile,   setMobile]   = useState('');
  const [loading,  setLoading]  = useState(false);
  const [resendSec,setResendSec]= useState(0);

  const requestForm = useForm<RequestValues>({ resolver: zodResolver(requestSchema) });
  const resetForm   = useForm<ResetValues>  ({ resolver: zodResolver(resetSchema) });

  const onRequest = async (data: RequestValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setMobile(data.mobile);
    setResendSec(30);
    const countdown = setInterval(() => {
      setResendSec((s) => { if (s <= 1) { clearInterval(countdown); return 0; } return s - 1; });
    }, 1000);
    setStep('verify');
  };

  const onReset = async (_data: ResetValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep('done');
  };

  const maskedMobile = mobile
    ? mobile.slice(0, 2) + '******' + mobile.slice(-2)
    : '';

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      {/* Banner */}
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb
            items={[{ label: 'Farmer Login', path: '/login' }, { label: 'Forgot Password' }]}
            className="text-gov-blue-200 mb-2"
          />
          <div className="flex items-center gap-3">
            <KeyRound size={24} className="text-gov-blue-200" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold">Forgot Password / OTP</h1>
              <p className="text-gov-blue-200 text-sm mt-0.5">
                {PORTAL_NAME} — {GOVERNMENT_NAME}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-md mx-auto">

          {/* ── Step 1: Request OTP ── */}
          {step === 'request' && (
            <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gov-blue-100 rounded-full flex items-center justify-center" aria-hidden="true">
                  <MessageSquare size={18} className="text-gov-blue-700" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gov-blue-900">Reset via OTP</h2>
                  <p className="text-xs text-gov-gray-500">
                    Enter your registered Aadhaar-linked mobile number
                  </p>
                </div>
              </div>

              <Alert variant="info" className="mb-5 text-xs">
                An OTP (One Time Password) will be sent to your Aadhaar-linked mobile number.
                Enter it in the next step to reset your password.
              </Alert>

              <form onSubmit={requestForm.handleSubmit(onRequest)} noValidate className="space-y-4">
                <Input
                  label="Registered Mobile Number"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  required
                  maxLength={10}
                  inputMode="numeric"
                  error={requestForm.formState.errors.mobile?.message}
                  helpText="This must be the mobile number linked to your Aadhaar."
                  {...requestForm.register('mobile')}
                />
                <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
                  Send OTP
                </Button>
              </form>

              <div className="mt-4 text-center">
                <Link to="/login" className="inline-flex items-center gap-1 text-sm text-gov-blue-600 hover:underline">
                  <ArrowLeft size={14} /> Back to Login
                </Link>
              </div>
            </Card>
          )}

          {/* ── Step 2: Verify OTP + set new password ── */}
          {step === 'verify' && (
            <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gov-green-100 rounded-full flex items-center justify-center" aria-hidden="true">
                  <KeyRound size={18} className="text-gov-green-600" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gov-blue-900">Enter OTP &amp; New Password</h2>
                  <p className="text-xs text-gov-gray-500">
                    OTP sent to <span className="font-semibold">{maskedMobile}</span>
                  </p>
                </div>
              </div>

              <Alert variant="success" className="mb-5 text-xs">
                OTP has been sent to your registered mobile number ending in {mobile.slice(-4)}.
                Valid for 10 minutes. (Demo: any 6-digit number will work.)
              </Alert>

              <form onSubmit={resetForm.handleSubmit(onReset)} noValidate className="space-y-4">
                <Input
                  label="OTP"
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter 6-digit OTP"
                  required
                  maxLength={6}
                  error={resetForm.formState.errors.otp?.message}
                  {...resetForm.register('otp')}
                />
                <Input
                  label="New Password"
                  type="password"
                  placeholder="Minimum 8 characters"
                  required
                  error={resetForm.formState.errors.newPassword?.message}
                  {...resetForm.register('newPassword')}
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="Re-enter new password"
                  required
                  error={resetForm.formState.errors.confirmPassword?.message}
                  {...resetForm.register('confirmPassword')}
                />

                <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
                  Reset Password
                </Button>
              </form>

              <div className="mt-4 flex items-center justify-between text-xs text-gov-gray-500">
                <button
                  type="button"
                  disabled={resendSec > 0}
                  onClick={() => requestForm.handleSubmit(onRequest)()}
                  className="text-gov-blue-600 hover:underline disabled:text-gov-gray-400 disabled:cursor-not-allowed"
                >
                  {resendSec > 0 ? `Resend OTP in ${resendSec}s` : 'Resend OTP'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('request')}
                  className="text-gov-gray-500 hover:underline"
                >
                  Change Mobile Number
                </button>
              </div>
            </Card>
          )}

          {/* ── Step 3: Done ── */}
          {step === 'done' && (
            <Card padding="lg" className="text-center">
              <div className="py-8">
                <CheckCircle size={48} className="text-gov-green-500 mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-lg font-bold text-gov-green-700 mb-2">
                  Password Reset Successful
                </h2>
                <p className="text-sm text-gov-gray-600 mb-6">
                  Your password has been updated. You can now log in with your new credentials.
                </p>
                <Link to="/login">
                  <Button variant="primary" size="lg">
                    Proceed to Login
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Help note */}
          <p className="text-center text-xs text-gov-gray-500 mt-5">
            Still facing issues? Call Kisan Helpline:{' '}
            <a href="tel:18001801551" className="text-gov-blue-600 font-semibold hover:underline">
              1800-180-1551
            </a>
          </p>

        </div>
      </div>
    </motion.div>
  );
};
