
import type { CertificateKey } from "@/lib/config/certificates";

// ============================================================
// TYPES
// ============================================================

export type CertificateLayout = "appreciation" | "presentation";

export interface CertificateNamePosition {
  centerX: number;
  y: number;
  maxWidth: number;
  fontSize: number;
  minFontSize: number;
}

export interface CertificatePaperTitlePosition {
  startX: number;
  rightX: number;
  firstLineY: number;
  lineSpacing: number;
  fontSize: number;
  minFontSize: number;
}

export interface CertificateTemplateConfig {
  fileName: string;
  layout: CertificateLayout;
  name: CertificateNamePosition;
  paperTitle?: CertificatePaperTitlePosition;
}

// ============================================================
// DEFAULT NAME POSITIONING
// ============================================================

const CERTIFICATE_NAME: CertificateNamePosition = {
  centerX: 430,
  y: 350,
  maxWidth: 480,
  fontSize: 20,
  minFontSize: 16,
};

// ============================================================
// MP PEDICON 2026 2026 CERTIFICATE PDF TEMPLATES — 2 CERTIFICATES
// ============================================================

export const CERTIFICATE_TEMPLATES: Record<
  CertificateKey,
  CertificateTemplateConfig
> = {
  delegateCertificate: {
    fileName: "delegateCertificate.pdf",
    layout: "appreciation",
    name: { ...CERTIFICATE_NAME },
  },

  facultyCertificate: {
    fileName: "facultyCertificate.pdf",
    layout: "appreciation",
    name: { ...CERTIFICATE_NAME },
  },
};
