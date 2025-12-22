import React from "react";
import SEO from "./SEO";

const PrivacyPolicy = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 leading-relaxed text-gray-800">
            <SEO
                title="Privacy Policy"
                description="Read our privacy policy to understand how we handle your data at BulkBridge."
            />
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">
                Privacy Policy – BulkBridge
            </h1>

            <p className="text-sm text-gray-500 mb-8">Last updated: 23.11.2025</p>

            {/* Introduction & Scope */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Introduction &amp; Scope</h2>
                <p>
                    At BulkBridge (&quot;we,&quot; &quot;our,&quot; &quot;us&quot;), we
                    specialise in high-quality bulk school uniforms, school shoes, school
                    socks and institutional uniform supply across India. This Privacy
                    Policy outlines how we collect, use, disclose and protect personal
                    information when you (institution representatives, retail customers,
                    website visitors) engage with our services.
                </p>
            </section>

            {/* What Personal Data We Collect */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    What Personal Data We Collect
                </h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        <strong>Institution or retail customer details:</strong> name,
                        institution/school name, address, shipping address, contact person,
                        email, phone.
                    </li>
                    <li>
                        <strong>Order information:</strong> product specifications, bulk
                        order quantities, customisation details (logo, school colours),
                        payment status.
                    </li>
                    <li>
                        <strong>Payment &amp; billing data:</strong> payment method,
                        transaction reference, billing address.
                    </li>
                    <li>
                        <strong>Website &amp; IT data:</strong> IP address, device
                        information, cookie/analytics data when you visit our site.
                    </li>
                    <li>
                        <strong>Optional marketing consent details:</strong> if you sign up
                        for newsletters, bulk order updates or promotional offers.
                    </li>
                </ul>
            </section>

            {/* How We Use Your Data */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">How We Use Your Data</h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        To process your bulk or retail uniform &amp; school shoes order from
                        initial quote through delivery.
                    </li>
                    <li>
                        To communicate uniform &amp; school shoes order status, shipping,
                        invoices and customisation details.
                    </li>
                    <li>
                        To improve our services, website experience and product offerings as
                        a trusted &quot;bulk school uniform &amp; school shoes supplier
                        India&quot;.
                    </li>
                    <li>
                        For marketing purposes (only if you consent), such as special offers
                        for &quot;institutional uniform bulk supply&quot;.
                    </li>
                    <li>To comply with legal and regulatory obligations.</li>
                </ul>
            </section>

            {/* Legal Basis for Processing */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    Legal Basis for Processing
                </h2>
                <p>
                    We process data to perform the contract with you (order fulfilment),
                    for our legitimate business interests (improving our offering) and,
                    where required, based on your consent (marketing communications).
                </p>
            </section>

            {/* Sharing & Disclosure of Data */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    Sharing &amp; Disclosure of Data
                </h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        With logistics and courier partners (in-house delivery team or
                        third-party) to ship your uniforms &amp; school shoes.
                    </li>
                    <li>
                        With payment gateway or bank for transaction processing.
                    </li>
                    <li>With our advisors or auditors when required by law.</li>
                    <li>
                        We do not sell your personal information to third parties for
                        marketing.
                    </li>
                </ul>
            </section>

            {/* Data Security & Retention */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    Data Security &amp; Retention
                </h2>
                <p>
                    We implement industry-standard safeguards to protect your information
                    (access control, encryption, secure storage). We retain your data for
                    as long as necessary to fulfil orders or for the period required by
                    law. For customers, we keep data for a minimum of 2 years after the
                    last transaction unless you request deletion.
                </p>
            </section>

            {/* Cookies & Tracking Technologies */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    Cookies &amp; Tracking Technologies
                </h2>
                <p>
                    Our website uses cookies and analytics tools to monitor site
                    performance, understand visitor behaviour and enhance user experience.
                    You may disable cookies via your browser, but this may affect parts of
                    the website&apos;s functionality.
                </p>
            </section>

            {/* Your Rights */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
                <p>
                    You have the right to access, correct or delete your personal
                    information, object to processing or request restriction of
                    processing. To exercise any of these rights or withdraw consent,
                    contact us at the details below.
                </p>
            </section>

            {/* International Transfers */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    International Transfers
                </h2>
                <p>
                    If any of our service providers are located outside India, your data
                    may be transferred internationally. In such cases we ensure
                    appropriate safeguards are in place.
                </p>
            </section>

            {/* Changes to This Policy */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    Changes to This Policy
                </h2>
                <p>
                    We may update this Privacy Policy from time to time (for example to
                    reflect regulatory changes or service enhancements). We will publish
                    the revised version on our website and indicate the &quot;Last
                    Updated&quot; date.
                </p>
            </section>

            {/* How to Contact Us */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">How to Contact Us</h2>
                <p>
                    For queries or requests relating to your personal data, please email
                    us at{" "}
                    <a
                        href="mailto:info@bulkbridge.co.in"
                        className="text-blue-600 underline"
                    >
                        info@bulkbridge.co.in
                    </a>{" "}
                    (or other designated contact).
                </p>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
