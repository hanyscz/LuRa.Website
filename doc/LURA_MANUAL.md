# LuRa IT Develop: manuál značky a webu

Jediný výchozí dokument pro každého, kdo upravuje web nebo chystá materiály LuRa IT Develop, ať je to člověk, nebo AI agent.

- **Stav k:** 25. 12. 2026
- **Část A** platí všude: web, tisk, e-mail, sociální sítě.
- **Část B** popisuje, jak je postavený web a na co si dát při úpravách pozor.
- Když se manuál rozejde s kódem, pro web platí kód (`style.css`, `index.html`, `script.js`). Manuál pak opravte.
- Repozitář i složka `doc/` jsou veřejné, i na lura-it.eu. Nepište sem nic interního.

## To nejdůležitější

1. Směr je **Dark + Turquoise**: technický, moderní, klidný, důvěryhodný. Ne neonový, herní ani kyberpunkový.
2. Tyrkysová `#2CCFC8` je akcent, ne výplň. Na světlém podkladu s ní nepište běžný text, použijte `#1B7E7A`.
3. Hlavní tlačítko má tyrkysové pozadí a **tmavý** text `#1B242A`, nikdy bílý.
4. Logo se bere z dodaných SVG. Nepřekresluje se, nedeformuje a nepřidávají se mu efekty.
5. Barvy se na webu používají přes proměnné `--lura-*`. Další barvy značky jen po výslovném schválení.
6. Nadpisy Manrope, text Inter.
7. Každý text webu je česky v `index.html` **a** česky i anglicky ve `script.js`. Měňte obojí.
8. Každá změna musí fungovat ve světlém i tmavém režimu, na mobilu, v CZ i EN a s omezeným pohybem.

---

# Část A: Značka

## A1. Kdo jsme a jak mluvíme

- **Název:** LuRa IT Develop, od roku 2004.
- **Co děláme:** weby, aplikace a software na míru, mobilní aplikace, napojení hardwaru, API a cloud.
- **Pro koho:** živnostníci, malé firmy i větší týmy. Nesmíme působit, že bereme jen velké zakázky.
- **Hlavní sdělení:** „Weby a software, který roste s vámi.“
- **Doplňkové sdělení:** „Software pro skutečný provoz.“
- **Čím se lišíme:** zákazník a jeho lidé se na vývoji přímo podílejí („Vývoj, do kterého můžete mluvit.“).
- **Tón:** konkrétní, srozumitelný, partnerský. Mluvíme o užitku v praxi, ne o seznamu technologií.

## A2. Barvy

| Role | HEX | RGB | Použití |
|---|---|---|---|
| Primary / antracit | `#1B242A` | 27, 36, 42 | hlavní text, tmavé sekce, základ loga |
| Secondary / břidlicová | `#5C7078` | 92, 112, 120 | podpůrný text, metadata |
| Accent / tyrkysová | `#2CCFC8` | 44, 207, 200 | tlačítka, ikony, aktivní stavy, zvýraznění |
| Background / ledová | `#F3FAFA` | 243, 250, 250 | světlé pozadí |
| Surface / bílá | `#FFFFFF` | 255, 255, 255 | karty, formuláře |

**Doplňkové odstíny**

| Token | HEX | Použití |
|---|---|---|
| Accent 50 / 100 / 200 | `#EEFBFB` / `#D5F5F4` / `#B5EEEC` | jemné plochy, štítky, dekorace |
| Accent 300 / 400 | `#8BE5E1` / `#61DBD6` | grafy, akcenty na tmavém |
| Accent hover / active | `#27B6B0` / `#219B96` | najetí a stisk hlavního tlačítka |
| Accent text / text strong | `#1B7E7A` / `#156360` | odkazy na světlém, jejich hover |
| Border / border strong | `#DDE5E5` / `#D0D8D9` | rámečky, výraznější oddělení |
| Primary soft / elevated | `#2D363B` / `#3B4348` | další tmavé plochy |

**Tmavý režim webu**

| Role | HEX |
|---|---|
| Pozadí | `#10181C` |
| Plocha | `#1B242A` |
| Rámeček / výraznější | `#34454A` / `#52646B` |
| Text / podpůrný text | `#F3FAFA` / `#B7C5C9` |
| Textový akcent / hover | `#61DBD6` / `#8BE5E1` |
| Accent 50 / 100 / 200 | `#163535` / `#1D4645` / `#2A6663` |

Tmavý režim není prostá inverze světlého.

**Pravidla**

- Ve světlých materiálech berte jako vodítko 65–75 % světlých ploch, 15–25 % antracitu a 5–10 % tyrkysové.
- Dekorativní přechod mimo logo: `linear-gradient(135deg, #2CCFC8 0%, #1B9E99 100%)`.
- Stavové barvy (zelená, oranžová, červená, modrá) používejte jen pro význam: úspěch, varování, chyba, informace. Nejsou to barvy značky a tyrkysová neznamená automaticky „úspěch“. Chyba formuláře na webu je `#B42318`.

**Kontrast** (běžný text potřebuje alespoň 4,5 : 1)

| Text na podkladu | Poměr | |
|---|---|---|
| `#1B242A` na `#FFFFFF` / `#F3FAFA` | 15,76 / 14,91 | v pořádku |
| `#5C7078` na `#FFFFFF` / `#F3FAFA` | 5,19 / 4,91 | v pořádku |
| `#1B7E7A` na `#FFFFFF` / `#F3FAFA` | 4,87 / 4,61 | v pořádku |
| `#2CCFC8` na `#1B242A` | 8,16 | v pořádku |
| `#B7C5C9` / `#61DBD6` na `#10181C` | 10,13 / 10,78 | v pořádku |
| `#2CCFC8` na `#FFFFFF` | **1,93** | **nepoužívat na text** |

## A3. Logo

| Soubor | Použití |
|---|---|
| `images/lura-it-logo.svg` | světlý podklad: základ `#1B242A`, akcent `#2CCFC8` |
| `images/lura-it-logo-white.svg` | tmavý podklad: základ `#F3FAFA` / `#FFFFFF`, akcent `#2CCFC8`, drobný text `#D5E1E3` |
| `doc/logo-final.svg`, `doc/logo-final_white.svg` | referenční podklady |
| `doc/favicon.svg`, `favicon.ico` | monogram LR |

- Jednobarevně jen `#1B242A` nebo `#FFFFFF`.
- Bez stínů, záře, 3D a přechodů. Nenatahovat, neotáčet, neměnit proporce.
- Volný prostor kolem loga je nejméně čtvrtina šířky značky.
- Ve velmi malé velikosti použijte jen monogram LR.
- Ikony aplikací: monogram na průhledném nebo `#1B242A` pozadí. Velikosti: favicon 16/32/48, Apple 180, PWA 192 a 512 px.

## A4. Písmo

- **Nadpisy:** Manrope 700–800, řádkování 1,05–1,12.
- **Text a ovládání:** Inter 400–700, základ 16 px, řádkování 1,65.
- **Náhradní:** `system-ui, -apple-system, "Segoe UI", sans-serif`.
- Drobný text nejméně kolem 14 px. Tenké řezy nepoužívat.

## A5. Tvary, plochy a pohyb

- Základní rozestup je 8 px: 8, 16, 24, 32, 48, 64, 96.
- Zaoblení: tlačítka a pole 10 px, karty 16 px, plně kulaté jen štítky a filtry.
- Rámeček 1 px, stín `0 12px 32px rgba(27,36,42,.08)`, při najetí `0 16px 40px rgba(27,36,42,.12)`.
- Klikací prvky mají mít nejméně 44 × 44 px.
- Focus: `0 0 0 3px rgba(44,207,200,.2)` a tyrkysový rámeček.
- Druhé tlačítko: průhledné nebo bílé, text `#1B242A`, rámeček `#D0D8D9`, hover `#EEFBFB`. Na tmavém podkladu má hlavní tlačítko hover `#61DBD6`.
- Animace ovládání 150–250 ms, odkrývání obsahu 300–650 ms. Vždy respektujte `prefers-reduced-motion`.

## A6. Obrázky, ikony a grafika

- **Ano:** skutečné záběry našich aplikací, zařízení a kódu, čisté pracovní prostředí, neutrální až chladné barvy. Tenké tyrkysové linky, tečkové mřížky, síťové motivy.
- **Ne:** podání rukou z fotobanky, „hackerský“ neon, duhové přechody, fialové akcenty, výrazný glassmorphismus, rušné pozadí pod textem.
- Ikony jsou linkové, tloušťka 1,75–2 px, vždy z jedné rodiny. Nemíchat s emoji, 3D ani plnými ikonami.
- Na záběrech aplikací nesmí být skutečné osobní ani zákaznické údaje.

## A7. Tisk, e-mail a sociální sítě

**Vizitky:** 90 × 50 mm, spadávka 3 mm, bezpečný okraj nejméně 4 mm, 300 DPI, logo vektorově. Přední strana `#1B242A` se světlým logem, zadní bílá nebo `#F3FAFA`. Celá vizitka nikdy tyrkysová. Barvy pro tisk převádějte podle ICC profilu tiskárny a nechte si udělat nátisk.

**E-mailový podpis** (`signature.html`): šířka 560–600 px, tabulky a inline styly, bez webových písem, animací a pozadí. Logo 120–150 px, kvůli Outlooku raději PNG. Text `#1B242A`, doplňky `#5C7078`, oddělovač `#2CCFC8`.

**Sociální sítě:** čtverec 1080 × 1080, na výšku 1080 × 1350, odkaz 1200 × 628, story 1080 × 1920. Jedno sdělení, krátký nadpis, jeden tyrkysový bod pozornosti, logo dál od okraje.

**Hodnoty pro jiné nástroje:** `doc/lura-brand-tokens.json` a `doc/lura-brand-tokens.css`. Obsahují světlou paletu. Web je nenačítá, má vlastní proměnné ve `style.css`.

---

# Část B: Web lura-it.eu

## B1. Jak web funguje a jak se nasazuje

Statický web: HTML, jeden CSS soubor a čistý JavaScript. Žádný framework ani kompilace.

| Soubor | K čemu je |
|---|---|
| `index.html` | hlavní stránka, výchozí české texty, metadata |
| `style.css` | celý vzhled, proměnné, oba režimy, responzivita |
| `script.js` | překlady CZ/EN a veškeré chování |
| `ochrana-soukromi.html`, `privacy.html` | soukromí a cookies, česky a anglicky |
| `etiketovacka.html` | jen přesměruje na etiketovacka.cz, vedou sem starší videa a příspěvky |
| `signature.html` | e-mailový podpis, neindexuje se |
| `images/` | loga, sociální náhled, `projects/` realizace, `uvf/` záběry pro „Váš hlas“, `etiketovacka/` záběry Etiketovačky |
| `sitemap.xml`, `robots.txt`, `CNAME` | vyhledávače a doména |
| `build-site.mjs`, `worker/`, `.openai/` | příprava `dist/` pro druhý hosting (ChatGPT Sites) |

- **Nasazení:** GitHub Pages zveřejňují přímo kořen větve `main`. Co se odešle do `main`, je na webu veřejně dostupné. `dist/` se pro lura-it.eu nepoužívá.
- **`dist/` nikdy neupravujte ručně**, `npm run build` ho celý smaže a vytvoří znovu.
- **Po změně `style.css` nebo `script.js`** zvyšte číslo `?v=` ve všech třech stránkách (`index.html`, `ochrana-soukromi.html`, `privacy.html`), jinak návštěvníkům zůstane stará verze.
- Automatické testy projekt nemá.

## B2. Stavba hlavní stránky

| Sekce | Kotva | Obsah |
|---|---|---|
| Hero | `#top` | hlavní sdělení, tlačítko na kontakt, animovaná ilustrace, pás technologií |
| 01 Přístup | – | krátký úvod |
| 02 Služby | `#sluzby` | čtyři karty: weby a aplikace, mobilní aplikace, hardware, cloud a integrace |
| 03 Váš hlas | `#vas-hlas` | příběh připomínky, ukázka na vyzkoušení, tři výhody |
| Etiketovačka | `#etiketovacka` | náš program, odkaz na samostatný web etiketovacka.cz |
| 04 Realizace | `#prace` | 9 projektů s filtry |
| 05 Spolupráce | `#postup` | tři kroky, tmavá sekce |
| Kontakt | `#kontakt` | dvě kontaktní osoby a formulář |

**Menu:** Služby, Váš hlas, Projekty, Postup, Kontakt. Je na počítači i v mobilu a zvlášť na obou stránkách o soukromí. Při změně kotvy upravte všechna místa.

### Váš hlas

Ukazuje nástroj pro připomínky, který dáváme zákazníkům do aplikací.

- **Příběh** (`data-voice-story`): pět kroků a telefon. Přepíná se sám po 4,5 s, kliknutím se zastaví. Při omezeném pohybu se sám nespouští.
- **Ukázka** (`data-voice-play`): smyšlená aplikace, ve které si návštěvník řekne o změnu a schválí ji. Běží jen v prohlížeči a **nic neodesílá**. Vlastní nápad lze přenést do kontaktního formuláře.
- Firmy a částky v ukázce jsou smyšlené. Záběry v telefonu jsou česky i v anglické verzi.
- Ukázková aplikace má schválně vlastní barvy (modrou), aby bylo vidět, že je to aplikace zákazníka, ne náš web.

### Etiketovačka

- Program má vlastní web [etiketovacka.cz](https://etiketovacka.cz/) ve vlastním repozitáři. Tady je jen upoutávka.
- Zaváděcí cena je v `index.html` i dvakrát ve `script.js` (`etik.price`). Musí být stejná jako na etiketovacka.cz.

### Realizace

- Kategorie určuje `data-category`: `system`, `mobile`, `hardware`, `tool`. Projekt jich může mít víc.
- Teď: Vše 9, Systémy 5, Mobilní 1, Hardware 4, Nástroje 2.
- Rozložení počítá JavaScript po změně filtru, jazyka, velikosti okna a načtení obrázků.
- LuRaReport je označený jako připravovaný. Neuvádějte ho jako hotový.

## B3. Chování

- **Režim:** první návštěva je vždy tmavá, bez ohledu na nastavení systému. Volba se ukládá jako `lura-theme`.
- **Jazyk:** výchozí je čeština. EN se přepíná na místě, nemá vlastní adresu a volba se nepamatuje.
- **Překlady:** `data-i18n`, `data-i18n-html`, `data-i18n-placeholder`. Texty jsou v `translations.cs` a `translations.en`, pozdější bloky `Object.assign` přepisují starší hodnoty. Platí tedy **poslední** výskyt klíče.
- **Formulář:** po kontrole otevře e-mailový program návštěvníka (`mailto:`). Na server nic neposílá, proto netvrďte, že zpráva byla odeslána.
- **Cookies:** lišta a dialog, volba v `lura-cookie-consent-v1`, napojení na Cloudflare Zaraz. Analytika až po souhlasu. Při změně sbíraných údajů upravte i obě stránky o soukromí.
- **Velikosti:** do 980 px méně sloupců a hero pod sebou, do 760 px mobilní menu a vše v jednom sloupci. Nejmenší podporovaná šířka je 320 px, obsah má nejvýš 1240 px.
- **Háčky pro JavaScript:** nepřejmenovávejte atributy `data-*`, `.filter-button`, `.reveal`, `.is-visible` a `.is-hidden` bez úpravy `script.js`.

## B4. Sdílení a vyhledávače

- Titulek, popis, Open Graph a JSON-LD jsou v hlavičce `index.html`.
- Náhled při sdílení je `images/og.png` (1200 × 630). Zdroj `og-brand.svg` se do PNG nepřevádí sám.
- Po větší změně obsahu upravte datum v `sitemap.xml`.

## B5. Co o webu víme a zatím nevyřešili

- Tlačítko „Popsat projekt“ v hlavičce se na užších tabletech láme na dva řádky.
- Menu nezvýrazňuje sekci, ve které návštěvník právě je. Styl `.is-active` je připravený, chování chybí.
- Předmět a text připraveného e-mailu jsou česky i v anglické verzi.
- `images/og-brand.svg` má starší slogan.
- `style.css` používá v ilustraci neexistující proměnnou `--lura-accent-700`, správně má být `--lura-accent-active`.
- E-mailový podpis používá SVG logo, které Outlook nemusí zobrazit.
- Chybí vlastní stránka 404. Starší obrázky realizací nejsou ve WebP.

## B6. Kontrola před nasazením

- [ ] počítač, tablet a mobil včetně šířky 320 px, nic nepřetéká do stran
- [ ] světlý i tmavý režim
- [ ] čeština i angličtina, včetně přepnutí tam a zpět
- [ ] menu, filtry, příběh a ukázka, formulář, cookies
- [ ] ovládání klávesnicí a omezený pohyb
- [ ] zvýšené číslo `?v=` a datum v `sitemap.xml`
- [ ] v commitu není nic, co nemá být veřejné
- [ ] manuál odpovídá nové podobě webu
