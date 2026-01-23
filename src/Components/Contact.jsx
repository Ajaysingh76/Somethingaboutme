import { motion } from 'framer-motion'
import { useState } from 'react'
import { CONTACT } from '../constants'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Replace 'xpwzpvdn' with your Formspree form ID
      const response = await fetch('https://formspree.io/f/mvzkqpoa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div id="contact" className='pb-20 pt-10'>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto px-6"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-purple-400 text-sm tracking-widest uppercase"
          >
            Let's Connect
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mt-3"
          >
            Say Hello 👋
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 mt-4 text-lg"
          >
            Got a project in mind? Or just want to chat about tech?
          </motion.p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* Decorative elements */}
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl" />

          <form onSubmit={handleSubmit} className="relative bg-neutral-900/60 backdrop-blur-sm rounded-2xl p-8 border border-neutral-800/50">

            {/* Name Field */}
            <div className="mb-6">
              <label className="text-neutral-400 text-xs uppercase tracking-wider mb-2 block">
                What's your name?
              </label>
              <input
                type="text"
                name="name"
                placeholder="xyz"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                required
                className={`w-full bg-transparent border-b-2 ${focused === 'name' ? 'border-purple-500' : 'border-neutral-700'} py-3 text-white text-lg focus:outline-none transition-colors placeholder:text-neutral-600`}
              />
            </div>

            {/* Email Field */}
            <div className="mb-6">
              <label className="text-neutral-400 text-xs uppercase tracking-wider mb-2 block">
                Your email
              </label>
              <input
                type="email"
                name="email"
                placeholder="xyz@gmail.com"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                required
                className={`w-full bg-transparent border-b-2 ${focused === 'email' ? 'border-purple-500' : 'border-neutral-700'} py-3 text-white text-lg focus:outline-none transition-colors placeholder:text-neutral-600`}
              />
            </div>

            {/* Message Field */}
            <div className="mb-8">
              <label className="text-neutral-400 text-xs uppercase tracking-wider mb-2 block">
                Your message
              </label>
              <textarea
                name="message"
                placeholder="I'd love to discuss..."
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                required
                rows={4}
                className={`w-full bg-transparent border-b-2 ${focused === 'message' ? 'border-purple-500' : 'border-neutral-700'} py-3 text-white text-lg focus:outline-none transition-colors placeholder:text-neutral-600 resize-none`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className={`w-full py-4 rounded-lg font-medium tracking-wide transition-all duration-300 ${status === 'success'
                ? 'bg-emerald-600/90 text-white'
                : status === 'error'
                  ? 'bg-red-600/90 text-white'
                  : 'bg-neutral-800 text-neutral-200 border border-neutral-700 hover:bg-neutral-700 hover:border-neutral-500'
                }`}
            >
              {status === 'sending' && 'Sending...'}
              {status === 'success' && 'Sent Successfully'}
              {status === 'error' && 'Failed - Try Again'}
              {status === 'idle' && 'Send Message'}
            </button>
          </form>
        </motion.div>

        {/* Alternative Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-neutral-500 mb-3">or drop a mail at</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-white hover:text-purple-400 transition-colors text-lg font-medium"
          >
            {CONTACT.email}
          </a>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-neutral-800/50 text-center">
          <p className="text-neutral-600 text-sm">
            crafted with care by <span className="text-neutral-400">ajay singh</span>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Contact
