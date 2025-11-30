import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/meoyqkeb", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        alert("Oops! There was a problem submitting your form. Please try again.");
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-dark relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Let's Build Something Great</h2>
          <p className="mt-4 text-xl text-gray-400">Ready to scale? Book a strategy call or drop us a message.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-white/5 p-3 rounded-lg text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Email Us</h3>
                <p className="text-gray-400 mt-1">mathurharsh900@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
               <div className="flex-shrink-0 bg-white/5 p-3 rounded-lg text-secondary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Call Us</h3>
                <p className="text-gray-400 mt-1">+91 9990985496</p>
                <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9am - 6pm IST</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
               <div className="flex-shrink-0 bg-white/5 p-3 rounded-lg text-pink-500">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">HQ</h3>
                <p className="text-gray-400 mt-1">
                  New Delhi, India<br />
                  (Remote Operations)
                </p>
              </div>
            </div>
            
             <div className="p-6 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800">
                <p className="text-gray-300 italic">"SHP Studio transformed our social presence. Our engagement is up 300% in 3 months!"</p>
                <div className="mt-4 flex items-center space-x-3">
                    <img src="https://picsum.photos/40/40" alt="Client" className="w-10 h-10 rounded-full" />
                    <div>
                        <p className="text-sm font-bold text-white">Sarah Jenkins</p>
                        <p className="text-xs text-gray-500">CMO, TechFlow</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-card border border-white/5 rounded-2xl p-8 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400">We'll get back to you within 24 hours.</p>
                <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-primary hover:text-white transition-colors underline"
                >
                    Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                    <input type="text" id="name" name="name" required className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
                    <input type="email" id="email" name="email" required className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-400 mb-2">Service Interested In</label>
                        <select id="service" name="service" className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors">
                            <option value="Social Media Strategy">Social Media Strategy</option>
                            <option value="Paid Ads (Meta/Google)">Paid Ads (Meta/Google)</option>
                            <option value="SEO & Content">SEO & Content</option>
                            <option value="Automation & AI">Automation & AI</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="budget" className="block text-sm font-medium text-gray-400 mb-2">Monthly Budget</label>
                        <select id="budget" name="budget" className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors">
                            <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                            <option value="$3,000 - $10,000">$3,000 - $10,000</option>
                            <option value="$10,000+">$10,000+</option>
                        </select>
                    </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea id="message" name="message" rows={4} className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" placeholder="Tell us about your project goals..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-violet-600 text-white font-bold py-4 rounded-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                      <>Sending... <Loader2 className="w-4 h-4 animate-spin" /></>
                    ) : (
                      <>Send Message <Send className="w-4 h-4" /></>
                    )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;