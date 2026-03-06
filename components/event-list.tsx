import { CalendarDays, Clock, MapPin } from "lucide-react"
import Image from "next/image"
import type { Evento } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface EventListProps {
  eventos: Evento[]
  destaqueId?: string
}

export function EventList({ eventos, destaqueId }: EventListProps) {
  if (!eventos?.length) {
    return null
  }

  const eventosOrdenados = [...eventos]
  const eventosFiltrados =
    destaqueId != null
      ? eventosOrdenados.filter((evento) => evento.id !== destaqueId)
      : eventosOrdenados

  if (!eventosFiltrados.length) {
    return null
  }

  return (
    <section id="eventos" className="bg-muted/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Outros eventos do CRECI-CE
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
              Fique por dentro da programacao completa de eventos, workshops e
              encontros para corretores de imoveis em todo o estado.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Agenda atualizada pelo sistema do conselho
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {eventosFiltrados.map((evento) => (
            <Card
              key={evento.id}
              className="group flex h-full flex-col overflow-hidden border-border/70 bg-background/60 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
            >
              {evento.imagem && (
                <div className="relative w-full overflow-hidden aspect-[16/9] bg-black">
                  <Image
                    src={evento.imagem}
                    alt={evento.titulo}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-contain object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div className="space-y-1.5">
                  <Badge variant="outline" className="border-primary/40 text-[11px]">
                    Evento oficial CRECI-CE
                  </Badge>
                  <CardTitle className="text-base font-semibold leading-snug md:text-lg">
                    {evento.titulo}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col pt-0">
                <div className="space-y-3">
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {evento.descricao}
                  </p>

                  <div className="flex flex-col gap-2 text-sm">
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-md bg-primary/5 text-primary">
                        <CalendarDays className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground/80">
                          Data
                        </p>
                        <p className="font-medium text-foreground">
                          {evento.data}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-muted-foreground">
                      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-md bg-primary/5 text-primary">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground/80">
                          Horario
                        </p>
                        <p className="font-medium text-foreground">
                          {evento.horario}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-muted-foreground">
                      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-md bg-primary/5 text-primary">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground/80">
                          Local
                        </p>
                        <p className="font-medium text-foreground">
                          {evento.local}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2 pt-3">
                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <a href="#inscricao">
                      Validar participacao e acessar inscricao
                    </a>
                  </Button>
                  {destaqueId && evento.id === destaqueId && (
                    <p className="text-xs font-medium text-primary">
                      Este e o proximo evento em destaque.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

