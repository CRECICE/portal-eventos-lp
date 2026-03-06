import Link from "next/link"
import { Building2 } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-foreground tracking-tight">
              CRECI-CE
            </span>
            <span className="text-[10px] leading-tight text-muted-foreground">
              Conselho Regional de Corretores de Imoveis
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="#evento"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Evento
          </Link>
          <Link
            href="#inscricao"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Inscricao
          </Link>
          <Link
            href="#faq"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            FAQ
          </Link>
        </nav>
      </div>
    </header>
  )
}
