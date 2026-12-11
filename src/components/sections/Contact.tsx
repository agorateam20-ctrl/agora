import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, ExternalLink, Info, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { contact, projects } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Status = "idle" | "sending" | "sent" | "info" | "error";
type FieldName = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<FieldName, string>>;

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

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined } as Errors));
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

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Certains champs doivent être corrigés avant l'envoi.");
      return;
    }

    // A configured form service remains the first choice for real submissions.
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

    // If only a public e-mail is configured, prepare a message in the visitor's mail app.
    if (contact.email) {
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      const subject = encodeURIComponent(`[Contact AGORA] ${form.subject}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("info");
      setStatusMessage("Votre logiciel de messagerie s'est ouvert avec votre message prérempli — il ne reste qu'à l'envoyer.");
      return;
    }

    // No false success state is shown until an actual sending method is configured.
    setStatus("info");
    setStatusMessage("L'envoi du formulaire n'est pas encore configuré. Les coordonnées du collectif seront ajoutées prochainement — merci de votre patience !");
  };

  return (
    <section id="contact" className="contact-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Contact"
          title="Un projet ? Parlons-en."
          description="Une idée, un site à créer, une identité à imaginer ou une vidéo à monter — écrivez-nous, le collectif se fera un plaisir d'échanger avec vous."
        />

        <div className="contact-layout">
          <Reveal className="contact-aside-wrap">
            <aside className="contact-aside">
              <p className="contact-aside-kicker">AGORA / À votre écoute</p>
              <h3>Construisons la suite ensemble.</h3>
              <p className="contact-aside-copy">
                AGORA accompagne porteurs de projets, associations et entreprises sur toute la chaîne de création digitale — du développement à la communication, en passant par le design et la vidéo.
              </p>

              <div className="contact-links">
                <div className="contact-link-row">
                  <span className="contact-link-icon"><Mail size={17} aria-hidden="true" /></span>
                  <div>
                    <h4>Par e-mail</h4>
                    {contact.email ? (
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    ) : (
                      <p>Adresse en cours d'ajout.</p>
                    )}
                  </div>
                </div>

                {contact.whatsapp && (
                  <div className="contact-link-row">
                    <span className="contact-link-icon"><MessageCircle size={17} aria-hidden="true" /></span>
                    <div>
                      <h4>WhatsApp</h4>
                      <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer noopener">
                        Écrire au collectif <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                <div className="contact-link-row">
                  <span className="contact-link-icon"><ExternalLink size={17} aria-hidden="true" /></span>
                  <div>
                    <h4>Nos applications</h4>
                    <ul className="contact-project-links">
                      {projects.map((project) => (
                        <li key={project.id}>
                          <a href={project.url} target="_blank" rel="noreferrer noopener">
                            {project.title} <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {contact.socials.length > 0 ? (
                <ul className="contact-socials" aria-label="Réseaux sociaux d'AGORA">
                  {contact.socials.map((social) => (
                    <li key={social.label}>
                      <a href={social.url} target="_blank" rel="noreferrer noopener" aria-label={social.label}>
                        {social.icon ? <social.icon size={17} aria-hidden="true" /> : social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="contact-aside-note">Les réseaux sociaux du collectif seront ajoutés dans cette section dès qu'ils seront ouverts.</p>
              )}
            </aside>
          </Reveal>

          <Reveal delay={0.08} className="contact-form-wrap">
            <form onSubmit={onSubmit} noValidate className="contact-form" aria-label="Formulaire de contact">
              <div className="contact-form-intro">
                <p className="section-kicker">Écrivez-nous</p>
                <p>Décrivez votre idée, le collectif vous répondra dès que possible.</p>
              </div>

              <div className="contact-field-grid">
                <Field id="name" label="Nom complet" value={form.name} onChange={update} error={errors.name} placeholder="Votre nom" autoComplete="name" />
                <Field id="email" label="Adresse e-mail" type="email" value={form.email} onChange={update} error={errors.email} placeholder="vous@exemple.com" autoComplete="email" />
              </div>

              <div className="contact-field">
                <Field id="subject" label="Sujet" value={form.subject} onChange={update} error={errors.subject} placeholder="De quoi souhaitez-vous parler ?" />
              </div>

              <div className="contact-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={update}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Décrivez votre projet ou votre idée…"
                  className={errors.message ? "has-error" : ""}
                />
                {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
              </div>

              <div className="contact-submit-row">
                <button type="submit" disabled={status === "sending"} className="contact-submit">
                  {status === "sending" ? <Loader2 size={16} className="is-spinning" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                  {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
                </button>
                <p>Réponse du collectif dès que possible.</p>
              </div>

              {status !== "idle" && statusMessage && (
                <div role={status === "error" ? "alert" : "status"} className={`contact-status contact-status-${status}`}>
                  {status === "info" && <Info size={16} aria-hidden="true" />}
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
  id: Exclude<FieldName, "message">;
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}

function Field({ id, label, value, onChange, error, type = "text", placeholder, autoComplete }: FieldProps) {
  return (
    <div className="contact-field">
      <label htmlFor={id}>{label}</label>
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
        className={error ? "has-error" : ""}
      />
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  );
}
