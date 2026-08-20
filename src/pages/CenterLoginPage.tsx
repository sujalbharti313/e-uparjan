// ============================================================
// e-Uparjan Sprint 1 — Procurement Centre Login Page
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2, LogIn, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { Input }       from '@/components/ui/Input';
import { Button }      from '@/components/ui/Button';
import { Card }        from '@/components/ui/Card';
import { Alert }       from '@/components/ui/Alert';
import { Breadcrumb }  from '@/components/ui/Breadcrumb';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const schema = z.object({
  centreCode: z.string().min(1, 'Centre code is required.').regex(/^[A-Za-z0-9-]+$/, 'Enter a valid centre code.'),
  password:   z.string().min(6, 'Password must be at least 6 characters.'),
  captcha:    z.string().min(1, 'Captcha is required.').regex(/^[A-Z0-9]{6}$/, 'Enter the 6-character captcha.'),
});

type FormValues = z.infer<typeof schema>;

const generateCaptcha = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

export const CenterLoginPage: React.FC = () => {
  const navigate       = useNavigate();
  const [captcha,      setCaptcha]      = useState(() => generateCaptcha());
  const [showPassword, setShowPassword] = useState(false);
  const [error,        setError]        = useState('');
  const [loading,      setLoading]      = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    if (data.captcha.toUpperCase() !== captcha) {
      setError('Captcha does not match. Please try again.');
      setCaptcha(generateCaptcha());
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    // Sprint 3A: redirect to centre dashboard (mock login — no real auth)
    navigate('/centre/dashboard');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      {/* Banner */}
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb items={[{ label: 'Procurement Centre Login' }]} className="text-gov-blue-200 mb-2" />
          <div className="flex items-center gap-3">
            <Building2 size={24} className="text-gov-blue-200" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold">Procurement Centre Login</h1>
              <p className="text-gov-blue-200 text-sm mt-0.5">
                {PORTAL_NAME} — {GOVERNMENT_NAME}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-md mx-auto">
          <Alert variant="info" className="mb-5">
            <p className="text-xs">
              This login is exclusively for registered Procurement Centre operators.
              If you are a farmer, please use the{' '}
              <a href="/login" className="font-semibold underline">Farmer Login</a>.
            </p>
          </Alert>

          <Card padding="lg" className="border-t-4 border-t-gov-green-600">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gov-green-600 rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <h2 className="text-base font-bold text-gov-blue-900">Centre Operator Login</h2>
                <p className="text-xs text-gov-gray-500">Enter your assigned Centre Code and password</p>
              </div>
            </div>

            {error && <Alert variant="warning" className="mb-4 text-sm">{error}</Alert>}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <Input
                label="Procurement Centre Code"
                placeholder="e.g., PC-BPL-001"
                required
                error={errors.centreCode?.message}
                helpText="Centre code as assigned by the Department of Agriculture."
                autoComplete="username"
                {...register('centreCode')}
              />
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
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
                    aria-label={`Captcha: ${captcha}`}
                    style={{ background: 'repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6 2px,#e5e7eb 2px,#e5e7eb 4px)' }}
                  >
                    {captcha}
                  </div>
                  <button
                    type="button"
                    onClick={() => setCaptcha(generateCaptcha())}
                    className="p-2 border border-gov-gray-300 rounded text-gov-gray-500 hover:text-gov-blue-600 hover:border-gov-blue-400"
                    aria-label="Refresh captcha"
                  >
                    <RefreshCw size={16} />
                  </button>
                </div>
                <Input
                  label=""
                  placeholder="Type the captcha shown above"
                  maxLength={6}
                  className="uppercase"
                  error={errors.captcha?.message}
                  {...register('captcha')}
                  aria-label="Enter captcha"
                />
              </div>

              <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} icon={<LogIn size={17} />}>
                Login to Centre Portal
              </Button>
            </form>

            <p className="text-center text-xs text-gov-gray-400 mt-4">
              For centre registration or credential issues:{' '}
              <a href="tel:18001801551" className="text-gov-blue-600 hover:underline">1800-180-1551</a>
            </p>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};
