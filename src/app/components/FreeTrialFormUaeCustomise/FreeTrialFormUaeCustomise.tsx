'use client'
import React, { useEffect, useState } from 'react'
import { z } from 'zod'
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'
import type { Country } from 'react-phone-number-input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, Controller } from 'react-hook-form'
import { SuccessAnimation } from '../SuccessAnimation/SuccessAnimation'

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const GRADES = ['6', '7', '8', '9', '10', '11', '12']
const CURRICULUMS = ['IB', 'British/Cambridge/IGCSE', 'CBSE/ICSE']
const SUBJECTS = ['Math', 'Science']
const CITIES = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Others']
const PRICE_OPTIONS = ['Yes, find my child’s tutor', 'No, this is above my budget']

// Same endpoint as the main FreeTrialForm. The site runs under /app, so the API does too.
const SUBMIT_URL = '/app/api/submit-form'
const GOOGLE_ADS_CONVERSION = 'AW-11284198205/Lm3eCMyY5eIbEL3m3IQq'

const schema = z.object({
  grade: z.string().min(1, 'Please select a grade'),
  curriculum: z.string().min(1, 'Please select a curriculum'),
  subject: z.string().min(1, 'Please select a subject'),
  childName: z.string().trim().min(2, 'Please enter at least 2 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine((val) => isValidPhoneNumber(val), { message: 'Please enter a valid phone number' }),
  city: z.string().min(1, 'Please select a city'),
  pricingAccepted: z.string().min(1, 'Please select an option'),
})

type FormData = z.infer<typeof schema>
type FieldName = keyof FormData

// Which fields belong to which step (single source of truth for validation + navigation)
const STEP_FIELDS: Record<number, FieldName[]> = {
  1: ['grade'],
  2: ['curriculum'],
  3: ['subject'],
  4: ['childName', 'phone'],
  5: ['city'],
  6: ['pricingAccepted'],
}
const TOTAL_STEPS = Object.keys(STEP_FIELDS).length

const STEP_COPY: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: 'Which grade is your child in?',
    subtitle: 'We’ll match a tutor who teaches this grade every day.',
  },
  2: {
    title: 'Which curriculum does your child follow?',
    subtitle: 'Our tutors specialise in specific boards, not generic tuition.',
  },
  3: {
    title: 'Which subject needs support?',
    subtitle: 'Pick one to start with. You can add more later.',
  },
  4: {
    title: 'Who’s the demo for?',
    subtitle: 'We’ll confirm your slot on WhatsApp. No spam, ever.',
  },
  5: {
    title: 'Which city are you in?',
    subtitle: 'Helps us match a tutor who fits your timings.',
  },
  6: {
    title: 'Does our fee work for you?',
    subtitle: 'Transparent pricing. No hidden charges, no long contracts.',
  },
}

const DEFAULT_VALUES: FormData = {
  grade: '',
  curriculum: '',
  subject: '',
  childName: '',
  phone: '',
  city: '',
  pricingAccepted: '',
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

// Fee amount shown in the fee card (the card adds "/ hour")
function getPricingLabel(country: Country) {
  if (country === 'AE') return '70–100 AED'
  if (country === 'IN') return '₹1200–₹1500'
  return '$20–$25'
}

function isStepValid(step: number, values: FormData) {
  const mask = Object.fromEntries(STEP_FIELDS[step].map((f) => [f, true]))
  return (schema as any).pick(mask).safeParse(values).success
}

function makeEventId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function Chip({
  label,
  selected,
  onClick,
  width,
}: {
  label: React.ReactNode
  selected: boolean
  onClick: () => void
  width?: any
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`${width ? width : ''} rounded-xl border md:px-4 md:py-3.5 px-5 py-3 md:text-[15px] text-[3.25vw] font-medium transition-colors cursor-pointer ${
        selected
          ? 'bg-[#2B23FF] border-[#2B23FF] text-white'
          : 'bg-white border-[#B9C6F7] text-[#12142B] hover:border-[#2B23FF]'
      }`}
    >
      {label}
    </button>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-[#12142B] md:text-[1rem] text-[3.5vw] font-semibold">
      {children}
      <span className="text-red-500"> *</span>
    </label>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-red-500 text-xs mt-1">{message}</p>
}

function StepNav({
  onNext,
  canContinue,
  isSubmit = false,
  loading = false,
  showNext = true,
}: {
  onNext?: () => void
  canContinue: boolean
  isSubmit?: boolean
  loading?: boolean
  showNext?: boolean
}) {
  return (
    <div className="flex gap-2 mt-6">
      {showNext && (
        <button
          type={isSubmit ? 'submit' : 'button'}
          onClick={isSubmit ? undefined : onNext}
          disabled={!canContinue || loading}
          className={`p-4 w-full rounded-4xl font-semibold transition-colors ${
            canContinue && !loading
              ? 'bg-[#2B23FF] text-white cursor-pointer'
              : 'cursor-not-allowed bg-[#E7E9F2] border border-[#D4D7E6] text-[#5F6592]'
          }`}
        >
          {loading ? 'Booking your demo…' : isSubmit ? 'Book My Free Demo' : 'Continue'}
        </button>
      )}
    </div>
  )
}

function StepYellowNav({
  onNext,
  canContinue,
  isSubmit = false,
  loading = false,
  showNext = true,
}: {
  onNext?: () => void
  canContinue: boolean
  isSubmit?: boolean
  loading?: boolean
  showNext?: boolean
}) {
  return (
    <div className="flex gap-2 mt-6">
      {showNext && (
        <button
          type={isSubmit ? 'submit' : 'button'}
          onClick={isSubmit ? undefined : onNext}
          disabled={!canContinue || loading}
          className={`p-4 w-full rounded-4xl font-semibold transition-colors ${
            canContinue && !loading
              ? 'bg-[#fff116] text-black cursor-pointer border'
              : 'cursor-not-allowed bg-[#E7E9F2] border border-[#D4D7E6] text-[#5F6592]'
          }`}
        >
          {loading ? 'Booking your demo…' : isSubmit ? 'Book My Free Demo' : 'Continue'}
        </button>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

function FreeTrialFormUaeCustomise() {
  const [step, setStep] = useState(1)
  const [detectedCountry, setDetectedCountry] = useState<Country>('AE') // fallback
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    control,
    setValue,
    trigger,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: DEFAULT_VALUES,
  })

  const values = watch()
  const pricingLabel = getPricingLabel(detectedCountry)
  const canContinue = isStepValid(step, values)

  // Detect visitor country (for phone prefix + fee label). Falls back to AE.
  useEffect(() => {
    const controller = new AbortController()
    fetch('https://ipinfo.io/json', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: any) => {
        if (data?.country) setDetectedCountry(data.country as Country)
      })
      .catch(() => {
        /* keep fallback */
      })
    return () => controller.abort()
  }, [])

  /* ---------------- navigation ---------------- */

  const goNext = async () => {
    const ok = await trigger(STEP_FIELDS[step])
    if (ok) setStep((s) => Math.min(s + 1, TOTAL_STEPS))
  }

  const goBack = () => {
    setStatus('idle')
    setStep((s) => Math.max(s - 1, 1))
  }

  // Select a chip value. On single-question steps, auto-advance after a short delay
  // so the parent sees their selection highlighted.
  const selectOption = (field: FieldName, value: string, autoAdvance = false) => {
    setValue(field, value, { shouldValidate: true, shouldDirty: true })
    if (autoAdvance) {
      const fromStep = step
      setTimeout(() => {
        setStep((current) => (current === fromStep ? Math.min(current + 1, TOTAL_STEPS) : current))
      }, 200)
    }
  }

  // Enter inside a text field moves to the next step instead of submitting the whole form
  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key !== 'Enter') return
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' && step < TOTAL_STEPS) {
      e.preventDefault()
      goNext()
    }
  }

  // If submit validation fails, jump back to the first step that has an error
  const onInvalid = (errs: Partial<Record<FieldName, unknown>>) => {
    const firstBadStep = Object.keys(STEP_FIELDS)
      .map(Number)
      .find((s) => STEP_FIELDS[s].some((f) => errs[f]))
    if (firstBadStep) setStep(firstBadStep)
  }

  /* ---------------- submit ---------------- */

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    const w = window as any
    const eventId = makeEventId()
    const params = new URLSearchParams(window.location.search)

    const payload = {
      ...data,
      pageUrl: window.location.href,
      referrer: document.referrer,
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
      utm_content: params.get('utm_content'),
      utm_term: params.get('utm_term'),
      meta_event_id: eventId,
      fb_click_id: params.get('fbclid'),
      hsa_mt: params.get('hsa_mt'),
    }

    try {
      localStorage.setItem('formData', JSON.stringify(payload))
    } catch {
      /* storage may be blocked (private mode) */
    }

    w.fbq?.('track', 'Submit Application')

    try {
      const res = await fetch(SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Submission failed')

      // Google Ads conversion
      w.gtag?.('event', 'conversion', { send_to: GOOGLE_ADS_CONVERSION })

      // GTM enhanced conversions
      w.dataLayer?.push({
        event: 'ec_form_submit',
        user_data: {
          phone_number: data.phone,
        },
      })

      // Meta Pixel Lead (eventID dedupes with the server-side Conversions API event)
      w.fbq?.('track', 'Lead', { ph: data.phone }, { eventID: eventId })

      setStatus('success')
    } catch (err) {
      console.error('Form submission error:', err)
      setStatus('error')
    }
  }

  /* ---------------- success screen ---------------- */

  if (status === 'success') {
    return (
      <div className="w-full bg-white lg:p-8 p-4 rounded-2xl shadow-lg">
        <div className="flex flex-col justify-center items-center gap-2 text-center">
          <SuccessAnimation w={'w-[200px]'} h={'h-[200px]'} />
          <h2 className="m-0 md:text-[2rem] text-[6vw] font-semibold text-[#12142B]">Thank You </h2>

          <p className="text-[0.95rem] leading-[140%] text-[#6A7188]">
            Our counsellor will reach out to you via Whatsapp in the next 12 hrs.{' '}
          </p>
        </div>
      </div>
    )
  }

  /* ---------------- form ---------------- */

  const copy = STEP_COPY[step]

  return (
    <div className="w-full bg-white  rounded-2xl shadow-lg">
      {/* Back link (top-left). Height is reserved on step 1 so the layout doesn't jump. */}

      <div className="flex items-center gap-3 border-b rounded-t-2xl border-[#EEF0F6] bg-[#F7F9FF] px-5 py-3.5 md:px-6 md:py-4">
        {/* Blue icon box */}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4.5" width="18" height="16" rx="3" />
            <path d="M8 2.5v4M16 2.5v4M3 10h18" />
          </svg>
        </span>

        {/* Text */}
        <div className="min-w-0">
          <p className="text-[5vw] md:text-[18px] font-semibold leading-tight text-[#12142B]">
            Book a Free 1:1 Trial Class
          </p>
          <p className="mt-1 text-[12.5px] md:text-[13.5px] text-[#6A7188]">
            100% free · No card needed
          </p>
        </div>
      </div>

      <div className="flex flex-col md:gap-6 gap-4">
        {/* <div className="flex flex-col md:gap-3 gap-2">
          <div className="w-full md:h-3 h-2 rounded-2xl bg-[#E4EAFE] overflow-hidden">
            <div
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              className="h-full bg-[linear-gradient(90deg,#00BF63_0%,#32E08C_100%)] rounded-2xl transition-all duration-300"
            />
          </div>
          <p className="text-[#5B6280] font-semibold md:text-[1rem] text-[3vw]">
            Step {step} of {TOTAL_STEPS}
          </p>
        </div> */}

        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          onKeyDown={handleKeyDown}
          noValidate
          className="p-4 md:p-6"
        >
          {/* Back (left) + Step counter (right), always on one line.
              On step 1 the Back button is made invisible but keeps its space,
              so "Step x of 6" never moves. */}
          <div className="mb-3 flex h-7 w-full items-center justify-between">
            <button
              type="button"
              onClick={goBack}
              tabIndex={step > 1 ? 0 : -1}
              aria-hidden={step === 1}
              className={`cursor-pointer text-[#2B23FF] md:text-[0.95rem] text-[14px] font-medium transition-opacity ${
                step > 1 ? 'opacity-100' : 'pointer-events-none invisible opacity-0'
              }`}
            >
              ← Back
            </button>

            <p className="ml-auto text-right text-[#5B6280] font-semibold md:text-[1rem] text-[13px]">
              Step {step} of {TOTAL_STEPS}
            </p>
          </div>

          {/* Step heading */}
          <div className="flex flex-col gap-1 mb-4">
            <p className="text-[#12142B] md:text-[1.25rem] text-[4vw] font-semibold">
              {copy.title}
            </p>
            {/* <p className="text-[#6A7188] md:text-[0.9rem] text-[3.4vw]">{copy.subtitle}</p> */}
          </div>

          {/* Step 1: Grade */}
          {step === 1 && (
            <div className="flex flex-wrap gap-2 md:grid md:grid-cols-3 md:gap-3">
              {GRADES.map((g) => (
                <Chip
                  key={g}
                  // width={'w-full'}
                  label={`Grade ${g}`}
                  selected={values.grade === g}
                  onClick={() => selectOption('grade', g, true)}
                />
              ))}
            </div>
          )}

          {/* Step 2: Curriculum */}
          {step === 2 && (
            <>
              <div className="flex flex-wrap gap-2">
                {CURRICULUMS.map((c) => (
                  <Chip
                    key={c}
                    width={'w-full'}
                    label={c}
                    selected={values.curriculum === c}
                    onClick={() => selectOption('curriculum', c, true)}
                  />
                ))}
              </div>
            </>
          )}

          {/* Step 3: Subject */}
          {step === 3 && (
            <>
              <div className="flex flex-col gap-2">
                {SUBJECTS.map((s) => (
                  <Chip
                    key={s}
                    width={'w-full'}
                    label={s}
                    selected={values.subject === s}
                    onClick={() => selectOption('subject', s, true)}
                  />
                ))}
              </div>
            </>
          )}

          {/* Step 4: Child name + WhatsApp number */}
          {step === 4 && (
            <>
              <div className="flex flex-col gap-2">
                <FieldLabel>Child’s name</FieldLabel>
                <input
                  {...register('childName')}
                  placeholder="Enter your child’s name"
                  autoComplete="off"
                  className="w-full px-4 py-3 md:py-3.5 border border-[#A3A3C7] rounded-lg outline-none focus:border-[#2B23FF] transition md:text-[15px]"
                />
                <FieldError message={errors.childName?.message} />
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <FieldLabel>Parent’s WhatsApp number</FieldLabel>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <PhoneInput
                      international
                      defaultCountry={detectedCountry}
                      value={value}
                      onChange={(v) => onChange(v ?? '')}
                      onBlur={onBlur}
                      autoComplete="tel"
                      className={`phone-input-wrapper-ft w-full border-[#A3A3C7] ${
                        errors.phone ? 'phone-error' : ''
                      }`}
                    />
                  )}
                />
                <FieldError message={errors.phone?.message} />
              </div>
              <StepNav onNext={goNext} canContinue={canContinue} />
            </>
          )}

          {/* Step 5: City */}
          {step === 5 && (
            <>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    width={'w-full'}
                    selected={values.city === c}
                    onClick={() => selectOption('city', c, true)}
                  />
                ))}
              </div>
              <FieldError message={errors.city?.message} />
            </>
          )}

          {/* Step 6: Fee, then submit */}
          {step === 6 && (
            <>
              <div className="flex flex-col gap-2">
                {/* Fee card */}
                <div className="overflow-hidden rounded-2xl border border-[#DCE3FB] bg-[#F5F7FF]">
                  <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3.5 md:px-5">
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#5B6280]">
                        Our fee
                      </p>
                      <p className="mt-1 flex items-baseline gap-1.5 whitespace-nowrap leading-none">
                        <span className="text-[24px] min-[380px]:text-[28px] md:text-[32px] font-bold tracking-[-0.01em] text-[#1E2A78]">
                          {pricingLabel}
                        </span>
                        <span className="text-[14px] min-[380px]:text-[15px] font-medium text-[#3B4167]">
                          / hour
                        </span>
                      </p>
                    </div>

                    {/* Shield icon */}
                    <span className="flex h-10 w-10 min-[380px]:h-12 min-[380px]:w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#2563EB] shadow-[0_2px_8px_rgba(37,99,235,0.12)]">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6l7-3z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </span>
                  </div>

                  {/* Reassurance row */}
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[#DCE3FB] px-4 py-3 md:gap-x-5 md:px-5">
                    {['No hidden charges', 'No long contracts'].map((t) => (
                      <span
                        key={t}
                        className="flex items-center gap-1 whitespace-nowrap text-[12px] min-[400px]:text-[13px] md:text-[14px] text-[#3B4167]"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#22A35A"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  {PRICE_OPTIONS.map((p) => (
                    <Chip
                      key={p}
                      width={'w-full'}
                      label={p}
                      selected={values.pricingAccepted === p}
                      onClick={() => selectOption('pricingAccepted', p)}
                    />
                  ))}
                </div>
                <FieldError message={errors.pricingAccepted?.message} />
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm mt-4">
                  Something went wrong while booking your demo. Please try again in a moment.
                </p>
              )}

              <StepYellowNav canContinue={canContinue} isSubmit loading={status === 'loading'} />
            </>
          )}
        </form>
      </div>
    </div>
  )
}

export default FreeTrialFormUaeCustomise
