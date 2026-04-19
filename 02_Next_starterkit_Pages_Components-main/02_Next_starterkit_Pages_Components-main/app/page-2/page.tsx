export default function Artikel2Page() {
  return (
    <main className="bg-zinc-50 text-zinc-900">
      <article className="mx-auto max-w-4xl px-6 py-10 md:px-10 md:py-14">
        <header className="mb-10 border-b border-zinc-200 pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            De Helpdesk
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Vibecoding: zo maak je in enkele minuten je eigen games, websites en
            apps met AI
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-700 md:text-xl">
            Waarom zou je een app gebruiken die geld kost of niet helemaal doet
            wat je nodig hebt? Met vibecoding kun je met hulp van AI zelf een
            game, website of app laten maken, zolang je duidelijk kunt uitleggen
            wat je wilt bouwen.
          </p>

          <div className="mt-6 flex flex-col gap-1 text-sm text-zinc-500">
            <p className="font-medium text-zinc-700">Dominique Deckmyn</p>
            <p>23 januari 2026 om 23:59</p>
          </div>
        </header>

        <section className="space-y-8 rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <div>
            <h2 className="text-2xl font-semibold">Wat vibecoding precies is</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              Vibecoding is een manier van werken waarbij je een AI-tool gebruikt
              om software voor je te laten schrijven. In plaats van zelf elke
              regel code te typen, beschrijf je wat je wilt maken en laat je de
              chatbot een eerste versie genereren. Volgens het artikel is die
              aanpak de laatste tijd sterk versneld, omdat systemen zoals
              ChatGPT, Gemini en Claude steeds beter kunnen programmeren.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              De auteur benadrukt dat dit niet betekent dat je helemaal niets
              meer moet begrijpen. Je hoeft misschien geen programmeur te zijn,
              maar je moet wel logisch kunnen nadenken over functies,
              onderdelen en doelen van je app of website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Beginnen met een eenvoudig spel</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              Als eerste stap beschrijft het artikel hoe je met één prompt al
              een klein browsergame kunt laten maken. Een chatbot kan bijvoorbeeld
              een spel genereren waarin een dinosaurus een bal moet koppen. Zulke
              eenvoudige projecten bestaan vaak uit HTML en JavaScript en kunnen
              daardoor in één bestand worden opgeslagen.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              De werkwijze is volgens het artikel verrassend laagdrempelig: je
              kopieert de gegenereerde code, plakt die in een tekstbestand,
              bewaart het bestand als <span className="font-medium">.html</span>,
              en opent het daarna in je browser. Op die manier kun je snel testen
              wat AI voor je heeft gemaakt en meteen zien of het werkt.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Bijsturen en verbeteren</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              De eerste versie van zo’n game is zelden perfect. Soms is er geen
              scoreteller, bewegen elementen te snel of klopt de besturing niet.
              De auteur legt uit dat vibecoding vooral werkt als een proces van
              kleine verbeteringen: je bekijkt de eerste versie, merkt op wat
              niet goed zit en vraagt de AI om dat aan te passen.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              Die manier van werken maakt het mogelijk om stap voor stap iets
              originelers te bouwen. Je kunt extra functies toevoegen, het
              uiterlijk aanpassen of het spelverloop verfijnen. Zo beschrijft het
              artikel hoe een eenvoudig cocktailspel geleidelijk uitgebreider en
              leuker werd door nieuwe elementen toe te voegen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Van kleine projecten naar echte apps</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              Na eenvoudige games wordt het interessanter om grotere toepassingen
              te bouwen. Het artikel gebruikt als voorbeeld een gezinskalender:
              een app waarin gezinsleden activiteiten kunnen toevoegen en bekijken,
              en waarin praktische afspraken overzichtelijk worden gedeeld.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              Zo’n project is veel complexer dan één los bestand. Niet alleen de
              interface moet werken, ook de gegevens moeten centraal opgeslagen
              worden. Daarom worden in het artikel diensten zoals Supabase,
              Vercel en GitHub genoemd. Ze helpen om data online te bewaren,
              projecten te publiceren en eerdere versies van je werk terug te
              vinden wanneer er iets misloopt.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Waarom GitHub en hosting nuttig zijn</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              Een belangrijk punt in het artikel is dat je grotere projecten niet
              zomaar lokaal op je computer laat staan. Door je bestanden op
              GitHub te bewaren, kun je veranderingen opvolgen en altijd terugkeren
              naar een vorige werkende versie. Dat maakt experimenteren veel
              veiliger, zeker wanneer AI regelmatig nieuwe code voorstelt.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              Hostingdiensten zoals Vercel zorgen er dan weer voor dat je app
              online toegankelijk wordt. Daardoor verandert vibecoding van een
              lokaal probeersel in een bruikbare webtoepassing die ook op andere
              apparaten kan draaien.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Agentic werken met AI-tools</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              Later in het artikel verschuift de aandacht naar een krachtigere
              manier van werken: agentic programmeren. Daarbij genereert AI niet
              alleen code op basis van een prompt, maar krijgt het systeem ook
              zicht op de projectbestanden en kan het actief verbeteringen
              voorstellen of doorvoeren.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              De auteur noemt hiervoor onder meer ChatGPT Codex, Claude Code,
              Cursor, Replit en Lovable. Zulke tools maken vibecoding sneller en
              praktischer, omdat je niet meer voortdurend hoeft te kopiëren en te
              plakken tussen verschillende bestanden. Daardoor kun je grotere
              toepassingen veel efficiënter afwerken.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Hoeveel voorkennis je nodig hebt</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              Het artikel maakt duidelijk dat vibecoding toegankelijker is
              geworden, maar niet volledig moeiteloos is. Een basisgevoel voor
              logica, structuur en digitale tools blijft belangrijk. Wie al eens
              geprogrammeerd heeft, begrijpt sneller wat de AI doet, maar ook
              zonder die achtergrond kun je volgens de auteur al bruikbare
              resultaten behalen.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              Tegelijk leer je tijdens het proces heel wat bij: over code,
              interfaces, hosting, databanken en versiebeheer. Die groei maakt
              dat je bij een volgend project sneller en gerichter kunt werken dan
              bij je eerste poging.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">De conclusie van het artikel</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              De centrale boodschap is dat AI het bouwen van software drastisch
              toegankelijker maakt. Kleine projecten zoals browsergames zijn nu
              al bijzonder haalbaar met een paar goede prompts, terwijl grotere
              apps ook binnen bereik komen als je slim gebruikmaakt van tools en
              stap voor stap werkt.
            </p>
            <p className="mt-4 leading-8 text-zinc-700">
              Vibecoding vervangt dus niet alle kennis, maar verlaagt wel de
              drempel enorm. Voor mensen die iets op maat willen bouwen zonder
              zelf traditionele programmeurs te worden, opent dat een nieuwe en
              erg praktische manier van creëren.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}