import {
  useState,
} from "react";

import {
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import {
  services,
} from "@/data/services";

import {
  siteConfig,
} from "@/config/site.config";

const initialForm = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "",
  origin: "",
  destination: "",
  merchandise: "",
  message: "",
};

const ContactForm = () => {
  const [
    form,
    setForm,
  ] = useState(
    initialForm
  );

  const [
    submitted,
    setSubmitted,
  ] = useState(false);

  const handleChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setForm(
      (current) => ({
        ...current,
        [name]: value,
      })
    );

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (
    event
  ) => {
    event.preventDefault();

    const subject =
      `Demande de devis MTTS - ${
        form.service ||
        "Service logistique"
      }`;

    const body = `
Bonjour MTTS,

Je souhaite obtenir des informations ou un devis concernant une opération logistique.

Nom : ${form.name}
Entreprise : ${form.company || "Non renseignée"}
Téléphone : ${form.phone}
Email : ${form.email}

Service : ${form.service || "Non précisé"}
Lieu de départ : ${form.origin || "Non précisé"}
Destination : ${form.destination || "Non précisée"}
Type de marchandise : ${form.merchandise || "Non précisé"}

Message :
${form.message || "Aucun message complémentaire"}

Cordialement,
${form.name}
    `.trim();

    const mailto =
      `mailto:${siteConfig.email}` +
      `?subject=${encodeURIComponent(
        subject
      )}` +
      `&body=${encodeURIComponent(
        body
      )}`;

    setSubmitted(true);

    window.location.href =
      mailto;
  };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="
        rounded-[30px]
        border
        border-mtts-navy-950/[0.07]
        bg-white
        p-6
        shadow-soft
        sm:p-8
        lg:p-10
      "
    >
      <div>
        <p
          className="
            mtts-eyebrow
            text-mtts-blue-600
          "
        >
          Votre demande
        </p>

        <h2
          className="
            mt-4
            text-2xl
            font-semibold
            text-mtts-navy-950
            sm:text-3xl
          "
        >
          Parlez-nous de votre
          opération.
        </h2>

        <p
          className="
            mt-4
            max-w-xl
            text-sm
            leading-7
            text-mtts-slate-600
          "
        >
          Donnez-nous quelques
          informations pour nous
          permettre de comprendre
          votre besoin.
        </p>
      </div>

      <div
        className="
          mt-9
          grid
          gap-5
          sm:grid-cols-2
        "
      >
        <Field
          label="Nom complet"
          required
        >
          <input
            type="text"
            name="name"
            value={
              form.name
            }
            onChange={
              handleChange
            }
            required
            placeholder="Votre nom"
            className="mtts-input"
          />
        </Field>

        <Field label="Entreprise">
          <input
            type="text"
            name="company"
            value={
              form.company
            }
            onChange={
              handleChange
            }
            placeholder="Nom de l'entreprise"
            className="mtts-input"
          />
        </Field>

        <Field
          label="Téléphone"
          required
        >
          <input
            type="tel"
            name="phone"
            value={
              form.phone
            }
            onChange={
              handleChange
            }
            required
            placeholder="+237 ..."
            className="mtts-input"
          />
        </Field>

        <Field
          label="Email"
          required
        >
          <input
            type="email"
            name="email"
            value={
              form.email
            }
            onChange={
              handleChange
            }
            required
            placeholder="email@entreprise.com"
            className="mtts-input"
          />
        </Field>

        <Field label="Service recherché">
          <select
            name="service"
            value={
              form.service
            }
            onChange={
              handleChange
            }
            className="mtts-input"
          >
            <option value="">
              Choisir un service
            </option>

            {services.map(
              (service) => (
                <option
                  key={
                    service.id
                  }
                  value={
                    service.title
                  }
                >
                  {
                    service.title
                  }
                </option>
              )
            )}
          </select>
        </Field>

        <Field label="Type de marchandise">
          <input
            type="text"
            name="merchandise"
            value={
              form.merchandise
            }
            onChange={
              handleChange
            }
            placeholder="Conteneur, fret..."
            className="mtts-input"
          />
        </Field>

        <Field label="Lieu de départ">
          <input
            type="text"
            name="origin"
            value={
              form.origin
            }
            onChange={
              handleChange
            }
            placeholder="Ex. Douala"
            className="mtts-input"
          />
        </Field>

        <Field label="Destination">
          <input
            type="text"
            name="destination"
            value={
              form.destination
            }
            onChange={
              handleChange
            }
            placeholder="Ex. N'Djamena"
            className="mtts-input"
          />
        </Field>

        <Field
          label="Message"
          className="
            sm:col-span-2
          "
        >
          <textarea
            name="message"
            value={
              form.message
            }
            onChange={
              handleChange
            }
            rows={6}
            placeholder="Décrivez brièvement votre besoin..."
            className="
              mtts-input
              resize-none
            "
          />
        </Field>
      </div>

      <div
        className="
          mt-7
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <p
          className="
            max-w-md
            text-xs
            leading-5
            text-mtts-slate-400
          "
        >
          En envoyant cette demande,
          votre application de
          messagerie s'ouvrira avec
          les informations déjà
          préparées.
        </p>

        <button
          type="submit"
          className="
            group
            inline-flex
            min-h-14
            shrink-0
            items-center
            justify-center
            gap-3
            rounded-full
            bg-mtts-blue-500
            px-7
            text-sm
            font-bold
            text-white
            shadow-[0_12px_35px_rgba(10,164,250,.25)]
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:bg-mtts-blue-600
          "
        >
          Envoyer ma demande

          <ArrowUpRight
            size={18}
            className="
              transition-transform
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
            "
          />
        </button>
      </div>

      {submitted && (
        <div
          className="
            mt-6
            flex
            items-start
            gap-3
            rounded-2xl
            bg-mtts-blue-500/[0.07]
            p-4
            text-sm
            text-mtts-navy-950
          "
        >
          <CheckCircle2
            size={19}
            className="
              mt-0.5
              shrink-0
              text-mtts-blue-600
            "
          />

          Votre demande a été
          préparée dans votre
          application de messagerie.
        </div>
      )}
    </form>
  );
};

const Field = ({
  label,
  required = false,
  children,
  className = "",
}) => {
  return (
    <label
      className={`
        block
        ${className}
      `}
    >
      <span
        className="
          mb-2.5
          block
          text-xs
          font-bold
          text-mtts-navy-950
        "
      >
        {label}

        {required && (
          <span
            className="
              ml-1
              text-mtts-blue-500
            "
          >
            *
          </span>
        )}
      </span>

      {children}
    </label>
  );
};

export default ContactForm;