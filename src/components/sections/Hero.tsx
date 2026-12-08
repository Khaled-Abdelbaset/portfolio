import { Download, MapPin } from "lucide-react";
import { roles, siteMeta, socialLinks } from "@/content/portfolio";
import { useTypewriter } from "@/hooks/useTypewriter";
import { SocialLinks } from "@/components/shared/SocialLinks";

export function Hero() {
  const { displayText } = useTypewriter({ roles });

  const [firstName, ...rest] = siteMeta.name.split(" ");
  const lastName = rest.join(" ") || siteMeta.name;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="hero-wash min-h-svh flex flex-col justify-center relative overflow-hidden scroll-mt-24 pt-24 pb-16 md:pt-28"
    >
      <div className="content-shell relative z-10">
        <div className="max-w-4xl mx-auto md:mx-0 md:max-w-3xl text-center md:text-left">
          <div className="flex items-center gap-2 mb-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/25 bg-card opacity-0 animate-fade-in"
              role="status"
            >
              <span className="w-2 h-2 bg-primary rounded-full pulse-glow" aria-hidden />
              <span className="font-mono text-sm text-muted-foreground">
                {siteMeta.availability}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 animate-fade-in">
              <a
                href={`https://wa.me/${siteMeta.whatsappNumber}?text=${encodeURIComponent(siteMeta.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${siteMeta.whatsappNumber}`}
                title="WhatsApp me"
                className="inline-flex items-center gap-2 p-2 rounded-full border border-primary/25 bg-card hover:bg-primary/10 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-primary"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
                  <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
                </svg>
              </a>
            </div>
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-[5.25rem] font-extrabold leading-[1.02] mb-6 opacity-0 animate-fade-in font-display"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="text-foreground">{firstName}</span>
            {lastName && (
              <>
                <br />
                <span className="text-primary">{lastName}</span>
              </>
            )}
          </h1>

          <div
            className="h-12 md:h-16 flex items-center justify-center md:justify-start mb-8 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
            aria-live="polite"
            aria-atomic="true"
            aria-label="Current role"
          >
            <span className="inline-block min-w-[22ch] text-left text-lg md:text-2xl font-mono text-foreground/90 tabular-nums">
              <span className="text-primary">{"<"}</span>
              {displayText}
              <span className="terminal-cursor" aria-hidden />
              <span className="text-primary">{"/>"}</span>
            </span>
          </div>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed opacity-0 animate-fade-in md:mx-0 mx-auto"
            style={{ animationDelay: "0.3s" }}
          >
            {siteMeta.summary}
          </p>

          <div
            className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-10 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <MapPin size={18} className="text-primary shrink-0" aria-hidden />
            <span>{siteMeta.location}</span>
          </div>

          <div
            className="flex justify-center md:justify-start mb-10 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.45s" }}
          >
            <a
              href={siteMeta.cvDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Download CV"}
              className="group inline-flex items-center gap-3 px-8 py-4 surface-card rounded-xl card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download
                size={20}
                className="text-primary group-hover:scale-105 transition-transform duration-300"
                aria-hidden
              />
              <span className="font-semibold text-lg text-foreground">Download CV</span>
            </a>
          </div>

          <div
            className="flex items-center justify-center md:justify-start opacity-0 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <SocialLinks links={socialLinks} />
          </div>
        </div>
      </div>
    </section>
  );
}
