import React from "react";
import SEO from "./SEO";

const TermsConditions = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 leading-relaxed text-gray-800">
            <SEO
                title="Terms & Conditions"
                description="Terms and conditions of sale for BulkBridge. Read about our policies on orders, payments, and returns."
            />
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">
                Terms &amp; Conditions of Sale – BulkBridge
            </h1>

            {/* Update this date as needed */}
            <p className="text-sm text-gray-500 mb-8">Last updated: 23.11.2025</p>

            {/* 1. Introduction / Agreement */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    1. Introduction / Agreement
                </h2>
                <p>
                    These Terms &amp; Conditions (&quot;T&amp;C&quot;) govern the sale of
                    uniforms (bulk institutional orders and retail orders) by BulkBridge
                    (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) to you
                    (&quot;Customer&quot;, &quot;you&quot;). By placing an order, you
                    agree to be bound by this T&amp;C.
                </p>
            </section>

            {/* 2. Definitions */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">2. Definitions</h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        <strong>&quot;Institution&quot;</strong> means a school, college,
                        training centre, or other organisation ordering uniforms.
                    </li>
                    <li>
                        <strong>&quot;Bulk Order&quot;</strong> means an order with large
                        quantity of items (e.g., school uniforms/shoes) placed under
                        institutional supply terms.
                    </li>
                    <li>
                        <strong>&quot;Retail Order&quot;</strong> means an order placed by
                        an individual or small group (non-bulk) under our retail order
                        option.
                    </li>
                    <li>
                        <strong>&quot;Customised Uniforms&quot;</strong> means uniforms
                        modified at your request (logo piping, school colours, special
                        fabric).
                    </li>
                    <li>
                        <strong>&quot;Manufacturing Defect&quot;</strong> means a defect in
                        material or workmanship present at delivery, not including normal
                        wear or damage from use.
                    </li>
                </ul>
            </section>

            {/* 3. Order Placement */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    3. Order Placement
                </h2>
                <p>
                    You may place an order via our website, e-mail or authorised sales
                    representative. For bulk institutional orders, you must submit
                    specification sheets (quantity, sizes, logo placement, colour codes)
                    which we confirm in writing. For retail orders, you may select from
                    our standard product catalogue online.
                </p>
            </section>

            {/* 4. Payment Terms */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    4. Payment Terms
                </h2>
                <p>
                    For all orders (bulk and retail): 70% of the total order value is
                    payable in advance at the time of order confirmation; the remaining
                    30% is payable on or before delivery/shipment.
                </p>
            </section>

            {/* 5. Order Processing & Delivery */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    5. Order Processing &amp; Delivery
                </h2>
                <p>
                    After payment of the advance, we begin processing your order.
                    Lead-times vary according to quantity and customisation. Delivery
                    modes include our in-house delivery service, third-party courier, or
                    customer pickup. Risk of loss or damage passes to you when goods are
                    handed over to the carrier or you pick up the goods.
                </p>
            </section>

            {/* 6. Specifications, Customisation & Acceptance */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    6. Specifications, Customisation &amp; Acceptance
                </h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        You are responsible for providing accurate specifications for
                        customisation (logo, colours, design).
                    </li>
                    <li>
                        Once you approve the specification or sample, no returns are
                        permitted on customised items.
                    </li>
                    <li>
                        We will notify you when goods are ready for dispatch; you must
                        inspect/accept within 3–7 days of delivery.
                    </li>
                </ul>
            </section>

            {/* 7. Warranty & Returns */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    7. Warranty &amp; Returns
                </h2>
                <p>
                    We accept returns or replacements only in the case of verified
                    manufacturing defects. You must notify us in writing within 3 to 7
                    days of delivery, providing photo evidence and order details. We will
                    evaluate and if accepted, either replace the defective goods or adjust
                    at our discretion. No returns/exchanges are allowed for items without
                    manufacturing defects or due to change of mind.
                </p>
            </section>

            {/* 8. Prices, Taxes & Duties */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    8. Prices, Taxes &amp; Duties
                </h2>
                <p>
                    All prices are ex-works or loaded as per quote, exclusive of GST,
                    duties or other taxes unless otherwise specified. You are responsible
                    for paying any applicable taxes, duties, or customs charges.
                </p>
            </section>

            {/* 9. Title & Risk of Loss */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    9. Title &amp; Risk of Loss
                </h2>
                <p>
                    Title to the goods remains with us until full payment (advance +
                    balance) is received. Risk passes to you upon hand-over to the
                    delivery carrier or to you (in case of pickup).
                </p>
            </section>

            {/* 10. Cancellation of Orders */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    10. Cancellation of Orders
                </h2>
                <p>
                    You may cancel a retail order before production or dispatch with
                    written notice; however, for bulk/customised orders once production
                    has begun (post-advance payment) cancellation may incur a cancellation
                    charge or may not be permitted. We reserve the right to cancel your
                    order if you fail to pay the advance, or if we cannot fulfill due to
                    unforeseen circumstances.
                </p>
            </section>

            {/* 11. Intellectual Property */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    11. Intellectual Property
                </h2>
                <p>
                    All designs, logos, trademarks and documentation remain our or our
                    suppliers’ intellectual property. You may not reproduce or use our
                    branding without prior written consent.
                </p>
            </section>

            {/* 12. Limitation of Liability & Indemnity */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    12. Limitation of Liability &amp; Indemnity
                </h2>
                <p>
                    To the maximum extent permitted by law, our liability for any loss or
                    damage under this agreement is limited to the order value. We are not
                    liable for indirect, special or consequential losses. You agree to
                    indemnify us for any claims arising from your misuse of the goods,
                    your branding, or illegal use.
                </p>
            </section>

            {/* 13. Force Majeure */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    13. Force Majeure
                </h2>
                <p>
                    We are not liable for delays or failures in performance due to causes
                    beyond our control (strikes, natural disasters, supplier failure,
                    shipping delays). In such event we will notify you and propose revised
                    delivery terms.
                </p>
            </section>

            {/* 14. Governing Law & Jurisdiction */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    14. Governing Law &amp; Jurisdiction
                </h2>
                <p>
                    These T&amp;C are governed by the laws of India (State of Tamil Nadu).
                    You agree to submit to the exclusive jurisdiction of the courts of
                    [Coimbatore, Tamil Nadu].
                </p>
            </section>

            {/* 15. Miscellaneous */}
            <section className="mb-6">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                    15. Miscellaneous
                </h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        This agreement constitutes the entire understanding between us
                        regarding your order.
                    </li>
                    <li>Any amendment must be in writing and signed.</li>
                    <li>
                        You may not assign your rights under this agreement without our
                        written consent.
                    </li>
                    <li>
                        If any part of these T&amp;C is held invalid, the remainder will
                        continue in full effect.
                    </li>
                </ul>
            </section>
        </div>
    );
};

export default TermsConditions;
