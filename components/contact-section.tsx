"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { motion, useInView } from "framer-motion"
import { Send, Mail, Phone, MapPin, Loader2, AlertCircle, CheckCircle2 } from "lucide-react"
import FormSuccessAnimation from "@/components/form-success-animation"

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function ContactSection() {
  const { t } = useLanguage()
  const { toast } = useToast()
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Validate on change if the field has been touched
    if (touched[name as keyof typeof touched]) {
      validateField(name, value)
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name, value)
  }

  const validateField = (name: string, value: string) => {
    const fieldErrors: FormErrors = { ...errors }

    switch (name) {
      case "name":
        if (!value.trim()) {
          fieldErrors.name = t("contact.errors.nameRequired")
        } else if (value.trim().length < 2) {
          fieldErrors.name = t("contact.errors.nameLength")
        } else {
          delete fieldErrors.name
        }
        break
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value.trim()) {
          fieldErrors.email = t("contact.errors.emailRequired")
        } else if (!emailRegex.test(value)) {
          fieldErrors.email = t("contact.errors.emailInvalid")
        } else {
          delete fieldErrors.email
        }
        break
      case "message":
        if (!value.trim()) {
          fieldErrors.message = t("contact.errors.messageRequired")
        } else if (value.trim().length < 10) {
          fieldErrors.message = t("contact.errors.messageLength")
        } else {
          delete fieldErrors.message
        }
        break
      default:
        break
    }

    setErrors(fieldErrors)
    return Object.keys(fieldErrors).length === 0
  }

  const validateForm = () => {
    const fieldErrors: FormErrors = {}
    let isValid = true

    // Validate all fields
    if (!formData.name.trim()) {
      fieldErrors.name = t("contact.errors.nameRequired")
      isValid = false
    } else if (formData.name.trim().length < 2) {
      fieldErrors.name = t("contact.errors.nameLength")
      isValid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      fieldErrors.email = t("contact.errors.emailRequired")
      isValid = false
    } else if (!emailRegex.test(formData.email)) {
      fieldErrors.email = t("contact.errors.emailInvalid")
      isValid = false
    }

    if (!formData.message.trim()) {
      fieldErrors.message = t("contact.errors.messageRequired")
      isValid = false
    } else if (formData.message.trim().length < 10) {
      fieldErrors.message = t("contact.errors.messageLength")
      isValid = false
    }

    setErrors(fieldErrors)
    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      message: true,
    })

    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields before submission
    if (!validateForm()) {
      toast({
        title: t("contact.errors.formInvalid"),
        description: t("contact.errors.checkFields"),
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)
    console.log('Starting form submission...')

    try {
      // Send data to the API
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'
      console.log('Using API URL:', API_BASE)
      
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      })

      console.log('Response status:', response.status)
      console.log('Response ok:', response.ok)

      if (response.ok) {
        const result = await response.json()
        console.log('API Response:', result)
        console.log('Result success:', result.success)
        
        if (result.success) {
          console.log('Setting success animation to true - IMMEDIATELY')
          // Show success animation IMMEDIATELY when API responds successfully
          setShowSuccessAnimation(true)
          console.log('Success animation state set to true')
          
          // Also show a toast notification as backup
          toast({
            title: "Success!",
            description: "Your message has been sent successfully!",
            variant: "default",
          })
          console.log('Toast notification shown')
          
          // Reset form immediately
          setFormData({ name: "", email: "", message: "" })
          setTouched({ name: false, email: false, message: false })
          setErrors({})
          console.log('Form reset immediately')
        } else {
          throw new Error(result.message || 'Failed to send message')
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.log('API Error:', errorData)
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`)
      }
    } catch (error) {
      console.error('Contact form error:', error)
      toast({
        title: t("contact.error"),
        description: error instanceof Error ? error.message : 'An unexpected error occurred',
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
      console.log('Form submission completed, isSubmitting set to false')
    }
  }

  const handleAnimationComplete = () => {
    setShowSuccessAnimation(false)
    // Form is already reset in handleSubmit, so we just hide the animation
    console.log('Animation complete, hiding success animation')
  }

  const getInputClassName = (fieldName: keyof typeof formData) => {
    const baseClass = "w-full bg-background/50 border-border focus:border-primary transition-all duration-300"
    if (!touched[fieldName]) return baseClass
    return errors[fieldName]
      ? `${baseClass} border-destructive focus-visible:ring-destructive`
      : `${baseClass} border-green-500 focus-visible:ring-green-500`
  }

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      value: "yahiaouimohamedredha@gmail.com",
      link: "mailto:yahiaouimohamedredha@gmail.com",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      value: "+213 560 590 585",
      link: "tel:+213560590585",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      value: "Ben haroun Larbatach, Boumerdes, Algeria",
      link: "https://maps.google.com/?q=Ben+haroun+Larbatach+Boumerdes+Algeria",
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-20">
      <FormSuccessAnimation
        show={showSuccessAnimation}
        message={t("contact.successMessage")}
        onComplete={handleAnimationComplete}
      />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {t("contact.title")}
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {t("contact.subtitle")}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <motion.div
            className="space-y-8 h-full"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6">{t("contact.getInTouch")}</h3>
              <p className="text-muted-foreground mb-8">
                {t("contact.description")}
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.link}
                  className="flex items-center space-x-4 p-6 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    {info.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-base">{info.title}</h4>
                    <p className="text-muted-foreground text-sm">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="h-full"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-6">{t("contact.sendMessage")}</h3>
              <p className="text-muted-foreground">
                {t("contact.formDescription")}
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block mb-2">
                  {t("contact.nameLabel")} <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={getInputClassName("name")}
                    dir="ltr"
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {touched.name && (
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      {errors.name ? (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                  )}
                </div>
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block mb-2">
                  {t("contact.emailLabel")} <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={getInputClassName("email")}
                    dir="ltr"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {touched.email && (
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      {errors.email ? (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                  )}
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block mb-2">
                  {t("contact.messageLabel")} <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={getInputClassName("message")}
                    dir="ltr"
                    rows={5}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {touched.message && (
                    <div className="absolute top-3 right-3 flex items-center pointer-events-none">
                      {errors.message ? (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                  )}
                </div>
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl transition-all duration-300" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("contact.submitting")}
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    {t("contact.submitBtn")}
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
