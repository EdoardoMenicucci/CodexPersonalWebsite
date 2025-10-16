import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as ContactPayload;

  if (!payload.name || !payload.email || !payload.message) {
    return NextResponse.json(
      { message: "Dati incompleti. Compila tutti i campi e riprova." },
      { status: 400 }
    );
  }

  // Mock di invio: simuliamo il salvataggio e l'invio del messaggio via email
  console.info("[Mock contact] Nuovo messaggio ricevuto:", payload);

  return NextResponse.json({
    message:
      "Grazie per il messaggio! Ti ricontattero' al piu' presto all'indirizzo fornito.",
  });
}
