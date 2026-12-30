import React from "react";
import { FaShieldAlt, FaLock, FaUserShield } from "react-icons/fa";
import "../style/privacy.css";

const Privacy = () => {
  return (
    <div className="privacy-page">

      <div className="privacy-hero">
        <FaShieldAlt className="privacy-icon" />
        <h1>Privacy Policy</h1>
        <p>Your privacy matters to us. Learn how MyStore protects your information.</p>
      </div>

      <div className="privacy-container">

        <p className="privacy-date">
          Last Updated: December 30, 2026
        </p>

        <section className="privacy-section">
          <h2>1. Introduction</h2>
          <p>
            Welcome to MyStore. We respect your privacy and are committed
            to protecting your personal information when you visit our
            website or purchase products from us.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Information We Collect</h2>
          <p>We may collect the following information:</p>
          <ul>
            <li>Your name and email address.</li>
            <li>Mobile number and delivery address.</li>
            <li>Order and payment-related information.</li>
            <li>Account and login information.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>3. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Process and deliver your orders.</li>
            <li>Manage your customer account.</li>
            <li>Provide customer support.</li>
            <li>Improve our website and services.</li>
            <li>Send important order updates.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>4. Data Security</h2>
          <p>
            We take reasonable steps to protect your personal information
            from unauthorized access, misuse, loss, or disclosure.
            However, no online system can guarantee complete security.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Cookies</h2>
          <p>
            Our website may use cookies or similar technologies to improve
            your browsing experience and understand how visitors use our
            website.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Payment Information</h2>
          <p>
            Payments may be processed through third-party payment providers.
            We do not intend to store complete debit or credit card details
            on our servers.
          </p>
        </section>

        <section className="privacy-section">
          <h2>7. Third-Party Services</h2>
          <p>
            We may use third-party services for payment processing,
            delivery, analytics, or other website functions. Their privacy
            practices are governed by their own policies.
          </p>
        </section>

        <section className="privacy-section">
          <h2>8. Your Privacy Rights</h2>
          <p>
            You may contact us to request access to, correction of, or
            deletion of your personal information, subject to applicable
            laws and legal requirements.
          </p>
        </section>

        <section className="privacy-section">
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any
            changes will be published on this page with an updated date.
          </p>
        </section>

        <section className="privacy-contact">
          <FaUserShield />
          <div>
            <h2>10. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy,
              please contact our support team.
            </p>
            <p><strong>Email:</strong> support@mystore.com</p>
            <p><strong>Website:</strong> MyStore</p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Privacy;