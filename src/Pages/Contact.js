import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { Icon } from "../common/Icons";

const field =
  "w-full rounded-none border border-transparent bg-field px-3 py-[11px] text-sm text-white outline-none transition placeholder:text-[#8b8b8b] focus:border-white";

const links = [
  { href: "mailto:poojagarva123@gmail.com", label: "poojagarva123@gmail.com", icon: "mail" },
  { href: "https://www.linkedin.com/in/poojagarva/", label: "LinkedIn", icon: "linkedin" },
  { href: "https://github.com/poojagarva28", label: "GitHub", icon: "github" },
  { href: "https://www.instagram.com/placesiwandered/", label: "Instagram", icon: "instagram" },
];

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm("service_qt6ynin", "template_fti9rjh", formRef.current, "user_GN17fKoDZSyAlOwwLj3LN")
      .then(
        () => {
          setStatus("done");
          formRef.current.reset();
        },
        () => setStatus("error")
      );
  };

  return (
    <section
      id="contact"
      className="flex items-center bg-black px-4 py-[90px] text-center text-white md:min-h-screen md:px-[6vw] md:py-[110px]"
    >
      <div className="mx-auto w-full max-w-[1040px]">
        <h2 className="heading mb-2.5 text-white">Contact</h2>
        <p className="mb-[30px] text-sm text-[#a9a9a9]">
          Open to frontend and full-time roles. Send a note and I'll reply soon.
        </p>

        {/* field names match the existing EmailJS template */}
        <form ref={formRef} onSubmit={sendEmail} className="mx-auto grid max-w-[560px] gap-3.5 md:grid-cols-2">
          <input className={`${field} md:col-span-2`} name="user_name" placeholder="Your Name" required autoComplete="name" />
          <input className={field} name="user_email" type="email" placeholder="Your Email" required autoComplete="email" />
          <input
            className={field}
            name="user_contact"
            type="tel"
            placeholder="Contact Number"
            pattern="[0-9]{10}"
            title="Please enter a 10 digit number."
            autoComplete="tel"
          />
          <input className={`${field} md:col-span-2`} name="user_subject" placeholder="Subject" required />
          <textarea
            className={`${field} min-h-[120px] resize-y md:col-span-2`}
            name="user_message"
            placeholder="Your Message"
            required
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn mt-3.5 justify-self-center border-white px-10 disabled:opacity-60 md:col-span-2 hover:border-white"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
        </form>

        <p className="mt-4 min-h-[1.5em] text-sm" role="status">
          {status === "done" && "Thank you for reaching out! I'll get back to you soon."}
          {status === "error" && (
            <>
              Something went wrong. Please email me at{" "}
              <a href="mailto:poojagarva123@gmail.com" className="underline">
                poojagarva123@gmail.com
              </a>
              .
            </>
          )}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-[26px] text-[13px]">
          {links.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#d6d6d6] no-underline hover:text-white"
            >
              <Icon name={icon} className="h-[18px] w-[18px]" />
              {label}
            </a>
          ))}
        </div>
        <p className="mt-10 text-[11px] text-[#6f6f6f]">© {new Date().getFullYear()} Pooja Garva</p>
      </div>
    </section>
  );
};

export default Contact;
