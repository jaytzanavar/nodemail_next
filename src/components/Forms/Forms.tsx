'use client'
import { useState, useRef, useEffect } from "react";
import { Formik, FormikProps } from "formik";
import Icon from "@/components/Icon/Icon";
import { sendMailForm } from "../../../lib/api";
import dynamic from "next/dynamic";

const DynamicButton = dynamic(() => import('../../components/Button/Button'), {
    loading: () => <p>Loading...</p>,
})

const inputClass = "w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-lg text-ink-900 transition-colors duration-200 hover:border-stone-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/20"
const labelClass = "mb-1.5 block text-base font-semibold text-ink-800"
const errorClass = "mt-1.5 text-base text-red-700"

interface FormsProps {
    title: string
    subtitle?: string
    name: string
    email: string
    phone: string
    subject: string
    message: string
    btn: string
    success: string
    error: string
    required: string
    invalidEmail: string
    // One line under the send button: what is written here stays secret
    confidential?: string
}

type FormValues = { name: string, email: string, phone: string, subject: string, message: string }

const Forms = ({ title, subtitle, name, email, phone, subject, message, btn, success, error, required, invalidEmail, confidential }: FormsProps) => {

    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

    // Time-trap: remember when the form became interactive so the server can
    // reject submissions that arrive faster than a human could plausibly type.
    const formLoadedAt = useRef<number>(Date.now())
    useEffect(() => { formLoadedAt.current = Date.now() }, [])

    // A link such as /fr/communication?subject=Droit%20européen#contact-form
    // (the contact buttons of the practice pages) fills the subject in. The
    // address is read here, after the page has loaded, so the page itself
    // stays static.
    const formik = useRef<FormikProps<FormValues>>(null)
    useEffect(() => {
        const wanted = new URLSearchParams(window.location.search).get('subject')?.trim().slice(0, 120)
        if (wanted && !formik.current?.values.subject) formik.current?.setFieldValue('subject', wanted, false)
    }, [])

    return (
        <div className="w-full bg-paper-2 px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
            <div className="max-w-3xl mx-auto">

                <div className="mb-10 text-center">
                    <h2 className="font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink-900">{title}</h2>
                    {subtitle && <p className="mx-auto mt-4 max-w-xl text-[19px] leading-relaxed text-ink-700">{subtitle}</p>}
                </div>

                <Formik<FormValues>
                    innerRef={formik}
                    initialValues={{ name: '', email: '', phone: '', subject: '', message: '' }}
                    validate={values => {
                        const errors: any = {};
                        if (!values.name) {
                            errors.name = required;
                        }
                        if (!values.email) {
                            errors.email = required;
                        } else if (
                            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
                        ) {
                            errors.email = invalidEmail;
                        }
                        if (!values.subject) {
                            errors.subject = required;
                        }
                        if (!values.message) {
                            errors.message = required;
                        }
                        return errors;
                    }}
                    onSubmit={async (values, { setSubmitting, resetForm }) => {
                        setStatus('idle')
                        try {
                            const elapsedMs = Date.now() - formLoadedAt.current
                            const res = await sendMailForm({ ...values, elapsedMs })
                            if (res.ok) {
                                setStatus('success')
                                resetForm()
                            } else {
                                setStatus('error')
                            }
                        } catch {
                            setStatus('error')
                        } finally {
                            setSubmitting(false)
                        }
                    }}
                >
                    {({
                        values,
                        errors,
                        touched,
                        handleChange,
                        handleBlur,
                        handleSubmit,
                        isSubmitting,
                    }) => (
                        <form className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10" onSubmit={handleSubmit} noValidate>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-6">

                                <div>
                                    <label htmlFor="contact_name" className={labelClass}>{name} <span className="text-red-700" aria-hidden="true">*</span></label>
                                    <input id="contact_name" name="name" type="text" autoComplete="name"
                                        value={values.name} onChange={handleChange} onBlur={handleBlur} className={inputClass} />
                                    {errors.name && touched.name && <p className={errorClass}>{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="contact_email" className={labelClass}>{email} <span className="text-red-700" aria-hidden="true">*</span></label>
                                    <input id="contact_email" name="email" type="email" autoComplete="email"
                                        value={values.email} onChange={handleChange} onBlur={handleBlur} className={inputClass} />
                                    {errors.email && touched.email && <p className={errorClass}>{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="contact_phone" className={labelClass}>{phone}</label>
                                    <input id="contact_phone" name="phone" type="tel" autoComplete="tel"
                                        value={values.phone} onChange={handleChange} onBlur={handleBlur} className={inputClass} />
                                </div>

                                <div>
                                    <label htmlFor="contact_subject" className={labelClass}>{subject} <span className="text-red-700" aria-hidden="true">*</span></label>
                                    <input id="contact_subject" name="subject" type="text"
                                        value={values.subject} onChange={handleChange} onBlur={handleBlur} className={inputClass} />
                                    {errors.subject && touched.subject && <p className={errorClass}>{errors.subject}</p>}
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="contact_message" className={labelClass}>{message} <span className="text-red-700" aria-hidden="true">*</span></label>
                                    <textarea id="contact_message" name="message" rows={5}
                                        value={values.message} onChange={handleChange} onBlur={handleBlur} className={`${inputClass} resize-y`} />
                                    {errors.message && touched.message && <p className={errorClass}>{errors.message}</p>}
                                </div>

                            </div>

                            {status === 'success' &&
                                <p className="mt-6 rounded-lg border border-navy-200 bg-navy-50 px-4 py-3 text-[17px] font-medium text-navy-800">{success}</p>}
                            {status === 'error' &&
                                <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[17px] font-medium text-red-700">{error}</p>}

                            <div className="mt-8 flex justify-center">
                                <DynamicButton link={null} type="submit" size="xl"
                                    disabled={Object.keys(errors).length > 0 || isSubmitting}
                                    label={!isSubmitting
                                        ? <span>{btn}</span>
                                        : <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-navy-950/30 border-t-navy-950" role="status" aria-hidden="true"></span>} />
                            </div>

                            {confidential &&
                                <p className="mt-5 flex items-start justify-center gap-2 text-center text-base leading-snug text-ink-600">
                                    <Icon name="shield" className="mt-0.5 h-[18px] w-[18px] text-navy-700" />
                                    {confidential}
                                </p>}
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    )
}

export default Forms
