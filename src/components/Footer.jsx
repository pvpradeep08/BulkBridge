import React from "react";
import {
    EnvelopeIcon,
    PhoneIcon,
    MapPinIcon
} from '@heroicons/react/24/outline';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold font-poppins bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                            Bulk Bridge
                        </h3>
                        <p className="text-slate-400 text-sm font-inter leading-relaxed">
                            Your trusted partner for school and institutional uniforms — delivering comfort, durability, and consistency in every order. From garments to footwear and accessories, we support institutions with scalable manufacturing, certified materials.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><FaFacebook className="w-5 h-5" /></a>
                            <a href="https://www.instagram.com/bulkbridge9/" target="_blank" className="text-slate-400 hover:text-white transition-colors"><FaInstagram className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><FaLinkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold font-poppins mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
                            <li><Link to="/uniforms" className="hover:text-indigo-400 transition-colors">Uniforms</Link></li>
                            <li><Link to="/sports-wear" className="hover:text-indigo-400 transition-colors">Sports Wear</Link></li>
                            <li><Link to="/institutional-shoes" className="hover:text-indigo-400 transition-colors">Institutional Shoes</Link></li>
                            <li><Link to="/contact-us" className="hover:text-indigo-400 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-lg font-bold font-poppins mb-6">Support</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="/privacy-policy" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="/terms-and-conditions" className="hover:text-indigo-400 transition-colors">Terms & Conditions</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold font-poppins mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPinIcon className="w-5 h-5 text-indigo-500 shrink-0" />
                                <span>NO.34J
                                    Road/Street: KAMARAJ NAGAR, KALAPATTY ROAD
                                    Sitra, Coimbatore 641014</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <PhoneIcon className="w-5 h-5 text-indigo-500 shrink-0" />
                                <span>+91 95852 99988</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <EnvelopeIcon className="w-5 h-5 text-indigo-500 shrink-0" />
                                <span>info@bulkbridge.co.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-inter">
                    <p>&copy; {new Date().getFullYear()} <span className="font-bold"> Bulk Bridge.</span> All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="https://teknospot.in/" target="_blank" className="hover:text-slate-300 transition-colors">Designed and Developed by <span className="font-bold">Tekno Spot</span></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
