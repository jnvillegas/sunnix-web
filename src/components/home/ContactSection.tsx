"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PhoneCall,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { contactFormSchema, ContactFormData } from "@/lib/validations";

const guarantees = [
  "Entendemos tus necesidades",
  "Te proponemos la mejor solución",
  "Respuesta rápida y sin compromiso",
];

const subjects = [
  "Seleccioná una opción",
  "ERP / Gestión Integral",
  "Facturación Electrónica ARCA",
  "Inteligencia Artificial y Automatización",
  "Desarrollo Web y Soluciones a Medida",
  "Consultoría General",
];

export const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      industry: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(
          payload.error ||
            "No pudimos enviar tu consulta. Probá de nuevo o escribinos a hola@sunnixsoft.com."
        );
        return;
      }
      setIsSubmitted(true);
      reset();
    } catch {
      setSubmitError(
        "Error de conexión. Verificá tu internet o escribinos a hola@sunnixsoft.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative bg-[#071318] text-white mt-0 sm:-mt-16 py-16 sm:pt-32 sm:pb-32 px-4 sm:px-6 lg:px-8 vamtam-cp-top-bot-left overflow-hidden z-10"
    >
      {/* Architectural radial glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(30, 123, 117, 0.28), transparent 55%), radial-gradient(circle at 80% 70%, rgba(2, 132, 199, 0.18), transparent 55%)",
        }}
      />
      {/* Fine technical dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255, 255, 255, 0.16) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Exact 50/50 Symmetrical Container (~567px x ~690px per card on desktop) */}
      <div className="relative z-10 max-w-[1154px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Left Card: Translucent Deep Petroleum Glass (567 x ~690) */}
          <div className="rounded-[24px] bg-[#0B1920]/85 backdrop-blur-md p-8 sm:p-10 lg:min-h-[690px] flex flex-col justify-between shadow-2xl border border-[#16303B]">
            {/* Top Zone */}
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-400/90 block mb-3.5">
                Hablemos de tu proyecto
              </span>

              <h2 className="text-3xl sm:text-[36px] font-medium text-white tracking-[-0.03em] leading-[1.14] mb-4">
                Impulsemos juntos el próximo paso de tu empresa
              </h2>

              <p className="text-[13.5px] sm:text-sm text-slate-300/90 leading-relaxed max-w-[440px]">
                Contanos tus objetivos y te asesoramos para encontrar la mejor
                solución con nuestros sistemas, integraciones y desarrollos a
                medida.
              </p>
            </div>

            {/* Bottom Zone: Divider + 3 Checkmarks + 2 Contact Pills */}
            <div className="mt-12 lg:mt-0">
              <div className="border-t border-white/10 pt-6 space-y-3 mb-7">
                {guarantees.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[2.2]" />
                    <span className="text-[13.5px] text-slate-200 font-normal">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.06] px-4 py-3.5 border border-white/10 min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Hablá con nuestro equipo:
                  </span>
                  <a
                    href="tel:+543813045007"
                    className="text-[13px] font-semibold text-white hover:text-emerald-300 transition-colors whitespace-nowrap"
                  >
                    +54 381 304-5007
                  </a>
                </div>

                <div className="rounded-xl bg-white/[0.06] px-4 py-3.5 border border-white/10 min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Escribinos:
                  </span>
                  <a
                    href="mailto:hola@sunnixsoft.com"
                    className="text-[13px] font-semibold text-white hover:text-emerald-300 transition-colors whitespace-nowrap"
                  >
                    hola@sunnixsoft.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Warm Off-White #FAF9F7 Demo Form (567 x ~690) */}
          <div className="rounded-[24px] bg-[#FAF9F7] text-slate-900 p-8 sm:p-10 lg:min-h-[690px] shadow-2xl flex flex-col justify-between">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center my-auto py-16">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-medium text-slate-950 mb-2">
                  ¡Mensaje enviado con éxito!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mb-6">
                  Nos pondremos en contacto con vos a la brevedad para coordinar
                  la demo.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#071318] text-white text-xs font-medium hover:bg-[#1E7B75] transition-colors cursor-pointer"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <div className="flex flex-col h-full justify-between">
                {/* Centered Header */}
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-3 text-[#0B1920]/75">
                    <PhoneCall className="w-8 h-8 stroke-[1.35]" />
                  </div>
                  <h3 className="text-[22px] sm:text-[24px] font-medium text-[#111827] tracking-[-0.025em] mb-2">
                    Solicitar una demo
                  </h3>
                  <p className="text-[12.5px] text-slate-500 max-w-md mx-auto leading-relaxed">
                    Completá el formulario y nos contactaremos a la brevedad
                    para coordinar una reunión y mostrarte cómo Sunnix puede
                    ayudar a tu empresa.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Row 1: Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 block"
                    >
                      Nombre
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Tu nombre completo"
                      {...register("fullName")}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                        errors.fullName ? "border-red-500" : "border-slate-200/90"
                      } text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E7B75] focus:ring-2 focus:ring-[#1E7B75]/15 transition-colors`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-500 mt-1">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Row 2: Phone & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 block"
                      >
                        Teléfono
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+54 9 381 000-0000"
                        {...register("phone")}
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                          errors.phone ? "border-red-500" : "border-slate-200/90"
                        } text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E7B75] focus:ring-2 focus:ring-[#1E7B75]/15 transition-colors`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-red-500 mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 block"
                      >
                        Email corporativo
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="nombre@empresa.com"
                        {...register("email")}
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                          errors.email ? "border-red-500" : "border-slate-200/90"
                        } text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E7B75] focus:ring-2 focus:ring-[#1E7B75]/15 transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-500 mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Company & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 block"
                      >
                        Empresa
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Nombre de tu empresa"
                        {...register("company")}
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                          errors.company
                            ? "border-red-500"
                            : "border-slate-200/90"
                        } text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E7B75] focus:ring-2 focus:ring-[#1E7B75]/15 transition-colors`}
                      />
                      {errors.company && (
                        <p className="text-[11px] text-red-500 mt-1">
                          {errors.company.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-industry"
                        className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 block"
                      >
                        Motivo
                      </label>
                      <div className="relative">
                        <select
                          id="contact-industry"
                          {...register("industry")}
                          className="w-full appearance-none px-3.5 pr-9 py-2.5 rounded-lg bg-white border border-slate-200/90 text-[13px] text-slate-900 focus:outline-none focus:border-[#1E7B75] focus:ring-2 focus:ring-[#1E7B75]/15 transition-colors cursor-pointer"
                        >
                          {subjects.map((subj, idx) => (
                            <option
                              key={idx}
                              value={idx === 0 ? "" : subj}
                              className={
                                idx === 0 ? "text-slate-400" : "text-slate-900"
                              }
                            >
                              {subj}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 block"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Contanos qué procesos querés optimizar o integrar..."
                      {...register("message")}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                        errors.message ? "border-red-500" : "border-slate-200/90"
                      } text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E7B75] focus:ring-2 focus:ring-[#1E7B75]/15 transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-500 mt-1">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Error */}
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  {/* Disclaimer */}
                  <p className="text-[11px] text-slate-400 pt-0.5">
                    Solo usaremos tus datos para responder a tu consulta.
                  </p>

                  {/* Pill CTA */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#071318] hover:bg-[#1E7B75] text-white text-[13px] font-medium transition-colors duration-200 shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      <span>
                        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                      </span>
                      <ArrowRight className="w-4 h-4 text-white stroke-[2]" />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
