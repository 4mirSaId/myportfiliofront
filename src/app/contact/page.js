"use client";

import { useState } from "react";
import NavBar from "../components/NavBar";
import api from "@/servises/api.js";

export default function ContactPage() {
  const [contactType, setContactType] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    serviceType: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        contactType: contactType,
        ...(contactType === 'service' && {
          serviceType: formData.serviceType,
          whatsapp: formData.whatsapp,
        }),
        ...(contactType === 'message' && {
          message: formData.message,
        }),
      };
      
      await api.post('/contact', payload);
      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        whatsapp: '',
        serviceType: '',
        message: '',
      });
      setContactType(null);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <main className="max-w-2xl mx-auto p-6 mt-20">
        <h1 className="text-3xl font-bold mb-8">Contact Me</h1>

        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            Message sent successfully! Ill get back to you soon.
          </div>
        )}

        {contactType === null && (
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setContactType('service')}
              className="flex-1 p-6 border rounded-lg hover:bg-blue-50 transition"
            >
              <h3 className="font-semibold text-lg mb-2">I Need a Service</h3>
              <p className="text-sm text-gray-600">Create a new website or update an existing one</p>
            </button>
            <button
              onClick={() => setContactType('message')}
              className="flex-1 p-6 border rounded-lg hover:bg-blue-50 transition"
            >
              <h3 className="font-semibold text-lg mb-2">Just a Message</h3>
              <p className="text-sm text-gray-600">Ask a question or send feedback</p>
            </button>
          </div>
        )}

        {contactType && (
          <div>
            <button
              onClick={() => {
                setContactType(null);
                setFormData({
                  fullName: '',
                  email: '',
                  whatsapp: '',
                  serviceType: '',
                  message: '',
                });
              }}
              className="mb-4 px-3 py-1 border rounded text-sm"
            >
              ← Back
            </button>

            <form onSubmit={handleSubmit} className="border rounded-lg p-6 bg-white space-y-4">
              <div>
                <label className="block font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full border p-2 rounded"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border p-2 rounded"
                  placeholder="your@email.com"
                />
              </div>

              {contactType === 'service' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1">WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full border p-2 rounded"
                      placeholder="Your WhatsApp number"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, serviceType: 'create' })}
                      className={`flex-1 p-3 border rounded font-semibold transition ${
                        formData.serviceType === 'create'
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'hover:bg-blue-50'
                      }`}
                    >
                      Create New Website
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, serviceType: 'update' })}
                      className={`flex-1 p-3 border rounded font-semibold transition ${
                        formData.serviceType === 'update'
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'hover:bg-blue-50'
                      }`}
                    >
                      Update Existing Website
                    </button>
                  </div>
                </>
              )}

              {contactType === 'message' && (
                <div>
                  <label className="block font-semibold mb-1">Message</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border p-2 rounded min-h-32"
                    placeholder="Your message here..."
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (contactType === 'service' && !formData.serviceType)}
                className="w-full bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
