import type { BannerTheme } from '~/types/catalog'

/** Reklam kutularının arka planları. */
export const bannerThemes: Record<BannerTheme, string> = {
  red: 'bg-[radial-gradient(circle_at_75%_30%,#ff5b5e,#d4141f_60%,#a90d18)] text-white',
  pink: 'bg-[radial-gradient(circle_at_75%_30%,#ffc6dc,#f277a9_60%,#d83c7d)] text-white',
  teal: 'bg-[radial-gradient(circle_at_75%_30%,#8fe0d8,#3aa3b5_60%,#22748a)] text-white',
  purple: 'bg-[radial-gradient(circle_at_75%_30%,#e6bcff,#a55fd6_60%,#6f35a5)] text-white',
  orange: 'bg-[radial-gradient(circle_at_75%_30%,#ffd37a,#f58a1f_60%,#d9581a)] text-white',
  navy: 'bg-[radial-gradient(circle_at_75%_30%,#5a86b8,#22385c_60%,#131f38)] text-white',
  green: 'bg-[radial-gradient(circle_at_75%_30%,#c8ebaa,#5ea765_60%,#2f7446)] text-white',
}
