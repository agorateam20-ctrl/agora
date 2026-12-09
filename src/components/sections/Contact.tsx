import { useState, type ChangeEvent, type FormEvent } from "react";
import { ExternalLink, Info, Loader2, Mail, Send } from "lucide-react";
import { contact, projects } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

type Status = "idle" | "sending" | "sent" | "info" | "error";
type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Efface l'erreur du champ dès que l'utilisateur le modifie
    setErrors((prev) => ({ ...prev, [name]: undefined } as Errors));
    if (status !== "idle") setStatus("idle");
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Merci d'indiquer votre nom (2 caractères minimum).";
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = "Merci d'indiquer une adresse e-mail valide.";
    if (form.subject.trim().length < 3) next.subject = "Merci de préciser un sujet (3 caractères minimum).";
    if (form.message.trim().length < 10) next.message = "Votre message doit contenir au moins 10 caractères.";
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Certains champs doivent être corrigés avant l'envoi.");
      return;
    }

    // 1. Service de formulaire configuré (ex. Formspree) → envoi réel
    if (contact.formEndpoint) {
      try {
        setStatus("sending");
        const response = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!response.ok) throw new Error(`Réponse ${response.status}`);
        setStatus("sent");
        setStatusMessage("Votre message a bien été envoyé. Merci, le collectif vous répondra au plus vite !");
        setForm({ name: "", email: "", subject: "", message: "" });
      } catch {
        setStatus("error");
        setStatusMessage("L'envoi a échoué. Merci de réessayer dans un instant.");
      }
      return;
    }

    // 2. Adresse e-mail configurée → ouverture du client mail avec le message prérempli
    if (contact.email) {
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      const subject = encodeURIComponent(`[Contact AGORA] ${form.subject}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("info");
      setStatusMessage("Votre logiciel de messagerie s'est ouvert avec votre message prérempli — il ne reste qu'à l'envoyer.");
      return;
    }

    // 3. Aucun moyen d'envoi configuré → message honnête (aucune fausse confirmation)
    setStatus("info");
    setStatusMessage(
      "L'envoi du formulaire n'est pas encore configuré. Les coordonnées du collectif seront ajoutées prochainement — merci de votre patience !"
    );
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[26rem] w-[50rem] -translate-x-1/2 rounded-full bg-agora-blue/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Un projet ? Parlons-en."
          description="Une idée, un site à créer, une identité à imaginer ou une vidéo à monter — écrivez-nous, le collectif se fera un plaisir d'échanger avec vous."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Panneau d'information */}
          <Reveal className="lg:col-span-2">
            <div className="glass flex h-full flex-col rounded-3xl p-7 sm:p-8">
              <h3 className="text-lg font-bold">Le collectif à votre écoute</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                AGORA accompagne porteurs de projets, associations et
                entreprises sur toute la chaîne de création digitale — du
                développement à la communication, en passant par le design et
                la vidéo.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-agora-blue/10 text-agora-blue">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Par e-mail</h4>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-500">
                        Adresse en cours d'ajout.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-agora-purple/10 text-agora-purple">
                    <ExternalLink className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Nos applications</h4>
                    <ul className="mt-1 space-y-1">
                      {projects.map((project) => (
                        <li key={project.id}>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-sm text-slate-400 transition-colors hover:text-white"
                          >
                            {project.title} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <p className="mt-auto pt-8 text-xs leading-relaxed text-slate-500">
                Les réseaux sociaux du collectif seront ajoutés dans cette
                section dès qu'ils seront ouverts.
              </p>
            </div>
          </Reveal>

          {/* Formulaire */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass rounded-3xl p-7 sm:p-8"
              aria-label="Formulaire de contact"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Nom complet"
                  value={form.name}
                  onChange={update}
                  error={errors.name}
                  placeholder="Votre nom"
                  autoComplete="name"
                />
                <Field
                  id="email"
                  label="Adresse e-mail"
                  type="email"
                  value={form.email}
                  onChange={update}
                  error={errors.email}
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                />
              </div>

              <div className="mt-5">
                <Field
                  id="subject"
                  label="Sujet"
                  value={form.subject}
                  onChange={update}
                  error={errors.subject}
                  placeholder="De quoi souhaitez-vous parler ?"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={update}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Décrivez votre projet ou votre idée…"
                  className={`w-full resize-y rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-agora-blue/20 ${
                    errors.message ? "border-red-400/60" : "border-white/10 focus:border-agora-blue/60"
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-agora-indigo to-agora-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-agora-indigo/25 transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agora-blue"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer le message
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-400">Réponse du collectif dès que possible.</p>
              </div>

              {/* Message d'état du formulaire */}
              {status !== "idle" && statusMessage && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
                    status === "sent"
                      ? "border-agora-teal/40 bg-agora-teal/10 text-agora-teal"
                      : status === "error"
                        ? "border-red-400/40 bg-red-400/10 text-red-300"
                        : "border-agora-blue/40 bg-agora-blue/10 text-slate-200"
                  }`}
                >
                  {status === "info" && <Info className="mt-0.5 h-4 w-4 shrink-0" />}
                  <p>{statusMessage}</p>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}

function Field({ id, label, value, onChange, error, type = "text", placeholder, autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-200">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-agora-blue/20 ${
          error ? "border-red-400/60" : "border-white/10 focus:border-agora-blue/60"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
