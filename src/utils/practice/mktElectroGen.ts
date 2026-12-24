import type { DifficultyLevel, GeneratedPracticeProblem } from '../../data/types';
import { fmt, makePractice, pick, randInt, roundTo } from './helpers';

export function generateMktElectroProblem(
  chapterNum: number,
  difficulty: DifficultyLevel
): GeneratedPracticeProblem | null {
  switch (chapterNum) {
    // §34. Molekulyar kinetik nazariya asoslari
    case 34: {
      if (difficulty === 'easy') {
        const nu = randInt(2, 12);
        const M = pick([2, 4, 18, 28, 32, 44]); // g/mol
        const m = nu * M;
        return makePractice(
          34,
          difficulty,
          `Molyar massasi ${M} g/mol bo‘lgan moddaning ${nu} mol miqdori massasini (g) toping.`,
          m,
          'g',
          'Massa = modda miqdori · molyar massa.',
          {
            given: [`ν = ${nu} mol`, `M = ${M} g/mol`],
            unknown: 'm = ?',
            formulas: ['m = ν · M'],
            calculations: [`m = ${nu} · ${M}`, `m = ${m} g`],
            finalAnswer: `m = ${m} g`,
          }
        );
      }
      const nu = pick([0.5, 1.5, 2, 3, 5]);
      const M = pick([18, 28, 32, 44]);
      const m = nu * M;
      return makePractice(
        34,
        difficulty,
        `Massasi ${fmt(m)} g va molyar massasi ${M} g/mol bo‘lgan gazda necha mol modda bor?`,
        nu,
        'mol',
        'Modda miqdori ν = m / M.',
        {
          given: [`m = ${fmt(m)} g`, `M = ${M} g/mol`],
          unknown: 'ν = ?',
          formulas: ['ν = m / M'],
          calculations: [`ν = ${fmt(m)} / ${M}`, `ν = ${fmt(nu)} mol`],
          finalAnswer: `ν = ${fmt(nu)} mol`,
        }
      );
    }

    // §35. Ideal gaz MKN asosiy tenglamasi
    case 35: {
      const m0 = pick([2, 4, 6]); // ×10^-26 kg
      const n = pick([1, 2, 5]); // ×10^25 m^-3
      const v = pick([400, 500, 600]);
      // p = (1/3) * n * 10^25 * m0 * 10^-26 * v^2 = (1/3) * n * m0 * v^2 * 0.1
      const pKpa = roundTo(((1 / 3) * n * m0 * v * v * 0.1) / 1000, 2);
      return makePractice(
        35,
        difficulty,
        `Molekulalar konsentratsiyasi ${n}·10²⁵ m⁻³, bitta molekula massasi ${m0}·10⁻²⁶ kg va o‘rtacha kvadratik tezligi ${v} m/s bo‘lgan gaz bosimini (kPa) toping.`,
        pKpa,
        'kPa',
        'MKN asosiy tenglamasi: p = (1/3)·n·m₀·v².',
        {
          given: [
            `n = ${n}·10²⁵ m⁻³`,
            `m₀ = ${m0}·10⁻²⁶ kg`,
            `v = ${v} m/s`,
          ],
          unknown: 'p (kPa) = ?',
          formulas: ['p = (1/3) · n · m₀ · v²'],
          calculations: [
            `p = (1/3) · ${n}·10²⁵ · ${m0}·10⁻²⁶ · ${v}²`,
            `p = ${fmt(pKpa * 1000, 0)} Pa`,
            `p = ${fmt(pKpa)} kPa`,
          ],
          finalAnswer: `p = ${fmt(pKpa)} kPa`,
        },
        Math.max(0.5, pKpa * 0.03)
      );
    }

    // §36. Temperatura
    case 36: {
      const tC = randInt(-40, 180);
      const T = tC + 273;
      return makePractice(
        36,
        difficulty,
        `Gaz temperaturasi ${tC} °C bo‘lsa, uni kelvin (K) shkalasida ifodalang.`,
        T,
        'K',
        'T = t + 273.',
        {
          given: [`t = ${tC} °C`],
          unknown: 'T = ?',
          formulas: ['T = t + 273'],
          calculations: [`T = ${tC} + 273`, `T = ${T} K`],
          finalAnswer: `T = ${T} K`,
        }
      );
    }

    // §37. Molekulalar tezligi va temperatura
    case 37: {
      const ratioT = pick([4, 9, 16]);
      const mult = Math.sqrt(ratioT);
      const v1 = randInt(2, 6) * 100;
      const v2 = v1 * mult;
      return makePractice(
        37,
        difficulty,
        `Gaz molekulalarining o‘rtacha kvadratik tezligi ${v1} m/s edi. Absolyut temperatura ${ratioT} marta oshirilsa, tezlik (m/s) qanday bo‘ladi?`,
        v2,
        'm/s',
        'Tezlik √T ga to‘g‘ri proporsional.',
        {
          given: [`v₁ = ${v1} m/s`, `T₂ = ${ratioT}·T₁`],
          unknown: 'v₂ = ?',
          formulas: ['v = √(3RT / M)', 'v₂ / v₁ = √(T₂ / T₁)'],
          calculations: [
            `v₂ = ${v1} · √${ratioT}`,
            `v₂ = ${v1} · ${mult}`,
            `v₂ = ${v2} m/s`,
          ],
          finalAnswer: `v₂ = ${v2} m/s`,
        }
      );
    }

    // §38. Klapeyron tenglamasi
    case 38: {
      const p1 = pick([100, 150, 200, 300]);
      const v1 = randInt(2, 8);
      const t1 = 300;
      const t2 = pick([450, 600]);
      const v2 = pick([2, 3, 4]);
      const p2 = roundTo((p1 * v1 * t2) / (t1 * v2), 1);
      return makePractice(
        38,
        difficulty,
        `Ideal gaz dastlab p₁ = ${p1} kPa, V₁ = ${v1} l, T₁ = ${t1} K holatda edi. U V₂ = ${v2} l va T₂ = ${t2} K holatga o‘tganda bosimi (kPa) qanday bo‘ladi?`,
        p2,
        'kPa',
        'Klapeyron tenglamasi: p₁V₁/T₁ = p₂V₂/T₂.',
        {
          given: [
            `p₁ = ${p1} kPa`,
            `V₁ = ${v1} l`,
            `T₁ = ${t1} K`,
            `V₂ = ${v2} l`,
            `T₂ = ${t2} K`,
          ],
          unknown: 'p₂ = ?',
          formulas: ['(p₁ · V₁) / T₁ = (p₂ · V₂) / T₂', 'p₂ = (p₁ · V₁ · T₂) / (T₁ · V₂)'],
          calculations: [
            `p₂ = (${p1} · ${v1} · ${t2}) / (${t1} · ${v2})`,
            `p₂ = ${fmt(p2)} kPa`,
          ],
          finalAnswer: `p₂ = ${fmt(p2)} kPa`,
        }
      );
    }

    // §39. Gaz qonunlari
    case 39: {
      if (difficulty === 'easy') {
        const p1 = pick([100, 200, 300, 400]);
        const v1 = randInt(2, 10);
        const factor = pick([2, 4, 5]);
        const p2 = p1 * factor;
        const v2 = roundTo(v1 / factor, 2);
        return makePractice(
          39,
          difficulty,
          `Izotermik jarayonda ${v1} l hajmli gazning bosimi ${p1} kPa dan ${p2} kPa gacha oshirildi. Yangi hajmni (l) toping.`,
          v2,
          'l',
          'Boyl-Mariott qonuni: p₁·V₁ = p₂·V₂.',
          {
            given: [`V₁ = ${v1} l`, `p₁ = ${p1} kPa`, `p₂ = ${p2} kPa`, 'T = const'],
            unknown: 'V₂ = ?',
            formulas: ['p₁ · V₁ = p₂ · V₂', 'V₂ = (p₁ · V₁) / p₂'],
            calculations: [`V₂ = (${p1} · ${v1}) / ${p2}`, `V₂ = ${fmt(v2)} l`],
            finalAnswer: `V₂ = ${fmt(v2)} l`,
          }
        );
      }
      const v1 = randInt(2, 8);
      const t1 = 300;
      const t2 = pick([375, 450, 600]);
      const v2 = roundTo((v1 * t2) / t1, 2);
      return makePractice(
        39,
        difficulty,
        `Izobarik jarayonda ${t1} K dagi ${v1} l gaz ${t2} K gacha isitildi. Gazning yangi hajmini (l) toping.`,
        v2,
        'l',
        'Gey-Lyussak qonuni: V₁/T₁ = V₂/T₂.',
        {
          given: [`V₁ = ${v1} l`, `T₁ = ${t1} K`, `T₂ = ${t2} K`, 'p = const'],
          unknown: 'V₂ = ?',
          formulas: ['V₁ / T₁ = V₂ / T₂', 'V₂ = (V₁ · T₂) / T₁'],
          calculations: [`V₂ = (${v1} · ${t2}) / ${t1}`, `V₂ = ${fmt(v2)} l`],
          finalAnswer: `V₂ = ${fmt(v2)} l`,
        }
      );
    }

    // §40. Ideal gaz holat tenglamasi
    case 40: {
      const nu = randInt(1, 6);
      const T = pick([200, 300, 400, 500]);
      const V = pick([0.02, 0.05, 0.1]); // m^3
      const R = 8.31;
      const pKpa = roundTo((nu * R * T) / V / 1000, 1);
      return makePractice(
        40,
        difficulty,
        `Hajmi ${fmt(V)} m³ bo‘lgan idishda ${T} K temperaturada ${nu} mol ideal gaz bor. Gaz bosimini (kPa) toping. R = 8,31 J/(mol·K).`,
        pKpa,
        'kPa',
        'Mendeleyev-Klapeyron tenglamasi: pV = νRT.',
        {
          given: [`V = ${fmt(V)} m³`, `T = ${T} K`, `ν = ${nu} mol`, 'R = 8,31 J/(mol·K)'],
          unknown: 'p (kPa) = ?',
          formulas: ['p · V = ν · R · T', 'p = (ν · R · T) / V'],
          calculations: [
            `p = (${nu} · 8,31 · ${T}) / ${fmt(V)}`,
            `p = ${fmt(pKpa * 1000, 0)} Pa`,
            `p = ${fmt(pKpa)} kPa`,
          ],
          finalAnswer: `p = ${fmt(pKpa)} kPa`,
        },
        Math.max(1, pKpa * 0.025)
      );
    }

    // §41. Bir atomli gazning ichki energiyasi
    case 41: {
      const nu = pick([2, 4, 6]);
      const T = pick([200, 300, 400, 500]);
      const R = 8.31;
      const U = roundTo((1.5 * nu * R * T) / 1000, 2); // kJ
      return makePractice(
        41,
        difficulty,
        `${T} K temperaturadagi ${nu} mol bir atomli ideal gazning ichki energiyasini (kJ) toping. R = 8,31 J/(mol·K).`,
        U,
        'kJ',
        'U = (3/2)·ν·R·T formulani hisoblang va kJ ga o‘tkazing.',
        {
          given: [`ν = ${nu} mol`, `T = ${T} K`, 'R = 8,31 J/(mol·K)'],
          unknown: 'U (kJ) = ?',
          formulas: ['U = (3/2) · ν · R · T'],
          calculations: [
            `U = 1,5 · ${nu} · 8,31 · ${T}`,
            `U = ${fmt(U * 1000, 0)} J`,
            `U = ${fmt(U)} kJ`,
          ],
          finalAnswer: `U = ${fmt(U)} kJ`,
        },
        0.2
      );
    }

    // §42. Issiqlik miqdori
    case 42: {
      const m = randInt(1, 5);
      const dt = randInt(10, 60);
      const c = 4200; // water
      const Qkj = (c * m * dt) / 1000;
      return makePractice(
        42,
        difficulty,
        `Massasi ${m} kg bo‘lgan suvni ${dt} °C ga isitish uchun qancha issiqlik miqdori (kJ) kerak? c = 4200 J/(kg·°C).`,
        Qkj,
        'kJ',
        'Issiqlik miqdori Q = c·m·Δt.',
        {
          given: [`m = ${m} kg`, `Δt = ${dt} °C`, 'c = 4200 J/(kg·°C)'],
          unknown: 'Q (kJ) = ?',
          formulas: ['Q = c · m · Δt'],
          calculations: [
            `Q = 4200 · ${m} · ${dt}`,
            `Q = ${c * m * dt} J`,
            `Q = ${fmt(Qkj)} kJ`,
          ],
          finalAnswer: `Q = ${fmt(Qkj)} kJ`,
        }
      );
    }

    // §43. Yonilg'ining yonish issiqligi
    case 43: {
      const m = pick([0.5, 1, 2, 3, 4]);
      const qMj = pick([27, 30, 44, 46]); // MJ/kg
      const Q = roundTo(qMj * m, 1);
      return makePractice(
        43,
        difficulty,
        `Solishtirma yonish issiqligi ${qMj} MJ/kg bo‘lgan yonilg‘ining ${fmt(m)} kg massasi to‘liq yonganda qancha issiqlik (MJ) ajraladi?`,
        Q,
        'MJ',
        'Q = q · m.',
        {
          given: [`q = ${qMj} MJ/kg`, `m = ${fmt(m)} kg`],
          unknown: 'Q (MJ) = ?',
          formulas: ['Q = q · m'],
          calculations: [`Q = ${qMj} · ${fmt(m)}`, `Q = ${fmt(Q)} MJ`],
          finalAnswer: `Q = ${fmt(Q)} MJ`,
        }
      );
    }

    // §44. Termodinamikaning I qonuni
    case 44: {
      const Q = randInt(300, 900);
      const A = randInt(100, 280);
      const dU = Q - A;
      return makePractice(
        44,
        difficulty,
        `Gazga ${Q} J issiqlik miqdori berildi va u ${A} J ish bajardi. Gaz ichki energiyasi qanchaga (J) o‘zgardi?`,
        dU,
        'J',
        'Termodinamikaning I qonuni: Q = ΔU + A.',
        {
          given: [`Q = ${Q} J`, `A = ${A} J`],
          unknown: 'ΔU = ?',
          formulas: ['Q = ΔU + A', 'ΔU = Q − A'],
          calculations: [`ΔU = ${Q} − ${A}`, `ΔU = ${dU} J`],
          finalAnswer: `ΔU = ${dU} J`,
        }
      );
    }

    // §45. Issiqlik dvigatellari. FIK
    case 45: {
      if (difficulty === 'easy') {
        const q1 = randInt(5, 16) * 100;
        const q2 = randInt(2, Math.floor(q1 / 100) - 2) * 100;
        const eta = roundTo(((q1 - q2) / q1) * 100, 1);
        return makePractice(
          45,
          difficulty,
          `Issiqlik dvigateli isitkichdan ${q1} J issiqlik olib, sovutkichga ${q2} J berdi. Dvigatel FIK ini (%) toping.`,
          eta,
          '%',
          'η = ((Q₁ − Q₂) / Q₁) · 100%.',
          {
            given: [`Q₁ = ${q1} J`, `Q₂ = ${q2} J`],
            unknown: 'η = ?',
            formulas: ['η = ((Q₁ − Q₂) / Q₁) · 100%'],
            calculations: [
              `η = ((${q1} − ${q2}) / ${q1}) · 100%`,
              `η = ${fmt(eta)} %`,
            ],
            finalAnswer: `η = ${fmt(eta)} %`,
          }
        );
      }
      const t1 = pick([400, 500, 600, 800]);
      const t2 = pick([250, 300, 360]);
      const eta = roundTo(((t1 - t2) / t1) * 100, 1);
      return makePractice(
        45,
        difficulty,
        `Ideal Karno dvigateli isitkichining temperaturasi ${t1} K, sovutkichiniki ${t2} K. Dvigatelning maksimal FIK ini (%) toping.`,
        eta,
        '%',
        'Karno FIKi: η = ((T₁ − T₂) / T₁) · 100%.',
        {
          given: [`T₁ = ${t1} K`, `T₂ = ${t2} K`],
          unknown: 'η = ?',
          formulas: ['η = ((T₁ − T₂) / T₁) · 100%'],
          calculations: [
            `η = ((${t1} − ${t2}) / ${t1}) · 100%`,
            `η = ${fmt(eta)} %`,
          ],
          finalAnswer: `η = ${fmt(eta)} %`,
        }
      );
    }

    // §46–§47. Bug'lanish va namlik
    case 46:
    case 47: {
      const rho0 = pick([10, 12, 16, 20, 25]);
      const phiPct = pick([40, 50, 60, 75, 80]);
      const rho = roundTo((rho0 * phiPct) / 100, 2);
      return makePractice(
        chapterNum,
        difficulty,
        `Berilgan temperaturada to‘yingan suv bug‘ining zichligi ${rho0} g/m³, havoning nisbiy namligi ${phiPct}%. Havoning absolyut namligini (g/m³) toping.`,
        rho,
        'g/m³',
        'Nisbiy namlik φ = (ρ / ρ₀) · 100%.',
        {
          given: [`ρ₀ = ${rho0} g/m³`, `φ = ${phiPct} %`],
          unknown: 'ρ = ?',
          formulas: ['φ = (ρ / ρ₀) · 100%', 'ρ = (φ · ρ₀) / 100%'],
          calculations: [
            `ρ = (${phiPct} · ${rho0}) / 100`,
            `ρ = ${fmt(rho)} g/m³`,
          ],
          finalAnswer: `ρ = ${fmt(rho)} g/m³`,
        }
      );
    }

    // §48. Qaynash. Bug' hosil bo'lish
    case 48: {
      const m = pick([0.2, 0.5, 1, 2, 3]);
      const r = 2.3; // MJ/kg
      const Q = roundTo(r * m, 2);
      return makePractice(
        48,
        difficulty,
        `100 °C dagi ${fmt(m)} kg suvni to‘liq bug‘ga aylantirish uchun qancha issiqlik miqdori (MJ) kerak? r = 2,3 MJ/kg.`,
        Q,
        'MJ',
        'Q = r · m.',
        {
          given: [`m = ${fmt(m)} kg`, 'r = 2,3 MJ/kg'],
          unknown: 'Q (MJ) = ?',
          formulas: ['Q = r · m'],
          calculations: [`Q = 2,3 · ${fmt(m)}`, `Q = ${fmt(Q)} MJ`],
          finalAnswer: `Q = ${fmt(Q)} MJ`,
        }
      );
    }

    // §49. Sirt taranglik
    case 49: {
      const sigma = 0.073; // N/m water
      const l = pick([0.1, 0.2, 0.5, 1]);
      const F = roundTo(sigma * l * 1000, 1); // mN
      return makePractice(
        49,
        difficulty,
        `Sirt taranglik koeffitsiyenti 0,073 N/m bo‘lgan suv sirtida uzunligi ${fmt(l)} m chegara bo‘ylab ta’sir etuvchi sirt taranglik kuchini (mN) toping.`,
        F,
        'mN',
        'F = σ · l. Natijani 1000 ga ko‘paytirib mN ga o‘tkazing.',
        {
          given: ['σ = 0,073 N/m', `l = ${fmt(l)} m`],
          unknown: 'F (mN) = ?',
          formulas: ['F = σ · l'],
          calculations: [
            `F = 0,073 · ${fmt(l)} = ${fmt(sigma * l, 4)} N`,
            `F = ${fmt(F)} mN`,
          ],
          finalAnswer: `F = ${fmt(F)} mN`,
        }
      );
    }

    // §50. Kapillyar hodisalar
    case 50: {
      const sigma = 0.073;
      const rho = 1000;
      const rMm = pick([0.1, 0.2, 0.5, 1]);
      const rM = rMm / 1000;
      const hMm = roundTo(((2 * sigma) / (rho * 10 * rM)) * 1000, 1);
      return makePractice(
        50,
        difficulty,
        `Radiusi ${fmt(rMm)} mm bo‘lgan shisha kapillyarda suv necha mm balandlikka ko‘tariladi? σ = 0,073 N/m, ρ = 1000 kg/m³, g = 10 m/s².`,
        hMm,
        'mm',
        'h = 2σ / (ρ·g·r).',
        {
          given: [
            `r = ${fmt(rMm)} mm = ${rM} m`,
            'σ = 0,073 N/m',
            'ρ = 1000 kg/m³',
            'g = 10 m/s²',
          ],
          unknown: 'h (mm) = ?',
          formulas: ['h = (2 · σ) / (ρ · g · r)'],
          calculations: [
            `h = (2 · 0,073) / (1000 · 10 · ${rM})`,
            `h = ${fmt(hMm / 1000, 4)} m = ${fmt(hMm)} mm`,
          ],
          finalAnswer: `h = ${fmt(hMm)} mm`,
        },
        0.5
      );
    }

    // §51. Qattiq jismlarning erishi
    case 51: {
      const m = randInt(1, 6);
      const lambdaKj = 340; // ice kJ/kg
      const Q = m * lambdaKj;
      return makePractice(
        51,
        difficulty,
        `0 °C temperaturadagi ${m} kg muzni to‘liq eritish uchun qancha issiqlik miqdori (kJ) kerak? λ = 340 kJ/kg.`,
        Q,
        'kJ',
        'Q = λ · m.',
        {
          given: [`m = ${m} kg`, 'λ = 340 kJ/kg'],
          unknown: 'Q (kJ) = ?',
          formulas: ['Q = λ · m'],
          calculations: [`Q = 340 · ${m}`, `Q = ${Q} kJ`],
          finalAnswer: `Q = ${Q} kJ`,
        }
      );
    }

    // §52. Qattiq jismlarning mexanik xossalari
    case 52: {
      const F = randInt(2, 12) * 100;
      const Smm2 = pick([2, 4, 5, 10]);
      const sigmaMpa = roundTo(F / Smm2, 1);
      return makePractice(
        52,
        difficulty,
        `Ko‘ndalang kesim yuzasi ${Smm2} mm² bo‘lgan simga ${F} N cho‘zuvchi kuch ta’sir etmoqda. Mexanik kuchlanishni (MPa) toping.`,
        sigmaMpa,
        'MPa',
        '1 N / 1 mm² = 1 MPa.',
        {
          given: [`F = ${F} N`, `S = ${Smm2} mm² = ${Smm2}·10⁻⁶ m²`],
          unknown: 'σ (MPa) = ?',
          formulas: ['σ = F / S'],
          calculations: [
            `σ = ${F} / (${Smm2}·10⁻⁶) = ${fmt(sigmaMpa)}·10⁶ Pa`,
            `σ = ${fmt(sigmaMpa)} MPa`,
          ],
          finalAnswer: `σ = ${fmt(sigmaMpa)} MPa`,
        }
      );
    }

    // §53. Atom va uning tarkibi
    case 53: {
      const elem = pick([
        { name: 'uglerod', A: 12, Z: 6 },
        { name: 'kislorod', A: 16, Z: 8 },
        { name: 'natriy', A: 23, Z: 11 },
        { name: 'alyuminiy', A: 27, Z: 13 },
        { name: 'temir', A: 56, Z: 26 },
        { name: 'mis', A: 64, Z: 29 },
      ]);
      const N = elem.A - elem.Z;
      return makePractice(
        53,
        difficulty,
        `Massa soni A = ${elem.A} va tartib raqami Z = ${elem.Z} bo‘lgan ${elem.name} atomi yadrosida nechta neytron bor?`,
        N,
        'ta',
        'Neytronlar soni N = A − Z.',
        {
          given: [`A = ${elem.A}`, `Z = ${elem.Z}`],
          unknown: 'N = ?',
          formulas: ['N = A − Z'],
          calculations: [`N = ${elem.A} − ${elem.Z}`, `N = ${N}`],
          finalAnswer: `N = ${N} ta`,
        }
      );
    }

    // §54. Elektr zaryadi
    case 54: {
      const n = randInt(2, 9);
      const q = roundTo(n * 1.6, 2); // ×10^-19 C
      return makePractice(
        54,
        difficulty,
        `Jismga ${n} ta ortiqcha elektron berilgan. Uning zaryadini (10⁻¹⁹ C birlikda) toping. e = 1,6·10⁻¹⁹ C.`,
        q,
        '·10⁻¹⁹ C',
        'q = N · e.',
        {
          given: [`N = ${n}`, 'e = 1,6·10⁻¹⁹ C'],
          unknown: 'q = ?',
          formulas: ['q = N · e'],
          calculations: [
            `q = ${n} · 1,6·10⁻¹⁹`,
            `q = ${fmt(q)}·10⁻¹⁹ C`,
          ],
          finalAnswer: `q = ${fmt(q)}·10⁻¹⁹ C`,
        }
      );
    }

    // §55. Kulon qonuni
    case 55: {
      const q1 = randInt(2, 8); // mkC
      const q2 = randInt(1, 5); // mkC
      const r = pick([0.3, 0.6, 1]); // m
      // F = 9e9 * q1*1e-6 * q2*1e-6 / r^2 = 9 * q1 * q2 * 1e-3 / r^2 (N) => mN = 9 * q1 * q2 / r^2
      const FmN = roundTo((9 * q1 * q2) / (r * r), 1);
      return makePractice(
        55,
        difficulty,
        `Vakuumda ${fmt(r)} m masofada joylashgan ${q1} mkC va ${q2} mkC zaryadlar orasidagi Kulon kuchini (mN) toping. k = 9·10⁹ N·m²/C².`,
        FmN,
        'mN',
        'Kulon qonuni: F = k·q₁·q₂ / r².',
        {
          given: [
            `q₁ = ${q1}·10⁻⁶ C`,
            `q₂ = ${q2}·10⁻⁶ C`,
            `r = ${fmt(r)} m`,
            'k = 9·10⁹ N·m²/C²',
          ],
          unknown: 'F (mN) = ?',
          formulas: ['F = (k · |q₁| · |q₂|) / r²'],
          calculations: [
            `F = (9·10⁹ · ${q1}·10⁻⁶ · ${q2}·10⁻⁶) / ${fmt(r)}²`,
            `F = ${fmt(FmN)}·10⁻³ N = ${fmt(FmN)} mN`,
          ],
          finalAnswer: `F = ${fmt(FmN)} mN`,
        },
        Math.max(0.5, FmN * 0.025)
      );
    }

    // §56. Zaryadning sirt zichligi
    case 56: {
      const q = randInt(4, 30); // mkC
      const S = pick([0.2, 0.5, 1, 2, 4]); // m^2
      const sigma = roundTo(q / S, 2); // mkC/m^2
      return makePractice(
        56,
        difficulty,
        `Yuzasi ${fmt(S)} m² bo‘lgan plastinada ${q} mkC zaryad tekis taqsimlangan. Zaryad sirt zichligini (mkC/m²) toping.`,
        sigma,
        'mkC/m²',
        'σ = q / S.',
        {
          given: [`q = ${q} mkC`, `S = ${fmt(S)} m²`],
          unknown: 'σ = ?',
          formulas: ['σ = q / S'],
          calculations: [`σ = ${q} / ${fmt(S)}`, `σ = ${fmt(sigma)} mkC/m²`],
          finalAnswer: `σ = ${fmt(sigma)} mkC/m²`,
        }
      );
    }

    // §57. Elektr maydon kuchlanganligi
    case 57: {
      const q = randInt(2, 10); // mkC
      const r = pick([0.3, 0.6, 1, 3]);
      // E = 9e9 * q*1e-6 / r^2 = 9*q / r^2 (kV/m)
      const E = roundTo((9 * q) / (r * r), 1);
      return makePractice(
        57,
        difficulty,
        `${q} mkC nuqtaviy zaryaddan ${fmt(r)} m uzoqlikdagi elektr maydon kuchlanganligini (kV/m) toping. k = 9·10⁹ N·m²/C².`,
        E,
        'kV/m',
        'E = k·q / r².',
        {
          given: [`q = ${q}·10⁻⁶ C`, `r = ${fmt(r)} m`, 'k = 9·10⁹ N·m²/C²'],
          unknown: 'E (kV/m) = ?',
          formulas: ['E = (k · q) / r²'],
          calculations: [
            `E = (9·10⁹ · ${q}·10⁻⁶) / ${fmt(r)}²`,
            `E = ${fmt(E)} kV/m`,
          ],
          finalAnswer: `E = ${fmt(E)} kV/m`,
        },
        Math.max(0.5, E * 0.025)
      );
    }

    // §58. Cheksiz tekislik maydoni
    case 58: {
      const sigma = pick([17.7, 35.4, 53.1, 70.8]); // nC/m^2 (multiples of 17.7 ≈ 2*8.85)
      // E = sigma*1e-9 / (2 * 8.85e-12) = sigma / 17.7 * 1000 V/m = sigma / 17.7 kV/m
      const E = roundTo(sigma / 17.7, 1);
      return makePractice(
        58,
        difficulty,
        `Zaryad sirt zichligi ${fmt(sigma)} nC/m² bo‘lgan cheksiz tekislikning vakuumdagi elektr maydon kuchlanganligini (kV/m) toping. ε₀ = 8,85·10⁻¹² F/m.`,
        E,
        'kV/m',
        'E = σ / (2·ε₀).',
        {
          given: [`σ = ${fmt(sigma)}·10⁻⁹ C/m²`, 'ε₀ = 8,85·10⁻¹² F/m', 'ε = 1'],
          unknown: 'E (kV/m) = ?',
          formulas: ['E = σ / (2 · ε · ε₀)'],
          calculations: [
            `E = ${fmt(sigma)}·10⁻⁹ / (2 · 8,85·10⁻¹²)`,
            `E = ${fmt(E * 1000, 0)} V/m = ${fmt(E)} kV/m`,
          ],
          finalAnswer: `E = ${fmt(E)} kV/m`,
        }
      );
    }

    // §59. Zaryadlar potensial energiyasi
    case 59: {
      const q1 = randInt(1, 6);
      const q2 = randInt(2, 8);
      const r = pick([0.3, 0.5, 0.9, 1]);
      // W = 9e9 * q1*q2*1e-12 / r = 9*q1*q2 / r (mJ)
      const WmJ = roundTo((9 * q1 * q2) / r, 1);
      return makePractice(
        59,
        difficulty,
        `${fmt(r)} m masofada joylashgan ${q1} mkC va ${q2} mkC zaryadlarning o‘zaro ta’sir potensial energiyasini (mJ) toping.`,
        WmJ,
        'mJ',
        'W = k·q₁·q₂ / r.',
        {
          given: [`q₁ = ${q1}·10⁻⁶ C`, `q₂ = ${q2}·10⁻⁶ C`, `r = ${fmt(r)} m`],
          unknown: 'W (mJ) = ?',
          formulas: ['W = (k · q₁ · q₂) / r'],
          calculations: [
            `W = (9·10⁹ · ${q1}·10⁻⁶ · ${q2}·10⁻⁶) / ${fmt(r)}`,
            `W = ${fmt(WmJ)} mJ`,
          ],
          finalAnswer: `W = ${fmt(WmJ)} mJ`,
        },
        Math.max(0.5, WmJ * 0.025)
      );
    }

    // §60. Potensial
    case 60: {
      const q = randInt(2, 10); // nC
      const r = pick([0.3, 0.6, 0.9, 1.5]);
      // phi = 9e9 * q*1e-9 / r = 9*q / r (V)
      const phi = roundTo((9 * q) / r, 1);
      return makePractice(
        60,
        difficulty,
        `${q} nC nuqtaviy zaryaddan ${fmt(r)} m masofadagi nuqtaning potensialini (V) toping. k = 9·10⁹ N·m²/C².`,
        phi,
        'V',
        'φ = k·q / r.',
        {
          given: [`q = ${q}·10⁻⁹ C`, `r = ${fmt(r)} m`, 'k = 9·10⁹ N·m²/C²'],
          unknown: 'φ = ?',
          formulas: ['φ = (k · q) / r'],
          calculations: [
            `φ = (9·10⁹ · ${q}·10⁻⁹) / ${fmt(r)}`,
            `φ = ${fmt(phi)} V`,
          ],
          finalAnswer: `φ = ${fmt(phi)} V`,
        }
      );
    }

    // §61. Potensiallar ayirmasi va kuchlanganlik
    case 61: {
      const E = randInt(2, 20) * 100;
      const dCm = pick([2, 4, 5, 10, 20]);
      const dM = dCm / 100;
      const U = roundTo(E * dM, 1);
      return makePractice(
        61,
        difficulty,
        `Kuchlanganligi ${E} V/m bo‘lgan bir jinsli elektr maydonda orasidagi masofa ${dCm} sm bo‘lgan ikki nuqta orasidagi kuchlanishni (V) toping.`,
        U,
        'V',
        'U = E · d (d ni metrda oling).',
        {
          given: [`E = ${E} V/m`, `d = ${dCm} sm = ${fmt(dM)} m`],
          unknown: 'U = ?',
          formulas: ['U = E · d'],
          calculations: [`U = ${E} · ${fmt(dM)}`, `U = ${fmt(U)} V`],
          finalAnswer: `U = ${fmt(U)} V`,
        }
      );
    }

    // §62–§63. Elektr sig'imi. Kondensator
    case 62:
    case 63: {
      const C = randInt(2, 20); // mkF
      const U = pick([10, 20, 50, 100, 200]); // V
      const q = C * U; // mkC
      return makePractice(
        chapterNum,
        difficulty,
        `Sig‘imi ${C} mkF bo‘lgan kondensator ${U} V kuchlanishgacha zaryadlandi. Uning zaryadini (mkC) toping.`,
        q,
        'mkC',
        'q = C · U.',
        {
          given: [`C = ${C} mkF`, `U = ${U} V`],
          unknown: 'q = ?',
          formulas: ['q = C · U'],
          calculations: [`q = ${C} · ${U}`, `q = ${q} mkC`],
          finalAnswer: `q = ${q} mkC`,
        }
      );
    }

    // §64. Kondensatorlarni ulash
    case 64: {
      if (difficulty === 'easy') {
        const c1 = randInt(2, 18);
        const c2 = randInt(2, 18);
        const c = c1 + c2;
        return makePractice(
          64,
          difficulty,
          `Sig‘imlari ${c1} mkF va ${c2} mkF bo‘lgan kondensatorlar parallel ulangan. Umumiy sig‘imni (mkF) toping.`,
          c,
          'mkF',
          'Parallel ulashda sig‘imlar qo‘shiladi.',
          {
            given: [`C₁ = ${c1} mkF`, `C₂ = ${c2} mkF`],
            unknown: 'C_um = ?',
            formulas: ['C_um = C₁ + C₂'],
            calculations: [`C_um = ${c1} + ${c2}`, `C_um = ${c} mkF`],
            finalAnswer: `C_um = ${c} mkF`,
          }
        );
      }
      const pair = pick([
        [6, 6],
        [6, 12],
        [4, 12],
        [10, 10],
        [12, 24],
      ]);
      const c = roundTo((pair[0] * pair[1]) / (pair[0] + pair[1]), 2);
      return makePractice(
        64,
        difficulty,
        `Sig‘imlari ${pair[0]} mkF va ${pair[1]} mkF bo‘lgan kondensatorlar ketma-ket ulangan. Umumiy sig‘imni (mkF) toping.`,
        c,
        'mkF',
        'Ketma-ket ulashda C = (C₁·C₂)/(C₁ + C₂).',
        {
          given: [`C₁ = ${pair[0]} mkF`, `C₂ = ${pair[1]} mkF`],
          unknown: 'C_um = ?',
          formulas: ['C_um = (C₁ · C₂) / (C₁ + C₂)'],
          calculations: [
            `C_um = (${pair[0]} · ${pair[1]}) / (${pair[0]} + ${pair[1]})`,
            `C_um = ${fmt(c)} mkF`,
          ],
          finalAnswer: `C_um = ${fmt(c)} mkF`,
        }
      );
    }

    // §65. Kondensator energiyasi
    case 65: {
      const C = pick([2, 4, 6, 8, 10, 20]); // mkF
      const U = pick([10, 20, 40, 50, 100]); // V
      // W = 0.5 * C * 1e-6 * U^2 = 0.5 * C * U^2 * 1e-3 mJ
      const WmJ = roundTo((0.5 * C * U * U) / 1000, 2);
      return makePractice(
        65,
        difficulty,
        `Sig‘imi ${C} mkF bo‘lgan kondensator ${U} V kuchlanishgacha zaryadlandi. Uning elektr maydon energiyasini (mJ) toping.`,
        WmJ,
        'mJ',
        'W = (C·U²) / 2.',
        {
          given: [`C = ${C}·10⁻⁶ F`, `U = ${U} V`],
          unknown: 'W (mJ) = ?',
          formulas: ['W = (C · U²) / 2'],
          calculations: [
            `W = (${C}·10⁻⁶ · ${U}²) / 2`,
            `W = ${fmt(WmJ)} mJ`,
          ],
          finalAnswer: `W = ${fmt(WmJ)} mJ`,
        }
      );
    }

    // §66. Tok kuchi va tok zichligi
    case 66: {
      const I = pick([0.5, 1, 2, 3, 4, 5]);
      const t = randInt(4, 25);
      const q = roundTo(I * t, 1);
      return makePractice(
        66,
        difficulty,
        `O‘tkazgichdan ${fmt(I)} A tok ${t} s davomida o‘tdi. Ko‘ndalang kesimdan o‘tgan zaryad miqdorini (C) toping.`,
        q,
        'C',
        'q = I · t.',
        {
          given: [`I = ${fmt(I)} A`, `t = ${t} s`],
          unknown: 'q = ?',
          formulas: ['q = I · t'],
          calculations: [`q = ${fmt(I)} · ${t}`, `q = ${fmt(q)} C`],
          finalAnswer: `q = ${fmt(q)} C`,
        }
      );
    }

    // §67. Om qonuni
    case 67: {
      if (difficulty === 'easy') {
        const I = randInt(2, 12);
        const R = randInt(3, 15);
        const U = I * R;
        return makePractice(
          67,
          difficulty,
          `Qarshiligi ${R} Ω bo‘lgan o‘tkazgichdan ${I} A tok o‘tmoqda. Uning uchlaridagi kuchlanishni (V) toping.`,
          U,
          'V',
          'Om qonuni: U = I · R.',
          {
            given: [`R = ${R} Ω`, `I = ${I} A`],
            unknown: 'U = ?',
            formulas: ['U = I · R'],
            calculations: [`U = ${I} · ${R}`, `U = ${U} V`],
            finalAnswer: `U = ${U} V`,
          }
        );
      }
      const U = pick([12, 24, 36, 48, 60, 120, 220]);
      const R = pick([4, 6, 8, 12, 20]);
      const I = roundTo(U / R, 2);
      return makePractice(
        67,
        difficulty,
        `${U} V kuchlanishga ulangan ${R} Ω qarshilikli o‘tkazgichdan necha amper (A) tok o‘tadi?`,
        I,
        'A',
        'Om qonuni: I = U / R.',
        {
          given: [`U = ${U} V`, `R = ${R} Ω`],
          unknown: 'I = ?',
          formulas: ['I = U / R'],
          calculations: [`I = ${U} / ${R}`, `I = ${fmt(I)} A`],
          finalAnswer: `I = ${fmt(I)} A`,
        }
      );
    }

    // §68. O'tkazgich qarshiligi
    case 68: {
      const mat = pick([
        { name: 'mis', rho: 0.017 },
        { name: 'alyuminiy', rho: 0.028 },
        { name: 'nixrom', rho: 1.1 },
      ]);
      const l = pick([10, 20, 50, 100]);
      const S = pick([0.5, 1, 2, 5]); // mm^2
      const R = roundTo((mat.rho * l) / S, 2);
      return makePractice(
        68,
        difficulty,
        `Uzunligi ${l} m va ko‘ndalang kesim yuzasi ${fmt(S)} mm² bo‘lgan ${mat.name} simning qarshiligini (Ω) toping. ρ = ${fmt(mat.rho, 3)} Ω·mm²/m.`,
        R,
        'Ω',
        'R = ρ · l / S.',
        {
          given: [
            `l = ${l} m`,
            `S = ${fmt(S)} mm²`,
            `ρ = ${fmt(mat.rho, 3)} Ω·mm²/m`,
          ],
          unknown: 'R = ?',
          formulas: ['R = (ρ · l) / S'],
          calculations: [
            `R = (${fmt(mat.rho, 3)} · ${l}) / ${fmt(S)}`,
            `R = ${fmt(R)} Ω`,
          ],
          finalAnswer: `R = ${fmt(R)} Ω`,
        },
        Math.max(0.05, R * 0.03)
      );
    }

    // §69. Ketma-ket va parallel ulash
    case 69: {
      if (difficulty === 'easy') {
        const r1 = randInt(2, 20);
        const r2 = randInt(3, 25);
        const r = r1 + r2;
        return makePractice(
          69,
          difficulty,
          `Qarshiliklari ${r1} Ω va ${r2} Ω bo‘lgan rezistorlar ketma-ket ulangan. Umumiy qarshilikni (Ω) toping.`,
          r,
          'Ω',
          'Ketma-ket ulashda qarshiliklar qo‘shiladi.',
          {
            given: [`R₁ = ${r1} Ω`, `R₂ = ${r2} Ω`],
            unknown: 'R_um = ?',
            formulas: ['R_um = R₁ + R₂'],
            calculations: [`R_um = ${r1} + ${r2}`, `R_um = ${r} Ω`],
            finalAnswer: `R_um = ${r} Ω`,
          }
        );
      }
      const pair = pick([
        [6, 6],
        [6, 12],
        [4, 12],
        [10, 10],
        [12, 24],
        [15, 30],
      ]);
      const r = roundTo((pair[0] * pair[1]) / (pair[0] + pair[1]), 2);
      return makePractice(
        69,
        difficulty,
        `Qarshiliklari ${pair[0]} Ω va ${pair[1]} Ω bo‘lgan rezistorlar parallel ulangan. Umumiy qarshilikni (Ω) toping.`,
        r,
        'Ω',
        'Parallel ulashda R = (R₁·R₂)/(R₁ + R₂).',
        {
          given: [`R₁ = ${pair[0]} Ω`, `R₂ = ${pair[1]} Ω`],
          unknown: 'R_um = ?',
          formulas: ['R_um = (R₁ · R₂) / (R₁ + R₂)'],
          calculations: [
            `R_um = (${pair[0]} · ${pair[1]}) / (${pair[0]} + ${pair[1]})`,
            `R_um = ${fmt(r)} Ω`,
          ],
          finalAnswer: `R_um = ${fmt(r)} Ω`,
        }
      );
    }

    // §70. Joul-Lens qonuni. Ish va quvvat
    case 70: {
      if (difficulty === 'easy') {
        const U = pick([12, 24, 36, 120, 220]);
        const I = pick([0.5, 1, 2, 3, 4]);
        const P = roundTo(U * I, 1);
        return makePractice(
          70,
          difficulty,
          `Elektr asbobi ${U} V kuchlanishda ${fmt(I)} A tok iste’mol qiladi. Uning quvvatini (W) toping.`,
          P,
          'W',
          'Quvvat P = U · I.',
          {
            given: [`U = ${U} V`, `I = ${fmt(I)} A`],
            unknown: 'P = ?',
            formulas: ['P = U · I'],
            calculations: [`P = ${U} · ${fmt(I)}`, `P = ${fmt(P)} W`],
            finalAnswer: `P = ${fmt(P)} W`,
          }
        );
      }
      const I = randInt(2, 6);
      const R = randInt(2, 12);
      const t = randInt(5, 20);
      const Q = I * I * R * t;
      return makePractice(
        70,
        difficulty,
        `Qarshiligi ${R} Ω bo‘lgan o‘tkazgichdan ${I} A tok ${t} s davomida o‘tdi. Ajralgan issiqlik miqdorini (J) toping.`,
        Q,
        'J',
        'Joul-Lens qonuni: Q = I²·R·t.',
        {
          given: [`R = ${R} Ω`, `I = ${I} A`, `t = ${t} s`],
          unknown: 'Q = ?',
          formulas: ['Q = I² · R · t'],
          calculations: [
            `Q = ${I}² · ${R} · ${t}`,
            `Q = ${I * I} · ${R * t}`,
            `Q = ${Q} J`,
          ],
          finalAnswer: `Q = ${Q} J`,
        }
      );
    }

    default:
      return null;
  }
}
