import { useRef, useEffect } from "react";
import gsap from "gsap";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(formRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen px-6 py-28 bg-black/20 backdrop-blur-sm overflow-hidden"
    >
      {/* Soft Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg">
          Get in <span className="text-orange-400">Touch</span>
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Have questions or feedback? Reach out to us and we'll respond as
          quickly as possible.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          { icon: <FaMapMarkerAlt />, title: "Address", desc: "123 Foodie Lane, Gourmet City" },
          { icon: <FaPhoneAlt />, title: "Phone", desc: "+234 800 123 4567" },
          { icon: <FaEnvelope />, title: "Email", desc: "support@recipehub.com" },
        ].map((item, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="relative bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.5)] 
                       hover:scale-105 hover:shadow-[0_25px_50px_rgba(255,140,0,0.4)] transition-transform duration-300 group cursor-pointer text-center"
          >
            <div className="text-orange-400 text-3xl mb-3 flex justify-center">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
            <p className="text-gray-300 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Contact Form & Map */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form */}
        <div
          ref={formRef}
          className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Send us a message</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition"
            />
            <button
              type="submit"
              className="mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:scale-105 transition transform duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/10">
          <iframe
            title="RecipeHub Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.104935583192!2d3.379205274721358!3d6.524379324248539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf74d29da00b1%3A0x44e8f3bb17ec2904!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            className="h-full min-h-[400px] w-full"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;
