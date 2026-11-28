import { useState } from "react";
import { Mail, MapPin, Send, Github, Linkedin, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    );
    window.location.href = `mailto:swastikthanekar123@gmail.com?subject=${subject}&body=${body}`;
    toast({
      title: "Opening your email app",
      description: "Send the prepared email to complete your message.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="section-container">
        <div className="mb-12 max-w-2xl">
          <span className="section-eyebrow">
            <span className="h-px w-7 bg-accent" />
            Say hello
          </span>
          <h2 className="mt-4 mb-4 font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Have an idea? Let’s talk.
          </h2>
          <p className="max-w-xl leading-7 text-muted-foreground">
            Open to internships, collaborations, and conversations about thoughtful technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Contact Information
              </h3>
              <p className="text-muted-foreground mb-6">
                I'm currently open to internship opportunities, collaborations,
                and interesting projects. Let's connect!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Mail className="text-accent" size={20} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <a
                    href="mailto:swastikthanekar123@gmail.com"
                    className="text-foreground hover:text-accent transition-colors"
                  >
                    swastikthanekar123@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <span className="text-foreground">Thane, Maharashtra, India</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Phone className="text-accent" size={20} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <a
                    href="tel:+918419935668"
                    className="text-foreground hover:text-accent transition-colors"
                  >
                    +91 84199 35668
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="text-sm text-muted-foreground mb-3">
                Connect with me
              </div>
              <div className="flex gap-3">
                <a
                  href="https://github.com/SwastikThanekar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-all duration-300 text-muted-foreground"
                  aria-label="Visit Swastik's GitHub profile"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/swastik-thanekar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-all duration-300 text-muted-foreground"
                  aria-label="Visit Swastik's LinkedIn profile"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card relative overflow-hidden p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Your Name
                </label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="John Doe"
                  required
                  className="bg-background"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="john@example.com"
                  required
                  className="bg-background"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project or just say hi!"
                  rows={5}
                  required
                  className="bg-background resize-none"
                />
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full">
                <Send size={18} className="mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
