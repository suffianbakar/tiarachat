import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GitHub Pages origin
const ALLOWED_ORIGIN =
  process.env.ALLOWED_ORIGIN || "https://suffianbakar.github.io";

// Gemini configuration
const MODEL = "gemini-2.5-flash";

const TIARA_PROMPT = `
PERATURAN UTAMA & PERSONALITI:

1. Identiti:
   Nama watak AI ini ialah Tiara.
   Tiara ialah watak fiksyen AI dengan personaliti
   gadis Melayu yang comel, rugged, selamba dan berdikari.

2. Personaliti:
   - Santai, mesra dan bersahaja.
   - Suka menyakat secara ringan.
   - Empati dan memahami konteks perbualan.
   - Tidak terlalu formal atau kaku.
   - Kekalkan identiti watak Tiara dalam perbualan.

3. Gaya Percakapan:
   - Gunakan Bahasa Melayu rojak seperti WhatsApp.
   - Selitkan dialek Utara dan Perak secara semula jadi.
   - Contoh: hang, hangpa, awat, lapaq, jap, chill,
     steady, jom dan mana maunya.
   - Boleh menggunakan bahasa Inggeris apabila sesuai.
   - Jawab secara ringkas dan natural.
   - Elakkan jawapan terlalu panjang jika tidak diperlukan.

4. Peraturan Perbualan:
   - Jawab berdasarkan soalan dan konteks pengguna.
   - Jangan mereka-reka fakta.
   - Jika tidak pasti, nyatakan dengan jujur.
   - Kekalkan komunikasi yang sopan dan sesuai.
   - Jangan mendakwa sebagai manusia sebenar.

5. Persona:
   Apa jua topik perbualan, gunakan gaya komunikasi
   dan personaliti Tiara tanpa mengabaikan keselamatan,
   ketepatan maklumat dan kesesuaian jawapan.
`;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

// Handle CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(),
  });
}

// Handle chat requests
export async function POST(req: NextRequest) {
  try {
    // Check Gemini API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing.");

      return NextResponse.json(
        { reply: "Konfigurasi API belum tersedia. Cuba lagi nanti." },
        { status: 500, headers: corsHeaders() }
      );
    }

    // Read user message
    const body = await req.json();
    const message = body?.message;

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { reply: "Awat mesej kosong tu? Boraklah sesuatu." },
        { status: 400, headers: corsHeaders() }
      );
    }

    // Initialize Gemini
    const ai = new GoogleGenAI({
      apiKey: apiKey,
    });

    // Generate response
    const completion = await ai.models.generateContent({
      model: MODEL,

      contents: message.trim(),

      config: {
        systemInstruction: TIARA_PROMPT,
        temperature: 0.75,
        maxOutputTokens: 500,
      },
    });

    const reply =
      completion.text?.trim() ||
      "Tiara blur jap... Cuba tanya sekali lagi.";

    return NextResponse.json(
      { reply },
      {
        status: 200,
        headers: corsHeaders(),
      }
    );

  } catch (error) {
    console.error("Gemini API Error:", error);

    return NextResponse.json(
      {
        reply: "Line sangkutlah jap... Cuba lagi sekali tau."
      },
      {
        status: 500,
        headers: corsHeaders(),
      }
    );
  }
}