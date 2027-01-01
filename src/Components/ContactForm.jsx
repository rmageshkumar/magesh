import emailjs from "@emailjs/browser";
import { useState, useRef, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiSend } from "react-icons/fi";
import { motion } from "framer-motion";
// We'll use a different approach to load reCAPTCHA
// import ReCAPTCHA from "react-google-recaptcha";

const formVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [captchaValue, setCaptchaValue] = useState(null);
  const [captchaLoaded, setCaptchaLoaded] = useState(false);
  const recaptchaRef = useRef(null);
  const captchaContainerRef = useRef(null);
  const sectionRef = useRef(null);

  // Defer reCAPTCHA loading until contact form is visible
  useEffect(() => {
    let scriptLoaded = false;

    const loadRecaptcha = () => {
      if (scriptLoaded) return;
      scriptLoaded = true;

      window.onRecaptchaLoad = () => {
        setCaptchaLoaded(true);
        if (window.grecaptcha && captchaContainerRef.current) {
          recaptchaRef.current = window.grecaptcha.render(
            captchaContainerRef.current,
            {
              sitekey: "6Ley1xQrAAAAAAzAW_w8Lm2COd0N6CanJZegdKTr",
              theme: "dark",
              callback: (value) => setCaptchaValue(value),
              "expired-callback": () => setCaptchaValue(null),
            },
          );
        }
      };

      if (window.grecaptcha) {
        window.onRecaptchaLoad();
      } else {
        const existingScript = document.querySelector(
          'script[src*="recaptcha/api.js"]',
        );
        if (!existingScript) {
          const script = document.createElement("script");
          script.src =
            "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
          script.async = true;
          script.defer = true;
          document.head.appendChild(script);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadRecaptcha();
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      delete window.onRecaptchaLoad;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    let errors = {};
    if (!formData.name) {
      errors.name = "Name is required";
    }
    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.message) {
      errors.message = "Message is required";
    }
    if (!captchaValue) {
      errors.captcha = "Please verify you are not a robot";
    }
    return errors;
  };

  const resetCaptcha = () => {
    if (window.grecaptcha && recaptchaRef.current) {
      window.grecaptcha.reset(recaptchaRef.current);
      setCaptchaValue(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validateErrors = validate();
    if (Object.keys(validateErrors).length > 0) {
      setError(validateErrors);
    } else {
      setError({});
      setIsSending(true);

      emailjs
        .send(
          "service_i6czlkb",
          "template_hom88kb",
          formData,
          "3K_0_ska66SJw7H8N",
        )
        .then((response) => {
          toast.success("Message sent successfully");
          setFormData({
            name: "",
            email: "",
            message: "",
          });
          // Reset the reCAPTCHA
          resetCaptcha();
        })
        .catch((error) => {
          console.error("Error sending email:", error);
          toast.error("Message failed to send, please try again later");
        })
        .finally(() => {
          setIsSending(false);
        });
    }
  };

  return (
    <section className="p-4 lg:w-3/4" id="contact" ref={sectionRef}>
      <Toaster />
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="my-8 text-center text-4xl font-semibold tracking-tighter"
      >
        Let's Connect
      </motion.h2>
      <motion.form
        onSubmit={handleSubmit}
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
      >
        <div className="flex flex-col space-y-4">
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row md:space-x-4"
          >
            <div className="w-full md:w-1/2 mb-4 md:mb-0">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full appearance-none rounded-lg border border-stone-50/30 bg-transparent px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
              />
              {error.name && (
                <p className="text-rose-800 text-sm mt-1">{error.name}</p>
              )}
            </div>
            <div className="w-full md:w-1/2">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full appearance-none rounded-lg border border-stone-50/30 bg-transparent px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
              />
              {error.email && (
                <p className="text-rose-800 text-sm mt-1">{error.email}</p>
              )}
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="w-full">
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full appearance-none rounded-lg border border-stone-50/30 bg-transparent px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
              rows={5}
            />
            {error.message && (
              <p className="text-rose-800 text-sm mt-1">{error.message}</p>
            )}
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="w-full flex justify-center my-4"
          >
            {/* Replace the ReCAPTCHA component with a div that will be used to render the widget */}
            <div ref={captchaContainerRef} className="g-recaptcha"></div>
            {error.captcha && (
              <p className="text-rose-800 text-sm mt-1 text-center">
                {error.captcha}
              </p>
            )}
          </motion.div>

          <motion.div variants={itemVariants} className="w-full">
            <button
              type="submit"
              className={`w-full rounded border border-stone-50/30 bg-stone-200 px-4 py-2 text-sm font-semibold text-stone-900 hover:bg-stone-300 ${
                isSending ? "cursor-not-allowed" : ""
              }`}
              disabled={isSending}
            >
              <div className="flex items-center justify-center gap-2">
                {isSending ? "Sending..." : "Send Message"}
                <FiSend />
              </div>
            </button>
          </motion.div>
        </div>
      </motion.form>
    </section>
  );
};

export default ContactForm;
