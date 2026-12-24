import type { ChapterContent } from '../types';

export const STATIKA_CHAPTERS: Record<number, ChapterContent> = {
  24: {
    formulas: [
      'M = F · d  (birligi: N·m)',
      'F₁ · d₁ = F₂ · d₂  (Richag muvozanati)',
    ],
    theory: [
      { q: 'Kuch yelkasi nima?', a: 'Aylanish o‘qidan kuchning ta’sir chizig‘igacha bo‘lgan eng qisqa (perpendikulyar) masofa.' },
      { q: 'Kuch momenti nima?', a: 'Kuchning uning yelkasiga ko‘paytmasiga teng bo‘lgan fizik kattalik (M = F · d).' },
      { q: 'Kuch momenti qanday kattalik?', a: 'Vektor kattalik (aylanish yo‘nalishi bilan belgilanadi).' },
      { q: 'Kuch momentining XBS dagi birligi nima?', a: 'N·m (Nyuton ko‘paytirilgan metr).' },
      { q: 'Richag nima?', a: 'Qo‘zg‘almas aylanish o‘qi (tayanch nuqtasi) atrofida aylana oladigan qattiq jism.' },
      { q: 'Mexanikaning oltin qoidasini ayting.', a: 'Hech qanday oddiy mexanizm ishdan yutuq bermaydi: kuchdan necha marta yutsak, yo‘ldan shuncha marta yutqazamiz.' },
    ],
    problems: [
      { id: '24-1', q: 'Kuchning yelkasi 0,5 m, qo‘yilgan kuch esa 24 N ga teng. Kuch momentini toping (N·m).', ans: 12, unit: 'N·m', hint: 'M = 24 × 0,5' },
      { id: '24-2', q: 'Kuchning yelkasi 20 sm, qo‘yilgan kuch esa 12 N ga teng. Kuch momentini toping (N·m).', ans: 2.4, unit: 'N·m', hint: 'M = 12 × 0,2' },
      { id: '24-3', q: 'Kuchning yelkasi 10 sm, qo‘yilgan kuch esa 2 kN ga teng. Kuch momentini toping (N·m).', ans: 200, unit: 'N·m', hint: 'M = 2000 × 0,1' },
      { id: '24-4', q: 'Kuchning yelkasi 0,3 m va kuch momenti 2,4 N·m ga teng. Qo‘yilgan kuchni toping (N).', ans: 8, unit: 'N', hint: 'F = 2,4 / 0,3' },
      { id: '24-5', q: 'Kuchning yelkasi 20 sm va kuch momenti 15 N·m ga teng. Qo‘yilgan kuchni toping (N).', ans: 75, unit: 'N', hint: 'F = 15 / 0,2' },
      { id: '24-6', q: 'Aylanish o‘qidan kuchning ta’sir chizig‘igacha bo‘lgan masofa 0,6 m va kuch momenti 21 N·m ga teng bo‘lsa, qo‘yilgan kuchni toping (N).', ans: 35, unit: 'N', hint: 'F = 21 / 0,6' },
      { id: '24-7', q: 'Aylanish o‘qiga ega bo‘lgan jismga qo‘yilgan kuch 8 N va bunda hosil bo‘lgan kuch momenti 0,4 N·m. Kuchning yelkasini toping (sm).', ans: 5, unit: 'sm', hint: 'd = 0,4 / 8 = 0,05 m = 5 sm' },
      { id: '24-8', q: 'Eshikni ochish uchun kerak bo‘ladigan kuch momenti 3 N·m. Uni eshik tortgichidan ochishda 4 N kuch talab qilinsa, tortgich eshikning aylanish o‘qidan qanday masofada joylashgan (sm)?', ans: 75, unit: 'sm', hint: 'd = 3 / 4 = 0,75 m = 75 sm' },
      { id: '24-9', q: 'Avtomobil diskasini unga qotirishda 300 N·m kuch momenti kerak. Qotirishda 600 N kuch talab qilingan bo‘lsa, kuch yelkasini toping (sm).', ans: 50, unit: 'sm', hint: 'd = 300 / 600 = 0,5 m = 50 sm' },
      { id: '24-10', q: 'Richagning kichik yelkasiga 30 N kuch, katta yelkasiga 20 N kuch ta’sir qiladi. Kichik yelkaning uzunligi 2 sm. Katta yelkaning uzunligini aniqlang (sm).', ans: 3, unit: 'sm', hint: '30 × 2 = 20 × d₂' },
      { id: '24-11', q: 'Richagning kichik yelkasiga 120 N kuch, katta yelkasiga 20 N kuch ta’sir qiladi. Kichik yelkaning uzunligi 4 sm. Katta yelkaning uzunligini aniqlang (sm).', ans: 24, unit: 'sm', hint: '120 × 4 / 20' },
      { id: '24-12', q: 'Richagning kichik yelkasiga 160 N kuch, katta yelkasiga 20 N kuch ta’sir qiladi. Katta yelkaning uzunligi 8 sm. Kichik yelkaning uzunligini aniqlang (sm).', ans: 1, unit: 'sm', hint: '20 × 8 / 160' },
      { id: '24-13', q: 'Richag yelkalarining uzunligi mos ravishda 20 sm va 1 m. Kichik yelkaga 300 N kuch qo‘yilgan. Katta yelkaga qancha kuch qo‘yilsa, muvozanat qaror topadi (N)?', ans: 60, unit: 'N', hint: '300 × 0,2 = F₂ × 1' },
      { id: '24-14', q: 'Richag yelkalarining uzunligi mos ravishda 3 dm va 2 m. Kichik yelkaga 2 kN kuch qo‘yilgan. Katta yelkaga qancha kuch qo‘yilsa, muvozanat qaror topadi (kN)?', ans: 0.3, unit: 'kN', hint: '2 × 0,3 = F₂ × 2' },
      { id: '24-15', q: 'Richag yelkalarining uzunligi mos ravishda 4 dm va 2,5 m. Katta yelkaga 12 kN kuch qo‘yilgan. Kichik yelkaga qancha kuch qo‘yilsa, muvozanat qaror topadi (kN)?', ans: 75, unit: 'kN', hint: 'F₁ × 0,4 = 12 × 2,5' },
    ],
  },
};
