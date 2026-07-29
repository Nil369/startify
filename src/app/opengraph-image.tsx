import { ImageResponse } from "next/og";

export const size = {
    width: 1200,
    height: 630,
} as const;

export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    padding: 56,
                    background:
                        "radial-gradient(circle at top left, rgba(59,130,246,0.28), transparent 30%), radial-gradient(circle at bottom right, rgba(6,182,212,0.2), transparent 30%), linear-gradient(135deg, #020617 0%, #0f172a 48%, #1e293b 100%)",
                    color: "white",
                    fontFamily: "Inter, sans-serif",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: 24,
                    overflow: "hidden",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div
                        style={{
                            display: "flex",
                            width: 72,
                            height: 72,
                            borderRadius: 20,
                            background: "rgba(255,255,255,0.12)",
                            border: "1px solid rgba(255,255,255,0.16)",
                            backdropFilter: "blur(16px)",
                        }}
                    />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <div style={{ fontSize: 24, letterSpacing: "0.26em", textTransform: "uppercase", color: "rgba(148,163,184,0.9)" }}>Startify</div>
                        <div style={{ fontSize: 18, color: "rgba(226,232,240,0.88)" }}>Business operating system for premium SaaS workflows</div>
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 860 }}>
                    <div style={{ fontSize: 82, lineHeight: 1, fontWeight: 700, letterSpacing: "-0.05em" }}>
                        One system for websites, CRM, bookings, invoicing, and growth.
                    </div>
                    <div style={{ fontSize: 32, lineHeight: 1.35, color: "rgba(226,232,240,0.9)" }}>
                        Premium, server-first SaaS infrastructure designed for operators who need clarity, speed, and scalability.
                    </div>
                </div>
                <div style={{ display: "flex", gap: 16, fontSize: 22, color: "rgba(226,232,240,0.85)" }}>
                    <div style={{ padding: "14px 20px", borderRadius: 9999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}>Next.js 16</div>
                    <div style={{ padding: "14px 20px", borderRadius: 9999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}>React 19</div>
                    <div style={{ padding: "14px 20px", borderRadius: 9999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}>Tailwind CSS v4</div>
                </div>
            </div>
        ),
        {
            width: size.width,
            height: size.height,
        }
    );
}