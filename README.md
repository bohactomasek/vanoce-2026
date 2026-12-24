# Tajemství vánočních dárků · Vánoce 2026

Osobní vánoční hra od Tomáše pro mamku a taťku. Oba řeší stejných osm úkolů, každý se svým úvodem, ilustrací, uloženým postupem a závěrečným přáním. Hra je v češtině, nemá časový limit a obvykle zabere 5–10 minut.

## Spuštění na počítači

1. Rozbal archiv a otevři terminál ve složce, ve které je `index.html`.
2. Pokud máš Python 3, spusť `python3 -m http.server 3000 --bind 127.0.0.1`. Ve Windows můžeš použít `py -m http.server 3000 --bind 127.0.0.1`.
3. Otevři [výběr příjemce](http://127.0.0.1:3000/), [hru pro mamku](http://127.0.0.1:3000/index.html?pro=mamka) nebo [hru pro taťku](http://127.0.0.1:3000/index.html?pro=tatka).
4. Server zastavíš klávesami Ctrl+C.

Příkaz jen zpřístupní soubory v prohlížeči. Hra nepotřebuje sestavení, instalaci závislostí, účty, databázi ani vlastní serverovou logiku. Při otevření dvojklikem přes `file://` mohou prohlížeče omezit ukládání, schránku a offline mezipaměť. Pro úplnou zkoušku použij místní server nebo HTTPS.

## Zveřejnění přes GitHub Pages

1. Na GitHubu vytvoř nový repozitář, například `vanoce-2026`. Při využití bezplatného GitHub Pages na osobním účtu zvol **Public**. Předem zvaž zveřejnění rodinných jmen a textů, které jsou součástí webu.
2. V prázdném repozitáři klikni na **uploading an existing file**. Pokud už obsahuje soubory, zvol **Add file → Upload files**.
3. Přetáhni **obsah** rozbalené složky. Přímo v kořeni repozitáře musí být `index.html`, `styles.css`, `script.js`, `sw.js`, `README.md` a složka `assets` včetně písem a licencí. Zachovej názvy a velikost písmen. Samotný ZIP na web nenahrávej.
4. Potvrď **Commit changes** do větve `main`.
5. Otevři **Settings → Pages**. V části **Build and deployment** nastav **Source → Deploy from a branch**. Vyber větev **main**, adresář **/(root)** a klikni na **Save**.
6. Počkej na dokončení publikování. V **Settings → Pages** otevři **Visit site**. Zkontroluj, že adresa používá HTTPS. Pokud je k dispozici volba **Enforce HTTPS**, zapni ji.
7. Ke zveřejněné adrese zakončené lomítkem připoj pro každého rodiče příslušnou koncovku z tabulky.

| Příjemce | Koncovka | Příklad pro účet `moje-jmeno` |
| --- | --- | --- |
| Mamka | `index.html?pro=mamka` | `https://moje-jmeno.github.io/vanoce-2026/index.html?pro=mamka` |
| Taťka | `index.html?pro=tatka` | `https://moje-jmeno.github.io/vanoce-2026/index.html?pro=tatka` |

Použij skutečný název účtu a repozitáře z **Visit site**. Při chybějícím či neplatném parametru se zobrazí dvě ilustrované pohlednice. Na jiném statickém hostingu stačí zachovat stejnou adresářovou strukturu a HTTPS.

## Co upravit a kde

| Soubor | Obsah |
| --- | --- |
| `index.html` | Česká kostra stránky, dialog pro restart a prohlížeč obrázku. |
| `script.js` | V objektu `recipients` jsou oslovení, odstavce `intro` a `wish` a závěrečné věty. Podpis je v konstantě `signature`. |
| `script.js`, pole `tasks` | U každého úkolu uprav `title`, `text`, `answer`, `hint`, znak `letter` a jeho význam `meaning`. Volby řídí `options`, číselnou klávesnici `numeric`, obrázek `picture`, zlatá pole `tiles` a abecedu `alphabet`. |
| `styles.css` | Barvy v `:root`, rozvržení, typografie, animace, bezpečné okraje a režim omezeného pohybu. |
| `assets/christmas-home.svg`, `assets/christmas-ship.svg` | Úvodní ilustrace v poměru 8 ku 5. |
| `assets/christmas-puzzle.svg` | Obrázková hádanka 900 × 800. Při výměně zachovej poměr stran, rozměry a právě jedno čitelné hledané písmeno. |
| `assets/fir.svg`, `red.svg`, `gold.svg`, `grain.svg`, `favicon.svg` | Větvičky se světly, ozdoby, textura a ikona webu. |
| `assets/*.woff2` | Místní výřezy písem Cormorant Garamond a Great Vibes pod licencí SIL OFL 1.1. Licence jsou v souborech `*-OFL.txt`. Rukopisné písmo obsahuje znaky pro Tomášův podpis. |
| `sw.js` | Seznam souborů pro hraní bez připojení a verze mezipaměti. |

Heslo se skládá automaticky z položek `letter` v pořadí úkolů. Při změnách zachovej osm znaků, porovnej výsledek s heslem obou příloh a znovu projdi hru. Změny textů ukládej v UTF-8. Při nahrazení grafiky zachovej názvy, případně oprav odkazy v kódu a seznam `files` v `sw.js`.

**Při každé další publikaci změn** zvyš v `sw.js` číslo v řádku `const version = prefix + '2';` například na `'3'`. Tím prohlížeč získá novou sadu souborů. Po zveřejnění připojenou stránku obnov, nech novou verzi načíst a otevři ji znovu. Pokud jsi měnil zadání či pořadí úkolů, spusť při zkoušce hru od začátku.

## Kontrola před odesláním

- Otevři obě konečné HTTPS adresy přímo v Safari. Porovnej oslovení a obrázky. Vyzkoušej i adresu bez parametru.
- Začni hru. Zadej dvě chybné odpovědi a ověř nápovědu, pak odpověz správně. Přesvědč se, že získáš jediný znak, který zůstane i po obnovení stránky. Zkontroluj přechod na další úkol.
- Rozhraj obě verze v témže prohlížeči do různých úkolů. U každé znovu otevři její odkaz. Vyzkoušej zrušení i potvrzení restartu jedné hry.
- Ke kontrole použij postupně odpovědi `B – Prcat`, `224`, `2`, `Ohře`, `T`, `15`, `CUKROVÍ`, `RODINA`. U textu vyzkoušej také ` ohre ` nebo `cukrovi`. Odpověď potvrď tlačítkem nebo Enterem.
- U pátého úkolu klepni na obrázek. Klepnutím nebo roztažením prstů přibliž detail, táhni prstem a vyzkoušej tlačítka − a +. Klepnutím na procenta zobrazíš celý obrázek.
- Po prvním úplném načtení webu včetně obrázků nech chvíli doběhnout ukládání souborů. Přepni telefon do režimu letadlo, vypni i Wi‑Fi a dokonči hru ve stejné kartě. Na HTTPS si zkus i obnovení stránky. Před prvním načtením je připojení nutné.
- Na konci obou her ověř přesně **MHMMTMM7**, správné přání a jména. Zkopíruj heslo a vlož ho do poznámek. Pro ruční kopírování klepni na zlatá políčka. Při nedostupné schránce se označené heslo zobrazí automaticky po klepnutí na tlačítko kopírování.
- Zkontroluj, že tímto heslem zvlášť otevřeš obě připravené přílohy. Pokud bude rodič hrát na stejném zařízení a ve stejném prohlížeči, v jeho verzi před předáním potvrď **Restartovat hru**.

Průběh zůstává jen v daném prohlížeči pod klíči `vanoce-2026:mamka` a `vanoce-2026:tatka`. Mezi telefonem a počítačem se nepřenáší. Soukromé okno může po zavření postup smazat. Vymazání dat webu odstraní také offline soubory. Před cestou s nestabilním internetem je nejlepší otevřít odkaz ve standardní kartě Safari a nechat ji otevřenou.

## Předání a soukromí

Správné odpovědi a heslo jsou ve statickém JavaScriptu technicky dohledatelné. Jde o zábavnou vánoční hru. Skutečné zabezpečení přílohy zajišťuje heslo pro otevření PDF nastavené zvlášť. Personalizované URL lze zaměnit ruční úpravou parametru. Veřejný web může otevřít i další člověk, který zná adresu.

Každému rodiči pošli samostatný e-mail s jeho odkazem a jeho PDF voucherem zabezpečeným heslem pro otevření. Soubory PDF ponech mimo projekt, repozitář i hosting. Na webu žádná příloha ani odkaz na ni není.
