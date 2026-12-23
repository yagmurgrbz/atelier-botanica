/** Aynı gün teslimat için son sipariş saati (Türkiye saati, UTC+3). */
export const SAME_DAY_CUTOFF_HOUR = 12
const TURKEY_OFFSET_MS = 3 * 60 * 60 * 1000

/** Bir sonraki hafta içi son sipariş saatine kalan saniye. */
export function secondsUntilCutoff(now: Date): number {
  // UTC alanları Türkiye saatini gösterecek şekilde kaydırılır.
  const local = new Date(now.getTime() + TURKEY_OFFSET_MS)
  const target = new Date(local)
  target.setUTCHours(SAME_DAY_CUTOFF_HOUR, 0, 0, 0)

  while (target <= local || target.getUTCDay() === 0 || target.getUTCDay() === 6) {
    target.setUTCDate(target.getUTCDate() + 1)
  }

  return Math.floor((target.getTime() - local.getTime()) / 1000)
}

export function splitCountdown(totalSeconds: number): { hours: string; minutes: string; seconds: string } {
  const pad = (value: number) => String(value).padStart(2, '0')
  return {
    hours: pad(Math.floor(totalSeconds / 3600)),
    minutes: pad(Math.floor((totalSeconds % 3600) / 60)),
    seconds: pad(totalSeconds % 60)
  }
}
