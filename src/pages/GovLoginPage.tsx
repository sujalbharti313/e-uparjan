// ============================================================
// e-Uparjan Sprint 1 — Government Official Login Page
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, LogIn, RefreshCw, Eye, EyeOff, Lock } from 'lucide-react';
import { Input }       from '@/components/ui/Input';
import { Select }      from '@/components/ui/Select';
import { Button }      from '@/components/ui/Button';
import { Card }        from '@/components/ui/Card';
import { Alert }       from '@/components/ui/Alert';
import { Breadcrumb }  from '@/components/ui/Breadcrumb';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const schema = z.object({
  department:  z.string().min(1, 'Department is required.'),
  employeeId:  z.string().min(1, 'Employee ID is required.'),
  password:    z.string().min(6, 'Password must be at least 6 characters.'),
  captcha:     z.string().min(1, 'Captcha is required.').regex(/^[A-Z0-9]{6}$/, 'Enter the 6-character captcha.'),
});

type FormValues = z.infer<typeof schema>;

const DEPARTMENTS = [
  { value: 'agri',     label: 'Department of Agriculture & Farmers Welfare' },
  { value: 'food',     label: 'Department of Food, Civil Supplies & Consumer Protection' },
  { value: 'revenue',  label: 'Revenue Department' },
  { value: 'msp',      label: 'MSP Procurement Cell' },
  { value: 'district', label: 'District Collectorate' },
];

const generateCaptcha = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

export const GovLoginPage: React.FC = () => {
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
    // Sprint 2A: redirect to admin dashboard (mock login — no real auth)
    navigate('/admin/dashboard');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      {/* Banner */}
      <div className="bg-gov-blue-900 text-white py-6 border-b-4 border-gov-orange-500">
        <div className="gov-container">
          <Breadcrumb items={[{ label: 'Government Official Login' }]} className="text-gov-blue-200 mb-2" />
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-gov-orange-400" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold">Government Official Login</h1>
              <p className="text-gov-blue-200 text-sm mt-0.5">
                {PORTAL_NAME} — {GOVERNMENT_NAME}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-md mx-auto">

          {/* Security Notice */}
          <Alert variant="warning" className="mb-5">
            <p className="font-semibold text-xs mb-0.5">Restricted Access</p>
            <p className="text-xs">
              This portal is restricted to authorised Government of Madhya Pradesh officials only.
              Unauthorised access attempts are logged and may be subject to legal action.
            </p>
          </Alert>

          <Card padding="lg" className="border-t-4 border-t-gov-blue-900">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gov-blue-900 rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Lock size={18} className="text-gov-orange-400" />
              </div>
              <div>
                <h2 className="text-base font-bold text-gov-blue-900">Official Login Portal</h2>
                <p className="text-xs text-gov-gray-500">Use your SSOID / Government credentials</p>
              </div>
            </div>

            {error && <Alert variant="warning" className="mb-4 text-sm">{error}</Alert>}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <Select
                label="Department"
                options={DEPARTMENTS}
                required
                placeholder="-- Select Your Department --"
                error={errors.department?.message}
                {...register('department')}
              />
              <Input
                label="Employee ID / SSOID"
                placeholder="Enter your Employee ID or SSO ID"
                required
                error={errors.employeeId?.message}
                autoComplete="username"
                {...register('employeeId')}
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
                    style={{
                      background: 'repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6 2px,#e5e7eb 2px,#e5e7eb 4px)',
                    }}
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

              <Button type="submit" variant="secondary" fullWidth size="lg" loading={loading} icon={<LogIn size={17} />}>
                Login to Government Portal
              </Button>
            </form>

            <p className="text-center text-xs text-gov-gray-400 mt-4">
              For credential issues contact IT Helpdesk:{' '}
              <a href="tel:07552441234" className="text-gov-blue-600 hover:underline">0755-244-1234</a>
            </p>
          </Card>

          {/* Sprint 2A note */}
          <div className="mt-4 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded text-xs text-gov-blue-700">
            <span className="font-semibold">Sprint 2A Demo:</span> Enter any valid values and solve the
            captcha to access the Government Administrator Dashboard. No real authentication is implemented.
          </div>
        </div>
      </div>
    </motion.div>
  );
};
