"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiSend, FiLoader, FiCheckCircle, FiXCircle } from "react-icons/fi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialFormData = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

const containerVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

const fieldVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function ContactForm() {
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState("idle");

    const validate = (data) => {
        const nextErrors = {};

        if (!data.name.trim()) {
            nextErrors.name = "Please enter your name.";
        }

        if (!data.email.trim()) {
            nextErrors.email = "Please enter your email.";
        } else if (!EMAIL_REGEX.test(data.email.trim())) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!data.subject.trim()) {
            nextErrors.subject = "Please enter a subject.";
        }

        if (!data.message.trim()) {
            nextErrors.message = "Please enter a message.";
        }

        return nextErrors;
    };

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validate(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            console.error(
                "Missing EmailJS environment variables. Check NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY."
            );
            setStatus("error");
            return;
        }

        setIsSubmitting(true);
        setStatus("idle");

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
                { publicKey }
            );

            setStatus("success");
            setFormData(initialFormData);
        } catch (error) {
            console.error("EmailJS send failed:", error);
            setStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClasses =
        "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm transition-all duration-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-primary dark:focus:ring-primary/30";

    const labelClasses =
        "mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400";

    const errorClasses = "mt-1.5 text-xs font-medium text-red-500";

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="rounded-2xl border-2 border-gray-300 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-xl dark:shadow-none"
        >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <motion.div variants={fieldVariants}>
                    <div className="space-y-4">
                        <h2 className="text-2xl uppercase font-bold">Send Your Message</h2>
                        <p className="text-gray-400">Have a question, an exciting project idea, or a potential collaboration in mind? We&apos;d love to hear from you. Send us a message using the form below, and we&apos;ll get back to you as soon as possible. Let&apos;s build something amazing together.
                        </p>
                    </div>
                </motion.div>
                <motion.div variants={fieldVariants}>
                    <label htmlFor="name" className={labelClasses}>
                        Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputClasses}
                        placeholder="Your full name"
                    />
                    {errors.name && (
                        <p id="name-error" className={errorClasses} role="alert">
                            {errors.name}
                        </p>
                    )}
                </motion.div>

                <motion.div variants={fieldVariants}>
                    <label htmlFor="email" className={labelClasses}>
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={inputClasses}
                        placeholder="you@example.com"
                    />
                    {errors.email && (
                        <p id="email-error" className={errorClasses} role="alert">
                            {errors.email}
                        </p>
                    )}
                </motion.div>

                <motion.div variants={fieldVariants}>
                    <label htmlFor="subject" className={labelClasses}>
                        Subject
                    </label>
                    <input
                        id="subject"
                        name="subject"
                        type="text"
                        autoComplete="off"
                        value={formData.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        className={inputClasses}
                        placeholder="What's this about?"
                    />
                    {errors.subject && (
                        <p id="subject-error" className={errorClasses} role="alert">
                            {errors.subject}
                        </p>
                    )}
                </motion.div>

                <motion.div variants={fieldVariants}>
                    <label htmlFor="message" className={labelClasses}>
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        autoComplete="off"
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={`${inputClasses} resize-none`}
                        placeholder="Tell me about your project or idea..."
                    />
                    {errors.message && (
                        <p id="message-error" className={errorClasses} role="alert">
                            {errors.message}
                        </p>
                    )}
                </motion.div>

                <motion.div variants={fieldVariants}>
                    <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60 dark:bg-primary dark:hover:bg-primary"
                    >
                        {isSubmitting ? (
                            <>
                                <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
                                Sending...
                            </>
                        ) : (
                            <>
                                Send Message
                                <FiSend className="h-4 w-4" aria-hidden="true" />
                            </>
                        )}
                    </motion.button>
                </motion.div>

                <div aria-live="polite" className="min-h-px">
                    <AnimatePresence mode="wait">
                        {status === "success" && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.3 }}
                                className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400"
                            >
                                <FiCheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                Your message has been sent. I&apos;ll get back to you soon.
                            </motion.div>
                        )}

                        {status === "error" && (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.3 }}
                                className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
                            >
                                <FiXCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                Something went wrong. Please try again or email me directly.
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </form>
        </motion.div>
    );
}