(() => {
  'use strict';

  const translations = {
    cs: {
      'nav.services':'Služby','nav.work':'Projekty','nav.process':'Postup','nav.contact':'Kontakt','nav.cta':'Popsat projekt <span aria-hidden="true">↗</span>',
      'hero.eyebrow':'LuRa IT Develop · od roku 2004','hero.title':'Software, který <strong>rozumí provozu.</strong>','hero.intro':'Od jednoduchého webu a aplikace pro živnostníka po propojený systém pro větší firmu. Řekněte, co řešíte — na všem se domluvíme.','hero.primary':'Probrat váš projekt <span aria-hidden="true">→</span>','hero.secondary':'Prohlédnout realizace <span aria-hidden="true">↓</span>','hero.visualLabel':'C# / .NET · živý systém',
      'index.approach':'Přístup','intro.title':'Od jednoduchého webu po provozní systém. Hledáme cestu, která vám usnadní práci.','intro.text':'Pomáháme živnostníkům, malým firmám i větším provozům. Může jít o web na zakázku, jednoduchou aplikaci nebo komplexní systém — důležité je, aby řešení dávalo smysl právě vám.',
      'index.services':'Služby','services.eyebrow':'Co dodáváme','services.title':'Řešení, které sedne vašemu podnikání.','service.systems.title':'Weby a aplikace na míru','service.systems.text':'Prezentační web, jednoduchá aplikace, zákaznický portál i firemní systém. Začneme rozsahem, který vašemu podnikání opravdu sedí.','service.mobile.title':'Mobilní provoz','service.mobile.text':'Rychlé aplikace pro terén a sklad, které počítají s dotykem, výpadky signálu a potřebou fungovat hned.','service.hardware.title':'Hardware integrace','service.hardware.text':'Váhy, tiskárny, čtečky, terminály i průmyslová zařízení. Data putují tam, kam mají — bez ručního přepisu.','service.cloud.title':'Cloud &amp; integrace','service.cloud.text':'API, synchronizace a bezpečný pohyb dat mezi webem, mobilem, desktopem a službami třetích stran.',
      'index.work':'Realizace','work.eyebrow':'Vybrané projekty','work.title':'Kód, který má dopad na každý pracovní den.','filter.all':'Vše','filter.system':'Systémy','filter.mobile':'Mobilní','filter.hardware':'Hardware','filter.tool':'Nástroje','filter.status':'Zobrazeno projektů: {count}','project.threes':'Webový informační systém pro firmy, kterým už Excel nestačí — procesy, projekty a dokumentace na jednom místě.','project.visit':'Navštívit projekt','project.reservation.title':'Rezervační systém Academy TT','project.reservation':'Online rezervační systém pro Table Tennis Academy Znojmo. Umožňuje rezervaci stolů i tréninků s trenérem.','project.mvykup.title':'Mobilní výkup','project.mvykup':'Příjem v terénu, Bluetooth tisk, offline režim a okamžitá synchronizace dat.','project.expedition.title':'Expediční terminál','project.expedition':'Robustní dotykové pracoviště propojené s váhou, tiskárnou štítků a centrální databází.','project.erp.title':'Informační systémy na míru','project.erp':'Od nákupu a skladu po fakturaci, statistiky a napojení na partnerské služby. Jeden spolehlivý základ pro růst firmy.','project.viewGithub':'Zobrazit na GitHubu','project.deepseekCredit':'Windows aplikace pro tray monitoring zůstatku DeepSeek API: výstrahy, predikce spotřeby, dashboard a integrace do Home Assistanta.','project.luraReport':'Připravovaný .NET nástroj pro definici, validaci, náhled, export a tisk štítků i dokumentů z JSON šablon a JSON dat.','project.comingSoon':'Připravuje se k veřejnému vydání','project.intake.title':'Příjmový terminál','project.intake':'Velké a přehledné ovládání pro provoz s propojením na databázi i váhu.','project.wildlife.title':'Informační systém pro výkup zvěře','project.wildlife':'Moderní Blazor aplikace pro nákup, prodej, sklad a veterinární agendu. Zajišťuje dohledatelnost, detailní logování a tisk dokumentů v jednom provozním systému.',
      'index.process':'Spolupráce','process.eyebrow':'Jak postupujeme','process.title':'Od reality k řešení, které vydrží.','process.intro':'Dobrá aplikace nezačíná seznamem technologií. Začíná tím, co dnes lidem brání v práci.','process.discover.title':'Poznáme provoz','process.discover':'Pojmenujeme cíle, data, zařízení a místa, kde vznikají zdržení nebo chyby.','process.design.title':'Navrhneme cestu','process.design':'Rozhraní, procesy a technický základ, který má smysl pro lidi i budoucí rozvoj.','process.deliver.title':'Dodáme a rozvíjíme','process.deliver':'Vyvíjíme po částech, ověřujeme v praxi a zůstáváme partnerem i po nasazení.',
      'contact.eyebrow':'První krok je jednoduchý','contact.title':'Máte nápad, nebo konkrétní problém? Ozvěte se.','contact.intro':'Ať potřebujete jednoduchý web, aplikaci na míru nebo větší systém, stačí pár vět. Společně najdeme rozumné řešení.','form.name':'Jméno a firma','form.email':'E-mail','form.message':'S čím potřebujete pomoci?','form.placeholder':'Například: potřebuji nový web nebo jednoduchou aplikaci pro své podnikání.','form.submit':'Otevřít e-mail <span aria-hidden="true">→</span>','form.note':'Po odeslání se otevře váš e-mailový program s připravenou zprávou.','footer.copy':'© 2026 LuRa IT Develop. Software pro skutečný provoz.','footer.privacy':'Ochrana soukromí','footer.cookies':'Nastavení cookies','cookie.title':'Používáme cookies','cookie.text':'Nezbytné technologie zajišťují správné fungování webu. Analytické cookies Google Analytics použijeme pouze s vaším souhlasem.','cookie.more':'Více informací','cookie.reject':'Odmítnout vše','cookie.settings':'Nastavení','cookie.accept':'Povolit analytiku','cookie.settings.title':'Nastavení cookies','cookie.necessary':'Nezbytné technologie','cookie.necessary.text':'Potřebné pro fungování webu a zapamatování vašeho nastavení.','cookie.analytics':'Analytické cookies','cookie.analytics.text':'Pomáhají nám pochopit návštěvnost webu prostřednictvím Google Analytics.','cookie.save':'Uložit volbu','cookie.cancel':'Zrušit','form.error':'Doplňte prosím jméno, platný e-mail a zprávu.'
    },
    en: {
      'nav.services':'Services','nav.work':'Projects','nav.process':'Process','nav.contact':'Contact','nav.cta':'Describe your project <span aria-hidden="true">↗</span>',
      'hero.eyebrow':'LuRa IT Develop · since 2004','hero.title':'Software that <strong>understands operations.</strong>','hero.intro':'From a simple website or app for a sole trader to a connected system for a larger company. Tell us what you need — everything is open for discussion.','hero.primary':'Discuss your project <span aria-hidden="true">→</span>','hero.secondary':'See selected work <span aria-hidden="true">↓</span>','hero.visualLabel':'C# / .NET · live system',
      'index.approach':'Approach','intro.title':'From a simple website to an operational system. We find the path that makes your work easier.','intro.text':'We help sole traders, small businesses and larger operations. It can be a bespoke website, a simple app or a complex system — what matters is that the solution fits you.',
      'index.services':'Services','services.eyebrow':'What we deliver','services.title':'A solution that fits your business.','service.systems.title':'Custom websites and apps','service.systems.text':'A presentation website, simple app, customer portal or business system. We start with the scope that genuinely fits your business.','service.mobile.title':'Mobile operations','service.mobile.text':'Fast field and warehouse apps that account for touch controls, lost signal and the need to work immediately.','service.hardware.title':'Hardware integration','service.hardware.text':'Scales, printers, scanners, terminals and industrial devices. Data goes where it belongs — without manual transcription.','service.cloud.title':'Cloud &amp; integration','service.cloud.text':'APIs, synchronization and secure data movement between web, mobile, desktop and third-party services.',
      'index.work':'Selected work','work.eyebrow':'Selected projects','work.title':'Code that improves every working day.','filter.all':'All','filter.system':'Systems','filter.mobile':'Mobile','filter.hardware':'Hardware','filter.tool':'Tools','filter.status':'Showing {count} projects','project.threes':'A business web system for companies that have outgrown Excel — processes, projects and documentation in one place.','project.visit':'Visit project','project.reservation.title':'Academy TT booking system','project.reservation':'An online booking system for Table Tennis Academy Znojmo. It lets players reserve tables or training sessions with a coach.','project.mvykup.title':'Mobile purchasing','project.mvykup':'Field intake, Bluetooth printing, offline mode and immediate data synchronization.','project.expedition.title':'Dispatch terminal','project.expedition':'A robust touchscreen workplace connected to a scale, label printer and central database.','project.erp.title':'Custom information systems','project.erp':'From purchasing and warehousing to invoicing, statistics and partner-service integrations. A reliable foundation for growth.','project.viewGithub':'View on GitHub','project.deepseekCredit':'A Windows tray app for monitoring DeepSeek API credit: alerts, usage prediction, dashboard and Home Assistant integration.','project.luraReport':'An upcoming .NET tool for defining, validating, previewing, exporting and printing labels and documents from JSON templates and JSON data.','project.comingSoon':'Preparing for public release','project.intake.title':'Receiving terminal','project.intake':'Large, clear controls for operations with a connection to the database and scale.','project.wildlife.title':'Wildlife purchasing information system','project.wildlife':'A modern Blazor application covering purchasing, sales, stock and veterinary records. It provides traceability, detailed logging and document printing in one operational system.',
      'index.process':'Working together','process.eyebrow':'How we work','process.title':'From reality to a solution that lasts.','process.intro':'A good application does not start with a list of technologies. It starts with what is getting in people’s way today.','process.discover.title':'Understand the operation','process.discover':'We identify goals, data, devices and the places where delays or errors happen.','process.design.title':'Design the path','process.design':'An interface, workflows and a technical foundation that make sense for people and future growth.','process.deliver.title':'Deliver and evolve','process.deliver':'We develop in increments, validate in practice and remain a partner after go-live.',
      'contact.eyebrow':'The first step is simple','contact.title':'Have an idea or a specific problem? Get in touch.','contact.intro':'Whether you need a simple website, custom app or a larger system, a few sentences are enough. Together, we will find a sensible solution.','form.name':'Name and company','form.email':'Email','form.message':'What do you need help with?','form.placeholder':'For example: I need a new website or a simple app for my business.','form.submit':'Open email <span aria-hidden="true">→</span>','form.note':'Submitting opens your email app with a prepared message.','footer.copy':'© 2026 LuRa IT Develop. Software for real operations.','footer.privacy':'Privacy and cookies','footer.cookies':'Cookie settings','cookie.title':'We use cookies','cookie.text':'Necessary technologies keep the website working. We use Google Analytics cookies only with your consent.','cookie.more':'More information','cookie.reject':'Reject all','cookie.settings':'Settings','cookie.accept':'Allow analytics','cookie.settings.title':'Cookie settings','cookie.necessary':'Necessary technologies','cookie.necessary.text':'Required for the website to work and to remember your preferences.','cookie.analytics':'Analytics cookies','cookie.analytics.text':'Help us understand website traffic through Google Analytics.','cookie.save':'Save choice','cookie.cancel':'Cancel','form.error':'Please add your name, a valid email and a message.'
    }
  };

  Object.assign(translations.cs, {
    'hero.title':'Weby a software, <strong>který roste s vámi.</strong>',
    'hero.intro':'Od prvního webu pro živnostníka po aplikaci pro tým nebo větší systém. Začneme rozsahem, který dává smysl právě vám.',
    'intro.title':'Od prvního webu po systém, který roste s vámi. Hledáme cestu, která vám usnadní práci.',
    'intro.text':'Pomáháme živnostníkům, malým firmám i týmům, které chtějí pracovat chytřeji. Může jít o web, malou aplikaci, zákaznický portál nebo větší systém — důležité je začít řešením, které odpovídá vašim potřebám.',
    'service.mobile.title':'Mobilní aplikace',
    'service.mobile.text':'Aplikace pro telefon, tablet i terén — s dotykem, offline režimem a napojením na data, když je potřebujete.',
    'service.hardware.title':'Hardware a integrace',
    'service.hardware.text':'Váhy, tiskárny, čtečky, terminály i průmyslová zařízení. Integraci řešíme tehdy, když vám ušetří čas nebo chyby.',
    'service.cloud.text':'API, synchronizace a bezpečný pohyb dat mezi webem, mobilem, desktopem a službami třetích stran. Propojíme jen to, co má pro vás smysl.',
    'work.title':'Projekty od webů po vlastní nástroje.',
    'process.title':'Od nápadu k řešení, které vydrží.',
    'process.intro':'Dobrý web ani aplikace nezačíná seznamem technologií. Začíná tím, co potřebujete vyřešit.',
    'process.discover.title':'Poznáme, co potřebujete',
    'process.discover':'Pojmenujeme cíle, uživatele, obsah, data i místa, kde dnes vznikají zdržení nebo chyby.',
    'process.design.title':'Navrhneme správný rozsah',
    'process.design':'Rozhraní, funkce a technický základ, který dává smysl dnes a může růst zítra.'
  });
  Object.assign(translations.en, {
    'hero.title':'Websites and software that <strong>grow with you.</strong>',
    'hero.intro':'From a first website for a sole trader to an app for a team or a larger system. We start with the scope that makes sense for you.',
    'intro.title':'From a first website to a system that grows with you. We find the path that makes your work easier.',
    'intro.text':'We help sole traders, small businesses and teams that want to work smarter. It might be a website, a small app, a customer portal or a larger system — what matters is starting with the solution that fits your needs.',
    'service.mobile.title':'Mobile apps',
    'service.mobile.text':'Apps for phones, tablets and the field — with touch controls, offline support and data connections when you need them.',
    'service.hardware.title':'Hardware and integration',
    'service.hardware.text':'Scales, printers, scanners, terminals and industrial devices. We add integration when it saves you time or prevents errors.',
    'service.cloud.text':'APIs, synchronization and secure data movement between web, mobile, desktop and third-party services. We connect only what makes sense for you.',
    'work.title':'Projects from websites to custom tools.',
    'process.title':'From an idea to a solution that lasts.',
    'process.intro':'A good website or app does not start with a list of technologies. It starts with what you need to solve.',
    'process.discover.title':'Understand what you need',
    'process.discover':'We identify goals, users, content, data and the places where delays or errors happen today.',
    'process.design.title':'Choose the right scope',
    'process.design':'An interface, features and technical foundation that make sense today and can grow tomorrow.'
  });

  Object.assign(translations.cs, {
    'nav.voice':'Váš hlas',
    'index.voice':'Váš hlas',
    'voice.eyebrow':'Na vývoji se podílíte',
    'voice.title':'Vývoj, do kterého můžete mluvit.',
    'voice.lead':'V aplikaci od nás máte tlačítko. Kdokoli z vašich lidí jím ukáže, co má být jinak, a pak sleduje, jak se to mění. Bez dlouhých e-mailů a čekání na schůzku.',
    'voice.step1.title':'Někoho z vašich lidí něco zdržuje',
    'voice.step1.text':'Skladník má rukavice a do malého tlačítka se netrefí. Ví to jen on, protože s aplikací pracuje celý den.',
    'voice.step2.title':'Ukáže na to a napíše větu',
    'voice.step2.text':'Snímek obrazovky i označené místo se přiloží samy. Nikdo nemusí nic složitě popisovat.',
    'voice.step3.title':'Vidí, že se to řeší',
    'voice.step3.text':'Žádné ticho. Každý podnět má svůj stav a naše odpovědi jsou hned u něj.',
    'voice.step4.title':'Vyzkouší to a rozhodne',
    'voice.step4.text':'Funguje, nebo nefunguje. Hotovo je teprve ve chvíli, kdy to potvrdí ten, kdo si o změnu řekl.',
    'voice.step5.title':'A aplikace je zase o kus víc vaše',
    'voice.step5.text':'Velké tlačítko, na které se trefí i v rukavicích. Z jedné věty od člověka ze skladu.',
    'voice.say1':'„V rukavicích se do něj netrefím.“',
    'voice.say5':'„Teď už jo.“',
    'voice.try.before':'Teď vy. Ukažte,',
    'voice.try.mark':'co změnit.',
    'voice.try.label':'váš nápad',
    'voice.try.lead':'Klepněte v ukázce na cokoli, co byste udělali jinak, a sledujte, co se stane.',
    'voice.app.name':'Ukázková aplikace',
    'voice.app.title':'Objednávky',
    'voice.app.renamed':'Zakázky',
    'voice.app.kpi':'Fakturováno tento měsíc',
    'voice.app.compare':'o 12 % víc než minulý měsíc',
    'voice.app.due':'termín 8. 1.',
    'voice.app.late':'po termínu 3 dny',
    'voice.app.new':'nová, dnes',
    'voice.app.invoice':'Vystavit fakturu',
    'voice.pop.title':'Co má být jinak?',
    'voice.pop.close':'Zavřít',
    'voice.pop.own':'Nebo to napište po svém',
    'voice.pop.send':'Odeslat',
    'voice.wish.name':'Říkáme tomu Zakázky, ne Objednávky.',
    'voice.wish.compare':'Chci vidět srovnání s minulým měsícem.',
    'voice.wish.late':'Co je po termínu, ať svítí červeně.',
    'voice.wish.sort':'Nové zakázky chci mít nahoře.',
    'voice.wish.big':'Tlačítko prosím větší. Na tabletu se netrefím.',
    'voice.wish.top':'Dejte ho nahoru, ať ho nehledám.',
    'voice.list.title':'Vaše připomínky',
    'voice.list.hint':'Zatím prázdno. Klepněte třeba na to malé tlačítko pod seznamem.',
    'voice.status.new':'Nové',
    'voice.status.progress':'Řeší se',
    'voice.status.deployed':'Nasazeno, vyzkoušejte',
    'voice.status.verified':'Ověřeno vámi',
    'voice.status.returned':'Vráceno k přepracování',
    'voice.status.ours':'Tohle už je na nás',
    'voice.works':'Funguje',
    'voice.fails':'Nefunguje',
    'voice.transfer':'Přenést do zprávy pro nás',
    'voice.prefill':'Na webu mě u ukázkové aplikace napadlo: ',
    'voice.out.start':'Stejné tlačítko dostanete do své aplikace. Vy i vaši kolegové.',
    'voice.out.first':'Právě jste rozhodli o první změně. Ve skutečné aplikaci mezi „Řeší se“ a „Nasazeno“ ještě chvíli programujeme.',
    'voice.out.more':'A takhle to jde dál. Co byste změnili ve své aplikaci?',
    'voice.cta':'Probrat váš projekt',
    'voice.fact1.title':'Slovo má celý tým',
    'voice.fact1.text':'Nejlepší postřehy mají lidé, kteří s aplikací pracují každý den. Tlačítko může mít každý z nich.',
    'voice.fact2.title':'Nejen chyby, i nápady',
    'voice.fact2.text':'Stejnou cestou pošlete, co by měla aplikace umět dál. U každého nápadu vidíte, co se s ním děje.',
    'voice.fact3.title':'Citlivé údaje se zakryjí',
    'voice.fact3.text':'Hesla a údaje, na kterých se domluvíme, se na snímku zakryjí ještě ve vašem prohlížeči.'
  });
  Object.assign(translations.en, {
    'nav.voice':'Your voice',
    'index.voice':'Your voice',
    'voice.eyebrow':'You take part in development',
    'voice.title':'Development you have a say in.',
    'voice.lead':'Your app from us comes with a button. Anyone on your team can point at what should be different and then watch it change. No long emails, no waiting for a meeting.',
    'voice.step1.title':'Something slows one of your people down',
    'voice.step1.text':'A warehouse worker wears gloves and keeps missing the small button. Only the person using the app all day would know.',
    'voice.step2.title':'They point at it and write one sentence',
    'voice.step2.text':'The screenshot and the marked spot are attached automatically. Nobody has to write a long description.',
    'voice.step3.title':'They can see it is being worked on',
    'voice.step3.text':'No silence. Every request has a status, with our replies right next to it.',
    'voice.step4.title':'They try it and decide',
    'voice.step4.text':'It works, or it does not. The change is done only when the person who asked for it says so.',
    'voice.step5.title':'And the app is a little more yours',
    'voice.step5.text':'A big button you can hit even with gloves on. All from one sentence written in the warehouse.',
    'voice.say1':'“I can’t hit it with gloves on.”',
    'voice.say5':'“Now I can.”',
    'voice.try.before':'Your turn. Point at',
    'voice.try.mark':'what to change.',
    'voice.try.label':'your idea',
    'voice.try.lead':'Tap anything in the sample app that you would do differently and see what happens.',
    'voice.app.name':'Sample app',
    'voice.app.title':'Orders',
    'voice.app.renamed':'Jobs',
    'voice.app.kpi':'Invoiced this month',
    'voice.app.compare':'12% more than last month',
    'voice.app.due':'due 8 Jan',
    'voice.app.late':'3 days overdue',
    'voice.app.new':'new, today',
    'voice.app.invoice':'Issue invoice',
    'voice.pop.title':'What should be different?',
    'voice.pop.close':'Close',
    'voice.pop.own':'Or put it in your own words',
    'voice.pop.send':'Send',
    'voice.wish.name':'We call them Jobs, not Orders.',
    'voice.wish.compare':'I want to see a comparison with last month.',
    'voice.wish.late':'Show anything overdue in red.',
    'voice.wish.sort':'I want new ones at the top.',
    'voice.wish.big':'Please make the button bigger. I keep missing it on a tablet.',
    'voice.wish.top':'Move it to the top so I can find it.',
    'voice.list.title':'Your requests',
    'voice.list.hint':'Nothing yet. Try the small button below the list.',
    'voice.status.new':'New',
    'voice.status.progress':'In progress',
    'voice.status.deployed':'Deployed, try it',
    'voice.status.verified':'Verified by you',
    'voice.status.returned':'Sent back for rework',
    'voice.status.ours':'This one is for us',
    'voice.works':'Works',
    'voice.fails':'Does not work',
    'voice.transfer':'Add to a message for us',
    'voice.prefill':'An idea I had while trying the sample app on your website: ',
    'voice.out.start':'You get the same button in your own app. So does your team.',
    'voice.out.first':'You have just decided on your first change. In a real app, we spend some time coding between “In progress” and “Deployed”.',
    'voice.out.more':'And so it goes on. What would you change in your own app?',
    'voice.cta':'Discuss your project',
    'voice.fact1.title':'The whole team has a say',
    'voice.fact1.text':'The best insights come from people who use the app every day. Each of them can have the button.',
    'voice.fact2.title':'Not just bugs, ideas too',
    'voice.fact2.text':'Use the same button to suggest what the app should do next. You can see what is happening with every idea.',
    'voice.fact3.title':'Sensitive data is masked',
    'voice.fact3.text':'Passwords and any data we agree on are masked in the screenshot before it leaves your browser.'
  });

  Object.assign(translations.cs, {
    'etik.name':'Náš program · LuRa Etiketovačka',
    'etik.title':'Zvážit. Klepnout. Nalepit.',
    'etik.lead':'Tisk etiket pro výrobu, balírnu i prodejnu. Etiketu připravíte v kanceláři, obsluha ji vytiskne jedním dotykem.',
    'etik.point1':'Vážené i kusové zboží, EAN, GS1-128 a QR',
    'etik.point2':'Tiskne i bez sítě, etikety přenesete na USB',
    'etik.point3':'Licence je trvalá a rok aktualizací je v ceně',
    'etik.price':'Zaváděcí cena 9 999 Kč za licenci s jedním terminálem',
    'etik.primary':'Přejít na etiketovacka.cz',
    'etik.secondary':'Video, 42 sekund'
  });
  Object.assign(translations.en, {
    'etik.name':'Our product · LuRa Etiketovačka',
    'etik.title':'Weigh. Tap. Stick.',
    'etik.lead':'Label printing for production, packing rooms and shops. Prepare the label in the office, print it on the floor with one tap.',
    'etik.point1':'Weighed and piece goods, EAN, GS1-128 and QR',
    'etik.point2':'Prints without a network, labels travel on a USB drive',
    'etik.point3':'Perpetual licence with one year of updates included',
    'etik.price':'Introductory price CZK 9,999 for a licence with one terminal',
    'etik.primary':'Go to etiketovacka.cz (in Czech)',
    'etik.secondary':'Watch the video, 42 seconds'
  });

  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeIcon = document.querySelector('[data-theme-icon]');
  const themeCopy = {
    cs: { dark: 'Zapnout tmavý režim', light: 'Zapnout světlý režim' },
    en: { dark: 'Enable dark mode', light: 'Enable light mode' }
  };
  const updateThemeToggle = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    const language = document.documentElement.lang === 'en' ? 'en' : 'cs';
    const label = themeCopy[language][dark ? 'light' : 'dark'];
    themeToggle?.setAttribute('aria-label', label);
    themeToggle?.setAttribute('title', label);
    themeToggle?.setAttribute('aria-pressed', String(dark));
    if (themeIcon) themeIcon.textContent = dark ? '☀' : '☾';
  };
  const applyTheme = theme => {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#10181C' : '#1B242A');
    updateThemeToggle();
  };
  const storedTheme = (() => { try { return localStorage.getItem('lura-theme'); } catch { return null; } })();
  applyTheme(storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : (document.documentElement.dataset.theme || 'dark'));
  themeToggle?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    try { localStorage.setItem('lura-theme', nextTheme); } catch { /* private browsing */ }
  });

  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  const closeMenu = () => { menuToggle?.classList.remove('is-open'); menuToggle?.setAttribute('aria-expanded','false'); mobileNav?.classList.remove('is-open'); menuToggle?.focus(); };
  menuToggle?.addEventListener('click', () => { const isOpen = mobileNav.classList.toggle('is-open'); menuToggle.classList.toggle('is-open', isOpen); menuToggle.setAttribute('aria-expanded', String(isOpen)); if (isOpen) mobileNav.querySelector('a')?.focus(); });
  mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && mobileNav?.classList.contains('is-open')) closeMenu(); });

  const updateHeader = () => { header.classList.toggle('is-scrolled', window.scrollY > 24); document.querySelector('[data-back-to-top]')?.classList.toggle('is-visible', window.scrollY > 620); };
  window.addEventListener('scroll', updateHeader, { passive:true }); updateHeader();
  document.querySelector('[data-back-to-top]')?.addEventListener('click', () => window.scrollTo({top:0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}));

  function updateFilterStatus() {
    const dictionary = translations[document.documentElement.lang] || translations.cs;
    const visibleProjects = [...document.querySelectorAll('[data-category]')].filter(project => !project.classList.contains('is-hidden')).length;
    const status = dictionary['filter.status']?.replace('{count}', String(visibleProjects));
    if (status) document.querySelector('[data-filter-status]')?.replaceChildren(document.createTextNode(status));
  }

  const portfolio = document.querySelector('[data-portfolio]');
  const layoutPortfolio = () => {
    if (!portfolio) return;
    const projects = [...portfolio.querySelectorAll('.project')];
    projects.forEach(project => { project.style.gridRowEnd = ''; });
    if (window.matchMedia('(max-width: 760px)').matches) return;
    const styles = getComputedStyle(portfolio);
    if (styles.display !== 'grid') return;
    const rowHeight = parseFloat(styles.gridAutoRows);
    const rowGap = parseFloat(styles.rowGap);
    projects.filter(project => !project.classList.contains('is-hidden')).forEach(project => {
      const height = project.getBoundingClientRect().height;
      project.style.gridRowEnd = `span ${Math.ceil((height + rowGap) / (rowHeight + rowGap))}`;
    });
  };
  const queuePortfolioLayout = () => requestAnimationFrame(() => requestAnimationFrame(layoutPortfolio));
  window.addEventListener('resize', queuePortfolioLayout, { passive: true });
  portfolio?.querySelectorAll('img').forEach(image => image.addEventListener('load', queuePortfolioLayout, { once: true }));

  document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach(item => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
    document.querySelectorAll('[data-category]').forEach(project => project.classList.toggle('is-hidden', filter !== 'all' && !project.dataset.category.split(' ').includes(filter)));
    updateFilterStatus();
    queuePortfolioLayout();
  }));

  function setLanguage(language) {
    const dictionary = translations[language];
    if (!dictionary) return;
    document.documentElement.lang = language;
    updateThemeToggle();
    document.querySelectorAll('[data-i18n]').forEach(element => { const value = dictionary[element.dataset.i18n]; if (!value) return; if (element.hasAttribute('data-i18n-html')) element.innerHTML = value; else if (value.includes('&amp;') || value.includes('<span')) element.innerHTML = value; else element.textContent = value; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => { const value = dictionary[element.dataset.i18nPlaceholder]; if (value) element.placeholder = value; });
    document.querySelectorAll('[data-language]').forEach(button => { const active = button.dataset.language === language; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
    document.querySelectorAll('[data-privacy-link]').forEach(link => { link.href = language === 'en' ? 'privacy.html' : 'ochrana-soukromi.html'; });
    updateFilterStatus();
    queuePortfolioLayout();
  }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  updateFilterStatus();
  queuePortfolioLayout();

  const form = document.querySelector('[data-contact-form]');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('[data-form-status]');
    const fields = [...form.querySelectorAll('[required]')];
    const valid = fields.every(field => field.checkValidity() && field.value.trim());
    fields.forEach(field => field.setAttribute('aria-invalid', String(!field.checkValidity() || !field.value.trim())));
    if (!valid) { status.textContent = translations[document.documentElement.lang]?.['form.error'] || translations.cs['form.error']; fields.find(field => field.getAttribute('aria-invalid') === 'true')?.focus(); return; }
    status.textContent = '';
    const name = form.elements.name.value.trim(); const email = form.elements.email.value.trim(); const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Poptávka z webu — ${name}`);
    const body = encodeURIComponent(`Jméno a firma: ${name}\nE-mail: ${email}\n\n${message}`);
    window.location.href = `mailto:hanak@lura-it.eu?subject=${subject}&body=${body}`;
  });

  /* ═══════════════════════════════════════════════
     COOKIE CONSENT
     ═══════════════════════════════════════════════ */
  const cookieBanner = document.querySelector('[data-cookie-banner]');
  const cookieModal = document.querySelector('[data-cookie-modal]');
  const cookieConsentKey = 'lura-cookie-consent-v1';
  const cookieConsentVersion = '2026-09-22';
  let cookieFocusBeforeModal = null;

  const readCookieConsent = () => {
    try {
      const value = JSON.parse(localStorage.getItem(cookieConsentKey) || 'null');
      return value && value.version === cookieConsentVersion ? value : null;
    } catch { return null; }
  };

  const updateZarazConsent = analytics => {
    const zaraz = window.zaraz;
    try {
      if (typeof zaraz?.consent?.setAll === 'function') {
        zaraz.consent.setAll(Boolean(analytics));
        if (analytics && typeof zaraz.consent.sendQueuedEvents === 'function') zaraz.consent.sendQueuedEvents();
      }
    } catch { /* local fallback remains usable if Zaraz is unavailable */ }
  };

  const closeCookieBanner = () => { if (cookieBanner) cookieBanner.hidden = true; };
  const showCookieBanner = () => { if (cookieBanner) cookieBanner.hidden = false; };
  const closeCookieModal = () => {
    if (!cookieModal) return;
    cookieModal.hidden = true;
    cookieModal.setAttribute('aria-hidden', 'true');
    cookieFocusBeforeModal?.focus?.();
  };
  const openCookieModal = trigger => {
    if (!cookieModal) {
      if (typeof window.zaraz?.showConsentModal === 'function') window.zaraz.showConsentModal();
      return;
    }
    cookieFocusBeforeModal = trigger || document.activeElement;
    const consent = readCookieConsent();
    const analyticsToggle = cookieModal.querySelector('[data-cookie-analytics]');
    if (analyticsToggle) analyticsToggle.checked = Boolean(consent?.analytics);
    cookieModal.hidden = false;
    cookieModal.setAttribute('aria-hidden', 'false');
    cookieModal.querySelector('[data-cookie-save]')?.focus();
  };
  const saveCookieConsent = analytics => {
    const choice = { version: cookieConsentVersion, analytics: Boolean(analytics), timestamp: new Date().toISOString() };
    try { localStorage.setItem(cookieConsentKey, JSON.stringify(choice)); } catch { /* private browsing */ }
    updateZarazConsent(choice.analytics);
    closeCookieModal();
    closeCookieBanner();
  };

  if (cookieBanner) {
    const storedConsent = readCookieConsent();
    if (storedConsent) closeCookieBanner(); else showCookieBanner();
    cookieBanner.querySelector('[data-cookie-accept]')?.addEventListener('click', () => saveCookieConsent(true));
    cookieBanner.querySelector('[data-cookie-reject]')?.addEventListener('click', () => saveCookieConsent(false));
    cookieBanner.querySelector('[data-cookie-open-settings]')?.addEventListener('click', event => { event.preventDefault(); openCookieModal(event.currentTarget); });
  }
  cookieModal?.querySelector('[data-cookie-save]')?.addEventListener('click', () => saveCookieConsent(cookieModal.querySelector('[data-cookie-analytics]')?.checked));
  cookieModal?.querySelector('[data-cookie-cancel]')?.addEventListener('click', closeCookieModal);
  cookieModal?.addEventListener('click', event => { if (event.target === cookieModal) closeCookieModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && cookieModal && !cookieModal.hidden) closeCookieModal(); });
  document.querySelectorAll('[data-cookie-settings]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    openCookieModal(link);
  }));

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const heroCanvas = document.querySelector('[data-hero-canvas]');
  const heroSection = heroCanvas?.closest('.hero');
  if (heroCanvas && heroSection && !motionQuery.matches) {
    const context = heroCanvas.getContext('2d');
    const pointer = { x: -1000, y: -1000 };
    let points = [];
    let animationFrame;

    const resizeCanvas = () => {
      const bounds = heroSection.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.floor(bounds.width * ratio);
      heroCanvas.height = Math.floor(bounds.height * ratio);
      heroCanvas.style.width = `${bounds.width}px`;
      heroCanvas.style.height = `${bounds.height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points = Array.from({ length: Math.min(100, Math.max(56, Math.round(bounds.width / 16))) }, () => ({
        x: Math.random() * bounds.width,
        y: Math.random() * bounds.height,
        z: Math.random(),
        vx: (Math.random() - .5) * .16,
        vy: (Math.random() - .5) * .12,
        phase: Math.random() * Math.PI * 2,
        size: Math.random() * 2.2 + .65
      }));
    };

    const drawConstellation = (time) => {
      const width = heroSection.clientWidth;
      const height = heroSection.clientHeight;
      context.clearRect(0, 0, width, height);

      points.forEach(point => {
        point.x += point.vx;
        point.y += point.vy;
        point.phase += .008 + point.z * .006;
        if (point.x < -24) point.x = width + 24;
        if (point.x > width + 24) point.x = -24;
        if (point.y < -24) point.y = height + 24;
        if (point.y > height + 24) point.y = -24;

        const shimmer = .55 + Math.sin(point.phase + time * .00035) * .25;
        const radius = point.size + point.z * 1.8;
        const glow = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius * 8);
        glow.addColorStop(0, `rgba(44, 207, 200, ${shimmer * .28})`);
        glow.addColorStop(1, 'rgba(44, 207, 200, 0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(point.x, point.y, radius * 8, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = `rgba(44, 207, 200, ${point.z > .52 ? shimmer * .95 : shimmer * .58})`;
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, Math.PI * 2);
        context.fill();
      });

      const maxDistance = 170;
      points.forEach((point, index) => {
        points.slice(index + 1).forEach(other => {
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance > maxDistance) return;
          const alpha = (1 - distance / maxDistance) * .2;
          context.strokeStyle = `rgba(44, 207, 200, ${alpha})`;
          context.lineWidth = .55 + Math.min(point.z, other.z) * .35;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        });

        const distanceToPointer = Math.hypot(point.x - pointer.x, point.y - pointer.y);
        if (distanceToPointer < 210) {
          const alpha = (1 - distanceToPointer / 210) * .28;
          context.strokeStyle = `rgba(44, 207, 200, ${alpha})`;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      });

      animationFrame = requestAnimationFrame(drawConstellation);
    };

    resizeCanvas();
    drawConstellation(0);
    window.addEventListener('resize', resizeCanvas, { passive: true });
    heroSection.addEventListener('pointermove', event => {
      const bounds = heroCanvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    }, { passive: true });
    heroSection.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; });
    motionQuery.addEventListener?.('change', event => {
      if (event.matches) cancelAnimationFrame(animationFrame);
    });
  }

  const heroAnimation = document.querySelector('[data-hero-animation]');
  if (heroAnimation && !motionQuery.matches && window.matchMedia('(pointer:fine)').matches) {
    heroAnimation.addEventListener('pointermove', event => {
      const bounds = heroAnimation.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      heroAnimation.style.setProperty('--hero-far-x', `${x * 4}px`);
      heroAnimation.style.setProperty('--hero-far-y', `${y * 4}px`);
      heroAnimation.style.setProperty('--hero-near-x', `${x * 8}px`);
      heroAnimation.style.setProperty('--hero-near-y', `${y * 8}px`);
    }, { passive: true });
    heroAnimation.addEventListener('pointerleave', () => {
      ['--hero-far-x', '--hero-far-y', '--hero-near-x', '--hero-near-y'].forEach(property => heroAnimation.style.removeProperty(property));
    });
  }

  /* Váš hlas: příběh jedné připomínky */
  const voiceText = key => (translations[document.documentElement.lang] || translations.cs)[key] || translations.cs[key];
  const setVoiceText = (element, key) => { element.dataset.i18n = key; element.textContent = voiceText(key); };

  const voiceStory = document.querySelector('[data-voice-story]');
  if (voiceStory) {
    const steps = [...voiceStory.querySelectorAll('[data-voice-step]')];
    const screens = [...voiceStory.querySelectorAll('.voice-phone img')];
    const say = voiceStory.querySelector('[data-voice-say]');
    let current = 0;
    let timer;
    const showStep = index => {
      current = index;
      steps.forEach((step, i) => { if (i === index) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current'); });
      screens.forEach((screen, i) => screen.classList.toggle('is-on', i === index));
      const quote = { 0: 'voice.say1', 4: 'voice.say5' }[index];
      say.hidden = !quote;
      if (quote) setVoiceText(say, quote);
    };
    const stopStory = () => { window.clearInterval(timer); voiceStory.classList.remove('is-playing'); };
    steps.forEach((step, index) => step.addEventListener('click', () => { stopStory(); showStep(index); storyObserver?.disconnect(); }));
    const storyObserver = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      storyObserver.disconnect();
      voiceStory.classList.add('is-playing');
      timer = window.setInterval(() => { if (current === steps.length - 1) stopStory(); else showStep(current + 1); }, 4500);
    }, { threshold: .45 });
    storyObserver?.observe(voiceStory);
  }

  /* Váš hlas: ukázka na vyzkoušení. Běží jen v prohlížeči, nic se neodesílá. */
  const voicePlay = document.querySelector('[data-voice-play]');
  if (voicePlay) {
    const find = name => voicePlay.querySelector(`[data-voice-${name}]`);
    const [frame, app, pop, list, hint, out, bar, appTitle] = ['window', 'app', 'pop', 'list', 'hint', 'out', 'bar', 'app-title'].map(find);
    const wishes = { title: ['name'], kpi: ['compare'], rows: ['late', 'sort'], invoice: ['big', 'top'] };
    const used = new Set();
    let count = 0;
    let verified = 0;
    let selected = null;

    const make = (tag, className, key) => { const element = document.createElement(tag); if (className) element.className = className; if (key) setVoiceText(element, key); return element; };
    const makeButton = (className, key, onClick) => { const button = make('button', className, key); button.type = 'button'; button.addEventListener('click', onClick); return button; };
    const applyWish = (wish, on) => { if (wish === 'name') setVoiceText(appTitle, on ? 'voice.app.renamed' : 'voice.app.title'); else app.classList.toggle(`wish-${wish}`, on); };
    const setStatus = (badge, status) => { badge.className = `voice-status is-${status}`; setVoiceText(badge, `voice.status.${status}`); setVoiceText(bar, `voice.status.${status}`); };
    const closePop = restoreFocus => { pop.hidden = true; selected?.classList.remove('is-selected'); if (restoreFocus) selected?.focus({ preventScroll: true }); };

    const addItem = (key, text) => {
      hint.hidden = true;
      count += 1;
      const item = make('div', 'voice-item');
      const line = make('p');
      const label = make('span', '', key);
      if (!key) label.textContent = text;
      line.append(`#${count} `, label);
      const badge = make('span');
      item.append(line, badge);
      setStatus(badge, 'new');
      list.prepend(item);
      return { item, badge };
    };

    const sendWish = (part, wish) => {
      used.add(wish);
      const { item, badge } = addItem(`voice.wish.${wish}`);
      window.setTimeout(() => setStatus(badge, 'progress'), 900);
      window.setTimeout(() => {
        setStatus(badge, 'deployed');
        applyWish(wish, true);
        part.classList.remove('is-changed');
        void part.offsetWidth;
        part.classList.add('is-changed');
        const actions = make('div', 'voice-actions');
        actions.append(
          makeButton('voice-yes', 'voice.works', () => { setStatus(badge, 'verified'); actions.remove(); verified += 1; setVoiceText(out, verified === 1 ? 'voice.out.first' : 'voice.out.more'); }),
          makeButton('voice-no', 'voice.fails', () => { setStatus(badge, 'returned'); actions.remove(); applyWish(wish, false); used.delete(wish); })
        );
        item.append(actions);
      }, 2300);
    };

    const sendOwn = text => {
      const { item, badge } = addItem(null, text);
      setStatus(badge, 'ours');
      const actions = make('div', 'voice-actions');
      actions.append(makeButton('voice-yes', 'voice.transfer', () => {
        const message = document.querySelector('#message');
        message.value = [message.value.trim(), voiceText('voice.prefill') + text].filter(Boolean).join('\n');
        document.querySelector('#kontakt').scrollIntoView();
        message.focus({ preventScroll: true });
        actions.remove();
      }));
      item.append(actions);
    };

    const openPop = part => {
      closePop();
      selected = part;
      part.classList.add('is-selected');
      app.classList.add('is-used');
      const head = make('div', 'voice-pop-head');
      const heading = make('strong', '', 'voice.pop.title');
      heading.id = 'voice-pop-title';
      const close = makeButton('', null, () => closePop(true));
      close.textContent = '×';
      close.setAttribute('aria-label', voiceText('voice.pop.close'));
      head.append(heading, close);
      const chips = wishes[part.dataset.voicePart].filter(wish => !used.has(wish)).map(wish => makeButton('voice-chip', `voice.wish.${wish}`, () => { closePop(true); sendWish(part, wish); }));
      const own = make('form', 'voice-own');
      const input = make('input');
      input.required = true;
      input.maxLength = 300;
      input.dataset.i18nPlaceholder = 'voice.pop.own';
      input.placeholder = voiceText('voice.pop.own');
      input.setAttribute('aria-label', voiceText('voice.pop.own'));
      own.append(input, make('button', '', 'voice.pop.send'));
      own.addEventListener('submit', event => { event.preventDefault(); const text = input.value.trim(); if (!text) return; closePop(true); sendOwn(text); });
      pop.replaceChildren(head, ...chips, own);
      pop.hidden = false;
      const box = frame.getBoundingClientRect();
      const target = part.getBoundingClientRect();
      let top = target.bottom - box.top + 12;
      if (top + pop.offsetHeight > box.height - 8) top = Math.max(48, target.top - box.top - pop.offsetHeight - 12);
      const left = target.width > 300 ? target.right - box.left - pop.offsetWidth : target.left - box.left;
      pop.style.top = `${top}px`;
      pop.style.left = `${Math.max(12, Math.min(left, box.width - pop.offsetWidth - 12))}px`;
      pop.querySelector('.voice-chip, input').focus({ preventScroll: true });
    };

    app.querySelectorAll('[data-voice-part]').forEach(part => {
      part.addEventListener('click', () => openPop(part));
      part.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openPop(part); } });
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !pop.hidden) closePop(true); });
  }

  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold:.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
})();
