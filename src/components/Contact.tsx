"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  Send,
  ExternalLink,
  CheckCircle2,
  Download,
} from "lucide-react";
import { portfolio } from "@content/portfolio";
import { FORMSPREE_ENDPOINT } from "@/lib/config";
import {
  decodeBase64,
  buildMailtoHref,
  buildTelHref,
} from "@/lib/obfuscate";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function Contact() {
  const { contact, person } = portfolio;
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");
  const [statusText, setStatusText] = React.useState("");
  const [revealedEmail, setRevealedEmail] = React.useState("");
  const [revealedPhone, setRevealedPhone] = React.useState("");

  const handleRevealEmail = () => {
    setRevealedEmail(decodeBase64(person.emailEncoded));
  };

  const handleRevealPhone = () => {
    setRevealedPhone(decodeBase64(person.phoneDisplayEncoded));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus("error");
      setStatusText("Please fill in your name, email, and message.");
      return;
    }

    if (FORMSPREE_ENDPOINT) {
      try {
        setStatus("submitting");
        setStatusText("");
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage,
          }),
        });
        if (!res.ok) throw new Error("Form submission failed");
        setStatus("sent");
        setStatusText("Message sent. I will get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
      } catch {
        setStatus("error");
        setStatusText(
          "Could not submit right now. You can use the direct email button on the right."
        );
      }
      return;
    }

    // Automatic mailto fallback when Formspree ID is not configured yet
    const href = buildMailtoHref(
      person.emailEncoded,
      `Portfolio Enquiry from ${cleanName}`,
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    );
    window.location.href = href;
    setStatus("sent");
    setStatusText(
      "Opened your email client with a pre-filled message ready to send."
    );
  };

  return (
    <section id="contact" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {contact.heading}
          </h2>
          <p className="mt-3 text-base text-muted">{contact.subheading}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <Card className="lg:col-span-7">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Your name
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Recruiter or hiring manager"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Work email
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-navy"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder="Share the role, scope, or timeline you have in mind..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "submitting"}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </Button>
                  <a
                    href={person.resumePath}
                    download={person.resumeFilename}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" })
                    )}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                </div>

                {statusText && (
                  <p
                    role="status"
                    className={cn(
                      "flex items-center gap-2 text-sm font-medium",
                      status === "error" ? "text-signal" : "text-cobalt-dark"
                    )}
                  >
                    {status === "sent" && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    {statusText}
                  </p>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Direct Contact + Social Links */}
          <div className="space-y-6 lg:col-span-5">
            <Card className="border-navy/15 bg-navy text-white">
              <CardContent className="p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-navy">
                  Direct Channels
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-navy-surface px-4 py-3">
                    <div className="flex items-center gap-2.5 text-sm">
                      <Mail
                        className="h-4 w-4 text-sky-navy"
                        aria-hidden="true"
                      />
                      {revealedEmail ? (
                        <a
                          href={`mailto:${revealedEmail}`}
                          className="font-medium text-white underline underline-offset-4"
                        >
                          {revealedEmail}
                        </a>
                      ) : (
                        <span className="text-white/80">Email address</span>
                      )}
                    </div>
                    {!revealedEmail && (
                      <Button
                        type="button"
                        variant="outline-navy"
                        size="sm"
                        onClick={handleRevealEmail}
                      >
                        Reveal
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-navy-surface px-4 py-3">
                    <div className="flex items-center gap-2.5 text-sm">
                      <Phone
                        className="h-4 w-4 text-sky-navy"
                        aria-hidden="true"
                      />
                      {revealedPhone ? (
                        <a
                          href={buildTelHref(person.phoneHrefEncoded)}
                          className="font-medium text-white underline underline-offset-4"
                        >
                          {revealedPhone}
                        </a>
                      ) : (
                        <span className="text-white/80">Phone number</span>
                      )}
                    </div>
                    {!revealedPhone && (
                      <Button
                        type="button"
                        variant="outline-navy"
                        size="sm"
                        onClick={handleRevealPhone}
                      >
                        Reveal
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
                  Social Links
                </p>
                <Separator className="my-3.5" />
                <ul className="space-y-2">
                  {contact.socials.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-background-alt"
                      >
                        <span className="font-semibold text-navy">
                          {social.label}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                          {social.handle}
                          <ExternalLink className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
