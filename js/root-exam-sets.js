// Klasy 7 i 8: pierwiastki — zadania z egzaminów ósmoklasisty i zadania do egzaminu (materiały CKE)
// ze strony https://matematykaszkolna.pl/strona/5544.html. Treść i odpowiedzi jak w oryginale. Zmiany wymuszone przez grę (4 odpowiedzi):
// zadania „Uzupełnij zdania” (A/B oraz C/D) mają 4 kombinacje, zadania P/F — 4 oceny, w zadaniu z odpowiedziami A–E pominięto
// jedną błędną odpowiedź, dwa zadania otwarte zamieniono na wybór A–D. Pominięto zadanie 7299 (potęgi liczby −2), bo jest już
// w quizie „Potęgi — zadania egzaminacyjne”. Numer w id to numer zadania na stronie. Kolejność od łatwiejszych do trudniejszych (`ordered`).
const q = (id, text, answers, correct, explain) => ({id, sourceGroup:id, q:text, answers, correct, explain});
const p = (base, exp) => `${base}<sup>${exp}</sup>`;
const f = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const m = (whole, a, b) => `${whole}${f(a, b)}`;
const R = (x) => `<span class="sqrt"><span>${x}</span></span>`;
const C = (x) => `<span class="sqrt cbrt"><sup class="root-index">3</sup><span>${x}</span></span>`;
const box = (a, b) => `<span style="display:inline-block;border:1.5px solid currentColor;padding:0 .35em;font-weight:bold">${a} | ${b}</span>`;
const opts = (...items) => `<div class="task-statements">${items.join('&emsp;&emsp;')}</div>`;
const CHOOSE = '<b>Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.</b><br>';
const PICK = '<b>Wybierz właściwą odpowiedź spośród podanych.</b>';
const FILL = (lead) => `<b>${lead} Wybierz odpowiedź spośród oznaczonych literami A i B oraz odpowiedź spośród oznaczonych literami C i D.</b><br>`;
const PFQ = '<b>Oceń prawdziwość podanych zdań. Wybierz P, jeśli zdanie jest prawdziwe, albo F – jeśli jest fałszywe.</b>';
const AC = ['A i C', 'A i D', 'B i C', 'B i D'];
const PF = ['I: P, II: P', 'I: P, II: F', 'I: F, II: P', 'I: F, II: F'];
const tf = (a, b) => `<div class="task-statements">I. ${a}<br>II. ${b}</div>`;
const list = (...items) => `<div class="task-statements">${items.join('<br>')}</div>`;

export const rootExamQuestions = [
 q('pr-6988',`${FILL('Uzupełnij poniższe zdania.')}Wyrażenie ${R(81)} − ${R(49)} jest równe ${box('A','B')}.${opts('<b>A.</b> 2',`<b>B.</b> ${R(32)}`)}Wyrażenie ${R(144)} + ${R(25)} jest równe ${box('C','D')}.${opts('<b>C.</b> 13','<b>D.</b> 17')}`,
  AC,1,
  `${R(81)} − ${R(49)} = 9 − 7 = 2 — <b>A</b>. ${R(144)} + ${R(25)} = 12 + 5 = 17 — <b>D</b>. Odpowiedzi B i C to pierwiastki z różnicy i sumy liczb, a tak liczyć nie wolno.`),
 q('pr-8048',`Dane są cztery liczby:${list(`<i>w</i> = ${R('100 − 64')} − 2`,`<i>x</i> = 12 − ${R('64 + 36')}`,`<i>y</i> = ${R('25 − 16')} − 3`,`<i>z</i> = 7 − ${R('9 + 16')}`)}<b>Która z tych liczb jest równa 0? Wybierz właściwą odpowiedź spośród podanych.</b>`,
  ['<i>w</i>','<i>x</i>','<i>y</i>','<i>z</i>'],2,
  `<i>w</i> = ${R(36)} − 2 = 4, <i>x</i> = 12 − ${R(100)} = 2, <i>y</i> = ${R(9)} − 3 = 0, <i>z</i> = 7 − ${R(25)} = 2. Zero to <b><i>y</i></b>.`),
 q('pr-6492',`${CHOOSE}Liczba ${R(60)} jest`,
  ['większa od 3 i mniejsza od 4.','większa od 4 i mniejsza od 5.','większa od 7 i mniejsza od 8.','większa od 8 i mniejsza od 9.'],2,
  `7² = 49 &lt; 60 &lt; 64 = 8², więc ${R(60)} jest <b>większa od 7 i mniejsza od 8</b>.`),
 q('pr-7499',`${FILL('Uzupełnij zdania.')}Liczba ${R(m(6,1,4))} jest równa ${box('A','B')}.${opts(`<b>A.</b> ${m(2,1,2)}`,`<b>B.</b> ${m(3,1,2)}`)}Liczba ${C('0,064')} jest równa ${box('C','D')}.${opts('<b>C.</b> 0,4','<b>D.</b> 0,8')}`,
  AC,0,
  `${m(6,1,4)} = ${f(25,4)}, a ${R(f(25,4))} = ${f(5,2)} = ${m(2,1,2)} — <b>A</b>. 0,4³ = 0,064, więc ${C('0,064')} = 0,4 — <b>C</b>.`),
 q('pr-5523',`${FILL('Uzupełnij poniższe zdania.')}Wartość wyrażenia ${R(`1 + ${f(25,144)}`)} jest równa ${box('A','B')}.${opts(`<b>A.</b> ${m(1,5,12)}`,`<b>B.</b> ${m(1,1,12)}`)}Wartość wyrażenia ${C(`3 + ${f(3,8)}`)} jest równa ${box('C','D')}.${opts(`<b>C.</b> ${m(1,1,2)}`,`<b>D.</b> ${m(1,1,8)}`)}`,
  AC,2,
  `1 + ${f(25,144)} = ${f(169,144)}, a ${R(f(169,144))} = ${f(13,12)} = ${m(1,1,12)} — <b>B</b>. 3 + ${f(3,8)} = ${f(27,8)}, a ${C(f(27,8))} = ${f(3,2)} = ${m(1,1,2)} — <b>C</b>. ${m(1,5,12)} to błąd: 1 + ${R(f(25,144))}.`),
 q('pr-8176',`Dane jest wyrażenie arytmetyczne <b>${f(`${R(100)} − ${R(36)}`,C('−8'))}</b>.<br>${CHOOSE}Wartość podanego wyrażenia jest równa`,
  ['4','2','−2','−4'],2,
  `Licznik: 10 − 6 = 4. Mianownik: ${C('−8')} = −2. 4 : (−2) = <b>−2</b>.`),
 q('pr-3742',`Korzystając z tego, że 123² = 15129, wskaż wartość liczby ${R('1,5129')}. ${PICK}`,
  ['0,0123','0,123','1,23','12,3'],2,
  `1,23² = 1,5129 (dwa miejsca po przecinku dają cztery w kwadracie), więc ${R('1,5129')} = <b>1,23</b>.`),
 q('pr-5624',`Do liczby (−${R(10)}) dodajemy 5.<br>${CHOOSE}Otrzymany wynik jest liczbą`,
  ['większą od 1.','dodatnią mniejszą od 1.','mniejszą od (−8).','ujemną większą od (−8).'],0,
  `3 &lt; ${R(10)} &lt; 4, bo 9 &lt; 10 &lt; 16. Zatem 5 − ${R(10)} jest między 1 a 2 — to liczba <b>większa od 1</b>.`),
 q('pr-7338',`Dane są trzy liczby:${list(`<i>g</i> = ${R(120)}`,`<i>h</i> = 8 + ${R(17)}`,`<i>k</i> = 9 + ${R(3)}`)}<b>Które spośród tych liczb są mniejsze od liczby 11? Wybierz właściwą odpowiedź spośród podanych.</b>`,
  ['Tylko <i>g</i>.','Tylko <i>h</i> i <i>k</i>.','Tylko <i>g</i> i <i>k</i>.','Tylko <i>g</i> i <i>h</i>.'],2,
  `11 = ${R(121)}, więc ${R(120)} &lt; 11. ${R(17)} &gt; ${R(16)} = 4, więc <i>h</i> &gt; 12. ${R(3)} &lt; 2, więc <i>k</i> &lt; 11. Odpowiedź: <b>tylko <i>g</i> i <i>k</i></b>.`),
 q('pr-4379',`Dane jest przybliżenie ${R(5)} ≈ 2,236.<br>${PFQ}${tf(`${R(20)} ≈ 2 · 2,236`,`${R(500)} ≈ 22,36`)}`,
  PF,0,
  `I: ${R(20)} = ${R('4 · 5')} = 2${R(5)} ≈ 2 · 2,236 — <b>P</b>. II: ${R(500)} = ${R('100 · 5')} = 10${R(5)} ≈ 22,36 — <b>P</b>.`),
 q('pr-3680',`Korzystając z tego, że 27² = 729, 48² = 2304 i 27 · 48 = 1296, oceń prawdziwość podanych zdań. Wybierz P, jeśli zdanie jest prawdziwe, lub F – jeśli jest fałszywe.${tf(`${R('27 · 48 · 27 · 48')} = 1296`,`${R(729)} · 48 = ${R(2304)} · 27`)}`,
  PF,0,
  `I: 27 · 48 · 27 · 48 = (27 · 48)², a pierwiastek z tego to 27 · 48 = 1296 — <b>P</b>. II: ${R(729)} · 48 = 27 · 48 i ${R(2304)} · 27 = 48 · 27 — <b>P</b>.`),
 q('pr-5367',`${CHOOSE}Wartość wyrażenia ${R(3)}(${R(27)} − ${R(12)}) jest równa`,
  [R(3),'3',R(45),R(69)],1,
  `${R(3)} · ${R(27)} − ${R(3)} · ${R(12)} = ${R(81)} − ${R(36)} = 9 − 6 = <b>3</b>.`),
 q('pr-5869',`Dane są liczby <i>a</i> = 9${R(2)} i <i>b</i> = 3${R(2)}.<br>${FILL('Uzupełnij poniższe zdania.')}Iloczyn liczb <i>a</i> i <i>b</i> jest równy ${box('A','B')}.${opts(`<b>A.</b> 27${R(2)}`,'<b>B.</b> 54')}Iloraz liczb <i>a</i> i <i>b</i> jest równy ${box('C','D')}.${opts(`<b>C.</b> 3${R(2)}`,'<b>D.</b> 3')}`,
  AC,3,
  `<i>a</i> · <i>b</i> = 9 · 3 · ${R(2)} · ${R(2)} = 27 · 2 = 54 — <b>B</b>. <i>a</i> : <i>b</i> = 9${R(2)} : 3${R(2)} = 3 — <b>D</b>.`),
 q('pr-5391',`Dana jest liczba <i>a</i> = 3${R(2)} − 4.<br>${FILL('Uzupełnij poniższe zdania.')}Liczba o 2 większa od liczby <i>a</i> jest równa ${box('A','B')}.${opts(`<b>A.</b> 5${R(2)} − 4`,`<b>B.</b> 3${R(2)} − 2`)}Liczba 2 razy większa od liczby <i>a</i> jest równa ${box('C','D')}.${opts(`<b>C.</b> 6${R(4)} − 8`,`<b>D.</b> 6${R(2)} − 8`)}`,
  AC,3,
  `<i>a</i> + 2 = 3${R(2)} − 4 + 2 = 3${R(2)} − 2 — <b>B</b>. 2<i>a</i> = 2 · 3${R(2)} − 2 · 4 = 6${R(2)} − 8 — <b>D</b>. Liczby pod pierwiastkiem nie mnożymy przez 2.`),
 q('pr-5419',`${FILL('Uzupełnij poniższe zdania.')}Liczba <i>a</i> = ${R(125)} − 1 jest ${box('A','B')}.${opts('<b>A.</b> mniejsza od 10','<b>B.</b> większa od 10')}Liczba <i>b</i> = 4${R(6)} − 10 jest ${box('C','D')}.${opts('<b>C.</b> ujemna','<b>D.</b> dodatnia')}`,
  AC,2,
  `${R(125)} &gt; ${R(121)} = 11, więc <i>a</i> &gt; 10 — <b>B</b>. 4${R(6)} = ${R(96)} &lt; ${R(100)} = 10, więc <i>b</i> &lt; 0 — <b>C</b>.`),
 q('pr-4593',`${CHOOSE}Liczba ${C('81 · 64')} jest równa`,
  ['72','36',`24${C(3)}`,`12${C(3)}`],3,
  `${C(64)} = 4, a ${C(81)} = ${C('27 · 3')} = 3${C(3)}. Razem: 4 · 3${C(3)} = <b>12${C(3)}</b>.`),
 q('pr-7361',`${FILL('Uzupełnij zdania.')}Jest dokładnie ${box('A','B')} liczb naturalnych <i>m</i> spełniających warunek ${R(110)} &lt; <i>m</i> &lt; ${R(300)}.${opts('<b>A.</b> 7','<b>B.</b> 6')}Są dokładnie ${box('C','D')} liczby naturalne <i>k</i> spełniające warunek ${C(10)} &lt; <i>k</i> &lt; ${C(127)}.${opts('<b>C.</b> 4','<b>D.</b> 3')}`,
  AC,1,
  `10² = 100 &lt; 110 &lt; 121 = 11² i 17² = 289 &lt; 300 &lt; 324 = 18², więc <i>m</i> = 11, 12, …, 17 — 7 liczb — <b>A</b>. 8 &lt; 10 &lt; 27 i 125 &lt; 127 &lt; 216, więc <i>k</i> = 3, 4, 5 — 3 liczby — <b>D</b>.`),
 q('pr-7765',`Dane są wyrażenia:${list(`<i>K</i> = ${f(1,9)} · ${R(f(1,16))} − ${f(1,16)} · ${R(f(1,9))}`,`<i>L</i> = 9 · ${R(16)} − 16 · ${R(9)}`)}${PFQ}${tf('Wyrażenie <i>K</i> ma wartość ujemną.','Wartość wyrażenia <i>L</i> jest większa od wartości wyrażenia <i>K</i>.')}`,
  PF,3,
  `<i>K</i> = ${f(1,9)} · ${f(1,4)} − ${f(1,16)} · ${f(1,3)} = ${f(1,36)} − ${f(1,48)} = ${f(1,144)} &gt; 0 — I: <b>F</b>. <i>L</i> = 9 · 4 − 16 · 3 = 36 − 48 = −12 &lt; <i>K</i> — II: <b>F</b>.`),
 q('pr-7318',`Dane są cztery liczby:${opts(`<i>a</i> = ${p('(−2)',2)}`,`<i>b</i> = ${R('9 + 16')}`,`<i>c</i> = ${f(1,2)}${p('(3 − 5)',2)}`,`<i>d</i> = ${R(f(25,4))}`)}<b>Które zdanie jest <u>fałszywe</u>? Wybierz właściwą odpowiedź spośród podanych.</b>`,
  ['Liczba <i>b</i> jest większa niż liczba <i>c</i>.','Liczba <i>c</i> jest dwa razy mniejsza niż liczba <i>a</i>.','Liczba <i>d</i> jest 2 razy mniejsza niż liczba <i>b</i>.','Liczba <i>c</i> jest większa niż liczba <i>d</i>.'],3,
  `<i>a</i> = 4, <i>b</i> = ${R(25)} = 5, <i>c</i> = ${f(1,2)} · 4 = 2, <i>d</i> = ${f(5,2)} = 2,5. Fałszywe jest zdanie: <b>liczba <i>c</i> jest większa niż liczba <i>d</i></b> (2 &lt; 2,5). (W oryginale była też odpowiedź „Wszystkie liczby są dodatnie” — prawdziwa).`),
 q('pr-5259',`Dane są cztery wyrażenia:${opts(`I. 4 + ${R(35)}`,`II. 6 + ${R(17)}`,`III. 17 − ${R(48)}`,`IV. 15 − ${R(26)}`)}<b>Wartości których wyrażeń są mniejsze od 10? Wybierz właściwą odpowiedź spośród podanych.</b>`,
  ['I i II','II i III','III i IV','I i IV'],3,
  `I: ${R(35)} &lt; 6, więc 4 + ${R(35)} &lt; 10. II: ${R(17)} &gt; 4, więc ponad 10. III: ${R(48)} &lt; 7, więc 17 − ${R(48)} &gt; 10. IV: ${R(26)} &gt; 5, więc 15 − ${R(26)} &lt; 10. Odpowiedź: <b>I i IV</b>.`),
 q('pr-7601',`${FILL('Uzupełnij zdania.')}Liczba 4 jest mniejsza od liczby ${box('A','B')}.${opts(`<b>A.</b> 2${R(3)}`,`<b>B.</b> 3${R(2)}`)}Liczba 4 jest większa od liczby ${box('C','D')}.${opts(`<b>C.</b> ${R(2)} + 2`,`<b>D.</b> 6 − ${R(3)}`)}`,
  AC,2,
  `4 = ${R(16)}, 2${R(3)} = ${R(12)}, 3${R(2)} = ${R(18)} — większa od 4 jest 3${R(2)}: <b>B</b>. ${R(2)} &lt; 2, więc ${R(2)} + 2 &lt; 4 — <b>C</b>. (${R(3)} &lt; 2, więc 6 − ${R(3)} &gt; 4.)`),
 q('pr-7929',`Dana jest liczba <i>a</i> = ${f(`2${R(3)} · ${R(10)}`,R(6))}.<br><b>Między którymi dwiema kolejnymi liczbami całkowitymi dodatnimi znajduje się na osi liczbowej liczba <i>a</i>?</b> (W oryginale: wyznacz te liczby i zapisz obliczenia).`,
  ['2 i 3','4 i 5','5 i 6','7 i 8'],1,
  `<i>a</i> = 2${R(f(30,6))} = 2${R(5)} = ${R(20)}. 4² = 16 &lt; 20 &lt; 25 = 5², więc <i>a</i> leży między <b>4 i 5</b>.`),
 q('pr-5871',`Wartość wyrażenia ${f(`21${R(15)}`,`${R(12)} + 5${R(3)}`)} jest liczbą mniejszą od 7 (w oryginale: wykaż to). <b>Ile wynosi wartość tego wyrażenia?</b>`,
  [`7${R(5)}`,`3${R(5)}`,`3${R(15)}`,R(5)],1,
  `${R(12)} = 2${R(3)}, więc mianownik to 2${R(3)} + 5${R(3)} = 7${R(3)}. ${f(`21${R(15)}`,`7${R(3)}`)} = 3${R(5)} = ${R(45)}. Ponieważ ${R(45)} &lt; ${R(49)} = 7, wartość <b>3${R(5)}</b> jest mniejsza od 7.`),
];
