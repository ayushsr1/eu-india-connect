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
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: "contact" }),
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
      
      <div className="flex flex-col w-full overflow-hidden">
        {/* HERO */}
        <section className="section bg-surface border-b border-border">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Contact Us
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              For research collaboration, institutional engagement,
              media inquiries or partnership opportunities, please
              reach out using the form below.
            </p>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="section bg-white">
          <div className="section-container max-w-3xl">
            {status === "success" ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center animate-fade-in">
                <h2 className="text-2xl font-bold text-emerald-700 mb-4">
                  Thank you for your message.
                </h2>
                <p className="text-slate-600 font-medium">
                  We will review your inquiry and respond accordingly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-border rounded-2xl p-8 md:p-12 shadow-xl space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                      placeholder="Jane Doe"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-[15px] font-medium outline-none transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                      placeholder="jane@organisation.com"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-[15px] font-medium outline-none transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Organisation (Optional)
                  </label>
                  <input
                    type="text"
                    name="organisation"
                    value={formData.organisation}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    placeholder="Your Company or Institution"
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-[15px] font-medium outline-none transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === "loading"}
                    placeholder="How can we collaborate?"
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-[15px] font-medium outline-none transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                  />
                </div>

                {message && (
                  <div className={`p-4 rounded-xl text-sm font-bold ${status === "error" ? "bg-red-50 text-red-600 border border-red-100" : "bg-primary/5 text-primary border border-primary/10"}`}>
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`w-full md:w-auto btn px-10 py-4 text-sm font-bold uppercase tracking-widest ${
                    status === "loading" ? "bg-slate-400 cursor-not-allowed text-white" : "bg-primary text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                  }`}
                >
                  {status === "loading" ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* CONTACT INFO */}
        <section className="section bg-surface border-t border-border">
          <div className="section-container max-w-4xl">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-8">
              Institutional Engagement
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                The EU–India Connect welcomes collaboration with academic
                institutions, think tanks, policy bodies and private
                sector stakeholders.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                For formal partnership proposals, please include relevant
                documentation and institutional details in your inquiry or email us directly at <a href="mailto:info@euindiaconnect.com" className="text-primary hover:text-blue-700 font-bold transition-colors">info@euindiaconnect.com</a>.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}