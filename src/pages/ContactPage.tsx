// ============================================================
// e-Uparjan Sprint 1 — Contact Us Page
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
} from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';

// ─── Schema ───────────────────────────────────────────────────

const contactSchema = z.object({
  name:        z.string().min(3, 'Name must be at least 3 characters.'),
  mobile:      z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.'),
  email:       z.string().email('Enter a valid email address.').optional().or(z.literal('')),
  queryType:   z.string().min(1, 'Please select a query type.'),
  regNumber:   z.string().optional(),
  message:     z.string().min(20, 'Message must be at least 20 characters.').max(500, 'Message must not exceed 500 characters.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const QUERY_TYPES = [
  { value: 'registration',  label: 'Registration Issue' },
  { value: 'login',         label: 'Login / OTP Problem' },
  { value: 'center',        label: 'Procurement Center Query' },
  { value: 'payment',       label: 'Payment / MSP Query' },
  { value: 'technical',     label: 'Technical Issue' },
  { value: 'other',         label: 'Other' },
];

// ─── Component ────────────────────────────────────────────────

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (_data: ContactFormValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Banner */}
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb items={[{ label: 'Contact Us' }]} className="text-gov-blue-200 mb-2" />
          <div className="flex items-center gap-3">
            <MessageSquare size={24} className="text-gov-blue-200" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold">Contact Us</h1>
              <p className="text-gov-blue-200 text-sm mt-0.5">
                Get in touch with the e-Uparjan support team
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left — Contact Info */}
          <div className="lg:col-span-1 space-y-5">
            {/* Helpline */}
            <Card padding="md" className="border-l-4 border-l-gov-green-600">
              <div className="flex items-center gap-2 mb-3">
                <Phone size={16} className="text-gov-green-600" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-gov-blue-800">Kisan Helpline</h2>
              </div>
              <a
                href="tel:18001801551"
                className="text-lg font-bold text-gov-blue-800 hover:text-gov-blue-600 hover:underline block"
              >
                1800-180-1551
              </a>
              <p className="text-xs text-gov-gray-500 mt-1">Toll Free • No charge</p>
              <div className="mt-3 flex items-start gap-2 text-xs text-gov-gray-600">
                <Clock size={12} className="mt-0.5 text-gov-gray-400 flex-shrink-0" aria-hidden="true" />
                <span>Mon – Sat: 9:00 AM – 6:00 PM<br />Sunday &amp; Public Holidays: Closed</span>
              </div>
            </Card>

            {/* Email */}
            <Card padding="md" className="border-l-4 border-l-gov-blue-600">
              <div className="flex items-center gap-2 mb-3">
                <Mail size={16} className="text-gov-blue-600" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-gov-blue-800">Email Support</h2>
              </div>
              <a
                href="mailto:euparjan@mp.gov.in"
                className="text-sm font-medium text-gov-blue-700 hover:underline break-all"
              >
                euparjan@mp.gov.in
              </a>
              <p className="text-xs text-gov-gray-500 mt-1">
                Response within 2 working days
              </p>
            </Card>

            {/* Office Address */}
            <Card padding="md" className="border-l-4 border-l-gov-orange-500">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={16} className="text-gov-orange-500" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-gov-blue-800">Office Address</h2>
              </div>
              <address className="text-xs text-gov-gray-600 not-italic leading-relaxed">
                Department of Agriculture &amp; Farmers Welfare<br />
                Kisan Bhavan, Arera Hills<br />
                Bhopal – 462 011<br />
                Madhya Pradesh, India
              </address>
            </Card>

            {/* District Offices */}
            <Card padding="md">
              <h2 className="text-sm font-semibold text-gov-blue-800 mb-2">
                District Helpdesk Numbers
              </h2>
              <div className="space-y-1.5 text-xs text-gov-gray-600">
                {[
                  { district: 'Bhopal',     tel: '0755-2441234' },
                  { district: 'Indore',     tel: '0731-2441234' },
                  { district: 'Jabalpur',   tel: '0761-2441234' },
                  { district: 'Gwalior',    tel: '0751-2441234' },
                  { district: 'Ujjain',     tel: '0734-2441234' },
                ].map((d) => (
                  <div key={d.district} className="flex justify-between">
                    <span className="font-medium">{d.district}</span>
                    <a href={`tel:${d.tel}`} className="text-gov-blue-600 hover:underline">{d.tel}</a>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gov-gray-400 mt-2">* Indicative numbers. Subject to change.</p>
            </Card>
          </div>

          {/* Right — Contact Form */}
          <div className="lg:col-span-2">
            <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
              <h2 className="gov-section-title">Send Us a Message</h2>

              {submitted ? (
                <div className="text-center py-10">
                  <CheckCircle size={48} className="text-gov-green-500 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-gov-green-700 mb-2">
                    Message Submitted Successfully
                  </h3>
                  <p className="text-sm text-gov-gray-600 mb-4">
                    Thank you for contacting us. Our support team will respond within 2 working days.
                    For urgent issues, please call{' '}
                    <a href="tel:18001801551" className="text-gov-blue-600 font-semibold hover:underline">
                      1800-180-1551
                    </a>.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <Alert variant="info" className="mb-5 text-xs">
                    Fields marked <span className="text-red-600 font-bold">*</span> are required.
                    This is a demo form. In production, messages will be logged to the support system.
                  </Alert>

                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Full Name"
                        placeholder="Your full name"
                        required
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <Input
                        label="Mobile Number"
                        type="tel"
                        placeholder="10-digit mobile number"
                        required
                        maxLength={10}
                        error={errors.mobile?.message}
                        {...register('mobile')}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="Optional"
                        error={errors.email?.message}
                        {...register('email')}
                      />
                      <Select
                        label="Query Type"
                        options={QUERY_TYPES}
                        required
                        placeholder="-- Select Query Type --"
                        error={errors.queryType?.message}
                        {...register('queryType')}
                      />
                    </div>

                    <Input
                      label="Registration Number (if applicable)"
                      placeholder="e.g., EU-2024-XXXXXXXX"
                      helpText="Leave blank if you don't have a registration number yet."
                      error={errors.regNumber?.message}
                      {...register('regNumber')}
                    />

                    <Textarea
                      label="Your Message"
                      placeholder="Describe your issue or query in detail (minimum 20 characters)..."
                      required
                      rows={5}
                      error={errors.message?.message}
                      helpText="Max 500 characters."
                      {...register('message')}
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      loading={loading}
                      icon={<Send size={16} />}
                    >
                      Submit Message
                    </Button>
                  </form>
                </>
              )}
            </Card>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
