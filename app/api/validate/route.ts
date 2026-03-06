import { NextResponse } from "next/server"
import { corretoresMock, eventoAtual } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { creci, primeiroNome } = body

    if (!creci || !primeiroNome) {
      return NextResponse.json(
        { success: false, message: "CRECI e primeiro nome sao obrigatorios." },
        { status: 400 }
      )
    }

    // Simula um delay de rede para UX de loading
    await new Promise((resolve) => setTimeout(resolve, 1200))

    // Busca o corretor na base mock
    // Futuramente: substituir por chamada a API REST externa
    const corretor = corretoresMock.find(
      (c) =>
        c.creci === creci &&
        c.primeiroNome.toLowerCase() === primeiroNome.trim().toLowerCase()
    )

    if (!corretor) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Corretor nao localizado. Por favor, entre em contato com o conselho.",
        },
        { status: 200 }
      )
    }

    if (corretor.status !== "ativo") {
      const statusMessages: Record<string, string> = {
        inativo:
          "Seu cadastro esta inativo. Regularize sua situacao junto ao CRECI-CE para participar dos eventos.",
        suspenso:
          "Seu cadastro esta suspenso. Entre em contato com o CRECI-CE para mais informacoes.",
      }

      return NextResponse.json(
        {
          success: false,
          message:
            statusMessages[corretor.status] ||
            "Cadastro com pendencias. Entre em contato com o CRECI-CE.",
        },
        { status: 200 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        nome: corretor.nome,
        linkSympla: eventoAtual.linkSympla,
      },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { success: false, message: "Erro interno do servidor." },
      { status: 500 }
    )
  }
}
