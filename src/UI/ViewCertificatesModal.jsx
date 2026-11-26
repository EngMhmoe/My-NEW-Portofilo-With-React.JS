// Import React Hooks
import { useEffect } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Icons
import { X, ExternalLink } from "lucide-react";

// Import Motion
import { AnimatePresence, motion } from "framer-motion";

export default function ViewCertificatesModal({
  certificate,
  isOpen,
  onClose,
}) {
  // Get Translation
  const { t } = useTranslation();

  // Prevent Body Scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close With Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // View Certificates Modal Styles
  const viewCertificatesModalStyles = {
    overlay: `
      fixed
      inset-0
      z-[9999]
      flex
      items-center
      justify-center
      bg-black/85
      p-4
      backdrop-blur-md
    `,

    modal: `
      relative
      max-h-[92vh]
      w-full
      max-w-5xl
      overflow-hidden
      rounded-3xl
      border-2
      border-red-400/15
      bg-red-400/10
      shadow-[0_0_60px_rgba(220,20,60,0.2)]
    `,

    closeButton: `
      absolute
      right-6
      top-6
      z-20
      flex
      h-12
      w-12
      cursor-pointer
      items-center
      justify-center
      rounded-full
      bg-red-500/15
      text-red-500
      transition-all
      duration-1000
      shadow
      shadow-red-400/50
      hover:bg-red-600
      hover:text-blue-100
      hover:scale-110
      hover:shadow-[0_0_20px_rgba(220,20,60,0.5)]
    `,

    imageContainer: `
      flex
      max-h-[82vh]
      items-center
      justify-center
      overflow-auto
      p-5
      pt-25
    `,

    certificateImage: `
      max-h-[78vh]
      w-auto
      max-w-full
      rounded-xl
      object-contain
      shadow-2xl
    `,

    previewContainer: `
      flex
      min-h-[400px]
      flex-col
      items-center
      justify-center
      gap-6
      p-10
      text-center
    `,

    previewIcon: `
      flex
      h-20
      w-20
      items-center
      justify-center
      rounded-2xl
      border
      border-red-600/30
      bg-red-700/10
      text-red-500
    `,

    previewTitle: `
      text-4xl
      capitalize
      font-extrabold
      text-blue-100
      font-Lobster
    `,

    previewDescription: `
      max-w-md
      text-white/60
      text-lg
      font-Lobster
    `,
  };

  return (
    <AnimatePresence>
      {isOpen && certificate && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className={viewCertificatesModalStyles.overlay}
        >
          {/* Modal Container */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.5,
              y: 500,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.5,
              y: 30,
            }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={viewCertificatesModalStyles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className={viewCertificatesModalStyles.closeButton}
            >
              <X size={25} />
            </button>

            {/* /////////////////////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////////////////////// */}

            {/* Certificate Image */}
            {certificate.image ? (
              <div className={viewCertificatesModalStyles.imageContainer}>
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className={viewCertificatesModalStyles.certificateImage}
                />
              </div>
            ) : (
              <div className={viewCertificatesModalStyles.previewContainer}>
                {/* Preview Icon */}
                <div className={viewCertificatesModalStyles.previewIcon}>
                  <ExternalLink size={35} />
                </div>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Preview Title */}
                <h3
                  style={{ letterSpacing: "3px", wordSpacing: "3px" }}
                  className={viewCertificatesModalStyles.previewTitle}
                >
                  {t("certificate preview")}
                </h3>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Preview Description */}
                <p
                  style={{ letterSpacing: "1.5px", wordSpacing: "1.5px" }}
                  className={viewCertificatesModalStyles.previewDescription}
                >
                  {t("preview the certificate and view its details.")}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
