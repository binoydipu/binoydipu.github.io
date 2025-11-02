import {
  LuFacebook,
  LuInstagram,
  LuLinkedin,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSend,
} from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import { cn } from "../lib/utils";
import { useToast } from "../hooks/use-toast";
import { useState } from "react";
import Tooltip from "../components/Tooltip";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message not sent!",
        description: "Not available right now. Try sending an email directly.",
      });
      setIsSubmitting(false);
    }, 500);

    e.target.reset();
  };

  return (
    <section id="contact" className="relative px-2 py-24 sm:px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <h3 className="mb-6 text-2xl font-semibold">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <LuMail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-left font-medium">Email</h4>
                  <a
                    href="mailto:binoydipu@gmail.com"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    binoydipu@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <LuPhone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-left font-medium">Phone</h4>
                  <a
                    href="tel:+8801869519491"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    +880 1869-519491
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <LuMapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-left font-medium">Location</h4>
                  <a className="text-muted-foreground transition-colors hover:text-primary">
                    Sylhet, Bangladesh
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="mb-4 font-medium">Connect With Me</h4>
              <div className="flex justify-center space-x-4">
                <Tooltip text="LinkedIn">
                  <a
                    href="https://www.linkedin.com/in/binoydipu/"
                    target="_blank"
                    className="transition-transform hover:-translate-y-0.5 hover:text-primary"
                  >
                    <LuLinkedin className="h-5 w-5" />
                  </a>
                </Tooltip>
                <Tooltip text="Instagram">
                  <a
                    href="https://www.instagram.com/binoydipu/"
                    target="_blank"
                    className="transition-transform hover:-translate-y-0.5 hover:text-primary"
                  >
                    <LuInstagram className="h-5 w-5" />
                  </a>
                </Tooltip>
                <Tooltip text="Facebook">
                  <a
                    href="https://www.facebook.com/binoy.dipu.9/"
                    target="_blank"
                    className="transition-transform hover:-translate-y-0.5 hover:text-primary"
                  >
                    <LuFacebook className="h-5 w-5" />
                  </a>
                </Tooltip>
                <Tooltip text="Twitter">
                  <a
                    href="#"
                    target="_blank"
                    className="transition-transform hover:-translate-y-0.5 hover:text-primary"
                  >
                    <FaXTwitter className="h-5 w-5" />
                  </a>
                </Tooltip>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-card p-8 shadow-xs">
            <h3 className="mb-6 text-2xl font-semibold">Send a Message</h3>

            <form action="" className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="border-input w-full rounded-md border bg-background px-4 py-3 focus:ring-2 focus:ring-primary focus:outline-hidden"
                  placeholder="Binoy Barman..."
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="border-input w-full rounded-md border bg-background px-4 py-3 focus:ring-2 focus:ring-primary focus:outline-hidden"
                  placeholder="youremail@gmail.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="border-input w-full resize-none rounded-md border bg-background px-4 py-3 focus:ring-2 focus:ring-primary focus:outline-hidden"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "flex w-full cosmic-button items-center justify-center gap-2",
                )}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <LuSend size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
