
import { useState, type FormEvent } from 'react';
import {
  Send,
  Github,
  Mail,
  Linkedin,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Business Website');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus('submitting');
    setErrorMsg('');

    const formData = new URLSearchParams();
    formData.append('form-name', 'contact');
    formData.append('name', name.trim());
    formData.append('email', email.trim());
    formData.append('projectType', projectType);
    formData.append('message', message.trim());

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });

      if (!response.ok) {
        throw new Error('Unable to submit your message.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setProjectType('Business Website');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg(
        'Your message could not be sent. Please email hello.lezigo@gmail.com directly.'
      );
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
              Contact
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#19152B]">
              Have a Project in Mind?
            </h2>

            <p className="text-base sm:text-lg text-[#19152B]/70 leading-relaxed">
              Have an idea for a website or digital product? Share your
              requirements and let's discuss how to bring it to life.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href="https://github.com/lezigoO"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FAF9FF] border border-purple-100 hover:border-[#7C3AED] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5B21B6]">GitHub</p>
                  <p className="text-sm font-bold text-[#19152B]">
                    github.com/lezigoO
                  </p>
                </div>
              </a>

              <a
                href="mailto:hello.lezigo@gmail.com"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FAF9FF] border border-purple-100 hover:border-[#7C3AED] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5B21B6]">Email</p>
                  <p className="text-sm font-bold text-[#19152B]">
                    hello.lezigo@gmail.com
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="p-7 sm:p-9 rounded-3xl bg-[#FAF9FF] border border-purple-100 shadow-card space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />

              <p className="hidden">
                <label>
                  Do not fill this out:
                  <input name="bot-field" />
                </label>
              </p>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#19152B] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-purple-200/80 text-sm text-[#19152B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#19152B] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-purple-200/80 text-sm text-[#19152B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-sm font-semibold text-[#19152B] mb-2"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-purple-200/80 text-sm text-[#19152B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                >
                  <option>Business Website</option>
                  <option>Portfolio Website</option>
                  <option>Landing Page</option>
                  <option>E-commerce Website</option>
                  <option>Website Redesign</option>
                  <option>Web Application</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#19152B] mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={5000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, requirements and ideas..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-purple-200/80 text-sm text-[#19152B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] resize-none"
                />
              </div>

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Thank you! Your message has been submitted successfully.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-purple-gradient text-white font-semibold text-sm shadow-lg shadow-purple-500/25 hover:opacity-95 disabled:opacity-60 transition-all"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
