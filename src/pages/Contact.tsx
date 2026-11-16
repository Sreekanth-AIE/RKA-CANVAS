
import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log('Form submitted:', formData);
    alert('Message sent! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl mb-12">Contact Us</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl mb-6 flex items-center gap-2">
                <MessageSquare size={24} className="text-arch-medium" />
                Get in Touch
              </h2>
              <p className="text-arch-medium mb-8">
                Have a project in mind? We'd love to hear from you. Fill out the form below and 
                we'll get back to you as soon as possible.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-arch-dark mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-arch-lines/30 focus:border-arch-dark focus:outline-none bg-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-arch-dark mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-arch-lines/30 focus:border-arch-dark focus:outline-none bg-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-arch-dark mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-arch-lines/30 focus:border-arch-dark focus:outline-none bg-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-arch-dark mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-3 py-2 border border-arch-lines/30 focus:border-arch-dark focus:outline-none bg-transparent"
                  ></textarea>
                </div>
                
                <Button
                  type="submit"
                  className="bg-arch-dark hover:bg-black text-white px-6 py-3"
                >
                  Send Message
                </Button>
              </form>
            </div>
            
            {/* Contact Info */}
            <div className="lg:pl-12">
              <h2 className="text-2xl md:text-3xl mb-6">Contact Information</h2>
              <p className="text-arch-medium mb-8">
                Feel free to reach out to us through any of the following channels. We're always open 
                to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail size={24} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-medium mb-1">Email</h3>
                    <a href="mailto:info@studiorka.com" className="text-arch-medium hover:text-arch-dark">
                      info@studiorka.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone size={24} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-medium mb-1">Phone</h3>
                    <a href="tel:+1234567890" className="text-arch-medium hover:text-arch-dark">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-medium mb-1">Office</h3>
                    <address className="not-italic text-arch-medium leading-relaxed">
                      123 Architecture Street<br />
                      Design District<br />
                      Creativity City, 10001
                    </address>
                  </div>
                </div>
                
                <div className="pt-6">
                  <h3 className="text-lg font-medium mb-3">Office Hours</h3>
                  <div className="grid grid-cols-2 gap-2 text-arch-medium">
                    <div>Monday - Friday:</div>
                    <div>9:00 AM - 6:00 PM</div>
                    <div>Saturday:</div>
                    <div>By appointment</div>
                    <div>Sunday:</div>
                    <div>Closed</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 border border-arch-lines/10 p-6">
                <h3 className="text-lg font-medium mb-3">Map</h3>
                <div className="aspect-[4/3] bg-arch-lines/10 grid-pattern relative">
                  {/* In a real app, you would embed a map here */}
                  <div className="flex items-center justify-center w-full h-full text-arch-medium">
                    Interactive map would be displayed here
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
