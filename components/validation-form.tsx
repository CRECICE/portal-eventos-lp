"use client"

import { useState, useCallback } from "react"
import { Loader2, CheckCircle2, XCircle, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function isValidCRECI(creci: string): boolean {
  return /^\d+$/.test(creci) && creci.length > 0
}

type ValidationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; nome: string; linkSympla: string }
  | { status: "error"; message: string }

export function ValidationForm() {
  const [creci, setCreci] = useState("")
  const [primeiroNome, setPrimeiroNome] = useState("")
  const [validation, setValidation] = useState<ValidationState>({
    status: "idle",
  })

  const handleCRECIChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\D/g, "")
      setCreci(value)
    },
    []
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isValidCRECI(creci)) {
      setValidation({
        status: "error",
        message: "Numero do CRECI invalido. Informe apenas digitos.",
      })
      return
    }

    if (!primeiroNome.trim()) {
      setValidation({
        status: "error",
        message: "Informe seu primeiro nome.",
      })
      return
    }

    setValidation({ status: "loading" })

    try {
      const response = await fetch("/api/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ creci, primeiroNome: primeiroNome.trim() }),
      })

      const data = await response.json()

      if (data.success) {
        setValidation({
          status: "success",
          nome: data.nome,
          linkSympla: data.linkSympla,
        })
      } else {
        setValidation({
          status: "error",
          message:
            data.message ||
            "Corretor nao localizado. Por favor, entre em contato com o conselho.",
        })
      }
    } catch {
      setValidation({
        status: "error",
        message: "Erro de conexao. Tente novamente em instantes.",
      })
    }
  }

  const handleReset = () => {
    setCreci("")
    setPrimeiroNome("")
    setValidation({ status: "idle" })
  }

  return (
    <section id="inscricao" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-lg">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Validar Inscricao
            </h2>
            <p className="text-muted-foreground">
              Informe seus dados para acessar a inscricao do evento
            </p>
          </div>

          <Card className="border-border shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg text-card-foreground">
                Acesso do Corretor
              </CardTitle>
              <CardDescription>
                Preencha com seu numero do CRECI e primeiro nome
              </CardDescription>
            </CardHeader>
            <CardContent>
              {validation.status === "success" ? (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-card-foreground">
                      Acesso Liberado!
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {"Bem-vindo(a), "}
                      <strong>{validation.nome}</strong>
                    </p>
                  </div>
                  <a
                    href={validation.linkSympla}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Acessar Inscricao no Sympla
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    onClick={handleReset}
                    className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Validar outro corretor
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="creci" className="text-card-foreground">
                      Numero do CRECI
                    </Label>
                    <Input
                      id="creci"
                      type="text"
                      inputMode="numeric"
                      placeholder="Ex: 12345"
                      value={creci}
                      onChange={handleCRECIChange}
                      disabled={validation.status === "loading"}
                      className="bg-card"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="primeiroNome" className="text-card-foreground">
                      Primeiro Nome
                    </Label>
                    <Input
                      id="primeiroNome"
                      type="text"
                      placeholder="Ex: Maria"
                      value={primeiroNome}
                      onChange={(e) => setPrimeiroNome(e.target.value)}
                      disabled={validation.status === "loading"}
                      className="bg-card"
                      required
                    />
                  </div>

                  {validation.status === "error" && (
                    <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      <p className="text-sm text-destructive">
                        {validation.message}
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={validation.status === "loading"}
                  >
                    {validation.status === "loading" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Validando...
                      </>
                    ) : (
                      "Validar Acesso"
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Em caso de duvidas, entre em contato com a sede do CRECI-CE pelo
            telefone (85) 3261-1811
          </p>
        </div>
      </div>
    </section>
  )
}
