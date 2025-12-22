import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X, CheckCircle, AlertCircle, Send } from "lucide-react";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const formSchema = z.object({
    role: z.string().min(1, "Please select your role"),
    fullName: z.string().trim().min(2, "Name is required"),
    mobile: z.string().trim().min(10, "Valid mobile number is required"),
    email: z.string().trim().email("Valid email is required"),
    productCategory: z.string().min(1, "Please select a category"),
    message: z.string().min(1, "Message is required"),
    schoolName: z.string().optional(),
    district: z.string().optional(),
    quantity: z.string().optional(),
});

const EnquiryPopup = ({ open, onOpenChange, defaultCategory = "" }) => {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            role: "",
            fullName: "",
            mobile: "",
            email: "",
            productCategory: defaultCategory,
            message: "",
            schoolName: "",
            district: "",
            quantity: "",
        },
    });

    const { handleSubmit, register, reset, formState: { errors } } = form;

    const sendAdminEmail = async (values) => {
        try {
            const pathname = typeof window !== "undefined" ? window.location.pathname : "";
            await addDoc(collection(db, "mail"), {
                to: ["info@bulkbridge.co.in"],
                message: {
                    subject: `New Lead - ${values.fullName}`,
                    text: `
New Enquiry Submitted (Popup):

Name: ${values.fullName}
Role: ${values.role}
Email: ${values.email}
Mobile: ${values.mobile}
Category: ${values.productCategory}
School: ${values.schoolName || "N/A"}
District: ${values.district || "N/A"}
Quantity: ${values.quantity || "N/A"}
Message: ${values.message || "N/A"}
Date: ${new Date().toLocaleString()}
                    `,
                    html: `
                    <div style="font-family: Arial, sans-serif; padding: 20px;">
                        <h2 style="color: #1E3A8A;">New Lead Enquiry</h2>
                        <table style="border-collapse: collapse; width: 100%; margin-top: 12px;">
                            <tr><td><strong>Name</strong></td><td>${values.fullName}</td></tr>
                            <tr><td><strong>Role</strong></td><td>${values.role}</td></tr>
                            <tr><td><strong>Email</strong></td><td>${values.email}</td></tr>
                            <tr><td><strong>Mobile</strong></td><td>${values.mobile}</td></tr>
                            <tr><td><strong>Category</strong></td><td>${values.productCategory}</td></tr>
                            <tr><td><strong>School</strong></td><td>${values.schoolName || "N/A"}</td></tr>
                            <tr><td><strong>District</strong></td><td>${values.district || "N/A"}</td></tr>
                            <tr><td><strong>Quantity</strong></td><td>${values.quantity || "N/A"}</td></tr>
                            <tr><td><strong>Message</strong></td><td>${values.message || "N/A"}</td></tr>
                        </table>
                        <p style="margin-top: 15px;">Date: ${new Date().toLocaleString()}</p>
                        <a href="mailto:${values.email}"
                            style="display:inline-block;margin-top:15px;padding:10px 20px;background:#1E3A8A;color:white;text-decoration:none;border-radius:8px;font-weight:bold;">
                            Reply to Lead
                        </a>
                    </div>
                `
                }
            });
            console.log("📬 Email Trigger Document Created for Popup ✓");
        } catch (error) {
            console.error("❌ Error sending email:", error);
        }
    };

    const onSubmit = async (values) => {
        setIsSubmitting(true);
        try {
            await addDoc(collection(db, "home_leads"), {
                ...values,
                formType: "General/Product Enquiry (Popup)",
                sourcePage: window.location.pathname,
                submittedAt: serverTimestamp(),
            });

            await sendAdminEmail(values);

            setSubmitted(true);
            reset();
            setTimeout(() => {
                setSubmitted(false);
                onOpenChange(false);
            }, 5000);
        } catch (err) {
            console.error("Error submitting enquiry:", err);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all duration-300">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative border border-gray-100">

                <button
                    onClick={() => onOpenChange(false)}
                    className="absolute top-5 right-5 p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-all duration-200 z-10 group"
                >
                    <X className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                </button>

                {submitted ? (
                    <div className="p-16 flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-300">
                        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-2">
                            <CheckCircle className="w-12 h-12 text-green-500" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-2 font-poppins">Thank You!</h3>
                            <p className="text-gray-500 text-lg max-w-sm mx-auto">
                                We have received your enquiry and will get back to you shortly.
                            </p>
                        </div>
                        <button
                            onClick={() => onOpenChange(false)}
                            className="px-10 py-3.5 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg"
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <div className="p-8 sm:p-10">
                        <div className="mb-8 text-center sm:text-left">
                            <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                                Get in Touch
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 mb-3 font-poppins">
                                Request a Quote
                            </h2>
                            <p className="text-gray-500 text-base max-w-md">
                                Fill out the form below and our team will get back to you with the best pricing.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">Full Name *</label>
                                    <input
                                        {...register("fullName")}
                                        placeholder="Rajesh Kumar"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                    />
                                    {errors.fullName && <p className="text-red-500 text-xs flex items-center gap-1 font-medium"><AlertCircle className="w-3" /> {errors.fullName.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">Role *</label>
                                    <div className="relative">
                                        <select
                                            {...register("role")}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Role</option>
                                            <option value="School Admin">School Admin</option>
                                            <option value="Principal">Principal</option>
                                            <option value="Teacher">Teacher</option>
                                            <option value="Parent">Parent</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                    {errors.role && <p className="text-red-500 text-xs flex items-center gap-1 font-medium"><AlertCircle className="w-3" /> {errors.role.message}</p>}
                                </div>
                            </div>

                            {/* School & District */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">School Name</label>
                                    <input
                                        {...register("schoolName")}
                                        placeholder="School Name (if applicable)"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">District / City</label>
                                    <input
                                        {...register("district")}
                                        placeholder="Coimbatore"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">Quantity</label>
                                    <div className="relative">
                                        <select
                                            {...register("quantity")}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Quantity</option>
                                            <option value="1-50">1-50 Sets</option>
                                            <option value="50-200">50-200 Sets</option>
                                            <option value="200-500">200-500 Sets</option>
                                            <option value="500+">500+ Sets</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">Mobile Number *</label>
                                    <input
                                        {...register("mobile")}
                                        placeholder="+91 98765 43210"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                    />
                                    {errors.mobile && <p className="text-red-500 text-xs flex items-center gap-1 font-medium"><AlertCircle className="w-3" /> {errors.mobile.message}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">Email Address *</label>
                                    <input
                                        {...register("email")}
                                        placeholder="rajesh@example.com"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                    />
                                    {errors.email && <p className="text-red-500 text-xs flex items-center gap-1 font-medium"><AlertCircle className="w-3" /> {errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-gray-700">Interested In *</label>
                                    <div className="relative">
                                        <select
                                            {...register("productCategory")}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Category</option>
                                            <option value="Uniforms">Uniforms</option>
                                            <option value="Sock & Accessories">Sock & Accessories</option>
                                            <option value="Jackets & Coats">Jackets & Coats</option>
                                            <option value="Fabric">Fabric</option>
                                            <option value="Sport Wear">Sport Wear</option>
                                            <option value="Institutional Shoes">Institutional Shoes</option>
                                            <option value="General">General Enquiry</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                    {errors.productCategory && <p className="text-red-500 text-xs flex items-center gap-1 font-medium"><AlertCircle className="w-3" /> {errors.productCategory.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-gray-700">Message *</label>
                                <textarea
                                    {...register("message")}
                                    rows="3"
                                    placeholder="Tell us more about your requirements..."
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 resize-none placeholder:text-gray-400"
                                ></textarea>
                                {errors.message && <p className="text-red-500 text-xs flex items-center gap-1 font-medium"><AlertCircle className="w-3" /> {errors.message.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transform hover:-translate-y-0.5 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {isSubmitting ? "Sending..." : "Submit Enquiry"}
                                {!isSubmitting && <Send className="w-5 h-5" />}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EnquiryPopup;
