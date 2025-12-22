import React, { useState } from 'react';
import EnquirySection from '../../components/EnquirySection';
import { MapPin, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';

const ContactUs = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "What types of orders do you handle?",
            answer: "We handle both bulk institutional orders (large-quantity school uniforms, shoes, institutional uniforms) and retail orders (smaller quantities for individuals or small groups). Whether you’re sourcing uniforms for a school in Tamil Nadu or placing a retail order in India, BulkBridge can help."
        },
        {
            question: "How do I place a bulk order for school uniforms?",
            answer: "Contact us via our website enquiry form or email. Provide your institution name, quantities, sizes, customisation details (logo, colours, etc). After we send you a quote, you pay 70% advance, we start production, and the remaining 30% is due on or before delivery."
        },
        {
            question: "What is the payment process for bulk orders?",
            answer: "You’ll pay 70% of the quoted amount as advance to confirm the order. The remaining 30% must be paid at or before delivery/shipment. For retail orders, the same payment terms apply unless specified otherwise."
        },
        {
            question: "What are your delivery options and lead times?",
            answer: "We offer in-house delivery, third-party courier service, or customer pickup from our warehouse. Lead-times depend on quantity and customisation — typical timeline is stated in your quote. We handle logistics end-to-end across India."
        },
        {
            question: "Can I customise the school uniforms (logo, colours, design)?",
            answer: "Yes — we provide customisation options including logos, colour codes specific to your school or institution, and design details. Since this is a “customised school uniform bulk” service, once you approve the specification, no returns are allowed on those customised items (except for manufacturing defects)."
        },
        {
            question: "What is your return/exchange policy?",
            answer: "Our policy covers only genuine manufacturing defects (material or workmanship flaws). You must notify us within 3-7 days of delivery, include photo evidence and order details. We will review and, if accepted, replace or adjust the defective items. No returns/exchanges for change of mind, sizing errors, or customisation after approval."
        },
        {
            question: "Do you accept retail orders or only bulk?",
            answer: "We accept both. Whether you’re placing an institutional bulk order (for a school) or a smaller retail order (for a few students), we can accommodate your needs. Bulk orders benefit from our full service (customisation, large-scale logistics), while retail orders follow our standard catalogue selection."
        },
        {
            question: "What happens if there is a manufacturing defect?",
            answer: "If you discover a manufacturing defect (such as seam failure, stitching issues, wrong fabric), you must contact us within 3-7 days, provide order number and photos. Once validated, we will replace the affected items or provide a suitable adjustment. Our “bulk school uniform supplier India” reputation is built on quality and reliable service."
        },
        {
            question: "Are there extra shipping or logistics charges for large orders?",
            answer: "Shipping costs depend on order volume, delivery location and mode (in-house, courier, pickup). For bulk institutional orders, we will include shipping/delivery terms in your quote. We aim for competitive logistics rates since we are a trusted full-service partner in “institutional uniform bulk supply”."
        },
        {
            question: "How do you ensure the uniforms meet school specifications?",
            answer: "We require specification sheets with your school’s colour codes, logo placement, sizing chart and any special instructions. We supply a mock-up or sample for approval before full production when required. This ensures your “customised uniforms bulk order” meets your institution’s brand identity."
        },
        {
            question: "Which states/regions do you supply to in India?",
            answer: "We serve clients across India, including Tamil Nadu, Kerala, Karnataka, Andhra Pradesh and other states. Whether you’re sourcing from Chennai, Coimbatore or beyond, our logistics network supports bulk supply of school uniforms and shoes."
        },
        {
            question: "How can I contact customer support?",
            answer: (
                <>
                    You can reach us via:
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>Email: <a href="mailto:info@bulkbridge.co.in" className="text-blue-600 hover:underline">info@bulkbridge.co.in</a></li>
                        <li>Phone: <a href="tel:+919585299988" className="text-blue-600 hover:underline">+91 95852 99988</a></li>
                        <li>WhatsApp/Chat via our website</li>
                    </ul>
                    <p className="mt-2">We’re happy to assist you with quotes, order tracking, customisation enquiries or any support you need.</p>
                </>
            )
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="pt-20 font-inter"> {/* Padding for fixed navbar */}
            {/* Hero Section */}
            <div className="bg-[#2563EB] text-white py-20 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-extrabold font-poppins mb-6">Contact Us</h1>
                <p className="text-lg md:text-xl font-inter opacity-90 max-w-2xl mx-auto">
                    Have questions or need a custom quote? We're here to help. Reach out to us via phone, email, or the form below.
                </p>
            </div>

            {/* Contact Details Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Address */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                            <MapPin className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">Our Office</h3>
                        <p className="text-gray-600 leading-relaxed">
                            NO.34J, Kamaraj Nagar,<br />
                            Kalapatty Road, Sitra,<br />
                            Coimbatore 641014
                        </p>
                    </div>

                    {/* Phone */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
                            <Phone className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">Call Us</h3>
                        <p className="text-gray-600 leading-relaxed">
                            <a href="tel:+919585299988" className="hover:text-blue-600 transition-colors">+91 95852 99988</a><br />
                            <span className="text-sm text-gray-500">Mon-Sat, 9am - 6pm</span>
                        </p>
                    </div>

                    {/* Email */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                            <Mail className="w-8 h-8 text-amber-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">Email Us</h3>
                        <p className="text-gray-600 leading-relaxed">
                            <a href="mailto:info@bulkbridge.co.in" className="hover:text-blue-600 transition-colors">info@bulkbridge.co.in</a>
                        </p>
                    </div>
                </div>
            </div>

            {/* Enquiry Form Section */}
            <EnquirySection
                title="Send us a Message"
                subtitle="Fill out the form below and our team will get back to you within 24 hours."
                id="contact-form"
            />

            {/* FAQ Section */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-poppins mb-4">Frequently Asked Questions</h2>
                        <p className="text-gray-600 text-lg">Find answers to common questions about our orders, shipping, and policies.</p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200"
                            >
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                                >
                                    <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                                    {openIndex === index ? (
                                        <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                    )}
                                </button>
                                <div
                                    className={`px-6 transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-[500px] opacity-100 pb-6' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <div className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ContactUs;
