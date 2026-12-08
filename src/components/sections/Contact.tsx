import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { contactInfo, socialLinks } from "@/content/portfolio";
import { contactFormSchema, type ContactFormValues } from "@shared/contact-schema";
import { submitContactForm } from "@/lib/submit-contact-form";
import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteMeta } from "@/content/portfolio";

const contactIcons = {
  email: Mail,
  phone: Phone,
  location: MapPin,
} as const;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const honeypot =
        document.querySelector<HTMLInputElement>('input[name="bot-field"]')?.value ?? "";
      await submitContactForm(values, honeypot);

      toast.success("Message sent!", {
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch (err) {
      const description =
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
          : "Please try again or email me directly.";
      toast.error("Failed to send message", { description });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact">
      <SectionHeader
        id="contact"
        title={
          <>
            Let&apos;s <span className="heading-accent">Connect</span>
          </>
        }
        subtitle="Have a project in mind or just want to chat? Feel free to reach out!"
      />

      <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            {contactInfo.map((info) => {
              const Icon = contactIcons[info.type];
              return (
                <div
                  key={info.id}
                  className="surface-card rounded-xl p-4 flex items-center gap-4 card-hover"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="text-primary" size={20} aria-hidden />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="surface-card rounded-xl p-6">
            <h3 className="font-semibold mb-4">Follow Me</h3>
            <SocialLinks
              links={socialLinks.filter((l) => l.label === "LinkedIn" || l.label === "GitHub")}
              variant="compact"
            />
          </div>
        </div>

        <Form {...form}>
          <form
            name="contact"
            method="POST"
            onSubmit={form.handleSubmit(onSubmit)}
            aria-labelledby="contact-heading"
            aria-busy={isSubmitting}
            noValidate
            className="lg:col-span-3 surface-card rounded-2xl p-8"
          >
            <p className="hidden" aria-hidden tabIndex={-1}>
              <label>
                Don&apos;t fill this out:{" "}
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your name" autoComplete="name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          autoComplete="email"
                          inputMode="email"
                          spellCheck={false}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="What's this about?" autoComplete="off" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Your message..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid md:grid-cols-3 gap-6">
                <Button
                  type="submit"
                  className="col-span-2"
                  size="lg"
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                >
                  <Send size={18} aria-hidden />
                  {isSubmitting ? "Sending message…" : "Send Message"}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  className="col-span-1 cursor-pointer"
                  size="lg"
                >
                  <a
                    href={`https://wa.me/${siteMeta.whatsappNumber}?text=${encodeURIComponent(siteMeta.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${siteMeta.whatsappNumber}`}
                    className="inline-flex items-center gap-2"
                  >
                    <svg
                      className="text-primary"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
                      <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
                    </svg>
                    WhatsApp me
                  </a>
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </Section>
  );
}
