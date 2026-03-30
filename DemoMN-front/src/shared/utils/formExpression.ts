/** BackendName → values obyektində camelCase açar */
function backendNameToCamel(backend: string): string {
  if (!backend) return '';
  return backend.charAt(0).toLowerCase() + backend.slice(1);
}

/**
 * Payload: "{Ad} + {Soyad}" — + ilə birləşdirilmiş segmentlər (yalnız tək mötərizə {Field}).
 */
export function evaluateFormExpression(
  expr: string | null | undefined,
  values: Record<string, unknown>
): string {
  if (!expr?.trim()) return '';
  const segments = expr.split('+').map((s) => s.trim());
  return segments
    .map((seg) => {
      const m = seg.match(/^\{\s*([^}]+)\s*\}$/);
      if (m) {
        const key = backendNameToCamel(m[1].trim());
        const v = values[key];
        return v == null ? '' : String(v);
      }
      return seg.replace(/^["']|["']$/g, '');
    })
    .join('');
}

/**
 * Placeholder-ləri JSON ilə əvəz edib boolean ifadə qiymətləndirir (designer ifadələri üçün).
 */
export function evalBoolExpression(
  expr: string | null | undefined,
  values: Record<string, unknown>
): boolean {
  if (!expr?.trim()) return false;
  const replaced = expr.replace(/\{\s*([^}]+)\s*\}/g, (_full, raw: string) => {
    const key = backendNameToCamel(raw.trim());
    const v = values[key];
    return JSON.stringify(v === undefined ? null : v);
  });
  try {
    return Boolean(new Function(`return (${replaced})`)());
  } catch {
    return false;
  }
}