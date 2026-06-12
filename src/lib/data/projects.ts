import { l, type L } from '$lib/i18n.svelte';

/**
 * All portfolio content is data, not markup. Add a project here and it
 * appears in the work index, gets its own case-study route, and joins
 * prev/next navigation automatically.
 *
 * Text fields are bilingual `l(en, no)` pairs; plain strings are used when
 * both languages read the same. Render them through `t()` from $lib/i18n.
 *
 * Copy convention: any string that starts with "[Add" is an editorial
 * placeholder. It renders in the deliberate "pending note" style and is
 * listed in the README content checklist. Never replace these with
 * invented facts.
 */

/** A translatable string — or a plain one when both languages agree. */
export type Txt = L | string;

export interface CaseImage {
	/** Key into image-manifest.json (path under assets-src, no extension). */
	key: string;
	alt: Txt;
	frame?: 'phone' | 'browser' | 'plain';
	caption?: Txt;
}

export interface CasePlaceholderImage {
	/** Rendered as an intentional schematic frame, easy to swap for a real asset. */
	placeholder: Txt;
	ratio: string; // CSS aspect-ratio value, e.g. '16 / 10'
	caption?: Txt;
}

export type CaseMedia = CaseImage | CasePlaceholderImage;

export interface Project {
	slug: string;
	index: string;
	title: Txt;
	/** One-line proposition shown on modules and case headers. */
	proposition: Txt;
	/** The systems-in-motion summary: what goes in, what comes out. */
	io: { input: Txt; output: Txt };
	year: Txt;
	status: Txt;
	type: Txt;
	roles: Txt[];
	stack: string[];
	featured?: boolean;
	hero?: CaseMedia;
	gallery: CaseMedia[];
	video?: { src: string; posterKey: string; caption: Txt };
	overview: Txt[];
	context?: Txt[];
	challenge?: Txt[];
	responsibilities?: Txt[];
	approach?: Txt[];
	technical?: Txt[];
	outcome?: Txt[];
	reflections?: Txt[];
	links?: { label: Txt; href: string }[];
}

export const projects: Project[] = [
	{
		slug: 'vegvesen-trafikk',
		index: '01',
		title: 'Vegvesen trafikk',
		proposition: l(
			'Norway’s national traffic app — live traffic, driving conditions and incidents for the whole road network, readable at a glance.',
			'Norges nasjonale trafikkapp — sanntidstrafikk, kjøreforhold og hendelser for hele veinettet, lett å lese på et blikk.'
		),
		io: {
			input: l('live data from roads across Norway', 'sanntidsdata fra veier i hele Norge'),
			output: l('one clear picture for every traveller', 'ett tydelig bilde for alle på veien')
		},
		year: '2023 –',
		status: l('In production', 'I produksjon'),
		type: l(
			'Nationwide public service · Statens vegvesen',
			'Nasjonal offentlig tjeneste · Statens vegvesen'
		),
		roles: [l('Full-Stack Developer', 'Fullstackutvikler')],
		stack: ['React Native', 'Expo', 'TypeScript', 'Kotlin', 'Spring Boot'],
		featured: true,
		hero: {
			key: 'vegvesen-trafikk/vegvesen-hero-screen',
			alt: l(
				'Vegvesen trafikk app showing a map of Norway with live incident markers and shortcuts for route planning and alerts',
				'Vegvesen trafikk-appen med kart over Norge, hendelsesmarkører og snarveier for ruteplanlegging og varsler'
			),
			frame: 'phone'
		},
		gallery: [
			{
				key: 'vegvesen-trafikk/vegvesen-road-status-mobile',
				alt: l(
					'Lock-screen notifications warning about closed mountain passes and column driving',
					'Varsler på låst skjerm om stengte fjelloverganger og kolonnekjøring'
				),
				frame: 'phone',
				caption: l(
					'Push alerts for closures and column driving — information that reaches people before they reach the mountain.',
					'Pushvarsler om stengte veier og kolonnekjøring — informasjon som når folk før de når fjellet.'
				)
			},
			{
				key: 'vegvesen-trafikk/vegvesen-live-incidents-mobile',
				alt: l(
					'Route planning screen with vehicle type selection, including heavy and modular vehicle categories',
					'Ruteplanlegging med valg av kjøretøytype, inkludert tunge og modulære kjøretøy'
				),
				frame: 'phone',
				caption: l(
					'Route planning that understands vehicle types — a legal route for a road train is not the same as a route for a car.',
					'Ruteplanlegging som forstår kjøretøytyper — en lovlig rute for et vogntog er ikke den samme som for en personbil.'
				)
			},
			{
				key: 'vegvesen-trafikk/vegvesen-weather-forecast-mobile',
				alt: l(
					'Status page for the Hardangervidda mountain pass with a live timeline of closures and column driving updates',
					'Statusside for Hardangervidda med en løpende tidslinje over stengninger og kolonnekjøring'
				),
				frame: 'phone',
				caption: l(
					'Mountain pass status as a live timeline: open, column driving, closed — with history, so the situation has context.',
					'Fjellovergangsstatus som tidslinje: åpen, kolonnekjøring, stengt — med historikk, så situasjonen har kontekst.'
				)
			},
			{
				key: 'vegvesen-trafikk/vegvesen-route-alerts',
				alt: l(
					'Map view of a planned route from Oslo to Bergen with traffic alerts, cameras and rest areas along the way',
					'Kartvisning av en planlagt rute fra Oslo til Bergen med trafikkmeldinger, kameraer og rasteplasser langs veien'
				),
				frame: 'phone',
				caption: l(
					'A planned route with every alert, camera and rest area along it — 25 things worth knowing between Oslo and Bergen.',
					'En planlagt rute med alle meldinger, kameraer og rasteplasser langs den — 25 ting verdt å vite mellom Oslo og Bergen.'
				)
			},
			{
				key: 'vegvesen-trafikk/vegvesen-camera-view',
				alt: l(
					'Road camera view from a camera and weather station, showing actual conditions on the road',
					'Veikameravisning fra kamera- og værstasjon som viser faktiske forhold på veien'
				),
				frame: 'phone',
				caption: l(
					'Road cameras show the actual road, not a forecast of it — useful before committing to a mountain crossing.',
					'Veikameraer viser den faktiske veien, ikke et varsel om den — nyttig før du velger en fjellovergang.'
				)
			},
			{
				key: 'vegvesen-trafikk/vegvesen-favourites',
				alt: l(
					'Favourites screen with saved routes and a live road camera',
					'Favorittskjerm med lagrede ruter og et direkte veikamera'
				),
				frame: 'phone',
				caption: l(
					'Routes, areas and cameras saved as favourites — the daily commute is one tap away.',
					'Ruter, områder og kameraer lagret som favoritter — dagspendlingen er ett trykk unna.'
				)
			}
		],
		overview: [
			l(
				'Vegvesen trafikk is the official traffic app from Statens vegvesen, the Norwegian Public Roads Administration. It answers one question for everyone on the road: what is happening on my route, right now?',
				'Vegvesen trafikk er den offisielle trafikkappen fra Statens vegvesen. Den svarer på ett spørsmål for alle som er på veien: hva skjer på ruta mi, akkurat nå?'
			),
			l(
				'The app covers live incidents, driving conditions, weather, roadworks, closures, column driving and detours for the entire national road network. People check it before crossing a mountain pass in February; haulage companies use it to plan legal routes for vehicles that cannot take every road.',
				'Appen dekker hendelser, kjøreforhold, vær, veiarbeid, stengninger, kolonnekjøring og omkjøringer for hele det nasjonale veinettet. Folk sjekker den før de krysser en fjellovergang i februar; transportselskaper planlegger lovlige ruter for kjøretøy som ikke kan ta alle veier.'
			),
			l(
				'I work on it as a full-stack developer in a cross-functional team — both the React Native app people see and the Kotlin and Spring Boot services behind it.',
				'Jeg jobber med den som fullstackutvikler i et tverrfaglig team — både React Native-appen folk ser, og Kotlin- og Spring Boot-tjenestene bak.'
			)
		],
		context: [
			l(
				'Norway’s geography makes road information unusually consequential. Mountain passes close on short notice, weather changes a route’s safety within hours, and a detour in a fjord landscape can mean a multi-hour difference.',
				'Norges geografi gjør veiinformasjon uvanlig viktig. Fjelloverganger stenger på kort varsel, været endrer en rutes sikkerhet i løpet av timer, og en omkjøring i et fjordlandskap kan bety flere timers forskjell.'
			),
			l(
				'The audience is everyone: commuters, tourists, professional drivers, transport operators. The same data has to be readable on a phone at a rest stop and precise enough for professionals to act on.',
				'Målgruppen er alle: pendlere, turister, yrkessjåfører, transportoperatører. De samme dataene må kunne leses på en telefon på en rasteplass og være presise nok til at proffene kan handle på dem.'
			)
		],
		challenge: [
			l(
				'Real-time information is only useful if people can absorb it quickly. The hard part is not collecting data — it is deciding what a person in a specific situation needs to see first, and how much certainty to communicate when the situation is changing.',
				'Sanntidsinformasjon er bare nyttig hvis folk rekker å oppfatte den. Det vanskelige er ikke å samle data — det er å bestemme hva en person i en konkret situasjon trenger å se først, og hvor mye sikkerhet man skal kommunisere når situasjonen er i endring.'
			),
			l(
				'A nationwide public service also carries obligations a startup does not: accessibility for all users, Norwegian and minority language considerations, and reliability expectations measured in years, not sprint demos.',
				'En nasjonal offentlig tjeneste har også forpliktelser en startup ikke har: tilgjengelighet for alle, hensyn til norsk og minoritetsspråk, og pålitelighetskrav målt i år, ikke sprintdemoer.'
			)
		],
		responsibilities: [
			l(
				'I develop and maintain the app itself — React Native with Expo, in a cross-functional product team.',
				'Jeg utvikler og vedlikeholder selve appen — React Native med Expo, i et tverrfaglig produktteam.'
			),
			l(
				'I build and maintain the Kotlin and Spring Boot backends, which have peaked at over 470 000 push notifications in a single day.',
				'Jeg bygger og vedlikeholder Kotlin- og Spring Boot-backendene, som på det meste har sendt over 470 000 pushvarsler på én dag.'
			),
			l(
				'I built the dashboards the team uses to understand the product — over 8 million events a month, in Grafana and Power BI.',
				'Jeg har bygget dashbordene teamet bruker for å forstå produktet — over 8 millioner hendelser i måneden, i Grafana og Power BI.'
			),
			l(
				'I work third-line support — work that has contributed to cutting the crash rate by 99.57%.',
				'Jeg jobber tredjelinjesupport — arbeid som har bidratt til å kutte krasjraten med 99,57 %.'
			),
			l(
				'I was one of the lead developers on our React project for JavaZone, also shown at Arendalsuka and other IT events.',
				'Jeg var en av hovedutviklerne på React-prosjektet vårt for JavaZone, som også ble vist på Arendalsuka og andre IT-arrangementer.'
			)
		],
		technical: [
			l(
				'React Native + Expo on the client; Kotlin and Spring Boot (with some older Java) behind it.',
				'React Native + Expo på klienten; Kotlin og Spring Boot (med noe eldre Java) bak.'
			),
			l(
				'Public-sector engineering practice: code review culture, CI/CD pipelines, and accessibility as a hard requirement rather than a nice-to-have.',
				'Ingeniørpraksis i offentlig sektor: kodegjennomgang, CI/CD-pipelines, og tilgjengelighet som et absolutt krav, ikke noe man tar hvis det blir tid.'
			),
			l(
				'The interesting problem is translation: from raw operational road data to a statement a driver trusts — “open”, “column driving”, “closed, detour via …” — without overclaiming precision.',
				'Det interessante problemet er oversettelse: fra rå driftsdata til en påstand en sjåfør stoler på — «åpen», «kolonnekjøring», «stengt, omkjøring via …» — uten å love mer presisjon enn man har.'
			)
		],
		outcome: [
			l('The app is live and in nationwide use.', 'Appen er live og i bruk over hele landet.'),
			l(
				'Push notifications have peaked at over 470 000 in a single day.',
				'Pushvarsler har på det meste passert 470 000 på én dag.'
			),
			l(
				'The metric dashboards I built process more than 8 million events a month.',
				'Dashbordene jeg har bygget behandler mer enn 8 millioner hendelser i måneden.'
			)
		],
		reflections: [
			l(
				'Working on infrastructure software resets your sense of what “done” means. A feature is not done when it demos well — it is done when it behaves correctly for a truck driver on Hardangervidda at 02:00 in a snowstorm.',
				'Å jobbe med infrastrukturprogramvare nullstiller følelsen av hva «ferdig» betyr. En funksjon er ikke ferdig når den demonstrerer godt — den er ferdig når den oppfører seg riktig for en lastebilsjåfør på Hardangervidda klokka 02:00 i snøstorm.'
			),
			l(
				'Internal architecture, metrics and unreleased work are deliberately not described here.',
				'Intern arkitektur, interne måltall og ulansert arbeid er bevisst ikke beskrevet her.'
			)
		],
		links: [
			{
				label: l('Statens vegvesen — traffic information', 'Statens vegvesen — trafikkinformasjon'),
				href: 'https://www.vegvesen.no/trafikkinformasjon/'
			}
		]
	},
	{
		slug: 'talent-autopilot',
		index: '02',
		title: 'Talent AutoPilot',
		proposition: l(
			'An AI screening platform built on a simple position: if software helps decide who gets a job interview, it must be able to explain itself.',
			'En AI-screeningplattform bygget på et enkelt standpunkt: hvis programvare er med på å avgjøre hvem som får jobbintervju, må den kunne forklare seg.'
		),
		io: {
			input: l('hundreds of unread applications', 'hundrevis av uleste søknader'),
			output: l('an explainable, masked shortlist', 'en forklarbar, maskert kandidatliste')
		},
		year: l('Current', 'Nå'),
		status: l('In development', 'Under utvikling'),
		type: l('Startup · co-founded company', 'Startup · medgründet selskap'),
		roles: [l('Co-Founder', 'Medgründer'), 'Co-CEO', l('Product Builder', 'Produktbygger')],
		stack: ['TypeScript', 'Next.js', 'Python', 'LLM pipelines'],
		featured: true,
		hero: {
			key: 'talent-autopilot/tap-dashboard',
			alt: l(
				'Talent AutoPilot dashboard showing evaluation insights, pipeline analytics and items needing a recruiter’s attention',
				'Talent AutoPilot-dashbordet med evalueringsinnsikt, pipeline-analyse og saker som trenger rekruttererens oppmerksomhet'
			),
			frame: 'browser'
		},
		gallery: [
			{
				key: 'talent-autopilot/tap-candidates',
				alt: l(
					'Candidate overview grid where some profiles appear masked, identified only as numbered candidates with scores',
					'Kandidatoversikt der noen profiler er maskert og bare vises som nummererte kandidater med poengscore'
				),
				frame: 'browser',
				caption: l(
					'The candidate overview — profiles can stay masked while they are evaluated, so bias-prone details come last, not first.',
					'Kandidatoversikten — profiler kan forbli maskert mens de evalueres, slik at detaljer som kan skape skjevhet kommer sist, ikke først.'
				)
			},
			{
				key: 'talent-autopilot/tap-ai-insights',
				alt: l(
					'AI Insights screen where each candidate-to-project match is read, scored and reasoned about by the AI',
					'AI-innsiktsskjerm der hver kandidat-til-prosjekt-match leses, poengsettes og begrunnes av AI-en'
				),
				frame: 'browser',
				caption: l(
					'Every match is read, scored and reasoned in one view — the recruiter sees why, not just a number.',
					'Hver match leses, poengsettes og begrunnes i én visning — rekruttereren ser hvorfor, ikke bare et tall.'
				)
			},
			{
				key: 'talent-autopilot/tap-pipeline',
				alt: l(
					'Hiring pipeline board with candidates moving through sourcing, reviewing, phone screen, onsite interview and offer stages',
					'Rekrutteringspipeline der kandidater flyttes gjennom stegene sourcing, gjennomgang, telefonintervju, intervju og tilbud'
				),
				frame: 'browser',
				caption: l(
					'The hiring pipeline: every candidate carries a short, readable reason for being where they are.',
					'Rekrutteringspipelinen: hver kandidat har en kort, lesbar begrunnelse for hvorfor de står der de står.'
				)
			}
		],
		overview: [
			l(
				'Talent AutoPilot is the AI recruitment platform I co-founded and co-lead. It explores how candidate screening can become faster and more consistent without becoming a black box.',
				'Talent AutoPilot er AI-rekrutteringsplattformen jeg har vært med på å grunnlegge og leder sammen med min medgründer. Den utforsker hvordan kandidatscreening kan bli raskere og mer konsistent uten å bli en svart boks.'
			),
			l(
				'Recruiters routinely face far more applications than they can read carefully. The usual fixes — keyword filters, gut feel under time pressure — are fast but arbitrary. Our bet is that structured, explainable AI evaluation can be both faster and fairer than a tired human skimming PDFs.',
				'Rekrutterere får jevnlig langt flere søknader enn de rekker å lese skikkelig. De vanlige løsningene — nøkkelordfiltre, magefølelse under tidspress — er raske, men vilkårlige. Vår innsats er at strukturert, forklarbar AI-evaluering kan være både raskere og mer rettferdig enn et slitent menneske som skummer PDF-er.'
			)
		],
		context: [
			l(
				'Two ideas anchor the product. Masked candidate identities: evaluation happens before names, photos and other bias-prone signals are revealed. Explainable scoring: every assessment must be traceable to evidence in the application — no oracle verdicts.',
				'To idéer bærer produktet. Maskerte kandidatidentiteter: evalueringen skjer før navn, bilder og andre skjevhetsutsatte signaler avsløres. Forklarbar poengsetting: hver vurdering må kunne spores til konkrete holdepunkter i søknaden — ingen orakelsvar.'
			),
			l(
				'AI in hiring is a domain where careless engineering causes real harm, which is exactly why it rewards careful product thinking. Treating fairness as an engineering constraint, not a marketing line, is the founding position.',
				'AI i rekruttering er et felt der slurvete ingeniørarbeid gjør reell skade — og nettopp derfor belønner det grundig produkttenkning. Å behandle rettferdighet som et teknisk krav, ikke en markedsføringsfrase, er grunnholdningen.'
			)
		],
		challenge: [
			l(
				'The product question: can a recruiter trust — and defend to a candidate — a decision a model helped make? Everything follows from that: the masking model, the structure of evaluations, how confidence and uncertainty are surfaced in the interface.',
				'Produktspørsmålet: kan en rekrutterer stole på — og forsvare overfor en kandidat — en beslutning en modell var med på å ta? Alt følger av det: maskeringsmodellen, strukturen i evalueringene, hvordan sikkerhet og usikkerhet vises i grensesnittet.'
			),
			l(
				'The founder question: building the product is half the work. Validating the market, talking to recruiters, and deciding what not to build is the other half — and it does not compile.',
				'Gründerspørsmålet: å bygge produktet er halve jobben. Å validere markedet, snakke med rekrutterere og bestemme hva man ikke skal bygge er den andre halvparten — og den kompilerer ikke.'
			)
		],
		responsibilities: [
			l('Product direction and scope, shared as co-CEO', 'Produktretning og omfang, delt som co-CEO'),
			l(
				'Architecture and full-stack implementation of the platform',
				'Arkitektur og fullstack-implementasjon av plattformen'
			),
			l(
				'Design of the structured evaluation and masking flows',
				'Design av de strukturerte evaluerings- og maskeringsflytene'
			),
			l(
				'AI pipeline experimentation and prompt/evaluation design',
				'Eksperimentering med AI-pipelines og prompt-/evalueringsdesign'
			)
		],
		technical: [
			l(
				'Structured evaluation over free-form generation: the model fills a defined rubric with evidence references, rather than writing an open-ended opinion about a person.',
				'Strukturert evaluering fremfor fritekst: modellen fyller ut en definert rubrikk med referanser til holdepunkter, i stedet for å skrive en åpen mening om et menneske.'
			),
			l(
				'Identity masking happens before evaluation in the pipeline, so downstream components never see bias-prone fields.',
				'Identitetsmaskering skjer før evalueringen i pipelinen, så komponentene lenger ned aldri ser skjevhetsutsatte felter.'
			)
		],
		outcome: [
			l(
				'In active development. The interface shown here is the real product, populated with demo data.',
				'Under aktiv utvikling. Grensesnittet du ser her er det ekte produktet, fylt med demodata.'
			)
		],
		reflections: [
			l(
				'No customer, funding or accuracy claims appear here because none are ready to be claimed. What can be claimed: the platform exists, it is being built deliberately, and its founding constraint is that explainability is a feature, not an afterthought.',
				'Ingen påstander om kunder, finansiering eller treffsikkerhet her — fordi ingen av dem er klare til å påstås. Det som kan påstås: plattformen finnes, den bygges med omhu, og dens grunnleggende krav er at forklarbarhet er en funksjon, ikke en ettertanke.'
			)
		]
	},
	{
		slug: 'studcan',
		index: '03',
		title: 'StudCan',
		proposition: l(
			'A working prototype that turned a paper-and-email internship course at OsloMet into one coherent system — designed and built solo, end to end.',
			'En fungerende prototype som gjorde et papir-og-e-post-basert praksisemne ved OsloMet om til ett sammenhengende system — designet og bygget alene, ende til ende.'
		),
		io: {
			input: l('a workflow living in inboxes and attachments', 'en arbeidsflyt som bodde i innbokser og vedlegg'),
			output: l('one system the whole course can run on', 'ett system hele emnet kan kjøres på')
		},
		year: '2023',
		status: l('Prototype', 'Prototype'),
		type: l(
			'Workflow platform · built for OsloMet course staff',
			'Arbeidsflytplattform · bygget for emneansvarlige ved OsloMet'
		),
		roles: [l('Product Designer', 'Produktdesigner'), l('Full-Stack Developer', 'Fullstackutvikler')],
		stack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
		hero: {
			key: 'studcan/studcan-hero-desktop',
			alt: l(
				'StudCan internship listing page showing available internships with technology filters and application counts',
				'StudCans praksisoversikt med tilgjengelige praksisplasser, teknologifiltre og antall søknader'
			),
			frame: 'browser'
		},
		gallery: [
			{
				key: 'studcan/studcan-dashboard-mobile',
				alt: l(
					'StudCan members view on mobile, listing students, organizations and admins with role filters',
					'StudCans medlemsvisning på mobil, med studenter, organisasjoner og administratorer og rollefiltre'
				),
				frame: 'phone',
				caption: l(
					'Every actor in the course — students, organizations, admins — in one model with role-based views.',
					'Alle aktørene i emnet — studenter, organisasjoner, administratorer — i én modell med rollebaserte visninger.'
				)
			},
			{
				key: 'studcan/studcan-intake-form-mobile',
				alt: l(
					'StudCan internship browser on mobile with technology area filters',
					'StudCans praksisutforsker på mobil med filtre for teknologiområder'
				),
				frame: 'phone',
				caption: l(
					'Internship intake with structured technology tags, so proposals become comparable instead of free-text.',
					'Praksisinnmelding med strukturerte teknologitagger, så forslagene kan sammenliknes i stedet for å være fritekst.'
				)
			},
			{
				key: 'studcan/studcan-contract-signing-mobile',
				alt: l(
					'StudCan student view showing application status across internships, with an Applied stamp overlay',
					'StudCans studentvisning med søknadsstatus på tvers av praksisplasser, med et «søkt»-stempel'
				),
				frame: 'phone',
				caption: l(
					'Application state made visible: applied, invited, accepted — no more asking by email.',
					'Søknadsstatus gjort synlig: søkt, invitert, akseptert — slutt på å spørre per e-post.'
				)
			}
		],
		overview: [
			l(
				'The “Practical IT Project” course at OsloMet places students in internships. Behind it sat a workflow of emailed contracts, scattered coursework, and internship proposals evaluated by reading attachments — functional, but heavy for the professors running it.',
				'Emnet «Praktisk IT-prosjekt» ved OsloMet plasserer studenter i praksis. Bak det lå en arbeidsflyt av kontrakter på e-post, spredte innleveringer og praksisforslag som ble vurdert ved å lese vedlegg — det fungerte, men var tungt for professorene som drev det.'
			),
			l(
				'StudCan is my working prototype of what that workflow looks like as one product: internship intake and evaluation, contract signing, centralized coursework, and progress snapshots for instructors. I designed and built all of it on my own — research, product model, interface, backend, demo data.',
				'StudCan er min fungerende prototype av hvordan den arbeidsflyten ser ut som ett produkt: innmelding og vurdering av praksisplasser, kontraktsignering, samlede innleveringer og fremdriftsoversikt for undervisere. Jeg designet og bygget alt selv — research, produktmodell, grensesnitt, backend, demodata.'
			)
		],
		challenge: [
			l(
				'The hard part was not the code — it was understanding a workflow that existed mostly in people’s heads and inboxes, then translating it into a data model that fits how the course actually runs: students, organizations, proposals, applications, contracts, deliverables, status.',
				'Det vanskelige var ikke koden — det var å forstå en arbeidsflyt som stort sett fantes i folks hoder og innbokser, og oversette den til en datamodell som passer slik emnet faktisk drives: studenter, organisasjoner, forslag, søknader, kontrakter, leveranser, status.'
			),
			l(
				'A demo for skeptical domain experts also has a specific bar to clear: it has to feel real enough that professors evaluate the workflow, not the prototype.',
				'En demo for skeptiske fageksperter har dessuten en bestemt list å komme over: den må føles ekte nok til at professorene vurderer arbeidsflyten, ikke prototypen.'
			)
		],
		responsibilities: [
			l('Workflow research and product definition', 'Kartlegging av arbeidsflyt og produktdefinisjon'),
			l('Information architecture and UX/UI design', 'Informasjonsarkitektur og UX/UI-design'),
			l(
				'Full-stack implementation: database, backend, frontend',
				'Fullstack-implementasjon: database, backend, frontend'
			),
			l(
				'Demo content and the walkthrough used to present it',
				'Demoinnhold og gjennomgangen som ble brukt i presentasjonen'
			)
		],
		technical: [
			l(
				'Role-based system from day one — student, organization and admin see different capabilities over the same data.',
				'Rollebasert system fra dag én — student, organisasjon og administrator ser ulike muligheter over de samme dataene.'
			),
			l(
				'Internship proposals carry structured technology tags, making filtering and evaluation systematic instead of attachment archaeology.',
				'Praksisforslag har strukturerte teknologitagger, så filtrering og vurdering blir systematisk i stedet for vedleggsarkeologi.'
			)
		],
		outcome: [
			l(
				'A complete, working prototype presented to the professors responsible for the course, built for them and for professors at HiKSU.',
				'En komplett, fungerende prototype presentert for professorene som har ansvar for emnet, bygget for dem og for professorer ved HiKSU.'
			),
			l(
				'It was well received — with plans to redevelop it in Next.js for a potential nationwide launch through Innovation Norge.',
				'Den ble godt mottatt — med planer om å videreutvikle den i Next.js for en mulig nasjonal lansering gjennom Innovasjon Norge.'
			),
			l(
				'Deliberately undeployed: built to prove the workflow, not to run unattended in production.',
				'Bevisst ikke satt i drift: bygget for å bevise arbeidsflyten, ikke for å kjøre alene i produksjon.'
			)
		],
		reflections: [
			l(
				'StudCan is the clearest single example of the full loop: ambiguous situation in, working system out, one person responsible for every layer in between.',
				'StudCan er det tydeligste enkelteksempelet på hele løkka: uklar situasjon inn, fungerende system ut, én person ansvarlig for hvert lag imellom.'
			)
		],
		links: [{ label: 'GitHub', href: 'https://github.com/KrystianMazurkiewicz/StudCan' }]
	},
	{
		slug: 'trashtracker',
		index: '04',
		title: 'TrashTracker',
		proposition: l(
			'An interface concept against household food waste: make consumption visible enough that buying less becomes the easy decision.',
			'Et grensesnittkonsept mot matsvinn i husholdninger: gjør forbruket synlig nok til at det blir lett å kjøpe mindre.'
		),
		io: {
			input: l('what a household buys and throws away', 'hva en husholdning kjøper og kaster'),
			output: l('numbers that change the next shopping trip', 'tall som endrer neste handletur')
		},
		year: '2023',
		status: l('Design concept', 'Designkonsept'),
		type: l('Sustainability concept · team project', 'Bærekraftskonsept · gruppeprosjekt'),
		roles: [l('UX/UI Designer', 'UX/UI-designer'), l('Front-End Developer', 'Frontendutvikler')],
		stack: ['HTML/CSS', 'JavaScript', 'Figma'],
		hero: {
			key: 'trashtracker/trashtracker-shopping-list-mobile',
			alt: l(
				'TrashTracker app screens on three phones, showing the dashboard with a waste gauge and sign-up flow',
				'TrashTracker-skjermer på tre telefoner, med dashbord, svinnmåler og registreringsflyt'
			),
			frame: 'plain'
		},
		gallery: [
			{
				key: 'trashtracker/trashtracker-hero-desktop',
				alt: l(
					'TrashTracker marketing site with the WASTR wordmark and tagline “track your waste”',
					'TrashTrackers nettside med WASTR-logoen og slagordet «track your waste»'
				),
				frame: 'browser',
				caption: l(
					'The concept site: dark, typographic, deliberately unlike the usual leafy-green sustainability template.',
					'Konseptsiden: mørk, typografisk, med vilje ulik den vanlige grønne bærekraftsmalen.'
				)
			},
			{
				key: 'trashtracker/trashtracker-dashboard-mobile',
				alt: l(
					'TrashTracker site footer with navigation, sources and contact information',
					'TrashTrackers bunntekst med navigasjon, kilder og kontaktinformasjon'
				),
				frame: 'phone',
				caption: l(
					'Sources cited in the footer — the concept argues from data, so the data is referenced.',
					'Kilder oppgitt i bunnteksten — konseptet argumenterer med data, så dataene er referert.'
				)
			},
			{
				key: 'trashtracker/trashtracker-expiry-reminders-mobile',
				alt: l(
					'TrashTracker mobile menu with high-contrast navigation',
					'TrashTrackers mobilmeny med navigasjon i høy kontrast'
				),
				frame: 'phone',
				caption: l(
					'Mobile navigation: large targets, high contrast, no decoration doing the content’s job.',
					'Mobilnavigasjon: store trykkflater, høy kontrast, ingen pynt som gjør innholdets jobb.'
				)
			}
		],
		overview: [
			l(
				'TrashTracker (working title WASTR) is a concept aimed at UN Sustainable Development Goal 12 — responsible consumption and production. The premise: households waste food not out of indifference but out of invisibility. Nobody weighs what they throw away.',
				'TrashTracker (arbeidstittel WASTR) er et konsept rettet mot FNs bærekraftsmål 12 — ansvarlig forbruk og produksjon. Premisset: husholdninger kaster mat ikke av likegyldighet, men av usynlighet. Ingen veier det de kaster.'
			),
			l(
				'The concept gives a household a feedback loop: track what is bought and what is wasted, see it as plain numbers, and let the next shopping decision be informed by the last week’s waste.',
				'Konseptet gir husholdningen en tilbakemeldingssløyfe: registrer hva som kjøpes og hva som kastes, se det som enkle tall, og la neste handlebeslutning bygge på forrige ukes svinn.'
			)
		],
		challenge: [
			l(
				'Behavioral products fail in two predictable ways: guilt (people stop opening the app) and noise (people stop reading the charts). The design challenge was an interface that informs without moralizing — closer to a utility meter than a lifestyle app.',
				'Atferdsprodukter feiler på to forutsigbare måter: skyldfølelse (folk slutter å åpne appen) og støy (folk slutter å lese grafene). Designutfordringen var et grensesnitt som informerer uten å moralisere — nærmere en strømmåler enn en livsstilsapp.'
			)
		],
		responsibilities: [
			l('UX research framing and interface design', 'UX-research og grensesnittdesign'),
			l('Visual identity for the concept', 'Visuell identitet for konseptet'),
			l(
				'Front-end implementation of the concept site and app screens',
				'Frontend-implementasjon av konseptsiden og appskjermene'
			)
		],
		technical: [
			l(
				'The dashboard centers one number — waste this week — with everything else one level down. A gauge, a trend, a shopping list informed by what was wasted.',
				'Dashbordet setter ett tall i sentrum — svinn denne uka — med alt annet ett nivå ned. En måler, en trend, en handleliste informert av det som ble kastet.'
			),
			l(
				'Deliberately avoided generic sustainability imagery; the only photo of waste is the real, unglamorous one on the landing page.',
				'Unngikk bevisst generiske bærekraftsbilder; det eneste bildet av avfall er det ekte, uglamorøse på forsiden.'
			)
		],
		outcome: [
			l(
				'A complete design concept with an implemented front end. It was a student team project and a prototype — it never went further, on purpose.',
				'Et komplett designkonsept med implementert frontend. Det var et studentgruppeprosjekt og en prototype — det gikk aldri videre, med vilje.'
			)
		],
		reflections: [
			l(
				'The lesson that stuck: when a product wants to change behavior, restraint in the interface is a feature. The data has to feel like the household’s own information, not an app’s opinion of them.',
				'Lærdommen som satt igjen: når et produkt vil endre atferd, er tilbakeholdenhet i grensesnittet en funksjon. Dataene må føles som husholdningens egen informasjon, ikke appens mening om dem.'
			)
		],
		links: [{ label: 'GitHub', href: 'https://github.com/KrystianMazurkiewicz/TrashTracker' }]
	},
	{
		slug: 'printerspace',
		index: '05',
		title: 'Printerspace',
		proposition: l(
			'A platform for a university makerspace: send a print, see your machine’s state, and stop walking across campus to check on a spool of PLA.',
			'En plattform for et universitets-makerspace: send en utskrift, se maskinens status, og slutt å gå over campus for å sjekke en rull PLA.'
		),
		io: {
			input: l('a 3D model and a question — “is my print done?”', 'en 3D-modell og et spørsmål — «er utskriften min ferdig?»'),
			output: l('machine state you can read from anywhere', 'maskinstatus du kan lese hvor som helst fra')
		},
		year: '2023',
		status: l('Prototype', 'Prototype'),
		type: l('Bachelor’s project · OsloMet makerspace', 'Bacheloroppgave · OsloMet makerspace'),
		roles: [
			l('Team Lead', 'Teamleder'),
			l('UX/UI Designer', 'UX/UI-designer'),
			l('Front-End Developer', 'Frontendutvikler')
		],
		stack: ['React', 'C# / .NET'],
		hero: {
			key: 'printerspace/printerspace-4',
			alt: l(
				'Printerspace login screen with the OsloMet makerspace visible behind a yellow overlay',
				'Printerspaces innloggingsskjerm med OsloMets makerspace synlig bak et gult overlegg'
			),
			frame: 'browser'
		},
		gallery: [
			{
				key: 'printerspace/printerspace-3',
				alt: l(
					'Printerspace mobile home screen with actions: start printing, my prints, FAQ, contact',
					'Printerspaces mobilforside med handlingene: start utskrift, mine utskrifter, FAQ, kontakt'
				),
				frame: 'phone',
				caption: l(
					'Four verbs on the home screen. Operations tools earn trust by being boring in the right places.',
					'Fire verb på forsiden. Driftsverktøy bygger tillit ved å være kjedelige på de riktige stedene.'
				)
			},
			{
				key: 'printerspace/printerspace-1',
				alt: l(
					'Accounts screen listing admins and student users with an option to create a new admin',
					'Kontoskjerm med administratorer og studentbrukere, og mulighet for å opprette ny administrator'
				),
				frame: 'phone',
				caption: l(
					'Admin and student roles — the makerspace staff manage machines, students manage prints.',
					'Administrator- og studentroller — de ansatte håndterer maskiner, studentene håndterer utskrifter.'
				)
			},
			{
				key: 'printerspace/printerspace-2',
				alt: l(
					'Editable FAQ screen where staff can add and edit questions about printing and materials',
					'Redigerbar FAQ-skjerm der ansatte kan legge til og endre spørsmål om utskrift og materialer'
				),
				frame: 'phone',
				caption: l(
					'A staff-editable FAQ, because half of machine “monitoring” is answering the same eight questions.',
					'En FAQ de ansatte kan redigere selv, fordi halvparten av «maskinovervåking» er å svare på de samme åtte spørsmålene.'
				)
			}
		],
		video: {
			src: '/videos/printerspace-walkthrough.mp4',
			posterKey: 'printerspace/printerspace-walkthrough-poster',
			caption: l(
				'36-second walkthrough of the staff flow: registering printers by IP and API key, locking machines, and reading print history.',
				'36 sekunders gjennomgang av personalflyten: registrere skrivere med IP og API-nøkkel, låse maskiner og lese utskriftshistorikk.'
			)
		},
		overview: [
			l(
				'OsloMet’s makerspace runs a fleet of 3D printers used by students. Physical machines plus shared access produces a predictable workflow problem: queues, abandoned prints, and a steady stream of “is it done yet?”.',
				'OsloMets makerspace drifter en flåte 3D-skrivere som brukes av studenter. Fysiske maskiner pluss delt tilgang gir et forutsigbart arbeidsflytproblem: køer, forlatte utskrifter og en jevn strøm av «er den ferdig snart?».'
			),
			l(
				'Printerspace was our bachelor’s project — an international team where I was team lead, UX/UI designer and front-end developer. Students start and track prints remotely, staff manage accounts and answer recurring questions once, and machine state becomes something you check on a phone instead of in person.',
				'Printerspace var bacheloroppgaven vår — et internasjonalt team der jeg var teamleder, UX/UI-designer og frontendutvikler. Studenter starter og følger utskrifter eksternt, ansatte håndterer kontoer og svarer på gjengangerspørsmål én gang, og maskinstatus blir noe du sjekker på telefonen i stedet for ved oppmøte.'
			)
		],
		challenge: [
			l(
				'Hardware-adjacent interfaces have a special obligation: the screen claims something about a physical machine, and the machine does not care what the screen says. Communicating state honestly — printing, queued, failed, unknown — matters more than visual flourish.',
				'Grensesnitt nær maskinvare har en egen forpliktelse: skjermen påstår noe om en fysisk maskin, og maskinen bryr seg ikke om hva skjermen sier. Å kommunisere tilstand ærlig — skriver ut, i kø, feilet, ukjent — betyr mer enn visuell staffasje.'
			)
		],
		responsibilities: [
			l('Leading the project team', 'Ledelse av prosjektteamet'),
			l('UX/UI design for student and staff flows', 'UX/UI-design for student- og personalflytene'),
			l('Front-end implementation', 'Frontend-implementasjon'),
			l('Interface model for machine and print states', 'Grensesnittmodell for maskin- og utskriftstilstander')
		],
		technical: [
			l(
				'Separate mental models for the two audiences: students think in prints (“my prints”), staff think in machines and people (accounts, FAQ, status).',
				'Separate mentale modeller for de to målgruppene: studenter tenker i utskrifter («mine utskrifter»), ansatte tenker i maskiner og mennesker (kontoer, FAQ, status).'
			),
			l(
				'Printers are registered by IP address and API key, and the interface reports machine status as “unknown” when it genuinely is — no invented certainty about physical hardware.',
				'Skrivere registreres med IP-adresse og API-nøkkel, og grensesnittet rapporterer maskinstatus som «ukjent» når den faktisk er det — ingen oppdiktet sikkerhet om fysisk maskinvare.'
			)
		],
		outcome: [
			l(
				'A working prototype of the student and staff front ends, demonstrated in the walkthrough above.',
				'En fungerende prototype av student- og personalgrensesnittene, demonstrert i gjennomgangen over.'
			),
			l(
				'[Add backend/integration status — was it connected to real printers or simulated?]',
				'[Legg til backend-/integrasjonsstatus — var den koblet til ekte skrivere eller simulert?]'
			)
		],
		reflections: [
			l(
				'Printerspace was an early lesson in operational thinking: the interface is a window onto a process that keeps running when the tab is closed.',
				'Printerspace var en tidlig leksjon i driftstenkning: grensesnittet er et vindu mot en prosess som fortsetter å kjøre når fanen lukkes.'
			)
		],
		links: [{ label: 'GitHub', href: 'https://github.com/KrystianMazurkiewicz/Printerspace' }]
	},
	{
		slug: 'python-chatroom',
		index: '06',
		title: l('Python chatroom & bots', 'Python-chatrom og bots'),
		proposition: l(
			'A chatroom built in Python, populated by custom bots — a small, self-contained study in protocols, concurrency and giving software a voice.',
			'Et chatrom bygget i Python, befolket av egne bots — en liten, selvstendig studie i protokoller, samtidighet og det å gi programvare en stemme.'
		),
		io: {
			input: l('sockets, messages, restless curiosity', 'sockets, meldinger, rastløs nysgjerrighet'),
			output: l('a room where humans and bots converse', 'et rom der mennesker og bots snakker sammen')
		},
		year: '2022',
		status: l('Code study', 'Kodestudie'),
		type: l('Networking study · personal project', 'Nettverksstudie · personlig prosjekt'),
		roles: [l('Developer', 'Utvikler')],
		stack: ['Python'],
		hero: {
			placeholder: l(
				'Terminal or client view of the chatroom with bots responding. Replace with a real capture, or keep the schematic.',
				'Terminal- eller klientvisning av chatrommet med bots som svarer. Erstatt med et ekte opptak, eller behold skissen.'
			),
			ratio: '16 / 10'
		},
		gallery: [],
		overview: [
			l(
				'A Python chatroom with custom bots as participants. Projects like this one are where the underlying mechanics get learned for real: what a protocol actually is, what happens when two clients write at once, how a bot decides it has been spoken to.',
				'Et Python-chatrom med egne bots som deltakere. Det er i prosjekter som dette den underliggende mekanikken læres på ordentlig: hva en protokoll faktisk er, hva som skjer når to klienter skriver samtidig, hvordan en bot avgjør at den er blitt snakket til.'
			)
		],
		technical: [
			l(
				'[Add networking model — sockets/threads/async, and how clients connect]',
				'[Legg til nettverksmodell — sockets/tråder/async, og hvordan klienter kobler til]'
			),
			l(
				'[Add bot behavior — what the bots respond to and how they are structured]',
				'[Legg til bot-atferd — hva botene reagerer på og hvordan de er strukturert]'
			),
			l(
				'[Add the main technical lesson — what broke, and what fixed it]',
				'[Legg til den viktigste tekniske lærdommen — hva som røk, og hva som fikset det]'
			)
		],
		outcome: [
			l(
				'[Add current state of the code and whether it still runs]',
				'[Legg til kodens nåværende tilstand og om den fortsatt kjører]'
			)
		],
		reflections: [
			l(
				'Kept in the portfolio deliberately: small systems built from scratch are where full-stack intuition comes from. Frameworks abstract the network; this project was the network.',
				'Beholdt i porteføljen med vilje: små systemer bygget fra bunnen er der fullstack-intuisjonen kommer fra. Rammeverk abstraherer bort nettverket; dette prosjektet var nettverket.'
			)
		],
		links: [{ label: 'GitHub', href: 'https://github.com/KrystianMazurkiewicz/PythonChatroom' }]
	},
	{
		slug: 'local-ai',
		index: '07',
		title: l('Local AI — Gemma via Ollama', 'Lokal AI — Gemma via Ollama'),
		proposition: l(
			'An experimental chat interface for a language model running entirely on my own machine. No API, no cloud, no data leaving the room.',
			'Et eksperimentelt chatgrensesnitt for en språkmodell som kjører helt og holdent på min egen maskin. Ingen API, ingen sky, ingen data forlater rommet.'
		),
		io: {
			input: l('a prompt and a consumer GPU', 'en prompt og et vanlig skjermkort'),
			output: l('streamed tokens, fully offline', 'strømmede tokens, helt uten nett')
		},
		year: l('Ongoing', 'Pågående'),
		status: l('Experiment', 'Eksperiment'),
		type: l('AI experiment · JavaScript + Ollama', 'AI-eksperiment · JavaScript + Ollama'),
		roles: [l('Developer', 'Utvikler')],
		stack: ['JavaScript', 'Ollama', 'Gemma'],
		hero: {
			placeholder: l(
				'Chat interface streaming a local Gemma response, with model/latency readout. Replace with a real capture of the experiment.',
				'Chatgrensesnitt som strømmer et lokalt Gemma-svar, med modell- og latensavlesning. Erstatt med et ekte opptak av eksperimentet.'
			),
			ratio: '16 / 10'
		},
		gallery: [],
		overview: [
			l(
				'An interface for running Google’s Gemma models locally through Ollama. It exists to answer practical questions: how good is local inference on consumer hardware, what does streaming UX feel like without network latency, and what becomes possible when privacy is the default rather than a promise.',
				'Et grensesnitt for å kjøre Googles Gemma-modeller lokalt gjennom Ollama. Det finnes for å besvare praktiske spørsmål: hvor god er lokal inferens på vanlig maskinvare, hvordan føles strømmende UX uten nettverkslatens, og hva blir mulig når personvern er standarden og ikke et løfte.'
			),
			l(
				'This is an experiment, not a product — and that is the point. Locally hosted models are a serious alternative for privacy-sensitive workloads, and the findings feed directly into how Talent AutoPilot thinks about AI pipelines.',
				'Dette er et eksperiment, ikke et produkt — og det er poenget. Lokalt hostede modeller er et seriøst alternativ for personvernsensitive oppgaver, og funnene går rett inn i hvordan Talent AutoPilot tenker om AI-pipelines.'
			)
		],
		technical: [
			l(
				'Token streaming from Ollama’s local API into a reactive UI — the rendering has to keep up with the model, not the other way around.',
				'Token-strømming fra Ollamas lokale API inn i et reaktivt grensesnitt — renderingen må holde følge med modellen, ikke omvendt.'
			),
			l(
				'Resource awareness as a UX concern: model size, context length and memory pressure are user-visible facts on local hardware, not infrastructure trivia.',
				'Ressursbevissthet som UX-tema: modellstørrelse, kontekstlengde og minnepress er synlige fakta for brukeren på lokal maskinvare, ikke infrastrukturtrivia.'
			),
			l(
				'[Add hardware details and which Gemma variants run acceptably]',
				'[Legg til maskinvaredetaljer og hvilke Gemma-varianter som kjører akseptabelt]'
			)
		],
		outcome: [
			l(
				'A working local chat interface used for ongoing experimentation.',
				'Et fungerende lokalt chatgrensesnitt i løpende bruk til eksperimentering.'
			),
			l(
				'[Add a screenshot or short capture of the interface]',
				'[Legg til et skjermbilde eller kort opptak av grensesnittet]'
			)
		],
		reflections: [
			l(
				'Local models change the economics of experimenting: when inference is free and private, you try things an API bill would veto.',
				'Lokale modeller endrer økonomien i eksperimentering: når inferens er gratis og privat, prøver du ting en API-faktura ville lagt ned veto mot.'
			)
		],
		links: [
			{ label: 'GitHub', href: 'https://github.com/KrystianMazurkiewicz/ollama-agent-ui-gemma4b' }
		]
	}
];

export const featured = projects.filter((p) => p.featured);
export const prototypes = projects.filter((p) => !p.featured);

export function getProject(slug: string) {
	return projects.find((p) => p.slug === slug);
}

export function neighbours(slug: string) {
	const i = projects.findIndex((p) => p.slug === slug);
	return {
		prev: projects[(i - 1 + projects.length) % projects.length],
		next: projects[(i + 1) % projects.length]
	};
}

export function isPending(s: Txt) {
	return (typeof s === 'string' ? s : s.en).startsWith('[');
}

export function isPlaceholderMedia(m: CaseMedia): m is CasePlaceholderImage {
	return 'placeholder' in m;
}
