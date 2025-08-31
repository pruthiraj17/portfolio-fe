import React, { useState } from "react";
import Toast from "./Toast";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import SectionHeader from "./SectionHeader";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGithub, FaLinkedinIn, FaUndo, FaInstagram } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { contactData } from "../data/contact";
import { useContactForm } from '../hooks/useContactForm';

const ContactSection = () => {
    const { darkMode } = useTheme();
    const { contactInfo, socialLinks, formPlaceholders } = contactData;
    const [submitStatus, setSubmitStatus] = useState(null);
    const [toast, setToast] = useState({ show: false, message: "", type: "" });
    const { status, submitForm } = useContactForm();

    // Define validation schema with Zod
    const contactSchema = z.object({
        name: z.string().trim().min(4, "Name must be at least 4 characters"),
        email: z.string().trim().email("Please enter a valid email address").refine(
            (val) => val !== "pruthirajjsp@gmail.com",
            {
                message: "Please use an email other than mine.",
            }
        ),
        subject: z.string().trim().min(5, "Subject must be at least 5 characters"),
        message: z.string().trim().min(10, "Message must be at least 10 characters"),
    });

    // Initialize React Hook Form with Zod resolver and validation modes
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isValid },
    } = useForm({
        resolver: zodResolver(contactSchema),
        mode: "all", // Validates on change, blur, and submit
        reValidateMode: "onChange", // Re-validates on every change after initial validation failure
        criteriaMode: "all", // Collects all validation errors
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    // Form submission handler
    const onSubmit = async (data) => {
        setSubmitStatus(null);
        try {
            await submitForm(data);
            setSubmitStatus("success");
            reset();
            setTimeout(() => {
                setSubmitStatus(null);
            }, 4000);
        } catch (error) {
            // Check for backend rate limit error
            if (error?.response?.status === 429 && error?.response?.data?.error === 'Limit reached for today') {
                setToast({ show: true, message: "You have reached the request limit for today from this email.", type: "error" });
            } else {
                setToast({ show: true, message: "Failed to send message. Please try again later.", type: "error" });
            }
            console.error("Contact form submission failed:", error);
        }
    };

    // Handle form submission errors (validation failures on submit)
    const onError = (formErrors) => {
        console.error("Form validation failed:", formErrors);
        setToast({ show: true, message: "Please correct the errors in the form and try again.", type: "error" });
    };

    // Icons for contact info using React Icons
    const renderIcon = (iconName) => {
        switch (iconName) {
            case "location":
                return <FaMapMarkerAlt className="w-5 h-5" />;
            case "email":
                return <FaEnvelope className="w-5 h-5" />;
            case "phone":
                return <FaPhone className="w-5 h-5" />;
            default:
                return null;
        }
    };

    // Function to render social icons
    const getSocialIcon = (iconName) => {
        switch (iconName) {
            case "FaGithub":
                return <FaGithub className="w-5 h-5" />;
            case "FaLinkedinIn":
                return <FaLinkedinIn className="w-5 h-5" />;
            case "FaInstagram":
                return <FaInstagram className="w-5 h-5" />;
            case "SiLeetcode":
                return <SiLeetcode className="w-5 h-5" />;
            default:
                return null;
        }
    };

    return (
        <>
            {toast.show && (
                <Toast message={toast.message} type={toast.type} onClose={() => setToast({ show: false, message: "", type: "" })} />
            )}
            <section
            id="contact"
            className={`py-20 transition-colors duration-300 ${darkMode
                    ? 'bg-gradient-to-br from-white to-gray-100'
                    : 'bg-gradient-to-br from-[#070E1B] to-[#0A101E]'
                }`}
        >
            <div className="container mx-auto px-4">
                <SectionHeader text="Contact Me" />

                <div className="grid md:grid-cols-3 gap-10">
                    {/* Contact Info */}
                    <div>
                        <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-gray-800' : 'text-white'
                            }`}>Get In Touch</h3>

                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="flex">
                                    <div className={`flex-shrink-0 h-10 w-10 rounded-full bg-opacity-20 flex items-center justify-center text-[#FEC544] ${darkMode
                                            ? 'bg-gray-200'
                                            : 'bg-gray-800'
                                        }`}>
                                        {renderIcon(info.icon)}
                                    </div>
                                    <div className="ml-4">
                                        <h4 className={`text-lg font-medium ${darkMode ? 'text-gray-800' : 'text-white'
                                            }`}>{info.title}</h4>
                                        {info.details.map((detail, i) => (
                                            <p key={i} className={`${darkMode ? 'text-gray-600' : 'text-gray-300'
                                                }`}>{detail}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8">
                            <h4 className={`text-lg font-medium mb-3 ${darkMode ? 'text-gray-800' : 'text-white'
                                }`}>Visit my social profiles</h4>
                            <div className="flex space-x-4">
                                {socialLinks.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`h-10 w-10 rounded-full flex items-center justify-center hover:bg-[#FEC544] hover:text-white transition-colors duration-300 ${darkMode
                                                ? 'bg-gray-200 text-gray-700'
                                                : 'bg-gray-800 text-gray-300'
                                            }`}
                                        aria-label={link.ariaLabel}
                                    >
                                        {getSocialIcon(link.icon)}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="md:col-span-2">
                        <div className={`rounded-lg p-8 shadow-md ${darkMode ? 'bg-gray-50' : 'bg-gray-800'
                            }`}>
                            <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-gray-800' : 'text-white'
                                }`}>Send Message</h3>

                            {submitStatus === "success" && (
                                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg animate-fadeIn">
                                    Your message has been sent successfully. I'll get back to you soon!
                                </div>
                            )}

                            <form onSubmit={handleSubmit(onSubmit, onError)}>
                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label htmlFor="name" className={`block mb-1 ${darkMode ? 'text-gray-700' : 'text-gray-300'
                                            }`}>Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder={formPlaceholders.name}
                                            {...register("name")}
                                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${darkMode
                                                    ? 'bg-white text-gray-800'
                                                    : 'bg-gray-700 text-white'
                                                } ${errors.name
                                                    ? "border-red-500 focus:ring-red-200"
                                                    : darkMode
                                                        ? "border-gray-300 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                                        : "border-gray-600 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                                } transition-colors duration-300`}
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className={`block mb-1 ${darkMode ? 'text-gray-700' : 'text-gray-300'
                                            }`}>Your Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder={formPlaceholders.email}
                                            {...register("email")}
                                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${darkMode
                                                    ? 'bg-white text-gray-800'
                                                    : 'bg-gray-700 text-white'
                                                } ${errors.email
                                                    ? "border-red-500 focus:ring-red-200"
                                                    : darkMode
                                                        ? "border-gray-300 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                                        : "border-gray-600 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                                } transition-colors duration-300`}
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="subject" className={`block mb-1 ${darkMode ? 'text-gray-700' : 'text-gray-300'
                                        }`}>Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        placeholder={formPlaceholders.subject}
                                        {...register("subject")}
                                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${darkMode
                                                ? 'bg-white text-gray-800'
                                                : 'bg-gray-700 text-white'
                                            } ${errors.subject
                                                ? "border-red-500 focus:ring-red-200"
                                                : darkMode
                                                    ? "border-gray-300 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                                    : "border-gray-600 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                            } transition-colors duration-300`}
                                    />
                                    {errors.subject && (
                                        <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>
                                    )}
                                </div>

                                <div className="mb-6">
                                    <label htmlFor="message" className={`block mb-1 ${darkMode ? 'text-gray-700' : 'text-gray-300'
                                        }`}>Your Message</label>
                                    <textarea
                                        id="message"
                                        rows="5"
                                        placeholder={formPlaceholders.message}
                                        {...register("message")}
                                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${darkMode
                                                ? 'bg-white text-gray-800'
                                                : 'bg-gray-700 text-white'
                                            } ${errors.message
                                                ? "border-red-500 focus:ring-red-200"
                                                : darkMode
                                                    ? "border-gray-300 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                                    : "border-gray-600 focus:ring-[#FEC544]/20 focus:border-[#FEC544]"
                                            } transition-colors duration-300`}
                                    ></textarea>
                                    {errors.message && (
                                        <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
                                    )}
                                </div>

                                <div className="flex flex-col md:flex-row gap-4">
                                    <button
                                        type="submit"
                                        disabled={!isValid || isSubmitting}
                                        className={`font-semibold px-6 py-3 rounded-lg shadow transition-colors duration-200 w-full md:w-auto flex items-center justify-center gap-2 ${!isValid || isSubmitting
                                                ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                                                : "bg-[#FEC544] text-[#060F1B] hover:bg-yellow-400"
                                            }`}
                                    >
                                        {isSubmitting ? (
                                            <>Sending...</>
                                        ) : (
                                            <>
                                                Send
                                                <FaEnvelope className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>
                                        <button
                                            type="button"
                                            onClick={() => reset()}
                                            className="font-semibold px-3 py-2 rounded-lg shadow transition-colors duration-200 flex items-center justify-center gap-1 bg-gray-300 text-gray-800 hover:bg-gray-400"
                                        >
                                            <FaUndo className="w-4 h-4 mr-1" />
                                            Reset
                                        </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
};

export default ContactSection;