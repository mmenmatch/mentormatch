'use client'
import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'
import type { Country } from 'react-phone-number-input'
import { AnimatePresence, motion } from 'framer-motion'
import { SuccessAnimation } from '../SuccessAnimation/SuccessAnimation'

const GRADES = ['Grade 11 (DP1)', 'Grade 12 (DP2)', 'MYP 1-5']
const SUBJECTS = ['Maths', 'Physics', 'Chemistry', 'Biology']
const PRICE = ['Yes, find my child’s tutor', 'No, this is above my budget']

const schema = z.object({
  grade: z.string().min(1, 'Please select a grade'),
  subject: z.string().min(1, 'Please select a subject'),
  parentName: z.string().trim().min(3, 'Minimum 3 characters required'),
  childName: z.string().trim().min(3, 'Minimum 3 characters required'),
  email: z
    .string()
    .min(1, 'Email Address is required')
    .email({ message: 'Please Enter a Valid Email Address' }),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine((val) => isValidPhoneNumber(val), { message: 'Invalid phone number' }),
  pricingAccepted: z.string().min(1, 'Please select an option'),
})

type FormData = z.infer<typeof schema>

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
}

const labelClass = 'block text-[3.5vw] lg:text-[0.9rem] font-medium text-gray-700'
const inputClass =
  'lg:px-4 px-6 py-2.5 border rounded font-medium lg:text-[0.85rem] border-blue-400'
const headingClass = 'text-left lg:text-[1.5rem] text-[4.25vw] text-[#0A1A4A] m-0 leading-8'

// const btnClass = (enabled: boolean) =>
//   `w-full p-3 flex rounded justify-center items-center lg:text-[1rem] text-[0.85rem] font-semibold text-white ${
//     enabled ? 'bg-blue-700' : 'bg-gray-400 cursor-not-allowed'
//   }`

  const btnClass = (enabled: boolean) =>
    `w-full p-3 flex rounded-xl justify-center items-center lg:text-[0.9rem] text-[0.85rem] font-semibold text-black  ${
      enabled
        ? 'bg-(--darkyellow) text-black border-2 shadow-[2px_2px_0px_black]'
        : 'bg-gray-400 text-white'
    }`
const optionClass = (selected: boolean, disabled = false) =>
  `lg:px-6 px-6 py-2.5 border rounded font-medium lg:text-[0.85rem] transition ${
    selected ? 'bg-blue-700 text-white border-blue-700' : 'border-blue-400'
  } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`

const ErrorText = ({ message }: { message?: string }) =>
  message ? <p className="text-red-500 text-xs m-0">{message}</p> : null

const IbForm = ({ utm_campaign }: { utm_campaign?: string }) => {
  const [stepper, setStepper] = useState(0)
  const [dir, setDir] = useState(1) // 1 = forward, -1 = back
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [detectedCountry, setDetectedCountry] = useState<Country>('AE')

  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  })

  useEffect(() => {
    fetch('https://ipinfo.io/json')
      .then((res) => res.json())
      .then((data: any) => {
        if (data?.country) setDetectedCountry(data.country as Country)
      })
      .catch(() => {})
  }, [])

  const pricingLabel =
    detectedCountry === 'AE'
      ? 'Our fee is 90-150 AED/hour'
      : detectedCountry === 'IN'
        ? 'Our fee is ₹1300-₹2100/hour'
        : 'Our fee is $25-$40/hour'

  const nextStep = () => {
    setDir(1)
    setStepper((p) => p + 1)
  }

  const [grade, subject, parentName, childName, email, phone, pricingAccepted] = watch([
    'grade',
    'subject',
    'parentName',
    'childName',
    'email',
    'phone',
    'pricingAccepted',
  ])

  // Step gates use the same rules as the schema, so the final submit can't fail on a hidden step
  const step1Valid = !!grade && !!subject
  const step2Valid =
    schema.shape.parentName.safeParse(parentName ?? '').success &&
    schema.shape.childName.safeParse(childName ?? '').success

  // Step 3: valid email + valid phone unlock pricing; pricing selection unlocks submit
  const emailValid = schema.shape.email.safeParse(email ?? '').success
  const phoneValid = !!phone && isValidPhoneNumber(phone)
  const contactValid = emailValid && phoneValid
  const canSubmit = contactValid && !!pricingAccepted && status !== 'loading'

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    const params = new URLSearchParams(window.location.search)
    const eventId = crypto.randomUUID()

    const payload = {
      ...data,
      pageUrl: window.location.href,
      referrer: document.referrer,
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: utm_campaign || params.get('utm_campaign'),
      utm_content: params.get('utm_content'),
      utm_term: params.get('utm_term'),
      meta_event_id: eventId,
      fb_click_id: params.get('fbclid'),
      hsa_mt: params.get('hsa_mt'),
    }
    localStorage.setItem('formData', JSON.stringify(payload))

    window.fbq?.('track', 'Submit Application')

    try {
      const res = await fetch('/app/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Submission failed')

      setDir(1)
      setStepper(3)

      // Google Ads conversion
      window.gtag?.('event', 'conversion', {
        send_to: 'AW-11284198205/Lm3eCMyY5eIbEL3m3IQq',
      })

      // dataLayer (enhanced conversions)
      window.dataLayer?.push({
        event: 'ec_form_submit',
        user_data: { phone_number: data.phone },
      })

      // Meta Pixel Lead
      window.fbq?.('track', 'Lead', { ph: data.phone, fn: data.childName }, { eventID: eventId })

      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="flex flex-col justify-center items-center w-full max-w-[450px] border mx-auto border-white overflow-hidden bg-white rounded-2xl p-6">
      <div id="cta" className="w-full min-w-0">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={stepper}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Step 1 — Grade & Subject */}
            {stepper === 0 && (
              <div className="w-full flex flex-col justify-center mt-3">
                <h2 className={`${headingClass} mb-1`}>Book a FREE Demo Class</h2>

                <div className="flex flex-col gap-4 mt-4">
                  <div className="mb-2">
                    <label className={`${labelClass} text-left`}>
                      Which year is your child in? <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap justify-start lg:gap-2.5 gap-2 mt-2">
                      {GRADES.map((g) => (
                        <button
                          type="button"
                          key={g}
                          className={optionClass(grade === g)}
                          onClick={() => setValue('grade', g, { shouldValidate: true })}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Which subject needs help most? <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-col gap-2 mt-3">
                      <select
                        {...register('subject')}
                        className="w-full px-4 py-3 border border-blue-400 font-medium rounded-lg outline-none bg-white transition"
                      >
                        <option value="">Select a subject</option>
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <ErrorText message={errors.subject?.message} />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!step1Valid}
                    className={btnClass(step1Valid)}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 — Names */}
            {stepper === 1 && (
              <div className="w-full flex flex-col justify-center mt-3">
                <h2 className={`${headingClass} mb-1`}>Tell Us About Yourself</h2>

                <div className="w-full mt-4 flex flex-col gap-6">
                  <div className="w-full flex flex-col gap-2">
                    <label className={labelClass}>
                      Parent Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('parentName')}
                      placeholder="Enter Parent's Name"
                      className={inputClass}
                    />
                    <ErrorText message={errors.parentName?.message} />
                  </div>

                  <div className="w-full flex flex-col gap-2">
                    <label className={labelClass}>
                      Student’s Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('childName')}
                      placeholder="Enter Student's Name"
                      className={inputClass}
                    />
                    <ErrorText message={errors.childName?.message} />
                  </div>

                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!step2Valid}
                    className={btnClass(step2Valid)}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 — Contact, Pricing, Submit */}
            {stepper === 2 && (
              <div className="w-full flex flex-col mt-3">
                <h2 className={`${headingClass} mb-4`}>Help Us Reach Out To You</h2>

                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      autoComplete="email"
                      placeholder="Enter email address"
                      className={inputClass}
                    />
                    <ErrorText message={errors.email?.message} />
                  </div>

                  <div className="flex flex-col gap-2 my-4">
                    <label className={labelClass}>
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <PhoneInput
                          international
                          defaultCountry={detectedCountry}
                          value={value}
                          onChange={(v) => onChange(v || '')}
                          autoComplete="tel"
                          className={`ib-phone-input-wrapper ${errors.phone ? 'phone-error' : ''}`}
                        />
                      )}
                    />
                    <ErrorText message={errors.phone?.message} />
                  </div>

                  {/* Pricing — locked until email and phone are both valid */}
                  {contactValid && (
                    <div className="flex flex-col gap-2 mb-4">
                      <label className={`${labelClass} ${contactValid ? '' : 'opacity-50'}`}>
                        {pricingLabel} <span className="text-red-500">*</span>
                      </label>
                      {!contactValid && (
                        <p className="text-gray-500 text-xs m-0">
                          Enter a valid email and phone number to continue
                        </p>
                      )}
                      {PRICE.map((p) => (
                        <button
                          type="button"
                          key={p}
                          disabled={!contactValid}
                          aria-pressed={pricingAccepted === p}
                          className={optionClass(pricingAccepted === p, !contactValid)}
                          onClick={() => setValue('pricingAccepted', p, { shouldValidate: true })}
                        >
                          {p}
                        </button>
                      ))}
                      <ErrorText message={errors.pricingAccepted?.message} />
                    </div>
                  )}
                </div>

                <div className="mt-2">
                  <button
                    type="button"
                    onClick={handleSubmit(onSubmit)}
                    disabled={!canSubmit}
                    className={btnClass(canSubmit)}
                  >
                    {status === 'loading' ? 'Booking...' : 'Book My Free Class'}
                  </button>
                  {status === 'error' && (
                    <p className="text-red-500 text-center text-sm mt-2">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 4 — Thank you */}
            {stepper === 3 && (
              <div className="flex flex-col justify-center items-center gap-2">
                <SuccessAnimation w="w-[200px]" h="h-[200px]" />
                <h2 className="text-center m-0 text-[2rem]">Thank You</h2>
                <p className="text-center text-[0.9rem] font-medium leading-[150%]">
                  Our counsellor will reach out to you via Whatsapp in the next 12 hrs.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default IbForm
