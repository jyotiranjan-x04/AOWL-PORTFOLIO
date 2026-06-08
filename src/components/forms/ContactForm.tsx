"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";

type ContactFormData = {
  name: string;
  company: string;
  phone: string;
  email: string;
  requirement: string;
  honeypot: string;
};

const requirements = [
  "Brand Identity Design",
  "Creative Campaigns",
  "Social Media Management",
  "Performance Marketing",
  "Content Creation",
  "Website Design",
  "Startup Growth Strategy",
  "Not Sure — Need Guidance",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      requirement: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot check
    if (data.honeypot) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          company: data.company,
          phone: data.phone,
          email: data.email,
          requirement: data.requirement,
        }),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-brand-white border-[3px] border-brand-black p-12 text-center shadow-[8px_8px_0px_0px_#0A0A0A]">
        <div className="text-5xl mb-4">🦉</div>
        <h3 className="font-display font-bold text-3xl uppercase text-brand-black mb-4">
          Message Received!
        </h3>
        <p className="font-body text-lg text-brand-gray-dark">
          The Owl has your message. We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-brand-white border-[3px] border-brand-black p-8 md:p-12 shadow-[8px_8px_0px_0px_#0A0A0A] space-y-6"
      noValidate
    >
      {/* Honeypot — hidden from users, catches bots */}
      <div className="absolute opacity-0 h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="honeypot">Do not fill this</label>
        <input id="honeypot" type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block font-display font-bold text-sm uppercase tracking-wider text-brand-black mb-2">
          Your Name *
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="e.g. Priya Sharma"
          className={`w-full px-4 py-3 border-[3px] font-body text-lg bg-brand-white focus:outline-none focus:border-brand-yellow transition-colors ${
            errors.name ? "border-brand-red" : "border-brand-black"
          }`}
          {...register("name", { required: "Name is required", minLength: { value: 2, message: "Name must be at least 2 characters" } })}
        />
        {errors.name && <p className="text-brand-red font-body text-sm mt-1">{errors.name.message}</p>}
      </div>

      {/* Company */}
      <div>
        <label htmlFor="contact-company" className="block font-display font-bold text-sm uppercase tracking-wider text-brand-black mb-2">
          Company / Brand *
        </label>
        <input
          id="contact-company"
          type="text"
          placeholder="e.g. Acme Corp"
          className={`w-full px-4 py-3 border-[3px] font-body text-lg bg-brand-white focus:outline-none focus:border-brand-yellow transition-colors ${
            errors.company ? "border-brand-red" : "border-brand-black"
          }`}
          {...register("company", { required: "Company is required" })}
        />
        {errors.company && <p className="text-brand-red font-body text-sm mt-1">{errors.company.message}</p>}
      </div>

      {/* Phone + Email row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-phone" className="block font-display font-bold text-sm uppercase tracking-wider text-brand-black mb-2">
            Phone *
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={`w-full px-4 py-3 border-[3px] font-body text-lg bg-brand-white focus:outline-none focus:border-brand-yellow transition-colors ${
              errors.phone ? "border-brand-red" : "border-brand-black"
            }`}
            {...register("phone", { required: "Phone is required", minLength: { value: 10, message: "Enter a valid phone number" } })}
          />
          {errors.phone && <p className="text-brand-red font-body text-sm mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-display font-bold text-sm uppercase tracking-wider text-brand-black mb-2">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="priya@acme.com"
            className={`w-full px-4 py-3 border-[3px] font-body text-lg bg-brand-white focus:outline-none focus:border-brand-yellow transition-colors ${
              errors.email ? "border-brand-red" : "border-brand-black"
            }`}
            {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" } })}
          />
          {errors.email && <p className="text-brand-red font-body text-sm mt-1">{errors.email.message}</p>}
        </div>
      </div>

      {/* Requirement dropdown */}
      <div>
        <label htmlFor="contact-requirement" className="block font-display font-bold text-sm uppercase tracking-wider text-brand-black mb-2">
          What Do You Need? *
        </label>
        <select
          id="contact-requirement"
          className={`w-full px-4 py-3 border-[3px] font-body text-lg bg-brand-white focus:outline-none focus:border-brand-yellow transition-colors appearance-none cursor-pointer ${
            errors.requirement ? "border-brand-red" : "border-brand-black"
          }`}
          {...register("requirement", { required: "Please select a requirement" })}
        >
          <option value="">Select a service…</option>
          {requirements.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        {errors.requirement && <p className="text-brand-red font-body text-sm mt-1">{errors.requirement.message}</p>}
      </div>

      {/* Submit */}
      <div className="pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center text-xl"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Start the Conversation →"}
        </Button>
      </div>

      {status === "error" && (
        <p className="text-brand-red font-body text-center mt-4">
          Something went wrong. Please try again or reach out via WhatsApp.
        </p>
      )}
    </form>
  );
}
