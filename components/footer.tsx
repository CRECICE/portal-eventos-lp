import { Building2 } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-foreground">
                CRECI-CE
              </span>
              <span className="text-[9px] text-muted-foreground">
                Conselho Regional de Corretores de Imoveis do Ceara
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 text-center md:items-end md:text-right">
            <p className="text-xs text-muted-foreground">
              Rua Padre Luis Figueira, 324 - Aldeota
            </p>
            <p className="text-xs text-muted-foreground">
              Fortaleza - CE, 60150-120
            </p>
            <p className="text-xs text-muted-foreground">
              CNPJ: 09.420.282/0001-50
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} CRECI-CE. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
