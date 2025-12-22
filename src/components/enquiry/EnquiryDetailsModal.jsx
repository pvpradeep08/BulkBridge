import React from "react";
import { X, User, Mail, Phone, MapPin, School, Package, HelpCircle, Baby, Ruler, Calendar } from "lucide-react";
import { roleConfig, formatId } from "./utils";

const EnquiryDetailsModal = ({ isOpen, onClose, data, role, submittedAt, id, enquiryNumber }) => {
    if (!isOpen) return null;

    const config = roleConfig[role] || roleConfig["parent"];
    const isParent = role === "parent" || role === "Parent";

    const DetailItem = ({ icon: Icon, label, value }) => (
        <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
            <div className="p-2 bg-white rounded-md border border-gray-200 shadow-sm shrink-0">
                <Icon className="w-4 h-4 text-gray-500" />
            </div>
            <div>
                <p className="text-xs font-medium text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-gray-900 break-words">{value || "—"}</p>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-center justify-between px-4 md:px-6 py-4 md:py-5 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${config?.color.split(' ')[0]} bg-opacity-50`}>
                            <User className={`w-5 h-5 ${config?.color.split(' ')[1]}`} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">
                                Enquiry {formatId(enquiryNumber)}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span className={`font-medium ${config?.color.split(' ')[1]}`}>
                                    {config?.label || role}
                                </span>
                                <span className="hidden sm:inline">•</span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {submittedAt?.toLocaleString('en-US', {
                                        dateStyle: 'medium',
                                        timeStyle: 'short'
                                    })}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 md:p-6 space-y-6 md:space-y-8">

                    {/* Section: Contact Info */}
                    <section>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                            Contact Information
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <DetailItem icon={User} label="Full Name" value={data.fullName} />
                            <DetailItem icon={Mail} label="Email Address" value={data.email} />
                            <DetailItem icon={Phone} label="Mobile Number" value={data.mobile} />
                            {!isParent && (
                                <DetailItem icon={MapPin} label="District / Location" value={data.district} />
                            )}
                        </div>
                    </section>

                    {/* Section: Specific Details */}
                    <section>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                            {data.productCategory ? "Enquiry Details" : (isParent ? "Child Details" : "School Requirements")}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {data.productCategory ? (
                                <>
                                    <DetailItem icon={Package} label="Interested In" value={data.productCategory} />
                                    <div className="sm:col-span-2">
                                        <DetailItem icon={HelpCircle} label="Message" value={data.message} />
                                    </div>
                                </>
                            ) : isParent ? (
                                <>
                                    <DetailItem icon={Baby} label="Child Grade" value={data.childGrade} />
                                    <DetailItem icon={Ruler} label="Shoe Size" value={data.childSize} />
                                </>
                            ) : (
                                <>
                                    <DetailItem icon={School} label="School Name" value={data.schoolName} />
                                    <DetailItem icon={Package} label="Quantity Required" value={data.quantity} />
                                    <DetailItem icon={HelpCircle} label="Sample Request" value={data.sampleRequest} />
                                </>
                            )}
                        </div>
                    </section>

                    {/* Footer Info */}
                    <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
                        <span className="font-mono">Ref: {id}</span>
                        <span>Form Type: {data.formType || "General Enquiry"}</span>
                    </div>

                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                        Print Details
                    </button>
                </div>

            </div>
        </div>
    );
};

export default EnquiryDetailsModal;
