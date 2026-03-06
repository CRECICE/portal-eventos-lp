import { CalendarDays, Clock, MapPin } from "lucide-react"
import Image from "next/image"
import type { Evento } from "@/lib/data"

interface HeroBannerProps {
  evento: Evento
}

export function HeroBanner({ evento }: HeroBannerProps) {
  return (
    <section
      id="evento"
      className="relative overflow-hidden bg-black py-16 md:py-24 min-h-[420px] md:min-h-[520px]"
    >
      {/* Background image do evento em destaque */}
      <div className="absolute inset-0">
        <Image
          src={evento.imagem || "/mulheres-de-visao.jpg"}
          alt="MVI - Mulheres de Visao do Imobiliario"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/40" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-16">
          <div className="flex-1">
            <span className="mb-4 inline-block rounded-full bg-primary-foreground/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground">
              Proximo Evento
            </span>
            <h1 className="mb-4 text-balance text-3xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
              {evento.titulo}
            </h1>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              {evento.descricao}
            </p>
          </div>

          <div className="w-full shrink-0 md:w-auto">
            <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/10 p-6 backdrop-blur-sm md:min-w-[280px]">
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/15">
                    <CalendarDays className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-primary-foreground/60">
                      Data
                    </p>
                    <p className="text-sm font-semibold text-primary-foreground">
                      {evento.data}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/15">
                    <Clock className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-primary-foreground/60">
                      Horario
                    </p>
                    <p className="text-sm font-semibold text-primary-foreground">
                      {evento.horario}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/15">
                    <MapPin className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-primary-foreground/60">
                      Local
                    </p>
                    <p className="text-sm font-semibold text-primary-foreground">
                      {evento.local}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="#inscricao"
                className="mt-6 flex w-full items-center justify-center rounded-lg bg-secondary px-6 py-3 text-sm font-bold text-secondary-foreground transition-colors hover:bg-secondary/90"
              >
                Inscreva-se Agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
