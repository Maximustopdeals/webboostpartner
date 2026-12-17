import { NextResponse } from "next/server";
import { Resend } from "resend";
import { randomUUID } from "crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

export const runtime = "nodejs";

let rateLimiter: Ratelimit | null = null;

function getRateLimiter(): Ratelimit {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis-configuratie ontbreekt.");
  }

  if (!rateLimiter) {
    const redis = new Redis({ url, token });

    rateLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "webboostpartner:contact",
    });
  }

  return rateLimiter;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getText(
  data: FormData,
  key: string,
  maxLength = 2000
): string {
  const value = data.get(key);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function formatValue(value: string): string {
  return value ? escapeHtml(value) : "Niet opgegeven";
}

function formatMessage(value: string): string {
  return value
    ? escapeHtml(value).replace(/\r?\n/g, "<br>")
    : "Niet opgegeven";
}

function isWebsiteCheckIntent(value: string): boolean {
  return (
    value === "analyse" ||
    value === "quickscan" ||
    value === "quickscan_analyse" ||
    value === "migratie_analyse" ||
    value === "website_analyse"
  );
}

function isValidWebsiteUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

function getConfirmationHtml(
  naam: string,
  isWebsiteCheck: boolean
): string {
  const safeName = escapeHtml(naam);

  const message = isWebsiteCheck
    ? "Ik bekijk uw website persoonlijk en stuur u binnen 1 tot 2 werkdagen mijn bevindingen."
    : "Ik lees uw bericht persoonlijk en neem binnen 1 tot 2 werkdagen contact met u op.";

  return `
    <!DOCTYPE html>
    <html lang="nl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Bevestiging van uw bericht</title>
      </head>

      <body style="margin:0;padding:32px 16px;background-color:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#242b28;">
        <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5ded3;">

          <div style="padding:28px 32px;background:#173f35;color:#ffffff;">
            <p style="margin:0 0 8px;color:#d8e8e3;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
              WebBoost Partner
            </p>

            <h1 style="margin:0;font-size:24px;font-weight:600;">
              Bedankt voor uw bericht
            </h1>
          </div>

          <div style="padding:32px;">
            <p style="margin:0 0 18px;font-size:15px;line-height:1.7;">
              Beste ${safeName},
            </p>

            <p style="margin:0 0 18px;font-size:15px;line-height:1.7;">
              Bedankt dat u contact heeft opgenomen met WebBoost Partner.
              Uw bericht is goed ontvangen.
            </p>

            <p style="margin:0 0 24px;font-size:15px;line-height:1.7;">
              ${message}
            </p>

            <div style="height:1px;background:#e5ded3;margin:24px 0;"></div>

            <p style="margin:0;font-size:14px;line-height:1.7;color:#626d68;">
              Heeft u in de tussentijd nog iets toe te voegen? U kunt
              eenvoudig reageren op deze e-mail.
            </p>
          </div>

          <div style="padding:20px 32px;background:#f7f5f0;border-top:1px solid #e5ded3;">
            <p style="margin:0;color:#626d68;font-size:12px;line-height:1.6;">
              Met vriendelijke groet,<br>
              Ron · WebBoost Partner<br>
              <a href="https://www.webboostpartner.nl" style="color:#173f35;text-decoration:none;">
                www.webboostpartner.nl
              </a>
            </p>
          </div>

        </div>
      </body>
    </html>
  `;
}

export async function POST(req: Request) {
  try {
    // Rate limiting via Upstash Redis
    const clientIp =
      req.headers.get("x-real-ip")?.trim() ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    let withinLimit: boolean;

    try {
      const limiter = getRateLimiter();
      const result = await limiter.limit(clientIp);

      withinLimit = result.success;
    } catch (error) {
      console.error("Upstash Rate Limit Error:", error);

      return NextResponse.json(
        {
          error:
            "De beveiligingscontrole is tijdelijk niet beschikbaar. Probeer het later opnieuw.",
        },
        { status: 503 }
      );
    }

    if (!withinLimit) {
      return NextResponse.json(
        {
          error:
            "U heeft tijdelijk te veel aanvragen verstuurd. Probeer het over enkele minuten opnieuw.",
        },
        { status: 429 }
      );
    }

    // Resend API controleren
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY ontbreekt.");

      return NextResponse.json(
        { error: "De e-mailservice is tijdelijk niet beschikbaar." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    // Formuliergegevens ophalen
    const data = await req.formData();

    // Honeypot: spam stil afhandelen zonder conversie te registreren
    const honeypot = getText(data, "company_website", 200);

    if (honeypot) {
      return NextResponse.json({
        success: true,
        spam: true,
      });
    }

    const naam = getText(data, "naam", 150);
    const email = getText(data, "email", 254);
    const bedrijf = getText(data, "bedrijf", 150);
    const telefoon = getText(data, "telefoon", 50);
    const websiteUrl = getText(data, "website_url", 500);
    const bericht = getText(data, "bericht", 5000);
    const bron = getText(data, "bron", 100);
    const ctaBron = getText(data, "cta_bron", 100);

    const analyse =
      getText(data, "intentie_analyse", 3) === "JA" ? "Ja" : "Nee";

    const offerte =
      getText(data, "intentie_offerte", 3) === "JA" ? "Ja" : "Nee";

    const advies =
      getText(data, "intentie_advies", 3) === "JA" ? "Ja" : "Nee";

    // Verplichte velden controleren
    if (!naam || !email || !bericht) {
      return NextResponse.json(
        { error: "Vul uw naam, e-mailadres en bericht in." },
        { status: 400 }
      );
    }

    // E-mailadres controleren
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Vul een geldig e-mailadres in." },
        { status: 400 }
      );
    }

    // Bericht controleren
    if (bericht.length < 10) {
      return NextResponse.json(
        {
          error: "Uw bericht is te kort. Geef iets meer toelichting.",
        },
        { status: 400 }
      );
    }

    // Websiteadres controleren wanneer een websitecheck is aangevraagd.
    const isWebsiteCheck =
      analyse === "Ja" || isWebsiteCheckIntent(ctaBron);

    if (isWebsiteCheck && !websiteUrl) {
      return NextResponse.json(
        {
          error:
            "Vul het websiteadres in dat u wilt laten controleren.",
        },
        { status: 400 }
      );
    }

    // Een ingevuld websiteadres altijd op geldigheid controleren.
    if (websiteUrl && !isValidWebsiteUrl(websiteUrl)) {
      return NextResponse.json(
        {
          error:
            "Vul een geldig websiteadres in dat begint met https:// of http://.",
        },
        { status: 400 }
      );
    }

    // HTML-e-mail voor de websitebeheerder opbouwen
    const html = `
      <!DOCTYPE html>
      <html lang="nl">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Nieuwe aanvraag WebBoost Partner</title>
        </head>

        <body style="margin:0;padding:32px 16px;background-color:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#242b28;">
          <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e5ded3;">

            <div style="padding:28px 32px;background:#173f35;color:#ffffff;">
              <p style="margin:0 0 8px;color:#d8e8e3;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
                WebBoost Partner
              </p>

              <h1 style="margin:0;font-size:24px;font-weight:600;">
                Nieuwe websiteaanvraag
              </h1>
            </div>

            <div style="padding:32px;">

              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;">
                Er is een nieuw bericht ontvangen via het contactformulier van WebBoost Partner.
              </p>

              <h2 style="margin:0 0 16px;font-size:17px;color:#242b28;">
                Contactgegevens
              </h2>

              <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
                <tr>
                  <td style="padding:9px 0;width:145px;color:#626d68;">Naam</td>
                  <td style="padding:9px 0;font-weight:600;">${formatValue(naam)}</td>
                </tr>

                <tr>
                  <td style="padding:9px 0;color:#626d68;">Bedrijf</td>
                  <td style="padding:9px 0;">${formatValue(bedrijf)}</td>
                </tr>

                <tr>
                  <td style="padding:9px 0;color:#626d68;">E-mailadres</td>
                  <td style="padding:9px 0;">
                    <a href="mailto:${escapeHtml(email)}" style="color:#173f35;">
                      ${escapeHtml(email)}
                    </a>
                  </td>
                </tr>

                <tr>
                  <td style="padding:9px 0;color:#626d68;">Telefoon</td>
                  <td style="padding:9px 0;">${formatValue(telefoon)}</td>
                </tr>

                <tr>
                  <td style="padding:9px 0;color:#626d68;">Website</td>
                  <td style="padding:9px 0;">${formatValue(websiteUrl)}</td>
                </tr>
              </table>

              <div style="height:1px;background:#e5ded3;margin:26px 0;"></div>

              <h2 style="margin:0 0 12px;font-size:17px;color:#242b28;">
                Bericht
              </h2>

              <div style="padding:18px;background:#f7f5f0;font-size:14px;line-height:1.7;overflow-wrap:anywhere;">
                ${formatMessage(bericht)}
              </div>

              <div style="height:1px;background:#e5ded3;margin:26px 0;"></div>

              <h2 style="margin:0 0 14px;font-size:17px;color:#242b28;">
                Gewenste vervolgstap
              </h2>

              <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
                <tr>
                  <td style="padding:7px 0;color:#626d68;">Gratis websitecheck</td>
                  <td style="padding:7px 0;font-weight:600;">${analyse}</td>
                </tr>

                <tr>
                  <td style="padding:7px 0;color:#626d68;">Voorstel op maat</td>
                  <td style="padding:7px 0;font-weight:600;">${offerte}</td>
                </tr>

                <tr>
                  <td style="padding:7px 0;color:#626d68;">Adviesgesprek</td>
                  <td style="padding:7px 0;font-weight:600;">${advies}</td>
                </tr>
              </table>

              <div style="height:1px;background:#e5ded3;margin:26px 0;"></div>

              <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
                <tr>
                  <td style="padding:7px 0;width:145px;color:#626d68;">Gevonden via</td>
                  <td style="padding:7px 0;">${formatValue(bron)}</td>
                </tr>

                <tr>
                  <td style="padding:7px 0;color:#626d68;">CTA-bron</td>
                  <td style="padding:7px 0;">${formatValue(ctaBron)}</td>
                </tr>
              </table>

            </div>

            <div style="padding:20px 32px;background:#f7f5f0;border-top:1px solid #e5ded3;">
              <p style="margin:0;color:#626d68;font-size:12px;line-height:1.6;">
                Dit bericht is automatisch verzonden via het contactformulier van webboostpartner.nl.
              </p>
            </div>

          </div>
        </body>
      </html>
    `;

    // Platte tekstversie voor de websitebeheerder
    const plainText = `
Nieuwe aanvraag via WebBoost Partner

CONTACTGEGEVENS
Naam: ${naam}
Bedrijf: ${bedrijf || "Niet opgegeven"}
E-mail: ${email}
Telefoon: ${telefoon || "Niet opgegeven"}
Website: ${websiteUrl || "Niet opgegeven"}

BERICHT
${bericht}

GEWENSTE VERVOLGSTAP
Gratis websitecheck: ${analyse}
Voorstel op maat: ${offerte}
Adviesgesprek: ${advies}

OVERIGE GEGEVENS
Gevonden via: ${bron || "Niet opgegeven"}
CTA-bron: ${ctaBron || "Geen"}
    `.trim();

    // Eerst de aanvraag naar WebBoost Partner verzenden.
    const safeName = naam.replace(/[\r\n]+/g, " ");

    const { error: adminError } = await resend.emails.send({
      from: "WebBoost Partner <info@webboostpartner.nl>",
      to: ["info@webboostpartner.nl"],
      replyTo: email,
      subject: `Nieuwe aanvraag via website van ${safeName}`,
      html,
      text: plainText,
      headers: {
        "Idempotency-Key": randomUUID(),
      },
    });

    if (adminError) {
      console.error("Resend admin e-mail error:", adminError);

      return NextResponse.json(
        {
          error:
            "Uw aanvraag kon niet worden verzonden. Probeer het later opnieuw.",
        },
        { status: 500 }
      );
    }

    // Daarna een ontvangstbevestiging naar de aanvrager proberen te sturen.
    // Een fout hierbij maakt de al ontvangen aanvraag niet ongedaan.
    let confirmationSent = false;

    try {
      const confirmationText = `
Beste ${naam},

Bedankt dat u contact heeft opgenomen met WebBoost Partner.
Uw bericht is goed ontvangen.

${
  isWebsiteCheck
    ? "Ik bekijk uw website persoonlijk en stuur u binnen 1 tot 2 werkdagen mijn bevindingen."
    : "Ik lees uw bericht persoonlijk en neem binnen 1 tot 2 werkdagen contact met u op."
}

Heeft u in de tussentijd nog iets toe te voegen? U kunt eenvoudig reageren op deze e-mail.

Met vriendelijke groet,

Ron
WebBoost Partner
https://www.webboostpartner.nl
      `.trim();

      const { error: confirmationError } = await resend.emails.send({
        from: "WebBoost Partner <info@webboostpartner.nl>",
        to: [email],
        replyTo: "info@webboostpartner.nl",
        subject: "Bevestiging van uw bericht | WebBoost Partner",
        html: getConfirmationHtml(naam, isWebsiteCheck),
        text: confirmationText,
        headers: {
          "Idempotency-Key": randomUUID(),
        },
      });

      if (confirmationError) {
        console.error(
          "Resend ontvangstbevestiging error:",
          confirmationError
        );
      } else {
        confirmationSent = true;
      }
    } catch (confirmationError) {
      console.error(
        "Verzenden ontvangstbevestiging mislukt:",
        confirmationError
      );
    }

    return NextResponse.json({
      success: true,
      confirmationSent,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        error:
          "Er is een serverfout opgetreden. Probeer het later opnieuw.",
      },
      { status: 500 }
    );
  }
}
