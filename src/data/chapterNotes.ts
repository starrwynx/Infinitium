import type { ChapterContent } from './types';

export interface TopicExplanation {
  explanation: string;
  keyFormulas: string[];
  tip: string;
}

const CHAPTER_EXPLANATIONS: Record<number, string> = {
  1: 'Uzunlik — fazodagi ikki nuqta orasidagi masofani ifodalovchi asosiy fizik kattalik. Xalqaro birliklar sistemasida (SI) uzunlik birligi metr (m) hisoblanadi. Masalalarni yechishda km, sm, mm, dm va mkm birliklarini metrga to‘g‘ri o‘tkazish muhim.',
  2: 'Vaqt — hodisalarning davomiyligini va ketma-ketligini ifodalovchi asosiy fizik kattalik. SI sistemasida vaqt birligi sekund (s). Soat, daqiqa va sutkalarni sekundga aylantirishda 1 soat = 3600 s, 1 daqiqa = 60 s tengliklaridan foydalaniladi.',
  3: 'Mexanika jismlarning fazodagi vaziyati va uning vaqt o‘tishi bilan o‘zgarishini o‘rganadi. Moddiy nuqta, sanoq sistemasi, traektoriya, bosib o‘tilgan yo‘l va ko‘chish kinematikaning tayanch tushunchalaridir.',
  4: 'To‘g‘ri chiziqli tekis harakatda jism istalgan teng vaqt oraliqlarida bir xil ko‘chish bajaradi va uning tezligi (v) o‘zgarmas bo‘ladi. Ko‘chish va yo‘l tengligi S = v·t orqali topiladi; v–t grafigi ostidagi yuza yo‘lga teng.',
  5: 'Notekis harakatda jismning tezligi vaqt o‘tishi bilan o‘zgaradi. Bunday harakatni tavsiflash uchun o‘rtacha tezlik (umumiy yo‘lning umumiy vaqtga nisbati) va oniy tezlik tushunchalari kiritiladi.',
  6: 'Tekis o‘zgaruvchan harakatda jism tezligi teng vaqt oraliqlarida bir xil miqdorga o‘zgaradi, ya’ni tezlanish (a) o‘zgarmas qoladi. Harakat tenglamasi va vaqtsiz tezlik formulasi barcha kinematik masalalarning asosidir.',
  7: 'Erkin tushish — faqat og‘irlik kuchi ta’sirida yuz beradigan tekis tezlanuvchan harakat. Yer sirti yaqinida erkin tushish tezlanishi g ≈ 9,8 m/s² (masalalarda ko‘pincha g = 10 m/s² olinadi). Yuqoriga otilgan jism ko‘tarilishda sekinlashadi, tushishda tezlashadi.',
  8: 'Aylana bo‘ylab tekis harakatda tezlikning moduli o‘zgarmas, biroq yo‘nalishi uzluksiz o‘zgarib turadi. Shu sababli jism aylana markaziga yo‘nalgan markazga intilma tezlanishga ega bo‘ladi. Davr (T) va chastota (ν) o‘zaro teskari kattaliklardir.',
  9: 'Horizontal otilgan jism horizontal bo‘yicha tekis harakat qiladi (v₀ o‘zgarmaydi), vertikal bo‘yicha esa erkin tushadi (vᵧ = g·t). Ikkala harakat mustaqil kechadi va ularning qo‘shilishidan hosil bo‘ladigan traektoriya — parabola.',
  10: 'Fizikada juda katta va juda kichik sonlar standart shaklda (a·10ⁿ, bu yerda 1 ≤ a < 10) yoziladi. Hisoblashlarda darajalar xossalaridan foydalanish va natijani kerakli xonagacha yaxlitlash xatolarni kamaytiradi.',
  11: 'Yuza (S) birligi SI da kvadrat metr (m²), hajm (V) birligi esa kub metr (m³) dir. Eslab qoling: chiziqli birlik 10ⁿ ga o‘zgarsa, yuza birligi 10²ⁿ ga, hajm birligi esa 10³ⁿ ga o‘zgaradi (masalan, 1 sm² = 10⁻⁴ m², 1 l = 10⁻³ m³).',
  12: 'Massa — jismning inertlik va gravitatsion o‘lchovi (SI da kg). Zichlik esa birlik hajmga to‘g‘ri keladigan massadir: ρ = m / V. Bir xil moddadan yasalgan jismlarning zichligi ularning shakli va o‘lchamiga bog‘liq emas.',
  13: 'Nyuton qonunlari dinamikaning asosini tashkil etadi. I qonun — inersiya qonuni; II qonun — kuch, massa va tezlanish orasidagi bog‘lanish (F = m·a); III qonun — ta’sir va aks ta’sir kuchlari modul jihatdan teng, yo‘nalish jihatdan qarama-qarshidir.',
  14: 'Koinotdagi har ikki moddiy nuqta massalari ko‘paytmasiga to‘g‘ri, orasidagi masofa kvadratiga teskari proporsional kuch bilan tortishadi. Og‘irlik kuchi — bu butun olam tortishish kuchining Yer sirti yaqinidagi xususiy ko‘rinishidir.',
  15: 'Og‘irlik (P) — jismning tayanchga yoki osmaga ko‘rsatadigan ta’sir kuchidir. Jism vertikal tezlanish bilan harakatlanganda yuklanish (ortiqcha og‘irlik) yoki kamaytirilgan og‘irlik kuzatiladi; erkin tushishda vaznsizlik (P = 0) yuz beradi.',
  16: 'Elastlik kuchi jism deformatsiyalanganda uning shaklini tiklashga intiladi. Kichik elastik deformatsiyalarda elastlik kuchi cho‘zilish (siqilish) kattaligiga to‘g‘ri proporsional bo‘ladi: F_e = −k·Δl (moduli k·|Δl|) — bu Guk qonunidir.',
  17: 'Ishqalanish kuchi bir jism ikkinchi jism sirti bo‘ylab sirpanganda yoki harakatlanishga uringanda yuzaga kelib, harakatga qarshi yo‘naladi. Sirpanish ishqalanish kuchi normal bosim kuchi N ga proporsional: F_ishq = μ·N.',
  18: 'Jism impulsi massa va tezlik ko‘paytmasiga teng vektor kattalik (p = m·v). Kuch impulsi esa kuch va uning ta’sir vaqti ko‘paytmasiga teng bo‘lib, jism impulsining o‘zgarishiga tengdir.',
  19: 'Yopiq sistemada tashqi kuchlar ta’siri bo‘lmaganda (yoki ular o‘zaro muvozanatlashganda) sistema jismlari impulslarining vektor yig‘indisi o‘zgarmas saqlanadi. Reaktiv harakat aynan shu qonunga asoslanadi.',
  20: 'Mexanik ish kuchni ko‘chishga va ular orasidagi burchak kosinusiga ko‘paytmasiga teng: A = F·S·cosα. Kuch ko‘chishga tik bo‘lsa, u ish bajarmaydi (A = 0). SI da ish birligi joul (J).',
  21: 'Kinetik energiya jismning harakati tufayli ega bo‘lgan energiyasidir (E_k = mv²/2). Potensial energiya esa jismlarning o‘zaro joylashuvi yoki deformatsiyasi bilan bog‘liq energiya (E_p = mgh yoki kx²/2).',
  22: 'Faqat konservativ kuchlar (og‘irlik va elastlik kuchlari) ta’sir etadigan yopiq sistemada to‘liq mexanik energiya (E_k + E_p) o‘zgarmas qoladi. Ishqalanish bo‘lsa, energiyaning bir qismi issiqlikka aylanadi.',
  23: 'Quvvat — birlik vaqt ichida bajarilgan ish (N = A / t = F·v). Foydali ish koeffitsiyenti (FIK) foydali ishning sarflangan to‘liq ishga nisbatini bildiradi va har doim 100% dan kichik bo‘ladi.',
  24: 'Kuch momenti kuchning aylanish o‘qidan kuch ta’sir chizig‘igacha bo‘lgan masofaga (kuch yelkasiga) ko‘paytmasidir: M = F·d. Richag muvozanatda bo‘lishi uchun soat strelkasi bo‘yicha va unga qarshi momentlar yig‘indisi teng bo‘lishi kerak.',
  25: 'Bosim — sirtga perpendikulyar ravishda ta’sir etuvchi kuchning shu sirt yuzasiga nisbatidir: p = F / S. SI birligi paskal (Pa = N/m²). Masalalarda kPa, MPa, atm va mm sim. ust. birliklaridan Pa ga o‘tkazishga e’tibor bering.',
  26: 'Paskal qonuniga ko‘ra, suyuqlik yoki gazga berilgan bosim barcha yo‘nalishlarda o‘zgarishsiz uzatiladi. Gidravlik press shu qonun asosida kichik kuch bilan katta kuchni hosil qilishga imkon beradi (F₂/F₁ = S₂/S₁).',
  27: 'Tinch turgan suyuqlik ustunining idish tubiga beradigan gidrostatik bosimi suyuqlik zichligi, g va chuqurlikka bog‘liq: p = ρ·g·h. U idishning shakliga va tubining yuzasiga bog‘liq emas.',
  28: 'Atmosfera bosimi Yer atmosferasidagi havo ustunining bosimidir. Normal atmosfera bosimi dengiz sathida 101 325 Pa ≈ 10⁵ Pa (760 mm sim. ust.) ga teng.',
  29: 'Suyuqlik yoki gazga botirilgan jismga u siqib chiqargan suyuqlik (gaz) og‘irligiga teng ko‘tarish (Arximed) kuchi ta’sir etadi: F_A = ρ_s·g·V_b. Jismning suzishi yoki cho‘kishi uning va suyuqlikning zichliklari nisbatiga bog‘liq.',
  30: 'Suyuqlikning trubadan oqishida uzluksizlik tenglamasi (S₁·v₁ = S₂·v₂) va Bernulli qonuni amal qiladi: trubaning tor qismida oqim tezligi katta, statik bosim esa kichik bo‘ladi.',
  31: 'Tebranma harakat davr (T), chastota (ν) va amplituda (A) bilan tavsiflanadi. Kichik burchaklarda matematik mayatnikning tebranish davri faqat ip uzunligi va g ga bog‘liq bo‘lib, yuk massasiga bog‘liq emas.',
  32: 'Prujinali mayatnikning tebranish davri yuk massasi (m) va prujina bikrligi (k) orqali aniqlanadi: T = 2π√(m/k). Energiya tebranish davomida potensial va kinetik shakllar o‘rtasida davriy almashadi.',
  33: 'Mexanik to‘lqin — tebranishlarning muhitda tarqalishidir. To‘lqin uzunligi (λ), tezlik (v), davr (T) va chastota (ν) λ = v·T = v/ν munosabat bilan bog‘langan. Tovush — havoda tarqaladigan bo‘ylama to‘lqin.',
  34: 'Molekulyar-kinetik nazariya barcha moddalar uzluksiz va tartibsiz harakatlanuvchi zarralardan (atom va molekulalardan) iboratligini tasdiqlaydi. Modda miqdori mol bilan o‘lchanadi; 1 molda N_A = 6,02·10²³ ta zarra bor.',
  35: 'Ideal gaz MKN ning asosiy tenglamasi gaz bosimini molekulalar konsentratsiyasi (n), bitta molekula massasi va o‘rtacha kvadratik tezligi (yoki o‘rtacha kinetik energiyasi) bilan bog‘laydi.',
  36: 'Temperatura — zarralar issiqlik harakati o‘rtacha kinetik energiyasining o‘lchovidir. Termodinamik (absolyut) temperatura kelvin (K) da o‘lchanadi: T = t + 273. Bosim p = n·k·T formula orqali temperaturaga bog‘langan.',
  37: 'Gaz molekulalarining o‘rtacha kvadratik tezligi temperaturaning kvadrat ildiziga to‘g‘ri, molyar massaning kvadrat ildiziga teskari proporsional: v_kv = √(3RT/M). Yengil gaz molekulalari tezroq harakatlanadi.',
  38: 'Massasi o‘zgarmas bo‘lgan ideal gaz uchun bosim va hajm ko‘paytmasining absolyut temperaturaga nisbati o‘zgarmas saqlanadi: p₁V₁/T₁ = p₂V₂/T₂.',
  39: 'Gaz qonunlari bitta parametr o‘zgarmas qolgandagi jarayonlarni ifodalaydi: izotermik (Boyl-Mariott: pV = const), izobarik (Gey-Lyussak: V/T = const) va izoxorik (Sharl: p/T = const).',
  40: 'Mendeleyev-Klapeyron (ideal gaz holat) tenglamasi gazning bosimi, hajmi, temperaturasi va massasini yagona munosabatda bog‘laydi: pV = (m/M)·R·T.',
  41: 'Bir atomli ideal gazning ichki energiyasi faqat molekulalarning tartibsiz ilgarilanma harakati kinetik energiyasidan iborat bo‘lib, gazning temperaturasi va modda miqdoriga bog‘liq: U = (3/2)·(m/M)·R·T.',
  42: 'Issiqlik miqdori — issiqlik almashinuvi jarayonida jism olgan yoki bergan energiya miqdoridir. Isish va sovishda Q = c·m·Δt formulasi qo‘llanadi; c — moddaning solishtirma issiqlik sig‘imi.',
  43: 'Yonilg‘i to‘liq yonganda ajralib chiqadigan issiqlik miqdori Q = q·m tenglik bilan topiladi. Bu yerda q — yonilg‘ining solishtirma yonish issiqligi (J/kg).',
  44: 'Termodinamikaning I qonuniga ko‘ra, sistemaga berilgan issiqlik miqdori uning ichki energiyasi o‘zgarishi va sistema bajargan ish yig‘indisiga teng: Q = ΔU + A. Adiabatik jarayonda Q = 0.',
  45: 'Issiqlik dvigateli isitkichdan olgan issiqlikning bir qismini mexanik ishga aylantiradi, qolgan qismini sovutkichga beradi. Ideal Karno dvigatelining FIKi faqat isitkich va sovutkich temperaturalariga bog‘liq.',
  46: 'Bug‘lanish har qanday temperaturada suyuqlik sirtidan sodir bo‘ladi. O‘z suyuqligi bilan dinamik muvozanatda turgan bug‘ to‘yingan bug‘ deyiladi va uning bosimi faqat temperaturaga bog‘liq.',
  47: 'Havoning absolyut namligi 1 m³ havodagi suv bug‘i massasiga (ρ) teng. Nisbiy namlik esa mavjud bug‘ zichligining (bosimining) shu temperaturadagi to‘yingan bug‘ zichligiga (bosimiga) nisbatini foizda ko‘rsatadi.',
  48: 'Qaynash — suyuqlikning nafaqat sirtidan, balki butun hajmidan bug‘ga aylanish jarayonidir. Bug‘ hosil bo‘lishi uchun zarur issiqlik miqdori Q = L·m (ba’zi darsliklarda Q = r·m) formula bilan hisoblanadi.',
  49: 'Sirt taranglik kuchi suyuqlik sirtini qisqartirishga intiladi va chegaraning uzunligiga to‘g‘ri proporsional: F = σ·l. Xo‘llash va xo‘llamaslik molekulalarning o‘zaro tortishish kuchlariga bog‘liq.',
  50: 'Ingichka naychalarda (kapillyarlarda) sirt taranglik kuchi ta’sirida suyuqlik ko‘tariladi (xo‘llasa) yoki tushadi (xo‘llamasa). Balandlik h = 2σ / (ρ·g·r) formula bilan aniqlanadi.',
  51: 'Kristall qattiq jism ma’lum erish temperaturasida suyuqlikka aylanadi. Eritish uchun zarur issiqlik miqdori Q = λ·m (λ — solishtirma erish issiqligi); erish davomida temperatura o‘zgarmaydi.',
  52: 'Qattiq jismning cho‘zilish/siqilishida mexanik kuchlanish σ = F/S va nisbiy uzayish ε = Δl/l orasida Guk qonuni amal qiladi: σ = E·ε (bu yerda E — Yung moduli).',
  53: 'Atom musbat zaryadli yadro (proton va neytronlardan iborat) hamda uning atrofida harakatlanuvchi manfiy elektronlardan tashkil topgan. Neytral atomda proton va elektronlar soni teng.',
  54: 'Elektr zaryadi saqlanadi: yopiq sistemada zaryadlarning algebraik yig‘indisi o‘zgarmaydi. Har qanday erkin zaryad elementar zaryad (e = 1,6·10⁻¹⁹ C) ga karrali: q = N·e.',
  55: 'Kulon qonuniga ko‘ra, vakuumdagi yoki dielektrik muhitdagi ikki nuqtaviy zaryadning o‘zaro ta’sir kuchi zaryadlar ko‘paytmasiga to‘g‘ri, masofa kvadratiga va muhitning ε siga teskari proporsional.',
  56: 'Zaryad sirt bo‘ylab tekis taqsimlanganda sirt zichligi σ = q / S bilan ifodalanadi (birligi C/m²). Bu kattalik tekislik va sfera maydonlarini hisoblashda keng qo‘llaniladi.',
  57: 'Elektr maydon kuchlanganligi E — birlik musbat zaryadga ta’sir etuvchi kuch (E = F/q). Nuqtaviy zaryad maydonining kuchlanganligi masofa kvadratiga teskari proporsional.',
  58: 'Cheksiz bir jinsli zaryadlangan tekislik maydoni tekislikdan masofaga bog‘liq emas va bir jinslidir: E = σ / (2εε₀). Ikki qarama-qarshi zaryadlangan plastina orasida maydon ikki baravar kuchayadi.',
  59: 'O‘zaro ta’sirlashuvchi zaryadlar sistemasi potensial energiyaga ega. Bir jinsli maydondagi zaryadning energiyasi va ikki nuqtaviy zaryadning o‘zaro ta’sir energiyasi Coulomb doimiysi k orqali topiladi.',
  60: 'Potensial φ — elektr maydonning energetik tavsifi bo‘lib, birlik musbat zaryadning potensial energiyasiga teng: φ = W_p / q. Birligi volt (V = J/C).',
  61: 'Kuchlanish (potensiallar ayirmasi) U = φ₁ − φ₂ = A / q. Bir jinsli elektr maydonda kuchlanish, kuchlanganlik va masofa U = E·d munosabat bilan bog‘langan.',
  62: 'Yakkalangan o‘tkazgichning elektr sig‘imi uning zaryadining potensialiga nisbatiga teng: C = q / φ. Sig‘im o‘tkazgichning shakli, o‘lchami va muhitga bog‘liq, zaryad miqdoriga bog‘liq emas.',
  63: 'Kondensator — dielektrik bilan ajratilgan ikki o‘tkazgich qoplamadan iborat qurilma. Yassi kondensator sig‘imi qoplamalar yuzasiga va ε ga to‘g‘ri, ular orasidagi masofaga teskari proporsional.',
  64: 'Parallel ulashda kondensatorlarning kuchlanishi teng, umumiy sig‘im qo‘shiladi (C = C₁ + C₂). Ketma-ket ulashda zaryadlar teng, umumiy sig‘im teskari qiymatlar yig‘indisi orqali topiladi.',
  65: 'Zaryadlangan kondensatorning elektr maydon energiyasi uch xil teng kuchli formula bilan hisoblanadi: W = CU²/2 = qU/2 = q²/(2C).',
  66: 'Elektr toki — zaryadlangan zarralarning tartibli harakati. Tok kuchi I = q/t (SI da amper, A), tok zichligi j = I/S = q₀·n·v formula orqali aniqlanadi.',
  67: 'Zanjirning bir qismi uchun Om qonuni: o‘tkazgichdagi tok kuchi uning uchlaridagi kuchlanishga to‘g‘ri, qarshiligiga teskari proporsional: I = U / R.',
  68: 'O‘tkazgich qarshiligi uning uzunligiga to‘g‘ri, ko‘ndalang kesim yuzasiga teskari proporsional: R = ρ·l/S. Bu yerda ρ — moddaning solishtirma qarshiligi (Ω·m).',
  69: 'Ketma-ket ulashda tok kuchi bir xil, qarshilik va kuchlanish qo‘shiladi. Parallel ulashda kuchlanish bir xil, tok kuchlari qo‘shiladi va umumiy qarshilik har bir tarmoq qarshiligidan kichik bo‘ladi.',
  70: 'Joul-Lens qonuniga ko‘ra, tok o‘tayotgan o‘tkazgichda ajraladigan issiqlik miqdori Q = I²Rt. Tok ishi A = UIt, quvvati esa P = UI = I²R = U²/R formulalar bilan topiladi.',
};

function getSectionTip(section: string): string {
  const s = section.toLowerCase();
  if (s.includes('elektrostatika')) {
    return 'Masalani yechishdan oldin zaryadni kulon (C), masofani metr (m), sig‘imni farad (F) va kuchlanishni volt (V) ga o‘tkazing. (1 mC = 10⁻³ C, 1 mkC = 10⁻⁶ C, 1 nC = 10⁻⁹ C, 1 pF = 10⁻¹² F)';
  }
  if (s.includes('tok')) {
    return 'Zanjir masalalarida tok kuchini amper (A), kuchlanishni volt (V), qarshilikni om (Ω) va vaqtni sekund (s) birligida oling.';
  }
  if (s.includes('molekulyar') || s.includes('termodinamika')) {
    return 'Gaz qonunlarini qo‘llashdan oldin temperaturani har doim kelvinga (T = t + 273 K), bosimni paskal (Pa) va hajmni kub metr (m³) ga o‘tkazing.';
  }
  if (s.includes('suyuqlik')) {
    return 'Gidrostatika masalalarida zichlikni kg/m³, chuqurlikni m, yuzani m² va bosimni paskal (Pa) birligiga o‘tkazing. (1 l = 10⁻³ m³)';
  }
  if (s.includes('tebranish')) {
    return 'Tebranish va to‘lqin masalalarida uzunlikni metr (m), massani kg, bikrlikni N/m va davrni sekund (s) da ifodalang.';
  }
  return 'Masalani yechishdan oldin barcha kattaliklarni SI birliklariga o‘tkazing (m, kg, s, N, Pa, J).';
}

export function buildTopicExplanation(
  chapterNum: number,
  section: string,
  title: string,
  data: ChapterContent
): TopicExplanation {
  const explanation =
    CHAPTER_EXPLANATIONS[chapterNum] ||
    data.summary ||
    `${title} — ${section} bo‘limining muhim mavzularidan biri. Quyidagi asosiy formulalar va nazariy savollar orqali mavzu mohiyatini mustahkamlang.`;

  const rawFormulas =
    data.formulas.length > 0
      ? data.formulas
      : ['Asosiy formula mavzu bo‘limida keltirilgan'];

  const keyFormulas: string[] = [];
  for (const item of rawFormulas) {
    const parts = item
      .split(/\s*;\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const part of parts) {
      if (keyFormulas.length < 6) {
        keyFormulas.push(part);
      }
    }
    if (keyFormulas.length >= 6) break;
  }

  return {
    explanation,
    keyFormulas: keyFormulas.length > 0 ? keyFormulas : rawFormulas.slice(0, 4),
    tip: getSectionTip(section),
  };
}
