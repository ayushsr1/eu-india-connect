import { useState } from "react";
import { Helmet } from "react-helmet-async";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organisation: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setMessage("Please fill all required fields");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", organisation: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error(data.error || "Failed to send message");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong. Please try again.");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact EU–India Connect | Partnerships & Inquiries</title>

        <meta
          name="description"
          content="Contact EU–India Connect for research collaboration, institutional partnerships, media inquiries, and policy engagement opportunities."
        />

        <link
          rel="canonical"
          href="https://euindiaconnect.com/contact-us"
        />

        {/* Optional but good */}
        <meta property="og:title" content="Contact EU–India Connect" />
        <meta
          property="og:description"
          content="Reach out for partnerships, research collaboration, and policy engagement."
        />
      </Helmet>
      
      <div className="bg-white">

        {/* HERO */}
        <section className="bg-slate-100 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
              Contact Us
            </h1>
            <p className="mt-6 text-lg text-gray-700 max-w-3xl">
              For research collaboration, institutional engagement,
              media inquiries or partnership opportunities, please
              reach out using the form below.
            </p>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-6">

            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                <h2 className="text-xl font-semibold text-green-700">
                  Thank you for your message.
                </h2>
                <p className="mt-4 text-sm text-gray-700">
                  We will review your inquiry and respond accordingly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-10 shadow-sm space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={status === "loading"}
                    className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={status === "loading"}
                    className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Organisation (Optional)
                  </label>
                  <input
                    type="text"
                    name="organisation"
                    value={formData.organisation}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === "loading"}
                    className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                {message && (
                  <p className={`text-sm ${status === "error" ? "text-red-600" : "text-gray-600"}`}>
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`bg-orange-600 text-white px-6 py-3 text-sm font-medium rounded-lg transition ${
                    status === "loading" ? "bg-orange-400 cursor-not-allowed" : "hover:bg-orange-700"
                  }`}
                >
                  {status === "loading" ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}

          </div>
        </section>

        {/* CONTACT INFO */}
        <section className="bg-slate-50 py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Institutional Engagement
            </h2>
            <p className="mt-6 text-gray-700 leading-relaxed">
              The EU–India Connect welcomes collaboration with academic
              institutions, think tanks, policy bodies and private
              sector stakeholders.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              For formal partnership proposals, please include relevant
              documentation and institutional details in your inquiry or email us directly at <a href="mailto:info@euindiaconnect.com" className="text-orange-600 hover:underline font-medium">info@euindiaconnect.com</a>.
            </p>
          </div>
        </section>

      </div>
    </>
  );
}