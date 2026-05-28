'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Upload, X, Loader2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

const schema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Please enter a valid email address'),
    phone: z.string().min(7, 'Phone number is required'),
    serviceType: z.string().min(1, 'Please select a service type'),
    premisesType: z.string().min(1, 'Please select a premises type'),
    jobAddress: z.string().optional(),
    companyName: z.string().optional(),
    message: z.string().min(10, 'Please provide some details (at least 10 characters)'),
  })
  .refine(
    (data) => {
      if (data.serviceType !== 'phone-call') {
        return !!data.jobAddress && data.jobAddress.length > 3
      }
      return true
    },
    {
      message: 'Job address is required for site visits and attendance',
      path: ['jobAddress'],
    }
  )

type FormData = z.infer<typeof schema>

interface UploadedFile {
  name: string
  size: number
  file: File
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const serviceType = watch('serviceType')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const validFiles = files.filter((f) => f.size <= MAX_FILE_SIZE)
    setUploadedFiles((prev) => [
      ...prev,
      ...validFiles.map((f) => ({ name: f.name, size: f.size, file: f })),
    ])
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const removeFile = (name: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.name !== name))
  }

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    setSubmitError(null)

    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, val]) => {
        if (val) formData.append(key, val)
      })
      uploadedFiles.forEach((f) => formData.append('photos', f.file))

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) throw new Error('Failed to send enquiry')
      setSubmitted(true)
    } catch {
      setSubmitError('Something went wrong. Please try calling us directly on (01624) 623979.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-8"
      >
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Enquiry Sent!</h3>
        <p className="text-muted max-w-md mx-auto leading-relaxed">
          Thank you. Your enquiry has been sent and a member of the CleerVu team will contact you
          shortly.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Name row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-semibold text-gray-900 mb-1.5">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            autoComplete="given-name"
            placeholder="John"
            className={cn('input-field', errors.firstName && 'input-error')}
            {...register('firstName')}
          />
          {errors.firstName && (
            <p className="error-message">{errors.firstName.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-semibold text-gray-900 mb-1.5">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            id="lastName"
            type="text"
            autoComplete="family-name"
            placeholder="Smith"
            className={cn('input-field', errors.lastName && 'input-error')}
            {...register('lastName')}
          />
          {errors.lastName && (
            <p className="error-message">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            className={cn('input-field', errors.email && 'input-error')}
            {...register('email')}
          />
          {errors.email && <p className="error-message">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(01624) 000000"
            className={cn('input-field', errors.phone && 'input-error')}
            {...register('phone')}
          />
          {errors.phone && <p className="error-message">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Service type */}
      <div>
        <label htmlFor="serviceType" className="block text-sm font-semibold text-gray-900 mb-1.5">
          What kind of service do you need? <span className="text-red-500">*</span>
        </label>
        <select
          id="serviceType"
          className={cn('input-field', errors.serviceType && 'input-error')}
          {...register('serviceType')}
        >
          <option value="">Select a service type…</option>
          <option value="onsite-quote">Onsite Quotation</option>
          <option value="urgent-attendance">Urgent Site Attendance</option>
          <option value="non-urgent-attendance">Non-Urgent Site Attendance</option>
          <option value="phone-call">Phone Call for Further Information</option>
        </select>
        {errors.serviceType && <p className="error-message">{errors.serviceType.message}</p>}
      </div>

      {/* Premises type */}
      <div>
        <fieldset>
          <legend className="block text-sm font-semibold text-gray-900 mb-2">
            What type of premises? <span className="text-red-500">*</span>
          </legend>
          <div className="flex gap-4">
            {['Residential', 'Commercial'].map((type) => (
              <label
                key={type}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <input
                  type="radio"
                  value={type}
                  className="w-4 h-4 text-primary border-border focus:ring-primary"
                  {...register('premisesType')}
                />
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">
                  {type}
                </span>
              </label>
            ))}
          </div>
          {errors.premisesType && (
            <p className="error-message">{errors.premisesType.message}</p>
          )}
        </fieldset>
      </div>

      {/* Job address - conditional */}
      <AnimatePresence>
        {serviceType && serviceType !== 'phone-call' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <label htmlFor="jobAddress" className="block text-sm font-semibold text-gray-900 mb-1.5">
              Job Address <span className="text-red-500">*</span>
            </label>
            <input
              id="jobAddress"
              type="text"
              placeholder="Full address of the job location"
              className={cn('input-field', errors.jobAddress && 'input-error')}
              {...register('jobAddress')}
            />
            {errors.jobAddress && (
              <p className="error-message">{errors.jobAddress.message}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Company name */}
      <div>
        <label htmlFor="companyName" className="block text-sm font-semibold text-gray-900 mb-1.5">
          Business / Company Name{' '}
          <span className="text-muted font-normal text-xs">(optional)</span>
        </label>
        <input
          id="companyName"
          type="text"
          placeholder="Your company name"
          className="input-field"
          {...register('companyName')}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-1.5">
          Please Provide Some Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us about the work you need done, any relevant details about your property, and anything else that will help us understand your requirements…"
          className={cn('input-field resize-none', errors.message && 'input-error')}
          {...register('message')}
        />
        {errors.message && <p className="error-message">{errors.message.message}</p>}
      </div>

      {/* File upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-1.5">
          Upload Photos{' '}
          <span className="text-muted font-normal text-xs">(optional, max 10MB each)</span>
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
          aria-label="Upload photos"
        >
          <Upload className="w-6 h-6 text-muted group-hover:text-primary mx-auto mb-2 transition-colors" />
          <p className="text-sm text-muted">
            <span className="font-semibold text-primary">Click to upload</span> or drag photos here
          </p>
          <p className="text-xs text-muted/70 mt-1">JPG, PNG, HEIC up to 10MB</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden="true"
          />
        </div>

        {/* Uploaded files list */}
        {uploadedFiles.length > 0 && (
          <ul className="mt-3 space-y-2">
            {uploadedFiles.map((f) => (
              <li
                key={f.name}
                className="flex items-center justify-between text-sm bg-light rounded-lg px-3 py-2"
              >
                <span className="text-gray-700 truncate max-w-[80%]">{f.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(f.name)}
                  className="text-muted hover:text-red-500 transition-colors ml-2 flex-shrink-0"
                  aria-label={`Remove ${f.name}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Submit error */}
      {submitError && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{submitError}</p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full btn-primary py-4 text-base justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending Enquiry…
          </>
        ) : (
          'Send Enquiry'
        )}
      </button>
    </form>
  )
}
