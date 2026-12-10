import { getSecret } from 'astro:env/server';
import { getTemplateById } from '../data/templates';

export interface VaultEntry {
  id: string;
  title: string;
  canvaUrl: string;
  pdfGuideUrl?: string;
  isDemo: boolean;
}

/**
 * Bóveda privada de enlaces reales de Canva (SOLO SERVIDOR).
 *
 * Nunca importar este archivo desde componentes `.astro` con scripts cliente ni desde `src/scripts/`.
 * En producción se carga desde la variable secreta `DELIVERY_VAULT_JSON` (JSON con mapa `{ [templateId]: string | { canvaUrl, pdfGuideUrl } }`).
 */
const DEMO_PLACEHOLDER_MAP: Record<string, { canvaUrl: string; pdfGuideUrl?: string }> = {
  'tpl-01': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL01/view?mode=template',
    pdfGuideUrl: 'https://aricanvas.com/guias/demo-botanica-editorial.pdf',
  },
  'tpl-02': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL02/view?mode=template',
  },
  'tpl-03': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-FREEBIE-CALMA/view?mode=template',
  },
  'tpl-04': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL04/view?mode=template',
  },
  'tpl-05': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL05/view?mode=template',
  },
  'tpl-06': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL06/view?mode=template',
  },
  'tpl-07': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL07/view?mode=template',
  },
  'tpl-08': {
    canvaUrl: 'https://www.canva.com/design/DEMO-ARICANVAS-TPL08/view?mode=template',
  },
};

type RawVaultRecord = Record<string, string | { canvaUrl?: string; pdfGuideUrl?: string }>;

function parseEnvVault(): RawVaultRecord | null {
  const raw = getSecret('DELIVERY_VAULT_JSON');
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as RawVaultRecord;
    }
  } catch {
    console.warn('[delivery-vault] DELIVERY_VAULT_JSON no es un JSON válido; usando Modo Demo.');
  }
  return null;
}

export function resolveVaultEntries(templateIds: string[]): VaultEntry[] {
  const envVault = parseEnvVault();
  const entries: VaultEntry[] = [];

  for (const id of templateIds) {
    const tpl = getTemplateById(id);
    if (!tpl) continue;

    const envEntry = envVault?.[id];
    if (typeof envEntry === 'string' && envEntry.startsWith('http')) {
      entries.push({ id, title: tpl.title, canvaUrl: envEntry, isDemo: false });
      continue;
    }
    if (envEntry && typeof envEntry === 'object' && typeof envEntry.canvaUrl === 'string') {
      entries.push({
        id,
        title: tpl.title,
        canvaUrl: envEntry.canvaUrl,
        pdfGuideUrl: envEntry.pdfGuideUrl,
        isDemo: false,
      });
      continue;
    }

    const demo = DEMO_PLACEHOLDER_MAP[id] ?? {
      canvaUrl: `https://www.canva.com/design/DEMO-ARICANVAS-${id.toUpperCase()}/view?mode=template`,
    };
    entries.push({
      id,
      title: tpl.title,
      canvaUrl: demo.canvaUrl,
      pdfGuideUrl: demo.pdfGuideUrl,
      isDemo: true,
    });
  }

  return entries;
}

export function resolveFreeSampleDelivery(): VaultEntry {
  const directUrl = getSecret('FREE_SAMPLE_URL');
  if (directUrl && directUrl.startsWith('http')) {
    return {
      id: 'tpl-03',
      title: 'Calma Diaria — Planner Semanal (Muestra Gratis)',
      canvaUrl: directUrl,
      isDemo: false,
    };
  }
  const [entry] = resolveVaultEntries(['tpl-03']);
  return entry;
}
