import type { DifficultyLevel, GeneratedPracticeProblem } from '../../data/types';
import { fmt, makePractice, pick, randInt, roundTo } from './helpers';

export function generateMechanicsProblem(
  chapterNum: number,
  difficulty: DifficultyLevel
): GeneratedPracticeProblem | null {
  switch (chapterNum) {
    // §1. Uzunlik va uning birliklari
    case 1: {
      if (difficulty === 'easy') {
        const km = randInt(2, 18);
        const m = km * 1000;
        return makePractice(
          1,
          difficulty,
          `${km} km masofani metrda (m) ifodalang.`,
          m,
          'm',
          '1 km = 1000 m tengligidan foydalaning.',
          {
            given: [`l = ${km} km`, '1 km = 1000 m'],
            unknown: 'l (m) = ?',
            formulas: ['l = l(km) · 1000'],
            calculations: [`l = ${km} · 1000`, `l = ${m} m`],
            finalAnswer: `l = ${m} m`,
          }
        );
      }
      if (difficulty === 'medium') {
        const km = randInt(1, 9);
        const sm = randInt(10, 90) * 10;
        const m = km * 1000 + sm / 100;
        return makePractice(
          1,
          difficulty,
          `${km} km va ${sm} sm masofalar yig‘indisini metrda (m) toping.`,
          m,
          'm',
          'Avval km va sm ni alohida metrga o‘tkazing, so‘ngra qo‘shing.',
          {
            given: [`l₁ = ${km} km`, `l₂ = ${sm} sm`],
            unknown: 'l = ?',
            formulas: ['l = l₁ + l₂', '1 km = 1000 m; 1 sm = 0,01 m'],
            calculations: [
              `l₁ = ${km} · 1000 = ${km * 1000} m`,
              `l₂ = ${sm} · 0,01 = ${fmt(sm / 100)} m`,
              `l = ${km * 1000} + ${fmt(sm / 100)} = ${fmt(m)} m`,
            ],
            finalAnswer: `l = ${fmt(m)} m`,
          }
        );
      }
      const dm = randInt(12, 85);
      const mm = randInt(10, 90) * 10;
      const sm = dm * 10 + mm / 10;
      return makePractice(
        1,
        difficulty,
        `${dm} dm va ${mm} mm kesmalar yig‘indisi necha santimetr (sm) ga teng?`,
        sm,
        'sm',
        '1 dm = 10 sm va 1 sm = 10 mm nisbatlaridan foydalaning.',
        {
          given: [`l₁ = ${dm} dm`, `l₂ = ${mm} mm`],
          unknown: 'l (sm) = ?',
          formulas: ['l = l₁ + l₂', '1 dm = 10 sm; 1 mm = 0,1 sm'],
          calculations: [
            `l₁ = ${dm} · 10 = ${dm * 10} sm`,
            `l₂ = ${mm} · 0,1 = ${fmt(mm / 10)} sm`,
            `l = ${dm * 10} + ${fmt(mm / 10)} = ${fmt(sm)} sm`,
          ],
          finalAnswer: `l = ${fmt(sm)} sm`,
        }
      );
    }

    // §2. Vaqt va uning birliklari
    case 2: {
      if (difficulty === 'easy') {
        const min = randInt(3, 25);
        const s = min * 60;
        return makePractice(
          2,
          difficulty,
          `${min} minut necha sekund (s) ga teng?`,
          s,
          's',
          '1 minut = 60 sekund.',
          {
            given: [`t = ${min} min`, '1 min = 60 s'],
            unknown: 't (s) = ?',
            formulas: ['t = n · 60'],
            calculations: [`t = ${min} · 60`, `t = ${s} s`],
            finalAnswer: `t = ${s} s`,
          }
        );
      }
      if (difficulty === 'medium') {
        const h = randInt(1, 5);
        const min = randInt(10, 50);
        const s = h * 3600 + min * 60;
        return makePractice(
          2,
          difficulty,
          `${h} soat ${min} minut necha sekund (s) ga teng?`,
          s,
          's',
          '1 soat = 3600 s va 1 minut = 60 s.',
          {
            given: [`t₁ = ${h} soat`, `t₂ = ${min} min`],
            unknown: 't = ?',
            formulas: ['t = t₁ + t₂', '1 soat = 3600 s; 1 min = 60 s'],
            calculations: [
              `t₁ = ${h} · 3600 = ${h * 3600} s`,
              `t₂ = ${min} · 60 = ${min * 60} s`,
              `t = ${h * 3600} + ${min * 60} = ${s} s`,
            ],
            finalAnswer: `t = ${s} s`,
          }
        );
      }
      const d = randInt(1, 3);
      const h = randInt(2, 10);
      const totalH = d * 24 + h;
      const s = totalH * 3600;
      return makePractice(
        2,
        difficulty,
        `${d} sutka ${h} soat necha sekund (s) ga teng?`,
        s,
        's',
        '1 sutka = 24 soat, 1 soat = 3600 s.',
        {
          given: [`d = ${d} sutka`, `t₀ = ${h} soat`],
          unknown: 't (s) = ?',
          formulas: ['t_soat = 24 · d + t₀', 't = t_soat · 3600'],
          calculations: [
            `t_soat = 24 · ${d} + ${h} = ${totalH} soat`,
            `t = ${totalH} · 3600`,
            `t = ${s} s`,
          ],
          finalAnswer: `t = ${s} s`,
        }
      );
    }

    // §3. Kirish. Mexanikadagi asosiy tushunchalar (yo'l va ko'chish)
    case 3: {
      if (difficulty === 'easy') {
        const s1 = randInt(3, 15);
        const s2 = randInt(4, 20);
        const total = s1 + s2;
        return makePractice(
          3,
          difficulty,
          `Jism to‘g‘ri chiziq bo‘ylab avval ${s1} m, keyin shu yo‘nalishda yana ${s2} m yurdi. Jismning bosib o‘tgan yo‘lini (m) toping.`,
          total,
          'm',
          'Bir yo‘nalishda bosib o‘tilgan yo‘llar qo‘shiladi.',
          {
            given: [`S₁ = ${s1} m`, `S₂ = ${s2} m`],
            unknown: 'S = ?',
            formulas: ['S = S₁ + S₂'],
            calculations: [`S = ${s1} + ${s2}`, `S = ${total} m`],
            finalAnswer: `S = ${total} m`,
          }
        );
      }
      const triple = pick([
        [3, 4, 5],
        [6, 8, 10],
        [9, 12, 15],
        [5, 12, 13],
        [8, 15, 17],
      ]);
      const scale = difficulty === 'hard' ? randInt(2, 4) : 1;
      const a = triple[0] * scale;
      const b = triple[1] * scale;
      const c = triple[2] * scale;
      return makePractice(
        3,
        difficulty,
        `Sayyoh shimolga ${a} m, so‘ngra sharqqa ${b} m yurdi. Uning ko‘chish moduli (m) nimaga teng?`,
        c,
        'm',
        'O‘zaro tik yo‘nalishlarda ko‘chish Pifagor teoremasi bilan topiladi.',
        {
          given: [`S₁ = ${a} m`, `S₂ = ${b} m`, 'α = 90°'],
          unknown: 'r = ?',
          formulas: ['r = √(S₁² + S₂²)'],
          calculations: [
            `r = √(${a}² + ${b}²)`,
            `r = √(${a * a} + ${b * b}) = √${a * a + b * b}`,
            `r = ${c} m`,
          ],
          finalAnswer: `r = ${c} m`,
        }
      );
    }

    // §4. To'g'ri chiziqli tekis harakat
    case 4: {
      if (difficulty === 'easy') {
        const v = randInt(4, 25);
        const t = randInt(3, 18);
        const s = v * t;
        return makePractice(
          4,
          difficulty,
          `Jism ${v} m/s o‘zgarmas tezlik bilan ${t} s harakatlandi. U qanday yo‘l (m) bosib o‘tdi?`,
          s,
          'm',
          'Tekis harakatda yo‘l tezlik va vaqt ko‘paytmasiga teng.',
          {
            given: [`v = ${v} m/s`, `t = ${t} s`],
            unknown: 'S = ?',
            formulas: ['S = v · t'],
            calculations: [`S = ${v} · ${t}`, `S = ${s} m`],
            finalAnswer: `S = ${s} m`,
          }
        );
      }
      if (difficulty === 'medium') {
        const vKmh = pick([36, 54, 72, 90, 108]);
        const vMs = vKmh / 3.6;
        const t = randInt(5, 25);
        const s = vMs * t;
        return makePractice(
          4,
          difficulty,
          `Avtomobil ${vKmh} km/soat tezlik bilan tekis harakatlanib, ${t} s da qancha yo‘l (m) bosadi?`,
          s,
          'm',
          'Avval km/soat tezlikni 3,6 ga bo‘lib m/s ga o‘tkazing.',
          {
            given: [`v = ${vKmh} km/soat`, `t = ${t} s`],
            unknown: 'S = ?',
            formulas: ['v = v(km/soat) / 3,6', 'S = v · t'],
            calculations: [
              `v = ${vKmh} / 3,6 = ${vMs} m/s`,
              `S = ${vMs} · ${t}`,
              `S = ${s} m`,
            ],
            finalAnswer: `S = ${s} m`,
          }
        );
      }
      const v1 = randInt(10, 22);
      const v2 = randInt(8, 18);
      const t = randInt(4, 14);
      const s = (v1 + v2) * t;
      return makePractice(
        4,
        difficulty,
        `Ikki jism bir-biriga qarab ${v1} m/s va ${v2} m/s tezlik bilan harakatlanib, ${t} s dan keyin uchrashdi. Dastlabki masofani (m) toping.`,
        s,
        'm',
        'Qarama-qarshi harakatda nisbiy tezlik tezliklar yig‘indisiga teng.',
        {
          given: [`v₁ = ${v1} m/s`, `v₂ = ${v2} m/s`, `t = ${t} s`],
          unknown: 'S = ?',
          formulas: ['v_nis = v₁ + v₂', 'S = v_nis · t'],
          calculations: [
            `v_nis = ${v1} + ${v2} = ${v1 + v2} m/s`,
            `S = ${v1 + v2} · ${t}`,
            `S = ${s} m`,
          ],
          finalAnswer: `S = ${s} m`,
        }
      );
    }

    // §5. Notekis harakat (o'rtacha tezlik)
    case 5: {
      if (difficulty === 'easy') {
        const s1 = randInt(20, 80);
        const s2 = randInt(20, 80);
        const t1 = randInt(2, 8);
        const t2 = randInt(2, 8);
        const vAvg = roundTo((s1 + s2) / (t1 + t2), 2);
        return makePractice(
          5,
          difficulty,
          `Jism dastlabki ${t1} s da ${s1} m, keyingi ${t2} s da ${s2} m yo‘l bosdi. O‘rtacha tezlikni (m/s) toping.`,
          vAvg,
          'm/s',
          'O‘rtacha tezlik = umumiy yo‘l / umumiy vaqt.',
          {
            given: [`S₁ = ${s1} m`, `t₁ = ${t1} s`, `S₂ = ${s2} m`, `t₂ = ${t2} s`],
            unknown: 'v_o‘r = ?',
            formulas: ['v_o‘r = (S₁ + S₂) / (t₁ + t₂)'],
            calculations: [
              `v_o‘r = (${s1} + ${s2}) / (${t1} + ${t2})`,
              `v_o‘r = ${s1 + s2} / ${t1 + t2}`,
              `v_o‘r = ${fmt(vAvg)} m/s`,
            ],
            finalAnswer: `v_o‘r = ${fmt(vAvg)} m/s`,
          }
        );
      }
      const pair = pick([
        [20, 60],
        [30, 60],
        [10, 40],
        [15, 30],
        [20, 30],
      ]);
      const v1 = pair[0];
      const v2 = pair[1];
      const vAvg = roundTo((2 * v1 * v2) / (v1 + v2), 2);
      return makePractice(
        5,
        difficulty,
        `Avtomobil yo‘lning birinchi yarmini ${v1} m/s, ikkinchi yarmini ${v2} m/s tezlik bilan bosib o‘tdi. Butun yo‘ldagi o‘rtacha tezlikni (m/s) toping.`,
        vAvg,
        'm/s',
        'Teng yo‘l bo‘laklari uchun garmonik o‘rtacha formulasini qo‘llang.',
        {
          given: [`v₁ = ${v1} m/s`, `v₂ = ${v2} m/s`, 'S₁ = S₂'],
          unknown: 'v_o‘r = ?',
          formulas: ['v_o‘r = 2·v₁·v₂ / (v₁ + v₂)'],
          calculations: [
            `v_o‘r = (2 · ${v1} · ${v2}) / (${v1} + ${v2})`,
            `v_o‘r = ${2 * v1 * v2} / ${v1 + v2}`,
            `v_o‘r = ${fmt(vAvg)} m/s`,
          ],
          finalAnswer: `v_o‘r = ${fmt(vAvg)} m/s`,
        }
      );
    }

    // §6. Tekis o'zgaruvchan harakat
    case 6: {
      if (difficulty === 'easy') {
        const v0 = randInt(0, 6) === 0 ? 0 : randInt(2, 10);
        const a = randInt(1, 6);
        const t = randInt(3, 10);
        const v = v0 + a * t;
        const prompt =
          v0 === 0
            ? `Jismning tezlanishi ${a} m/s² bo‘lsa, ${t} s dan keyin uning tezligi (m/s) qanday bo‘ladi?`
            : `Boshlang‘ich tezligi ${v0} m/s bo‘lgan jism ${a} m/s² tezlanish bilan ${t} s harakatlandi. Oxirgi tezlikni (m/s) toping.`;
        return makePractice(6, difficulty, prompt, v, 'm/s', 'Tezlik formulasini qo‘llang: boshlang‘ich tezlik + tezlanish·vaqt.', {
          given: [`a = ${a} m/s²`, `t = ${t} s`, `v₀ = ${v0} m/s`],
          unknown: 'v = ?',
          formulas: ['v = v₀ + a · t'],
          calculations: [`v = ${v0} + ${a} · ${t}`, `v = ${v} m/s`],
          finalAnswer: `v = ${v} m/s`,
        });
      }
      if (difficulty === 'medium') {
        const v0 = randInt(2, 12);
        const a = randInt(2, 6);
        const t = randInt(2, 8);
        const s = v0 * t + (a * t * t) / 2;
        return makePractice(
          6,
          difficulty,
          `Jism ${v0} m/s boshlang‘ich tezlik va ${a} m/s² tezlanish bilan ${t} s harakatlandi. Shu vaqtda bosib o‘tilgan yo‘lni (m) toping.`,
          s,
          'm',
          'Tekis o‘zgaruvchan harakat yo‘l formulasidan foydalaning.',
          {
            given: [`v₀ = ${v0} m/s`, `a = ${a} m/s²`, `t = ${t} s`],
            unknown: 'S = ?',
            formulas: ['S = v₀ · t + (a · t²) / 2'],
            calculations: [
              `S = ${v0} · ${t} + (${a} · ${t}²) / 2`,
              `S = ${v0 * t} + ${(a * t * t) / 2}`,
              `S = ${fmt(s)} m`,
            ],
            finalAnswer: `S = ${fmt(s)} m`,
          }
        );
      }
      const a = randInt(2, 5);
      const t = randInt(3, 8);
      const v = a * t;
      const s = (v * v) / (2 * a);
      return makePractice(
        6,
        difficulty,
        `Tinch holatdan ${a} m/s² tezlanish bilan harakatlangan poyezd ${v} m/s tezlikka erishguncha qancha yo‘l (m) bosadi?`,
        s,
        'm',
        'Vaqtsiz kinematik formula v² − v₀² = 2aS ni qo‘llang.',
        {
          given: [`v₀ = 0 m/s`, `a = ${a} m/s²`, `v = ${v} m/s`],
          unknown: 'S = ?',
          formulas: ['S = (v² − v₀²) / (2 · a)'],
          calculations: [
            `S = (${v}² − 0²) / (2 · ${a})`,
            `S = ${v * v} / ${2 * a}`,
            `S = ${fmt(s)} m`,
          ],
          finalAnswer: `S = ${fmt(s)} m`,
        }
      );
    }

    // §7. Erkin tushish
    case 7: {
      const g = 10;
      if (difficulty === 'easy') {
        const t = randInt(2, 9);
        const h = (g * t * t) / 2;
        return makePractice(
          7,
          difficulty,
          `Jism erkin tushib, yerga ${t} s da yetib keldi. U qanday balandlikdan (m) tushgan? g = 10 m/s².`,
          h,
          'm',
          'Erkin tushishda v₀ = 0 bo‘ladi.',
          {
            given: [`t = ${t} s`, 'v₀ = 0 m/s', 'g = 10 m/s²'],
            unknown: 'h = ?',
            formulas: ['h = (g · t²) / 2'],
            calculations: [`h = (10 · ${t}²) / 2`, `h = ${h} m`],
            finalAnswer: `h = ${h} m`,
          }
        );
      }
      if (difficulty === 'medium') {
        const t = randInt(2, 8);
        const h = (g * t * t) / 2;
        return makePractice(
          7,
          difficulty,
          `Tosh ${h} m balandlikdan erkin tashlandi. U yerga necha sekundda (s) tushadi? g = 10 m/s².`,
          t,
          's',
          'Balandlik formulasidan t ni ifodalang.',
          {
            given: [`h = ${h} m`, 'v₀ = 0 m/s', 'g = 10 m/s²'],
            unknown: 't = ?',
            formulas: ['t = √(2 · h / g)'],
            calculations: [`t = √(2 · ${h} / 10)`, `t = √${(2 * h) / 10}`, `t = ${t} s`],
            finalAnswer: `t = ${t} s`,
          }
        );
      }
      const v0 = randInt(2, 8) * 10;
      const hMax = (v0 * v0) / (2 * g);
      return makePractice(
        7,
        difficulty,
        `Jism yuqoriga ${v0} m/s boshlang‘ich tezlik bilan otildi. Uning maksimal ko‘tarilish balandligini (m) toping. g = 10 m/s².`,
        hMax,
        'm',
        'Eng yuqori nuqtada tezlik nolga teng bo‘ladi.',
        {
          given: [`v₀ = ${v0} m/s`, 'v = 0 m/s', 'g = 10 m/s²'],
          unknown: 'h_max = ?',
          formulas: ['h_max = v₀² / (2 · g)'],
          calculations: [
            `h_max = ${v0}² / (2 · 10)`,
            `h_max = ${v0 * v0} / 20`,
            `h_max = ${hMax} m`,
          ],
          finalAnswer: `h_max = ${hMax} m`,
        }
      );
    }

    // §8. Aylana bo'ylab tekis harakat
    case 8: {
      if (difficulty === 'easy') {
        const v = randInt(4, 16);
        const r = pick([1, 2, 4, 5, 8]);
        const a = roundTo((v * v) / r, 2);
        return makePractice(
          8,
          difficulty,
          `Jism radiusi ${r} m bo‘lgan aylana bo‘ylab ${v} m/s tezlik bilan harakatlanmoqda. Markazga intilma tezlanishni (m/s²) toping.`,
          a,
          'm/s²',
          'Markazga intilma tezlanish tezlik kvadratining radiusga nisbatiga teng.',
          {
            given: [`R = ${r} m`, `v = ${v} m/s`],
            unknown: 'a_m = ?',
            formulas: ['a_m = v² / R'],
            calculations: [`a_m = ${v}² / ${r}`, `a_m = ${v * v} / ${r}`, `a_m = ${fmt(a)} m/s²`],
            finalAnswer: `a_m = ${fmt(a)} m/s²`,
          }
        );
      }
      const n = randInt(2, 10) * 5;
      const t = pick([5, 10, 20, 25]);
      const T = roundTo(t / n, 2);
      if (difficulty === 'medium') {
        return makePractice(
          8,
          difficulty,
          `Jism aylana bo‘ylab ${t} s da ${n} marta aylandi. Aylanish davrini (s) toping.`,
          T,
          's',
          'Davr — bitta to‘liq aylanishga ketgan vaqt.',
          {
            given: [`t = ${t} s`, `N = ${n}`],
            unknown: 'T = ?',
            formulas: ['T = t / N'],
            calculations: [`T = ${t} / ${n}`, `T = ${fmt(T)} s`],
            finalAnswer: `T = ${fmt(T)} s`,
          }
        );
      }
      const omega = randInt(2, 12);
      const r = randInt(2, 10);
      const a = omega * omega * r;
      return makePractice(
        8,
        difficulty,
        `Radiusi ${r} m bo‘lgan g‘ildirak ${omega} rad/s burchak tezlik bilan aylanmoqda. Chekka nuqtaning markazga intilma tezlanishini (m/s²) toping.`,
        a,
        'm/s²',
        'Burchak tezlik va radius orqali a = ω²·R formulasidan foydalaning.',
        {
          given: [`R = ${r} m`, `ω = ${omega} rad/s`],
          unknown: 'a_m = ?',
          formulas: ['a_m = ω² · R'],
          calculations: [`a_m = ${omega}² · ${r}`, `a_m = ${omega * omega} · ${r}`, `a_m = ${a} m/s²`],
          finalAnswer: `a_m = ${a} m/s²`,
        }
      );
    }

    // §9. Gorizontal otilgan jism harakati (matches user's image 2 style!)
    case 9: {
      const g = 10;
      if (difficulty === 'easy') {
        const t = randInt(2, 7);
        const h = (g * t * t) / 2;
        const v0 = randInt(3, 18);
        const L = v0 * t;
        return makePractice(
          9,
          difficulty,
          `Tosh ${h} m balandlikdan horizontal yo‘nalishda ${v0} m/s tezlik bilan otildi. U horizontal bo‘yicha qancha uzoqlikka tushadi (m)? g = 10 m/s².`,
          L,
          'm',
          'Avval uchish vaqtini vertikal harakatdan toping, so‘ngra gorizontal tezlikka ko‘paytiring.',
          {
            given: [`h = ${h} m`, `v₀ = ${v0} m/s`, 'g = 10 m/s²'],
            unknown: 'L = ?',
            formulas: ['t = √(2h / g)', 'L = v₀ · t'],
            calculations: [
              `t = √(2 · ${h} / 10)`,
              `t = ${t} s`,
              `L = ${v0} · ${t}`,
              `L = ${L} m`,
            ],
            finalAnswer: `L = ${L} m`,
          }
        );
      }
      if (difficulty === 'medium') {
        const t = randInt(2, 6);
        const h = (g * t * t) / 2;
        const vy = g * t;
        return makePractice(
          9,
          difficulty,
          `${h} m balandlikdan gorizontal otilgan jismning yerga urilish paytidagi vertikal tezlik tashkil etuvchisini (m/s) toping. g = 10 m/s².`,
          vy,
          'm/s',
          'Avval uchish vaqtini toping, keyin vertikal tezlik v_y = g·t ni hisoblang.',
          {
            given: [`h = ${h} m`, 'g = 10 m/s²'],
            unknown: 'vᵧ = ?',
            formulas: ['t = √(2h / g)', 'vᵧ = g · t'],
            calculations: [
              `t = √(2 · ${h} / 10) = ${t} s`,
              `vᵧ = 10 · ${t}`,
              `vᵧ = ${vy} m/s`,
            ],
            finalAnswer: `vᵧ = ${vy} m/s`,
          }
        );
      }
      const pair = pick([
        [30, 40],
        [15, 20],
        [24, 10],
        [12, 16],
        [9, 12],
      ]);
      const v0 = pair[0];
      const vy = pair[1];
      const t = vy / g;
      const h = (g * t * t) / 2;
      const v = Math.round(Math.hypot(v0, vy));
      return makePractice(
        9,
        difficulty,
        `Jism ${fmt(h)} m balandlikdan ${v0} m/s gorizontal tezlik bilan otildi. Yerga urilish paytidagi to‘liq tezligini (m/s) toping. g = 10 m/s².`,
        v,
        'm/s',
        'To‘liq tezlik gorizontal va vertikal tezliklarning vektor yig‘indisi.',
        {
          given: [`h = ${fmt(h)} m`, `v₀ = ${v0} m/s`, 'g = 10 m/s²'],
          unknown: 'v = ?',
          formulas: ['t = √(2h / g)', 'vᵧ = g · t', 'v = √(v₀² + vᵧ²)'],
          calculations: [
            `t = √(2 · ${fmt(h)} / 10) = ${fmt(t)} s`,
            `vᵧ = 10 · ${fmt(t)} = ${vy} m/s`,
            `v = √(${v0}² + ${vy}²) = ${v} m/s`,
          ],
          finalAnswer: `v = ${v} m/s`,
        }
      );
    }

    // §10. Standart shakldagi sonlar
    case 10: {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      const prod = a * b;
      const p1 = randInt(2, 6);
      const p2 = randInt(1, 4);
      const exp = p1 + p2;
      return makePractice(
        10,
        difficulty,
        `(${a}·10^${p1}) · (${b}·10^${p2}) ko‘paytmada 10^${exp} ga ko‘paytiriluvchi koeffitsiyentni toping.`,
        prod,
        '',
        'Sonli koeffitsiyentlarni alohida ko‘paytiring, 10 ning darajalari esa qo‘shiladi.',
        {
          given: [`A = ${a} · 10^${p1}`, `B = ${b} · 10^${p2}`],
          unknown: 'k = ?',
          formulas: ['(a·10ᵐ)·(b·10ⁿ) = (a·b)·10ᵐ⁺ⁿ'],
          calculations: [
            `A · B = (${a} · ${b}) · 10^(${p1}+${p2})`,
            `A · B = ${prod} · 10^${exp}`,
          ],
          finalAnswer: `k = ${prod}`,
        }
      );
    }

    // §11. Yuza va hajm birliklari
    case 11: {
      if (difficulty === 'easy') {
        const l = randInt(5, 45);
        const dm3 = l;
        return makePractice(
          11,
          difficulty,
          `${l} litr suyuqlik necha dm³ ga teng?`,
          dm3,
          'dm³',
          '1 litr = 1 dm³.',
          {
            given: [`V = ${l} l`],
            unknown: 'V (dm³) = ?',
            formulas: ['1 l = 1 dm³'],
            calculations: [`V = ${l} · 1`, `V = ${dm3} dm³`],
            finalAnswer: `V = ${dm3} dm³`,
          }
        );
      }
      const m2 = randInt(2, 12);
      const dm2 = m2 * 100;
      return makePractice(
        11,
        difficulty,
        `${m2} m² yuza necha dm² ga teng?`,
        dm2,
        'dm²',
        '1 m = 10 dm bo‘lgani uchun 1 m² = 100 dm².',
        {
          given: [`S = ${m2} m²`, '1 m² = 100 dm²'],
          unknown: 'S (dm²) = ?',
          formulas: ['S(dm²) = S(m²) · 100'],
          calculations: [`S = ${m2} · 100`, `S = ${dm2} dm²`],
          finalAnswer: `S = ${dm2} dm²`,
        }
      );
    }

    // §12. Massa va zichlik
    case 12: {
      if (difficulty === 'easy') {
        const rho = pick([800, 1000, 2500, 2700, 7800, 8900]);
        const v = pick([0.5, 1, 2, 3, 4]);
        const m = rho * v;
        return makePractice(
          12,
          difficulty,
          `Zichligi ${rho} kg/m³ bo‘lgan moddaning ${fmt(v)} m³ hajmi massasini (kg) toping.`,
          m,
          'kg',
          'Massa zichlik va hajm ko‘paytmasiga teng.',
          {
            given: [`ρ = ${rho} kg/m³`, `V = ${fmt(v)} m³`],
            unknown: 'm = ?',
            formulas: ['m = ρ · V'],
            calculations: [`m = ${rho} · ${fmt(v)}`, `m = ${m} kg`],
            finalAnswer: `m = ${m} kg`,
          }
        );
      }
      const m = randInt(4, 24) * 5;
      const v = pick([2, 4, 5, 10]);
      const rho = roundTo(m / v, 1);
      return makePractice(
        12,
        difficulty,
        `Massasi ${m} kg bo‘lgan jism ${v} m³ hajmni egallaydi. Jism moddasining zichligini (kg/m³) toping.`,
        rho,
        'kg/m³',
        'Zichlik = massa / hajm.',
        {
          given: [`m = ${m} kg`, `V = ${v} m³`],
          unknown: 'ρ = ?',
          formulas: ['ρ = m / V'],
          calculations: [`ρ = ${m} / ${v}`, `ρ = ${fmt(rho)} kg/m³`],
          finalAnswer: `ρ = ${fmt(rho)} kg/m³`,
        }
      );
    }

    // §13. Nyuton qonunlari
    case 13: {
      if (difficulty === 'easy') {
        const m = randInt(2, 15);
        const a = randInt(2, 9);
        const F = m * a;
        return makePractice(
          13,
          difficulty,
          `Massasi ${m} kg bo‘lgan jismga ${a} m/s² tezlanish berish uchun qanday kuch (N) kerak?`,
          F,
          'N',
          'Nyutonning II qonunini qo‘llang.',
          {
            given: [`m = ${m} kg`, `a = ${a} m/s²`],
            unknown: 'F = ?',
            formulas: ['F = m · a'],
            calculations: [`F = ${m} · ${a}`, `F = ${F} N`],
            finalAnswer: `F = ${F} N`,
          }
        );
      }
      const f1 = randInt(15, 45);
      const f2 = randInt(5, 14);
      const m = pick([2, 4, 5]);
      const a = roundTo((f1 - f2) / m, 2);
      return makePractice(
        13,
        difficulty,
        `Massasi ${m} kg bo‘lgan jismga bir chiziq bo‘ylab qarama-qarshi yo‘nalgan ${f1} N va ${f2} N kuchlar ta’sir etmoqda. Tezlanishni (m/s²) toping.`,
        a,
        'm/s²',
        'Avval natijaviy kuchni toping, so‘ngra massaga bo‘ling.',
        {
          given: [`m = ${m} kg`, `F₁ = ${f1} N`, `F₂ = ${f2} N`],
          unknown: 'a = ?',
          formulas: ['F_nat = F₁ − F₂', 'a = F_nat / m'],
          calculations: [
            `F_nat = ${f1} − ${f2} = ${f1 - f2} N`,
            `a = ${f1 - f2} / ${m}`,
            `a = ${fmt(a)} m/s²`,
          ],
          finalAnswer: `a = ${fmt(a)} m/s²`,
        }
      );
    }

    // §14. Og'irlik kuchi / Tortishish
    case 14: {
      const m = randInt(3, 45);
      const g = 10;
      const F = m * g;
      return makePractice(
        14,
        difficulty,
        `Massasi ${m} kg bo‘lgan jismga Yer sirti yaqinida ta’sir etuvchi og‘irlik kuchini (N) toping. g = 10 m/s².`,
        F,
        'N',
        'Og‘irlik kuchi massa va erkin tushish tezlanishi ko‘paytmasiga teng.',
        {
          given: [`m = ${m} kg`, 'g = 10 m/s²'],
          unknown: 'F_og = ?',
          formulas: ['F_og = m · g'],
          calculations: [`F_og = ${m} · 10`, `F_og = ${F} N`],
          finalAnswer: `F_og = ${F} N`,
        }
      );
    }

    // §15. Og'irlik va yuklanish
    case 15: {
      const m = randInt(40, 80);
      const a = randInt(1, 5);
      const up = difficulty !== 'medium';
      const P = up ? m * (10 + a) : m * (10 - a);
      return makePractice(
        15,
        difficulty,
        `Massasi ${m} kg bo‘lgan odam liftda ${a} m/s² tezlanish bilan ${
          up ? 'yuqoriga' : 'pastga'
        } harakatlanmoqda. Uning og‘irligini (N) toping. g = 10 m/s².`,
        P,
        'N',
        up ? 'Yuqoriga tezlanishda P = m(g + a).' : 'Pastga tezlanishda P = m(g − a).',
        {
          given: [`m = ${m} kg`, `a = ${a} m/s²`, 'g = 10 m/s²'],
          unknown: 'P = ?',
          formulas: [up ? 'P = m · (g + a)' : 'P = m · (g − a)'],
          calculations: [
            `P = ${m} · (10 ${up ? '+' : '−'} ${a})`,
            `P = ${m} · ${up ? 10 + a : 10 - a}`,
            `P = ${P} N`,
          ],
          finalAnswer: `P = ${P} N`,
        }
      );
    }

    // §16. Elastlik kuchi. Guk qonuni
    case 16: {
      const k = randInt(2, 12) * 50;
      const xCm = randInt(2, 12);
      const xM = xCm / 100;
      const F = roundTo(k * xM, 2);
      return makePractice(
        16,
        difficulty,
        `Bikrligi ${k} N/m bo‘lgan prujina ${xCm} sm ga cho‘zildi. Unda hosil bo‘lgan elastlik kuchini (N) toping.`,
        F,
        'N',
        'Avval cho‘zilishni sm dan m ga o‘tkazing, keyin Guk qonunini qo‘llang.',
        {
          given: [`k = ${k} N/m`, `x = ${xCm} sm = ${fmt(xM)} m`],
          unknown: 'F_el = ?',
          formulas: ['F_el = k · x'],
          calculations: [`F_el = ${k} · ${fmt(xM)}`, `F_el = ${fmt(F)} N`],
          finalAnswer: `F_el = ${fmt(F)} N`,
        }
      );
    }

    // §17. Ishqalanish kuchlari
    case 17: {
      const mu = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
      const m = randInt(4, 30);
      const F = roundTo(mu * m * 10, 2);
      return makePractice(
        17,
        difficulty,
        `Massasi ${m} kg bo‘lgan jism gorizontal sirtda sirpanmoqda. Ishqalanish koeffitsiyenti ${fmt(mu)}. Ishqalanish kuchini (N) toping. g = 10 m/s².`,
        F,
        'N',
        'Gorizontal sirtda normal bosim kuchi N = mg.',
        {
          given: [`m = ${m} kg`, `μ = ${fmt(mu)}`, 'g = 10 m/s²'],
          unknown: 'F_ishq = ?',
          formulas: ['N = m · g', 'F_ishq = μ · N'],
          calculations: [
            `N = ${m} · 10 = ${m * 10} N`,
            `F_ishq = ${fmt(mu)} · ${m * 10}`,
            `F_ishq = ${fmt(F)} N`,
          ],
          finalAnswer: `F_ishq = ${fmt(F)} N`,
        }
      );
    }

    // §18. Impuls
    case 18: {
      if (difficulty === 'easy') {
        const m = randInt(2, 18);
        const v = randInt(3, 20);
        const p = m * v;
        return makePractice(
          18,
          difficulty,
          `Massasi ${m} kg bo‘lgan jism ${v} m/s tezlik bilan harakatlanmoqda. Jism impulsini (kg·m/s) toping.`,
          p,
          'kg·m/s',
          'Impuls massa va tezlik ko‘paytmasiga teng.',
          {
            given: [`m = ${m} kg`, `v = ${v} m/s`],
            unknown: 'p = ?',
            formulas: ['p = m · v'],
            calculations: [`p = ${m} · ${v}`, `p = ${p} kg·m/s`],
            finalAnswer: `p = ${p} kg·m/s`,
          }
        );
      }
      const F = randInt(10, 60);
      const t = randInt(2, 9);
      const dp = F * t;
      return makePractice(
        18,
        difficulty,
        `Jismga ${F} N kuch ${t} s davomida ta’sir qildi. Jism impulsining o‘zgarishini (kg·m/s) toping.`,
        dp,
        'kg·m/s',
        'Impuls o‘zgarishi kuch impulsiga teng.',
        {
          given: [`F = ${F} N`, `t = ${t} s`],
          unknown: 'Δp = ?',
          formulas: ['Δp = F · t'],
          calculations: [`Δp = ${F} · ${t}`, `Δp = ${dp} kg·m/s`],
          finalAnswer: `Δp = ${dp} kg·m/s`,
        }
      );
    }

    // §19. Impulsning saqlanish qonuni
    case 19: {
      const m1 = randInt(2, 6);
      const m2 = randInt(2, 6);
      const v1 = randInt(4, 14);
      const u = roundTo((m1 * v1) / (m1 + m2), 2);
      return makePractice(
        19,
        difficulty,
        `Massasi ${m1} kg bo‘lgan vagoncha ${v1} m/s tezlik bilan tinch turgan ${m2} kg li vagonchaga noelastik urilib, birgalikda harakatlandi. Umumiy tezlikni (m/s) toping.`,
        u,
        'm/s',
        'Noelastik to‘qnashuvda umumiy impuls saqlanadi.',
        {
          given: [`m₁ = ${m1} kg`, `v₁ = ${v1} m/s`, `m₂ = ${m2} kg`, 'v₂ = 0 m/s'],
          unknown: 'u = ?',
          formulas: ['m₁·v₁ = (m₁ + m₂)·u', 'u = (m₁ · v₁) / (m₁ + m₂)'],
          calculations: [
            `u = (${m1} · ${v1}) / (${m1} + ${m2})`,
            `u = ${m1 * v1} / ${m1 + m2}`,
            `u = ${fmt(u)} m/s`,
          ],
          finalAnswer: `u = ${fmt(u)} m/s`,
        }
      );
    }

    // §20. Mexanik ish
    case 20: {
      const F = randInt(10, 80);
      const s = randInt(4, 25);
      const A = F * s;
      return makePractice(
        20,
        difficulty,
        `${F} N doimiy kuch jismni harakat yo‘nalishida ${s} m ga ko‘chirdi. Bajarilgan ishni (J) toping.`,
        A,
        'J',
        'Kuch va ko‘chish bir yo‘nalishda bo‘lsa cos0° = 1.',
        {
          given: [`F = ${F} N`, `S = ${s} m`, 'α = 0°'],
          unknown: 'A = ?',
          formulas: ['A = F · S'],
          calculations: [`A = ${F} · ${s}`, `A = ${A} J`],
          finalAnswer: `A = ${A} J`,
        }
      );
    }

    // §21. Kinetik va potensial energiya
    case 21: {
      if (difficulty === 'easy') {
        const m = randInt(2, 16);
        const h = randInt(3, 25);
        const ep = m * 10 * h;
        return makePractice(
          21,
          difficulty,
          `Massasi ${m} kg bo‘lgan jism yer sirtidan ${h} m balandlikda joylashgan. Uning potensial energiyasini (J) toping. g = 10 m/s².`,
          ep,
          'J',
          'Potensial energiya E_p = m·g·h.',
          {
            given: [`m = ${m} kg`, `h = ${h} m`, 'g = 10 m/s²'],
            unknown: 'E_p = ?',
            formulas: ['E_p = m · g · h'],
            calculations: [`E_p = ${m} · 10 · ${h}`, `E_p = ${ep} J`],
            finalAnswer: `E_p = ${ep} J`,
          }
        );
      }
      const m = randInt(1, 8) * 2;
      const v = randInt(3, 14);
      const ek = (m * v * v) / 2;
      return makePractice(
        21,
        difficulty,
        `Massasi ${m} kg bo‘lgan jism ${v} m/s tezlik bilan harakatlanmoqda. Kinetik energiyasini (J) toping.`,
        ek,
        'J',
        'Kinetik energiya formulasini qo‘llang.',
        {
          given: [`m = ${m} kg`, `v = ${v} m/s`],
          unknown: 'E_k = ?',
          formulas: ['E_k = (m · v²) / 2'],
          calculations: [`E_k = (${m} · ${v}²) / 2`, `E_k = ${ek} J`],
          finalAnswer: `E_k = ${ek} J`,
        }
      );
    }

    // §22. Mexanik energiyaning saqlanish qonuni
    case 22: {
      const v = randInt(2, 8) * 10;
      const h = (v * v) / 20;
      return makePractice(
        22,
        difficulty,
        `Jism tik yuqoriga ${v} m/s tezlik bilan otildi. Energiyaning saqlanish qonunidan foydalanib maksimal balandlikni (m) toping. g = 10 m/s².`,
        h,
        'm',
        'Boshlang‘ich kinetik energiya maksimal balandlikda potensial energiyaga aylanadi.',
        {
          given: [`v₀ = ${v} m/s`, 'g = 10 m/s²'],
          unknown: 'h = ?',
          formulas: ['(m·v₀²) / 2 = m·g·h', 'h = v₀² / (2 · g)'],
          calculations: [`h = ${v}² / (2 · 10)`, `h = ${v * v} / 20`, `h = ${h} m`],
          finalAnswer: `h = ${h} m`,
        }
      );
    }

    // §23. Quvvat. FIK
    case 23: {
      if (difficulty === 'easy') {
        const A = randInt(2, 20) * 100;
        const t = pick([4, 5, 10, 20, 25]);
        const N = A / t;
        return makePractice(
          23,
          difficulty,
          `Mexanizm ${t} s da ${A} J ish bajardi. Uning quvvatini (W) toping.`,
          N,
          'W',
          'Quvvat = ish / vaqt.',
          {
            given: [`A = ${A} J`, `t = ${t} s`],
            unknown: 'N = ?',
            formulas: ['N = A / t'],
            calculations: [`N = ${A} / ${t}`, `N = ${N} W`],
            finalAnswer: `N = ${N} W`,
          }
        );
      }
      const Af = randInt(4, 16) * 50;
      const At = Af + randInt(2, 8) * 50;
      const eta = roundTo((Af / At) * 100, 1);
      return makePractice(
        23,
        difficulty,
        `Mexanizm ${At} J to‘liq ish sarflab, ${Af} J foydali ish bajardi. FIK ni (%) toping.`,
        eta,
        '%',
        'FIK = (A_foydali / A_to‘liq) · 100%.',
        {
          given: [`A_f = ${Af} J`, `A_t = ${At} J`],
          unknown: 'η = ?',
          formulas: ['η = (A_f / A_t) · 100%'],
          calculations: [`η = (${Af} / ${At}) · 100%`, `η = ${fmt(eta)} %`],
          finalAnswer: `η = ${fmt(eta)} %`,
        }
      );
    }

    // §24. Kuch momenti. Richag
    case 24: {
      if (difficulty === 'easy') {
        const F = randInt(10, 80);
        const d = pick([0.2, 0.4, 0.5, 0.8, 1.5, 2]);
        const M = roundTo(F * d, 2);
        return makePractice(
          24,
          difficulty,
          `Kuch qiymati ${F} N, kuch yelkasi ${fmt(d)} m bo‘lsa, kuch momentini (N·m) toping.`,
          M,
          'N·m',
          'Kuch momenti = kuch · yelka.',
          {
            given: [`F = ${F} N`, `d = ${fmt(d)} m`],
            unknown: 'M = ?',
            formulas: ['M = F · d'],
            calculations: [`M = ${F} · ${fmt(d)}`, `M = ${fmt(M)} N·m`],
            finalAnswer: `M = ${fmt(M)} N·m`,
          }
        );
      }
      const F1 = randInt(10, 50) * 2;
      const d1 = randInt(2, 6);
      const d2 = pick([2, 4, 5]);
      const F2 = roundTo((F1 * d1) / d2, 2);
      return makePractice(
        24,
        difficulty,
        `Richagning ${d1} m li yelkasiga ${F1} N kuch ta’sir qilmoqda. Muvozanat uchun ${d2} m li yelkasiga qanday kuch (N) qo‘yish kerak?`,
        F2,
        'N',
        'Richag muvozanat sharti: F₁·d₁ = F₂·d₂.',
        {
          given: [`F₁ = ${F1} N`, `d₁ = ${d1} m`, `d₂ = ${d2} m`],
          unknown: 'F₂ = ?',
          formulas: ['F₁ · d₁ = F₂ · d₂', 'F₂ = (F₁ · d₁) / d₂'],
          calculations: [
            `F₂ = (${F1} · ${d1}) / ${d2}`,
            `F₂ = ${F1 * d1} / ${d2}`,
            `F₂ = ${fmt(F2)} N`,
          ],
          finalAnswer: `F₂ = ${fmt(F2)} N`,
        }
      );
    }

    // §25. Bosim
    case 25: {
      const F = randInt(2, 18) * 100;
      const S = pick([0.5, 1, 2, 4, 5]);
      const p = F / S;
      return makePractice(
        25,
        difficulty,
        `${fmt(S)} m² yuzaga ${F} N kuch tik ta’sir etmoqda. Bosimni (Pa) toping.`,
        p,
        'Pa',
        'Bosim = kuch / yuza.',
        {
          given: [`F = ${F} N`, `S = ${fmt(S)} m²`],
          unknown: 'p = ?',
          formulas: ['p = F / S'],
          calculations: [`p = ${F} / ${fmt(S)}`, `p = ${p} Pa`],
          finalAnswer: `p = ${p} Pa`,
        }
      );
    }

    // §26. Paskal qonuni. Gidravlik press
    case 26: {
      const F1 = randInt(10, 60) * 5;
      const ratio = randInt(3, 15);
      const F2 = F1 * ratio;
      return makePractice(
        26,
        difficulty,
        `Gidravlik pressning katta porshen yuzasi kichigidan ${ratio} marta katta. Kichik porshenga ${F1} N kuch ta’sir qilsa, katta porshenda qanday kuch (N) hosil bo‘ladi?`,
        F2,
        'N',
        'Paskal qonuni: F₂ / F₁ = S₂ / S₁.',
        {
          given: [`F₁ = ${F1} N`, `S₂ / S₁ = ${ratio}`],
          unknown: 'F₂ = ?',
          formulas: ['F₂ / F₁ = S₂ / S₁', 'F₂ = F₁ · (S₂ / S₁)'],
          calculations: [`F₂ = ${F1} · ${ratio}`, `F₂ = ${F2} N`],
          finalAnswer: `F₂ = ${F2} N`,
        }
      );
    }

    // §27. Gidrostatik bosim
    case 27: {
      const rho = pick([800, 1000, 1200]);
      const h = randInt(2, 15);
      const pKpa = (rho * 10 * h) / 1000;
      return makePractice(
        27,
        difficulty,
        `Zichligi ${rho} kg/m³ bo‘lgan suyuqlikning ${h} m chuqurligidagi gidrostatik bosimini (kPa) toping. g = 10 m/s².`,
        pKpa,
        'kPa',
        'p = ρ·g·h formulani hisoblang va 1000 ga bo‘lib kPa ga o‘tkazing.',
        {
          given: [`ρ = ${rho} kg/m³`, `h = ${h} m`, 'g = 10 m/s²'],
          unknown: 'p (kPa) = ?',
          formulas: ['p = ρ · g · h'],
          calculations: [
            `p = ${rho} · 10 · ${h} = ${rho * 10 * h} Pa`,
            `p = ${pKpa} kPa`,
          ],
          finalAnswer: `p = ${pKpa} kPa`,
        }
      );
    }

    // §28. Atmosfera bosimi
    case 28: {
      const deltaH = randInt(2, 12) * 12;
      const deltaP = deltaH / 12;
      const p0 = 760;
      const p = p0 - deltaP;
      return makePractice(
        28,
        difficulty,
        `Yer sirtida atmosfera bosimi 760 mm sim. ust. bo‘lsa, ${deltaH} m balandlikda bosim necha mm sim. ust. ga teng? (Har 12 m da 1 mm sim. ust. ga kamayadi.)`,
        p,
        'mm sim. ust.',
        'Balandlikni 12 m ga bo‘lib bosim pasayishini toping.',
        {
          given: [`p₀ = 760 mm sim. ust.`, `h = ${deltaH} m`],
          unknown: 'p = ?',
          formulas: ['Δp = h / 12', 'p = p₀ − Δp'],
          calculations: [
            `Δp = ${deltaH} / 12 = ${deltaP} mm sim. ust.`,
            `p = 760 − ${deltaP} = ${p} mm sim. ust.`,
          ],
          finalAnswer: `p = ${p} mm sim. ust.`,
        }
      );
    }

    // §29. Arximed kuchi
    case 29: {
      const rho = pick([800, 1000, 1200]);
      const v = pick([0.02, 0.05, 0.1, 0.2, 0.4]);
      const Fa = roundTo(rho * 10 * v, 1);
      return makePractice(
        29,
        difficulty,
        `Hajmi ${fmt(v)} m³ bo‘lgan jism zichligi ${rho} kg/m³ suyuqlikka to‘liq botirildi. Arximed kuchini (N) toping. g = 10 m/s².`,
        Fa,
        'N',
        'F_A = ρ_s · g · V_b.',
        {
          given: [`V = ${fmt(v)} m³`, `ρ = ${rho} kg/m³`, 'g = 10 m/s²'],
          unknown: 'F_A = ?',
          formulas: ['F_A = ρ · g · V'],
          calculations: [`F_A = ${rho} · 10 · ${fmt(v)}`, `F_A = ${fmt(Fa)} N`],
          finalAnswer: `F_A = ${fmt(Fa)} N`,
        }
      );
    }

    // §30. Uzluksizlik tenglamasi
    case 30: {
      const s1 = randInt(4, 16);
      const s2 = pick([2, 4]);
      const v1 = randInt(1, 5);
      const v2 = roundTo((s1 * v1) / s2, 2);
      return makePractice(
        30,
        difficulty,
        `Quvurning kesim yuzasi ${s1} sm² bo‘lgan qismida suv ${v1} m/s tezlik bilan oqmoqda. Kesim yuzasi ${s2} sm² bo‘lgan tor qismdagi oqim tezligini (m/s) toping.`,
        v2,
        'm/s',
        'Uzluksizlik tenglamasi: S₁·v₁ = S₂·v₂.',
        {
          given: [`S₁ = ${s1} sm²`, `v₁ = ${v1} m/s`, `S₂ = ${s2} sm²`],
          unknown: 'v₂ = ?',
          formulas: ['S₁ · v₁ = S₂ · v₂', 'v₂ = (S₁ · v₁) / S₂'],
          calculations: [
            `v₂ = (${s1} · ${v1}) / ${s2}`,
            `v₂ = ${fmt(v2)} m/s`,
          ],
          finalAnswer: `v₂ = ${fmt(v2)} m/s`,
        }
      );
    }

    // §31. Tebranma harakat. Matematik mayatnik
    case 31: {
      const l = pick([0.4, 1.6, 2.5, 3.6, 6.4, 10]);
      const T = roundTo(2 * Math.PI * Math.sqrt(l / 10), 2);
      return makePractice(
        31,
        difficulty,
        `Ip uzunligi ${fmt(l)} m bo‘lgan matematik mayatnikning tebranish davrini (s) toping. π ≈ 3,14; g = 10 m/s².`,
        T,
        's',
        'Matematik mayatnik davri: T = 2π√(l / g).',
        {
          given: [`l = ${fmt(l)} m`, 'g = 10 m/s²', 'π = 3,14'],
          unknown: 'T = ?',
          formulas: ['T = 2π · √(l / g)'],
          calculations: [
            `T = 2 · 3,14 · √(${fmt(l)} / 10)`,
            `T = 6,28 · ${fmt(Math.sqrt(l / 10))}`,
            `T = ${fmt(T)} s`,
          ],
          finalAnswer: `T = ${fmt(T)} s`,
        },
        0.1
      );
    }

    // §32. Prujinali mayatnik
    case 32: {
      const m = pick([0.1, 0.4, 0.9, 1.6, 2.5]);
      const k = pick([10, 40, 100]);
      const T = roundTo(2 * Math.PI * Math.sqrt(m / k), 2);
      return makePractice(
        32,
        difficulty,
        `Massasi ${fmt(m)} kg yuk bikrligi ${k} N/m prujinaga osilgan. Tebranish davrini (s) toping. π ≈ 3,14.`,
        T,
        's',
        'Prujinali mayatnik davri: T = 2π√(m / k).',
        {
          given: [`m = ${fmt(m)} kg`, `k = ${k} N/m`, 'π = 3,14'],
          unknown: 'T = ?',
          formulas: ['T = 2π · √(m / k)'],
          calculations: [
            `T = 2 · 3,14 · √(${fmt(m)} / ${k})`,
            `T = 6,28 · ${fmt(Math.sqrt(m / k), 3)}`,
            `T = ${fmt(T)} s`,
          ],
          finalAnswer: `T = ${fmt(T)} s`,
        },
        0.08
      );
    }

    // §33. To'lqinlar. Tovush
    case 33: {
      const v = pick([340, 1500, 300, 200]);
      const nu = pick([20, 50, 100, 170, 200, 500]);
      const lambda = roundTo(v / nu, 2);
      return makePractice(
        33,
        difficulty,
        `Muhitda to‘lqin tezligi ${v} m/s va chastotasi ${nu} Hz bo‘lsa, to‘lqin uzunligini (m) toping.`,
        lambda,
        'm',
        'To‘lqin uzunligi = tezlik / chastota.',
        {
          given: [`v = ${v} m/s`, `ν = ${nu} Hz`],
          unknown: 'λ = ?',
          formulas: ['λ = v / ν'],
          calculations: [`λ = ${v} / ${nu}`, `λ = ${fmt(lambda)} m`],
          finalAnswer: `λ = ${fmt(lambda)} m`,
        }
      );
    }

    default:
      return null;
  }
}
