// Import Libraries
import { useForm, ValidationError } from "@formspree/react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import UI Components
import BackgroundDecoration from "./BackgroundDecoration";

import LottieAnimationEmail from "./LottieAnimationEmail";
import AlertDoneSendMassage from "./AlertDoneSendMassage";
import BtnSendMessage from "./BtnSendMessage";

export default function ContactForm() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Translation
  const { t } = useTranslation();

  // Formspree
  const [state, handleSubmit] = useForm("mreezeln");

  // Form Data
  const [dataInputs, setDataInputs] = useState({
    name: "",
    email: "",
    mass: "",
  });

  // Submit Form
  async function handleFormSubmit(e) {
    e.preventDefault();

    await handleSubmit(e);

    setDataInputs({
      name: "",
      email: "",
      mass: "",
    });
  }

  // Contact Form Styles
  const contactFormStyles = {
    section: `
      flex
      justify-center
    `,

    container: `
      glass-card
      xl:w-[65%]
      lg:w-[75%]
      md:w-[90%]
      w-full
      rounded-4xl
      md:p-10
      sm:p-8
      py-8
      px-6
      relative
      overflow-hidden
      backdrop-blur-sm
      transition-all
      duration-1000
      shadow-lg
      border-2
      ${
        darkMode
          ? "bg-[#ea9e9e40] border-red-300/30 shadow-red-700/20"
          : "bg-[#aa00002f] border-red-400/10 shadow-red-700/30"
      }
    `,

    form: `
      space-y-7
      capitalize
      ${darkMode ? "text-red-900" : "text-orange-100"}
    `,

    input: `
      w-full
      px-4
      py-3
      placeholder:font-Lobster
      placeholder:text-lg
      rounded-lg
      border
      border-border
      text-foreground
      placeholder:text-muted-foreground
      focus:outline-none
      transition-colors
      duration-1000
      shadow
      focus:border-red-600/50
      ${
        darkMode
          ? "bg-[#ffffffde] text-red-950 border-red-300/40 shadow-red-950/30"
          : "bg-[#d100001d] text-orange-50 border-white/15 shadow-red-600/20"
      }
    `,
  };

  return (
    <section className={contactFormStyles.section}>
      {/* Contact Container => OK */}
      <div className={contactFormStyles.container}>
        {/* Background Decoration => OK */}
        <BackgroundDecoration />

        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}

        {/* Contact Content => OK */}
        <div className="relative grid md:grid-cols-2 gap-y-10">
          {/* Contact Form => OK */}
          <form onSubmit={handleFormSubmit} className={contactFormStyles.form}>
            {/* Name Input => OK */}
            <div>
              <label htmlFor="name" className="block text-lg font-bold mb-2">
                {t("name")}
              </label>

              <input
                required
                type="text"
                id="name"
                name="Full Name"
                value={dataInputs.name}
                onChange={(e) =>
                  setDataInputs({
                    ...dataInputs,
                    name: e.target.value,
                  })
                }
                className={contactFormStyles.input}
                placeholder={t("Your Name")}
              />

              <ValidationError
                prefix="Full Name"
                field="Full Name"
                errors={state.errors}
              />
            </div>

            {/* ///////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////// */}

            {/* Email Input => OK */}
            <div>
              <label htmlFor="email" className="block text-lg font-bold mb-2">
                {t("email")}
              </label>

              <input
                required
                type="email"
                id="email"
                name="Email"
                value={dataInputs.email}
                onChange={(e) =>
                  setDataInputs({
                    ...dataInputs,
                    email: e.target.value,
                  })
                }
                className={contactFormStyles.input}
                placeholder="Example@email.com"
              />

              <ValidationError
                prefix="Email"
                field="Email"
                errors={state.errors}
              />
            </div>

            {/* ///////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////// */}

            {/* Message Input => OK */}
            <div>
              <label htmlFor="message" className="block text-lg font-bold mb-2">
                {t("message")}
              </label>

              <textarea
                required
                id="message"
                name="Message"
                rows={4}
                value={dataInputs.mass}
                onChange={(e) =>
                  setDataInputs({
                    ...dataInputs,
                    mass: e.target.value,
                  })
                }
                className={contactFormStyles.input}
                placeholder={`${t("Tell me about your project")}...`}
              />

              <ValidationError
                prefix="Message"
                field="Message"
                errors={state.errors}
              />
            </div>

            {/* ///////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////// */}

            {/* Send Message Button => OK */}
            <BtnSendMessage state={state} />

            {/* ///////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////// */}

            {/* Success Message => OK */}
            {state.succeeded && <AlertDoneSendMassage />}
          </form>

          {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Contact Animation => OK */}
          <LottieAnimationEmail />
        </div>
      </div>
    </section>
  );
}
