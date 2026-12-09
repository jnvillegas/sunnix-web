import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "El nombre completo debe tener al menos 2 caracteres")
    .max(80, "Nombre demasiado largo"),
  email: z
    .string()
    .email("Ingresá un correo electrónico empresarial válido")
    .refine(
      (email) => !email.endsWith("@gmail.com") || true, // Allow for testing, but encourage business email
      { message: "Por favor utilizá tu correo corporativo" }
    ),
  phone: z
    .string()
    .min(8, "Ingresá un número de teléfono válido (mínimo 8 dígitos)")
    .max(20, "Teléfono inválido"),
  company: z
    .string()
    .min(2, "Ingresá el nombre o razón social de tu empresa")
    .max(100, "Nombre de empresa demasiado largo"),
  industry: z.string().optional(),
  message: z
    .string()
    .min(10, "Por favor contanos brevemente qué procesos te gustaría optimizar")
    .max(1000, "El mensaje no puede superar los 1000 caracteres"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
