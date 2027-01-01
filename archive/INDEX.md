# Archive Index

Append-only log of headlines sent in past briefs. The daily routine writes to
this file at the end of Stage 4 (Publish & Archive), and reads from it at the
start of Stage 0 (Load history) to build the dedup EXCLUDE set covering the
last 2-3 days.

## Format

One item per line, tab-separated, four fields:

```
date<TAB>headline<TAB>short-hash<TAB>key-entities
```

- `date` — ISO date the item was sent, e.g. `2026-06-05`.
- `headline` — the headline as it appeared in the brief.
- `short-hash` — an 8-character hash derived from the canonical story (used
  for fast exact-match dedup).
- `key-entities` — comma-separated named entities (people, orgs, places,
  tickers) used for fuzzy dedup. See `dedup.md` for the matching rules.

## Example format

```
2026-06-03	Fed holds rates steady, signals one cut by year-end	a1b2c3d4	Federal Reserve, Jerome Powell, FOMC, USD
2026-06-03	Singapore GDP revised up to 3.4% on services strength	e5f6a7b8	MAS, MTI, Singapore, SGD
2026-06-04	OpenAI announces new enterprise tier with on-prem option	9c0d1e2f	OpenAI, Sam Altman, Microsoft, enterprise AI
```

The rows above are illustrative only. The real log begins below this line and
is empty until the first run.

---
2026-06-05	Singapore Airlines in talks to order at least 50 wide-body jets	d99e2ba0	Singapore Airlines,Airbus,Boeing,wide-body jet order
2026-06-05	221 people under police investigation in Singapore over S$9 million in scams	79929900	Singapore Police Force,scams,money mules
2026-06-05	Southwest monsoon reaches Kerala, three days later than normal	843571d4	IMD,Kerala,southwest monsoon
2026-06-05	RBI holds key interest rate at 5.25% for a third straight meeting	19ca801d	RBI,Sanjay Malhotra,repo rate,monetary policy
2026-06-05	Five Eyes alliance warns China is recruiting through fake job ads	e1a5b150	Five Eyes,China,espionage,LinkedIn
2026-06-05	Israel and Lebanon agree to a conditional ceasefire; Hezbollah rejects it	0bc272de	Israel,Lebanon,Hezbollah,ceasefire
2026-06-05	US House passes Russia sanctions and Ukraine aid bill, defying Trump	f8d1aff1	US House,Russia sanctions,Ukraine aid,Trump
2026-06-05	Apple's WWDC opens June 8 with a Gemini-powered Siri revamp expected	171b7b7b	Apple,WWDC,Siri,Google Gemini
2026-06-05	Broadcom shares drop despite surging AI chip revenue	76ec0b52	Broadcom,Hock Tan,AI chips,earnings
2026-06-05	Andreeva beats Kostyuk to reach her first French Open final	c7579b94	Mirra Andreeva,Marta Kostyuk,French Open,Roland Garros
2026-06-05	French Open men's title left wide open after Sinner, Alcaraz and Djokovic exits	5296841a	French Open,Alexander Zverev,Jannik Sinner,Carlos Alcaraz
2026-06-06	Singapore braces for warmer, drier weather and higher haze risk as El Niño develops	f4113d98	Meteorological Service Singapore,El Nino,haze
2026-06-06	HDB launches June BTO exercise with 6,900 flats as resale prices dip for first time since 2019	3a8d5061	HDB,BTO,resale prices
2026-06-06	India's economy grows 7.8% in Q4 and 7.7% for FY26, keeping its fastest-growing major economy tag	4aa46b26	India GDP,FY26,MoSPI
2026-06-06	Modi meets Venezuela's Delcy Rodríguez as India expands Venezuelan oil imports	d98bba0b	Modi,Delcy Rodriguez,Venezuela,oil
2026-06-06	Update: Southwest monsoon advances into Karnataka, Tamil Nadu and Goa	37824284	IMD,southwest monsoon,Karnataka,Tamil Nadu,Goa
2026-06-06	Government sets Parliament's monsoon session for July 21 to August 12	e96d57e5	Kiren Rijiju,Parliament,monsoon session,Operation Sindoor
2026-06-06	Update: Israel keeps striking southern Lebanon despite US-brokered deal, killing at least five	16eeb650	Israel,Lebanon,Hezbollah,ceasefire
2026-06-06	US House votes 215-208 to limit Trump's war powers on Iran	f04e6801	US House,Iran war,war powers resolution,Trump
2026-06-06	South Korea's ruling party sweeps local elections but loses Seoul	7cc167d5	South Korea,Democratic Party,local elections,Oh Se-hoon
2026-06-06	EU unveils tech sovereignty package to cut reliance on US and Chinese technology	47bdf16b	European Commission,tech sovereignty,Chips Act,cloud AI
2026-06-06	EU regulators put Nvidia's AI-chip business under antitrust scrutiny	3369d0e7	European Union,Nvidia,antitrust,AI chips
2026-06-06	US adds 172,000 jobs in May as unemployment holds at 4.3%	99510f9f	US jobs report,nonfarm payrolls,unemployment,Federal Reserve
2026-06-06	Brent crude hovers near $95 as Strait of Hormuz crisis keeps oil elevated	99fb2907	Brent crude,oil prices,Strait of Hormuz,Iran
2026-06-06	England set New Zealand 254 to win first Test as Black Caps reach 36-3	f862df0f	England,New Zealand,Lord's,Test cricket
2026-06-06	Update: Zverev reaches French Open final and will face Cobolli	9c5d03b7	French Open,Alexander Zverev,Flavio Cobolli,Roland Garros
2026-06-06	Hamilton leads Ferrari 1-2 in Monaco practice ahead of qualifying	7f5af0da	Monaco Grand Prix,Lewis Hamilton,Ferrari,Charles Leclerc
2026-06-07	Workers' Party calls special conference on Pritam Singh's future after court upholds conviction	d7805e18	Workers' Party,Pritam Singh,cadres conference,conviction
2026-06-07	Singapore to ease hotel restrictions at Boat Quay and Beach Road heritage precincts	38f59ace	Chee Hong Tat,Boat Quay,Beach Road,hotels
2026-06-07	Another Singaporean arrested in Malaysia over Cambodia-based scam syndicate	d64c8189	Singapore Police Force,Malaysia,Cambodia,scam syndicate
2026-06-07	Singapore to screen 2026 World Cup matches free at community venues	d2a74d8c	Singapore,FIFA World Cup,community clubs,free screenings
2026-06-07	India designates Surha Tal in Uttar Pradesh as its 100th Ramsar wetland site	a77dffdd	Surha Tal,Ramsar site,Uttar Pradesh,Narendra Modi
2026-06-07	Oil India reports second Andaman offshore gas discovery	df3a72ab	Oil India,Andaman,Vijayapuram-3,Hardeep Singh Puri
2026-06-07	Indian rupee hovers near record low against the dollar as markets stay cautious	fd789d6e	Indian rupee,US dollar,Sensex,Nifty
2026-06-07	India hosts 11th BRICS foreign-policy planning dialogue in New Delhi	37d178c3	India,BRICS,New Delhi,foreign policy dialogue
2026-06-07	Russia and Ukraine trade large overnight strikes; Kyiv hits St Petersburg	619fa17c	Russia,Ukraine,St Petersburg,Zelensky,Putin
2026-06-07	Peru holds presidential election this weekend in a polarized, tight race	68c85944	Peru,presidential election,Latin America
2026-06-07	Suno raises $400 million at a $5.4 billion valuation despite copyright lawsuits	06f4703a	Suno,AI music,Series D,copyright lawsuits
2026-06-07	Coralogix raises $200 million to monitor AI agents	9b75ecf1	Coralogix,AI agents,observability,funding
2026-06-07	Update: Apple's WWDC opens Monday with its biggest Siri overhaul in years	3b1aacec	Apple,WWDC,Siri,iOS 27
2026-06-07	Wall Street's chip stocks tumble, wiping over $1 trillion in value	d76de09a	Nasdaq,S&P 500,chip stocks,Nvidia
2026-06-07	Amazon unveils new warehouse robot as Big Tech AI layoffs continue	ed973a0e	Amazon,warehouse robot,Tye Brady,AI layoffs
2026-06-07	SpaceX sets fixed $135-a-share price in $75 billion IPO	4e1c1b03	SpaceX,IPO,Nasdaq,Elon Musk
2026-06-07	Update: Andreeva wins French Open for her first Grand Slam title	30ddcbf5	Mirra Andreeva,Maja Chwalinska,French Open,Roland Garros
2026-06-07	Update: Antonelli takes maiden Monaco pole as Leclerc crashes	522aa87f	Kimi Antonelli,Monaco Grand Prix,Max Verstappen,Charles Leclerc
2026-06-07	Update: England close on Lord's win as Robinson rips through New Zealand	fcab1a25	England,New Zealand,Lord's,Ollie Robinson
2026-06-08	Luxury superyacht Eagle Wings III partially sinks after fire at Sentosa Cove marina	684c564b	eagle wings iii,sentosa cove,one15 marina,scdf,yacht fire
2026-06-08	Singapore orders platforms to block inflammatory online posts targeting its Indian community	84078493	singapore,josephine teo,indian community,social media,police directions
2026-06-08	Singaporean, 20, dies in Malaysia crash days before his NS passing-out parade	fbd1fb3b	singaporean,malaysia,north-south expressway,national service,road accident
2026-06-08	Pashinyan's Civil Contract heads for big Armenia election win in early results	090463f1	nikol pashinyan,civil contract,armenia,parliamentary election
2026-06-08	Israel keeps up Gaza strikes as ceasefire talks resume in Cairo	e8b1c6f3	israel,gaza,hamas,cairo talks,ceasefire
2026-06-08	Drone strike on a North Kordofan market kills at least 11 in Sudan	25172bbd	sudan,north kordofan,abu zaeima,drone strike,rsf
2026-06-08	Update: WWDC opens with a Gemini-powered Siri overhaul expected	64fe0ef7	apple,wwdc,siri,google gemini,tim cook
2026-06-08	OPEC+ agrees a fourth output-target increase since the Strait of Hormuz closure	7f3666ee	opec+,oil output,strait of hormuz,brent crude
2026-06-08	Update: Zverev beats Cobolli in five sets for his first Grand Slam title at the French Open	78312969	alexander zverev,flavio cobolli,french open,roland garros
2026-06-08	Update: Antonelli wins chaotic Monaco Grand Prix as Verstappen retires on lap one	89e06c88	kimi antonelli,monaco grand prix,max verstappen,lewis hamilton
2026-06-08	Update: England beat New Zealand by 115 runs to win the first Test at Lord's	6e167120	england,new zealand,lords,ollie robinson,test cricket
2026-06-08	Shreyas Iyer named India's new T20I captain for the England and Ireland tour	d8f5f8ea	shreyas iyer,india t20i,england tour,vaibhav sooryavanshi
2026-06-09	PM Wong says AI can be a game changer for labour-short Singapore	d37791ee	lawrence wong,artificial intelligence,productivity,singapore
2026-06-09	Singapore eyes deeper ASEAN connectivity amid new US-China dynamic, says PM Wong	d246dc2a	singapore,asean,us-china,lawrence wong
2026-06-09	Sensex falls 719 points as Iran-Israel strikes spike crude and rattle markets	c2c7f543	sensex,nifty,iran-israel,crude oil
2026-06-09	India and US likely to sign first tranche of trade deal by July, says Goyal	820fa702	india,united states,trade deal,piyush goyal
2026-06-09	Delhi swelters as heat index tops 45 degrees with monsoon weeks away	5137b0af	delhi,heatwave,imd,monsoon
2026-06-09	Magnitude 7.8 earthquake strikes southern Philippines, killing at least 32	482aaf7f	philippines,earthquake,sarangani,tsunami
2026-06-09	Israel and Iran halt strikes after trading missile fire, leaving ceasefire on edge	a154a348	israel,iran,missile strikes,ceasefire
2026-06-09	Update: Peru's presidential runoff too close to call as Fujimori holds narrow lead	c2a14557	peru,presidential runoff,keiko fujimori,roberto sanchez
2026-06-09	Update: Apple unveils overhauled, Gemini-powered Siri and iOS 27 at WWDC	e2036b69	apple,wwdc,siri,ios 27,google gemini
2026-06-09	Apple stakes its AI future on Google's Gemini in multi-year Siri deal	7d0af034	apple,google gemini,siri,artificial intelligence
2026-06-09	Update: Wall Street rebounds as chip stocks recover and Micron jumps 10%	fdb3a42c	wall street,nasdaq,s&p 500,micron
2026-06-09	Brent crude whipsaws on Iran-Israel strikes, spiking above $97 before easing	d0e6b668	brent crude,oil,strait of hormuz,iran-israel
2026-06-09	Update: SpaceX sets June 12 Nasdaq debut as IPO roadshow gets under way	37a1772a	spacex,ipo,nasdaq,elon musk
2026-06-09	Update: MCC apologises for Lord's pitch after England's 115-run win over New Zealand	ac465d5e	mcc,lords,england,new zealand,ollie robinson
2026-06-09	Grass-court season opens at Queen's with Rybakina the top seed	09abf447	queens club,grass season,elena rybakina,wta
2026-06-10	HDB to offer about 6,900 BTO flats in June, 2,520 with sub-three-year waits	88a7b696	hdb,bto,sembawang,ang mo kio,housing
2026-06-10	Singapore steps up enforcement against illegal gambling during the World Cup	2399aff1	singapore,illegal gambling,world cup,mha,enforcement
2026-06-10	Wong says Singapore far from its 6.9 million population cap as fertility hits record low	8cf45818	lawrence wong,population,fertility,singapore,disinformation
2026-06-10	Singapore to pursue free trade deal with East African bloc, its first in Africa	498e92c0	singapore,east african community,free trade agreement,africa
2026-06-10	Update: Sensex rebounds 394 points as RBI forex measures lift bank stocks	d20eaa82	sensex,nifty,rbi,forex swap,psu banks
2026-06-10	IMD issues red alert for coastal Karnataka as monsoon strengthens over the south	bd3219f8	imd,karnataka,monsoon,red alert,kerala
2026-06-10	Air India Delhi-Bengaluru flight suffers tail strike on landing; DGCA opens probe	6e22b5b2	air india,bengaluru,tail strike,dgca,a321
2026-06-10	Studds shares jump as West Bengal helmet crackdown drives record May sales	7fde034a	studds,west bengal,helmet,shares
2026-06-10	Update: Israel strikes Lebanese port of Tyre after ordering the whole city to evacuate	ae67fb95	israel,lebanon,tyre,iran,evacuation
2026-06-10	Update: Peru runoff flips as leftist Roberto Sanchez edges ahead of Fujimori	8afe635c	peru,roberto sanchez,keiko fujimori,runoff
2026-06-10	Xi and Kim pledge closer ties at first China-North Korea summit in seven years	4530efe1	xi jinping,kim jong un,north korea,china,pyongyang
2026-06-10	Israeli strikes kill at least nine in Gaza as factions resume Cairo ceasefire talks	7ad475a1	israel,gaza,hamas,cairo,ceasefire
2026-06-10	Anthropic releases Claude Fable 5, opening its Mythos-class model to the public	4413c287	anthropic,claude fable 5,mythos,ai model
2026-06-10	OpenAI confirms confidential filing for a US stock market listing	fbbac8de	openai,ipo,sec,chatgpt
2026-06-10	Signal warns UK device-scanning plan would put everyone's privacy at risk	14290ff6	signal,uk,device scanning,privacy,starmer
2026-06-10	US adds Alibaba, Baidu and BYD to its list of Chinese military companies	ca37536d	united states,alibaba,baidu,byd,chinese military companies
2026-06-10	Update: Wall Street slips as chip rally fizzles and the S&P 500 eases	919a1b19	wall street,s&p 500,nasdaq,dow,chip stocks
2026-06-10	Update: SpaceX prices its IPO at $135 a share ahead of June 12 debut	ae7cbc3d	spacex,ipo,nasdaq,elon musk
2026-06-10	UK competition watchdog opens probe into Paramount's $110bn Warner Bros deal	b5a7c2ef	paramount,warner bros,cma,takeover
2026-06-10	Gold holds above $4,300 an ounce as geopolitical risk sustains safe-haven demand	acafc071	gold,safe haven,dollar,prices
2026-06-10	Bangladesh beat Australia by 86 runs in first ODI at Mirpur	2142f865	bangladesh,australia,odi,mosaddek hossain,mirpur
2026-06-10	Raducanu routs Blinkova 6-0, 6-3 in her Queen's opener	fc947d3f	raducanu,blinkova,queens,wta
2026-06-10	Mannarino ends Diallo's 's-Hertogenbosch title defence in three sets	09cd3a95	mannarino,diallo,s-hertogenbosch,libema open
2026-06-10	Antonelli wins chaotic Monaco Grand Prix to extend his title lead	4b4b2c81	antonelli,hamilton,verstappen,monaco,f1
2026-06-10	Pliskova fights back to beat Nottingham champion Kessler at Queen's	73f04546	pliskova,kessler,queens,wta
2026-06-11	Driver who staged 73 traffic accidents for insurance payouts jailed 32 weeks	d124ae7d	singapore,staged accidents,insurance fraud,court,jail
2026-06-11	Singapore lines up free World Cup screenings as Mediacorp airs 28 matches free-to-air	33b4dffb	singapore,world cup,mediacorp,community clubs,screenings
2026-06-11	Economists cut Singapore's 2026 growth forecast to 1.7% as Gulf conflict bites	f7c09369	singapore,mas survey,growth forecast,monetary policy
2026-06-11	Modi becomes India's longest-serving elected PM as NDA marks 12 years in power	0c023d36	narendra modi,nda,nehru,longest-serving pm,congress
2026-06-11	Fitch cuts India's FY27 growth forecast to 6.4%, citing the US-Iran war	278d7573	fitch,india,gdp forecast,us-iran war
2026-06-11	Monsoon advances into the northeast as Delhi braces for a wet spell	40815a28	monsoon,imd,northeast,delhi,western disturbance
2026-06-11	RBI deputy governor Swaminathan reappointed for two more years	9c967b78	rbi,swaminathan janakiraman,deputy governor,reappointment
2026-06-11	Update: US strikes Iran after Apache downed in Hormuz; Iran hits Gulf bases	1c880c45	united states,iran,strait of hormuz,gulf bases,apache
2026-06-11	Update: Israel keeps up Lebanon strikes, says its campaign is far from over	c4abe78f	israel,lebanon,tyre,katz,hezbollah
2026-06-11	UK leaders urge calm after Belfast stabbing sparks anti-immigration protests	5f8395cf	united kingdom,belfast,northern ireland,protests,stabbing
2026-06-11	Largest-ever World Cup kicks off as Mexico hosts South Africa	fcf274e1	fifa world cup,mexico,south africa,north america
2026-06-11	Update: Apple shares slide after WWDC as Wall Street splits on the Gemini-Siri bet	3d1a8030	apple,wwdc,siri,google gemini,shares
2026-06-11	Microsoft ships its largest-ever Patch Tuesday, fixing about 200 flaws	846def98	microsoft,patch tuesday,zero-day,windows,security
2026-06-11	Nvidia races to meet surging China demand for its H200 AI chips	05eb4919	nvidia,h200,china,tsmc,ai chips
2026-06-11	US inflation jumps to 4.2%, a three-year high, as energy costs surge	4cf3794b	united states,cpi,inflation,energy,federal reserve
2026-06-11	Update: Wall Street tumbles as hot CPI and US-Iran strikes hit stocks	7e9af41b	wall street,dow,nasdaq,s&p 500,cpi
2026-06-11	Oil swings as US-Iran strikes rattle the Strait of Hormuz	172b824f	brent crude,oil,strait of hormuz,us-iran,inventories
2026-06-11	Update: SpaceX IPO four times oversubscribed before its June 12 debut	3627055e	spacex,ipo,nasdaq,elon musk
2026-06-11	Maybank says it has funnelled $4.9 billion into the Johor-Singapore economic zone	82c3f833	maybank,johor-singapore sez,investment,family offices
2026-06-11	India lose Kohli and Hardik Pandya to injury before Afghanistan ODIs	974e3282	india,virat kohli,hardik pandya,afghanistan,injury
2026-06-11	India thrash Afghanistan by an innings and 300 runs in one-off Test	d97cb0c2	india,afghanistan,test,shubman gill,manav suthar
2026-06-11	Defending champion Tatjana Maria beats Sakkari at Queen's	ebc948ba	tatjana maria,maria sakkari,queens,wta
2026-06-11	Eala and Cirstea also reach the Queen's second round	c8d7fb91	alexandra eala,sorana cirstea,queens,wta
2026-06-12	Singapore brings forward S$500 CDC vouchers to June 11 as Gulf conflict lifts costs	90ea7f47	singapore,cdc vouchers,cost of living,fuel prices
2026-06-12	Workers told to reapply for overseas roles are still retrenched, MOM and NTUC say	54223fed	singapore,retrenchment,mom,ntuc,jobs
2026-06-12	Singapore police warn of resurgent concert-ticket and impersonation scams	9173956c	singapore,police,scams,ica,impersonation
2026-06-12	Singapore Airlines keeps Dubai route suspended as Gulf airspace stays volatile	a9c6a64a	singapore airlines,dubai,gulf conflict,airspace,scoot
2026-06-12	Three Indian seafarers killed in US strike on tanker off Oman; New Delhi summons US envoy	15211ac0	india,seafarers,mt settebello,oman,united states
2026-06-12	Naga body enforces 24-hour Manipur shutdown after six abducted villagers found dead	f80546a7	manipur,united naga council,shutdown,kangpokpi,kuki
2026-06-12	India's forex reserves rise to $682.32 billion in latest RBI data	771c1dd3	india,forex reserves,rbi,rupee
2026-06-12	West Bengal becomes 36th state to roll out Ayushman Bharat health scheme	a6bf9b17	west bengal,ayushman bharat,pm-jay,health insurance
2026-06-12	Update: Trump calls off Iran strikes, says ceasefire-and-Hormuz deal is close	ab897bb5	united states,iran,trump,strait of hormuz,ceasefire
2026-06-12	Update: Northern Ireland sees second night of unrest after Belfast stabbing	87e3212c	northern ireland,belfast,unrest,stabbing,protests
2026-06-12	Saudi Arabia lifts five-year ban on Lebanese imports in sign of thaw	00408ed8	saudi arabia,lebanon,import ban,mohammed bin salman,aoun
2026-06-12	China bars Philippine defence chief Teodoro over South China Sea remarks	503d73f2	china,philippines,teodoro,south china sea,sanctions
2026-06-12	Largest-ever World Cup opens as hosts Mexico beat South Africa 2-0	81b2de4b	fifa world cup,mexico,south africa,north america
2026-06-12	EU orders Meta to open WhatsApp to rival AI assistants	2a60cb54	european union,meta,whatsapp,digital markets act,ai
2026-06-12	OpenAI teams with Oracle to sell its models and Codex through OCI	3922a354	openai,oracle,oci,codex,cloud
2026-06-12	Qualcomm strikes ByteDance deal to supply AI data-centre chips	c2328726	qualcomm,bytedance,ai chips,data centre,doubao
2026-06-12	OpenAI says Chinese operations used ChatGPT for covert influence content	de9a5346	openai,chatgpt,china,influence operations,disinformation
2026-06-12	Update: Wall Street surges as Trump cancels Iran strikes	726f32ab	wall street,s&p 500,dow,nasdaq,iran
2026-06-12	Oracle shares slide about 8% on plan to raise $20 billion for AI build-out	7dfd9278	oracle,shares,ai capex,fundraising
2026-06-12	Update: Oil tumbles as Trump cancels Iran strikes and touts Hormuz deal	09b5e7cd	oil,brent crude,strait of hormuz,iran,us
2026-06-12	US wholesale prices post biggest annual jump in over three years	7a8aabc4	united states,producer prices,ppi,inflation,federal reserve
2026-06-12	Bangladesh beat Australia to clinch their first ODI series win over Australia	ed4d79d8	bangladesh,australia,odi series,mirpur,cricket
2026-06-12	Iva Jovic upsets Eala to reach her first Queen's quarter-final	e9576f78	iva jovic,alexandra eala,queens,wta,tennis
2026-06-12	Pliskova reaches Queen's quarter-finals after Mboko retires	1a45deca	karolina pliskova,victoria mboko,queens,wta,tennis
2026-06-12	Anisimova advances to the Queen's quarter-finals	812067ca	amanda anisimova,laura siegemund,queens,wta,tennis
2026-06-13	Three dead after supply boat sinks off Pasir Panjang Terminal in collision	0f3b10b0	singapore,pasir panjang,supply boat,collision,mpa
2026-06-13	Heavy downpours end Singapore's warm spell, bringing 2026's coolest day	7f5a0824	singapore,weather,rain,temperature
2026-06-13	PM Wong to deliver National Day Rally on Aug 23	2f33ba80	lawrence wong,national day rally,singapore
2026-06-13	India marks one year since the Air India AI-171 crash that killed 260	9d17a5e5	air india,ai-171,ahmedabad,crash,anniversary
2026-06-13	IMD issues red alert for Delhi as storms and heavy rain sweep 15 states	ea18b7e4	imd,delhi,red alert,rain,kerala
2026-06-13	FSSAI issues notices to Nestle, KFC and Flipkart over hygiene complaints	8670371e	fssai,nestle,kfc,flipkart,food safety
2026-06-13	Indian shares slip and rupee weakens as Middle East tensions and outflows weigh	a6f2f89e	sensex,rupee,fpi outflows,middle east,crude
2026-06-13	Update: Pakistan says final text of US-Iran deal reached as Trump eyes weekend signing	f4f77a71	united states,iran,pakistan,trump,ceasefire
2026-06-13	China arrests US scholar Min Zin on suspicion of espionage	cfc3c454	china,min zin,espionage,myanmar,united states
2026-06-13	Canada earn first World Cup point in 1-1 draw with Bosnia as USA open at home	b47affa8	fifa world cup,canada,bosnia,united states,larin
2026-06-13	Al-Qaeda-linked JNIM blockade pushes Mali's junta into deepening crisis	009303b3	mali,jnim,bamako,goita,blockade
2026-06-13	OpenAI acquires cloud startup Ona to power long-running Codex agents	101feb2e	openai,ona,gitpod,codex,acquisition
2026-06-13	Jeff Bezos's Prometheus raises $12 billion at a $41 billion valuation	033ab4c3	prometheus,jeff bezos,funding,physical ai,vik bajaj
2026-06-13	Datadog veterans launch AI coding startup Niteshift with $7 million seed	615ceb37	niteshift,datadog,ai coding,greylock,seed
2026-06-13	Jedify raises $24 million to give AI agents business context	a46ac5a5	jedify,norwest,ai agents,series a,enterprise
2026-06-13	Update: SpaceX soars 19% in record stock-market debut	86225484	spacex,ipo,spcx,nasdaq,elon musk
2026-06-13	Update: Wall Street rises a second day on US-Iran peace hopes	dfa3dfd6	wall street,s&p 500,dow,nasdaq,iran
2026-06-13	US Justice Department clears Paramount's $110 billion Warner Bros takeover	5b3ebd2d	paramount,warner bros,justice department,antitrust,merger
2026-06-13	Update: Oil extends slide toward $85 as US-Iran deal nears Hormuz reopening	63a12b0d	oil,crude,strait of hormuz,iran,us
2026-06-13	Boulter stuns top seed Rybakina to reach Queen's semi-finals	92d2bc8b	katie boulter,elena rybakina,queens,wta,tennis
2026-06-13	Teenager Jovic beats Anisimova for first top-five win at Queen's	3828ee1a	iva jovic,amanda anisimova,queens,wta,tennis
2026-06-13	Vekic downs Pliskova to complete Queen's semi-final lineup	fd14e9d3	donna vekic,karolina pliskova,queens,wta,tennis
2026-06-13	India begin first-ever ODI series against Afghanistan in Dharamsala	36c41ac8	india,afghanistan,odi series,dharamsala,cricket
2026-06-14	Six taken to hospital, about 120 evacuated after Sengkang HDB fire	03a16f6a	singapore,sengkang,hdb fire,evacuation
2026-06-14	About 80 firefighters battle chemical-waste warehouse blaze in Tuas	050ce2f2	singapore,tuas,warehouse fire,scdf
2026-06-14	HDB June BTO launch offers about 6,900 flats, including first Bishan project in 40 years	ef76cba2	singapore,hdb,bto,bishan
2026-06-14	Singapore's IMDA and Microsoft sign pact on safe access to frontier AI models	c8c4b04d	singapore,imda,microsoft,ai
2026-06-14	First batch of nine women officers commissioned at IMA in Dehradun	6c1768ff	india,ima,women officers,murmu
2026-06-14	India's retail inflation rises to 3.93% in May as food and fuel costs climb	edfbaeca	india,cpi,inflation,rbi
2026-06-14	Supreme Court calls homemakers 'nation builders', sets ₹30,000 notional income	225566ff	supreme court,homemakers,notional income,compensation
2026-06-14	Noida International Airport set to open to commercial flights on June 15	d9dfc8a5	india,noida airport,jewar,indigo
2026-06-14	Update: Trump says US-Iran deal to be signed Sunday; Iran disputes timeline	c1ddd2b1	united states,iran,trump,hormuz,ceasefire
2026-06-14	US strike kills Tren de Aragua gang leader 'Niño Guerrero', Trump says	e4dcc193	united states,venezuela,tren de aragua,nino guerrero
2026-06-14	Brazil held to 1-1 draw by Morocco at the World Cup	15071792	world cup,brazil,morocco,vinicius
2026-06-14	Qatar earn first-ever World Cup point in 1-1 draw with Switzerland	34f76634	world cup,qatar,switzerland,khoukhi
2026-06-14	Pope Leo XIV's plane grounded in Tenerife as Spain's king lends his jet	271eeb06	pope leo xiv,spain,tenerife,felipe vi
2026-06-14	US orders Anthropic to curb foreign access to its top AI models	366aaace	anthropic,us commerce department,ai models,export controls
2026-06-14	Nvidia pitches new Vera CPUs to Chinese clients as H200 sales stay frozen	92055ba9	nvidia,vera cpu,china,h200
2026-06-14	Coinbase debuts AI agents that can trade crypto and pay for research	90923681	coinbase,ai agents,crypto,x402
2026-06-14	Robinhood reports record traffic after SpaceX market debut	fbcf09d7	robinhood,spacex,trading,outage
2026-06-14	ECB raises rates for first time since 2023 to counter Iran-war inflation	2235ecb3	ecb,interest rates,inflation,iran war
2026-06-14	Bank of Japan's Ueda hospitalised, will miss June 15-16 policy meeting	ad0f083a	bank of japan,ueda,policy meeting,rate hike
2026-06-14	Gold slips below US$4,200, heading for a second straight weekly loss	c19e5c99	gold,commodities,us-iran,inflation
2026-06-14	Update: Oil caps about 6% weekly loss as US-Iran deal nears Hormuz reopening	89a5d426	oil,wti,strait of hormuz,iran
2026-06-14	India beat Afghanistan by 7 wickets in rain-hit 1st ODI	27b2404d	india,afghanistan,odi,gill,gurbaz
2026-06-14	Raducanu beats Jovic to reach her first grass-court final at Queen's	e1cd5b51	raducanu,jovic,queens,wta
2026-06-14	Russell wins Canadian GP sprint and takes pole for Sunday's race	7f9f0995	f1,canadian gp,russell,antonelli
2026-06-14	Shelton saves two match points to set up all-American Stuttgart final	25bfd804	shelton,fritz,stuttgart,atp
2026-06-15	URA to expand non-invasive utility detection after avoiding S$300m in costs	763b2a36	singapore,ura,underground utilities,chee hong tat
2026-06-15	Revised single family office framework takes effect in Singapore	2348a840	singapore,mas,single family office,framework
2026-06-15	NEA reports eight active dengue clusters as Singapore enters peak season	9d4d2bed	singapore,nea,dengue,clusters
2026-06-15	Singapore hosts World Dengue Day and 9th Asia Dengue Summit	bff099ea	singapore,world dengue day,asia dengue summit,health
2026-06-15	Telangana begins biggest electoral roll revision in over two decades	88e0e685	telangana,sir,electoral rolls,eci
2026-06-15	Gujarat unveils Industrial Policy 2026 with new ultra-mega investment tier	8a2ec741	gujarat,industrial policy,bhupendra patel
2026-06-15	India's wholesale inflation eases to 14-month low of 0.39% in May	74300d4d	india,wpi,inflation,wholesale prices
2026-06-15	Update: Commercial flights begin at Noida International Airport in Jewar	b765ac20	india,noida airport,jewar,indigo
2026-06-15	Update: Trump and Pakistan say US-Iran deal reached, signing set for June 19	fac36012	united states,iran,trump,pakistan,hormuz
2026-06-15	Orban re-elected Fidesz leader months after losing power in Hungary	f0d6bf9e	hungary,orban,fidesz,tisza
2026-06-15	Sweden scrambles Gripen jets to intercept Russian warplanes over Baltic	e93eb40e	sweden,russia,baltic,gripen
2026-06-15	Japan twice fight back to hold the Netherlands to a 2-2 World Cup draw	cd0e7068	world cup,japan,netherlands,kamada
2026-06-15	Scotland beat Haiti for first World Cup win in 36 years	0a680d7f	world cup,scotland,haiti,mcginn
2026-06-15	Coalition of 42 US state attorneys general subpoenas OpenAI	4c260324	openai,attorneys general,letitia james,subpoena
2026-06-15	KPMG withdraws agentic-AI report after firms dispute fabricated case studies	4437c804	kpmg,agentic ai,hallucination,report
2026-06-15	Anthropic's forced model shutdown fuels India's push for sovereign AI	99952ebc	anthropic,india,sovereign ai,tcs
2026-06-15	Warsh chairs his first Fed meeting with rates expected to hold	573b9d52	federal reserve,kevin warsh,interest rates,fomc
2026-06-15	Update: Bank of Japan meets with rate seen rising to 1% for first time since 1995	9fb27b0c	bank of japan,rate hike,ueda,himino
2026-06-15	Update: Oil set to extend losses as US-Iran deal nears Hormuz reopening	7e1f3fd7	oil,brent crude,strait of hormuz,iran
2026-06-15	Antonelli wins Canadian Grand Prix as Russell retires from the lead	b05fbe3a	f1,canadian gp,antonelli,russell
2026-06-15	Vekic overpowers Raducanu to win the Queen's Club title	ba70eba0	tennis,queens,vekic,raducanu
2026-06-15	Shelton beats Fritz for his first grass-court title in Stuttgart	fb42d5a8	tennis,stuttgart,shelton,fritz
2026-06-15	Australia win 3rd ODI by one wicket but Bangladesh take the series	2c5a4452	cricket,bangladesh,australia,connolly
2026-06-16	Singapore unveils OTC gold-clearing system and central-bank gold vaulting	06c42d1c	singapore,mas,sgx,gan kim yong,gold
2026-06-16	Sushil Sukumaran Nair appointed a Justice of Singapore's Court of Appeal	3e14deb9	singapore,court of appeal,sushil sukumaran nair,judiciary
2026-06-16	Most Singapore fresh graduates earn below their expected pay, MOM study finds	85edc31d	singapore,mom,graduates,salary
2026-06-16	Man, 28, jailed 8 years 9 months and caned for raping girl, 13, he met online	c29f105d	singapore,courts,rape,sentencing
2026-06-16	India's May trade deficit widens to $28.21 billion as record exports lag imports	d1d0fcca	india,trade deficit,exports,commerce ministry
2026-06-16	AAIB's final report on Air India AI-171 crash to come 'very soon', says minister	7f34eebc	india,aaib,air india,ai-171,ram mohan naidu
2026-06-16	Sensex jumps 736 points and the rupee firms as US-Iran deal sinks oil	b58c4f7d	india,sensex,nifty,rupee,us-iran
2026-06-16	Modi begins France visit, to join G7 outreach session at Evian	7b26220f	india,modi,g7,evian,macron
2026-06-16	IMD widens heavy-rain and thunderstorm alerts as monsoon advances across India	e2f472d1	india,imd,monsoon,weather
2026-06-16	Update: Trump says ships are moving through Hormuz as US-Iran signing set for Friday	b4530772	united states,iran,trump,hormuz,switzerland
2026-06-16	Russian strike sets historic Kyiv-Pechersk Lavra cathedral ablaze, killing at least 5	5f9f01da	russia,ukraine,kyiv pechersk lavra,zelensky
2026-06-16	G7 leaders open Evian summit and welcome the US-Iran deal	d926825b	g7,evian,macron,zelensky
2026-06-16	World Cup debutants Cape Verde hold Spain to a 0-0 draw	41dca315	world cup,spain,cape verde,vozinha
2026-06-16	Tunisia sack coach Sabri Lamouchi after 5-1 World Cup loss to Sweden	6ebf38b2	world cup,tunisia,sabri lamouchi,sweden
2026-06-16	Salesforce to acquire AI customer-service firm Fin for $3.6 billion	772704da	salesforce,fin,intercom,agentforce
2026-06-16	Nvidia sells $25 billion of bonds in its first debt offering since 2021	4431a666	nvidia,bonds,ai,debt
2026-06-16	UK to bar under-16s from social media, including TikTok and YouTube	8fd7f1fb	united kingdom,starmer,social media,tiktok
2026-06-16	SpaceX stock jumps 20% in its first full day of trading after record IPO	6504a358	spacex,ipo,nasdaq,stock
2026-06-16	Update: Bank of Japan set to raise rates to 1% today as Ueda misses meeting	bbe9e79d	bank of japan,ueda,himino,interest rates
2026-06-16	Nikkei 225 surges about 5% to a record high above 69,000	6813f6e1	nikkei,japan,equities,us-iran
2026-06-16	Wall Street rallies on US-Iran deal as S&P 500 climbs 1.65% and the Dow hits a record	078ae8ce	s&p 500,dow jones,wall street,us-iran
2026-06-16	Update: Oil slides further as US-Iran deal clears the way to reopen Hormuz	a7ae68a8	oil,crude,strait of hormuz,iran
2026-06-16	🏏 India beat Pakistan by 64 runs at the Women's T20 World Cup	c9b7ba5b	india,pakistan,women's t20 world cup,deepti sharma
2026-06-16	🏏 Bangladesh beat Netherlands by six wickets on the Dutch World Cup debut	0f236b18	bangladesh,netherlands,women's t20 world cup,ferdous
2026-06-16	🎾 Tiafoe upsets French Open finalist Cobolli in the Halle first round	b4310036	tennis,halle open,tiafoe,cobolli
2026-06-16	🏎️ Antonelli leads the F1 title race by 43 points as the season heads to Austria	b011016f	f1,antonelli,russell,austrian gp
2026-06-17	PM Wong to attend ASEAN-Russia summit in Kazan, first Russia trip since sanctions	65499b01	lawrence wong,kazan,asean-russia summit,putin,ukraine sanctions
2026-06-17	Singapore retrenchments rose to 3,830 in the first quarter, highest since Q3 2023	ee632061	singapore,mom,retrenchments,labour market
2026-06-17	Singapore to trial roadside electronic parking in August and phase out ERP gantries	a052b573	singapore,lta,erp 2,roadside parking,gantries
2026-06-17	Jesus Christ Superstar musical given Advisory 16 rating over religious sensitivities	22cc0e0e	singapore,imda,jesus christ superstar,advisory 16,religion
2026-06-17	HCLTech to buy 10.46% stake in Sarvam AI for 1,427 crore rupees	98b98d5a	hcltech,sarvam ai,axonwise,series b,sovereign ai
2026-06-17	Vedanta's four demerged units begin trading, completing five-way split	12eaa8e6	vedanta,anil agarwal,demerger,nse,listing
2026-06-17	Supreme Court orders single-phase Tripura village committee polls on September 27	93328ce7	supreme court,tripura,ttaadc,pradyot deb barma,tipra motha
2026-06-17	Karnataka High Court dismisses PIL against Shivakumar cabinet, imposes 50,000 rupee cost	c3eddc02	karnataka high court,dk shivakumar,vibhu bakhru,pil,article 164
2026-06-17	Update: US says Iran has signed accord to end war as ships move through Hormuz	bd62150d	united states,iran,trump,strait of hormuz,blockade
2026-06-17	Norway crown prince's stepson jailed four years for rape	d866bc2f	marius borg hoiby,mette-marit,norway,oslo,rape conviction
2026-06-17	Africa CDC warns DR Congo Ebola outbreak could become worst in history	bd7f4362	dr congo,ebola,africa cdc,bundibugyo virus
2026-06-17	Mbappe brace fires France to 3-1 win over Senegal in World Cup opener	ff4d517e	kylian mbappe,france,senegal,barcola,world cup 2026
2026-06-17	Trump's Iran deal leaves Netanyahu isolated ahead of Israeli elections	f94e3ebf	trump,netanyahu,iran,israel,elections
2026-06-17	ChatGPT's market share slips below 50% for the first time as rivals gain	62ef6cb0	chatgpt,openai,gemini,claude,sensor tower
2026-06-17	Robinhood cuts about 10% of staff without citing AI	eecb124d	robinhood,vlad tenev,layoffs,ai
2026-06-17	NewCore launches with $66 million to give AI agents workplace identities	023258ba	newcore,ai agents,claude code,codex,mckinsey
2026-06-17	Startup Probably raises $9 million from a16z to build low-hallucination AI	ef609234	probably,andreessen horowitz,hallucinations,data science
2026-06-17	Malaysia's Respond.io raises $62.5 million Series B, eyes US and Europe deals	dbaded97	respond.io,camber partners,gerardo salandra,messaging,malaysia
2026-06-17	Update: Bank of Japan hikes rate to 1%, highest since 1995, in 7-1 vote	29cf9b17	bank of japan,toichiro asada,ueda,himino,interest rates
2026-06-17	Update: Dow closes at record near 52,000 as tech slides before Fed decision	cb254114	dow jones,s&p 500,nasdaq,kevin warsh,fed
2026-06-17	Update: Brent crude falls below $80 as US-Iran deal set to restore Gulf supply	9257af62	brent crude,wti,strait of hormuz,iran,oil
2026-06-17	Fox to acquire Roku for $160 a share in roughly $22 billion deal	b40f52ee	fox corporation,roku,m&a,streaming
2026-06-17	Dave & Buster's stock plunges 14% after first-quarter earnings miss	66eb0cc9	dave & buster's,earnings,comparable sales,eps
2026-06-17	🎾 Zverev survives Kopriva to equal Nadal's ATP 500 win record at Halle	75cde54f	zverev,kopriva,halle,atp 500,nadal
2026-06-17	🎾 Defending champion Bublik dumped out of Halle by qualifier Bellucci	1ffaffb7	bublik,bellucci,halle,medvedev,upset
2026-06-17	🏏 Sri Lanka beat New Zealand for first Women's T20 World Cup win over them	c2ffa9d9	sri lanka,new zealand,women's t20 world cup,nilakshika silva
2026-06-17	🏏 England restrict Ireland to 98 for 8 to seal second Women's T20 World Cup win	ebc0f10e	england,ireland,women's t20 world cup,sciver-brunt
2026-06-18	HDB launches 6,952 BTO flats across seven projects in June exercise	6734ade7	singapore,hdb,bto flats,housing
2026-06-18	Singapore's non-oil exports jump 38.4% in May on AI-driven electronics demand	06b63be5	singapore,nodx,exports,electronics
2026-06-18	MAS survey trims Singapore's 2026 growth forecast to 3.5% on geopolitical risk	e0bbea38	singapore,mas,gdp forecast,economy
2026-06-18	CNA tops Reuters Institute 2026 rankings for Singapore online news use	d2791e09	singapore,reuters institute,cna,news report
2026-06-18	Car and taxi collide outside Bendemeer MRT, driver flees as cabby hospitalised	145b431a	singapore,bendemeer mrt,accident,taxi
2026-06-18	NSE files for India's largest-ever IPO with up to 148.9 million shares on offer	0cf66d61	india,nse,ipo,sebi
2026-06-18	Delhi Police bust ISI-backed terror module linked to D-Company, seven arrested	92431f44	india,delhi police,isi,d-company,terror module
2026-06-18	India blocks Telegram until June 22 and curbs message editing before NEET re-exam	efa4bf3e	india,telegram,meity,neet
2026-06-18	Nifty tops 24,000 as Indian shares rise a fourth day before the Fed decision	e14177b9	india,nifty,sensex,markets
2026-06-18	G7 closes Evian summit with pledge to boost Ukraine air defences and Russia sanctions	7e6c6d95	g7,evian,ukraine,russia sanctions
2026-06-18	Update: US-Iran accord set to be signed June 19 with Hormuz toll-free for 60 days	09596557	united states,iran,strait of hormuz,memorandum
2026-06-18	Messi hat-trick equals Klose's World Cup goal record as Argentina beat Algeria 3-0	d72c399a	lionel messi,argentina,algeria,klose,world cup 2026
2026-06-18	England beat Croatia 4-2 in their World Cup opener as Kane scores twice	7e9f508d	england,croatia,harry kane,world cup 2026
2026-06-18	SpaceX to buy AI coding startup Cursor for $60 billion days after its IPO	1bdf2abf	spacex,cursor,anysphere,xai
2026-06-18	Snap unveils $2,195 Specs augmented-reality glasses as shares slide	ce0b7235	snap,specs,ar glasses
2026-06-18	World-model startup Odyssey raises $310 million at a $1.45 billion valuation	fae22d2f	odyssey,world models,amazon,series b
2026-06-18	Google launches its first Gemini-built smart speaker at $99.99	482bd108	google,gemini,home speaker
2026-06-18	Anthropic becomes first standalone AI firm to join Frontier carbon-removal group	af5112e1	anthropic,frontier,carbon removal
2026-06-18	Fed holds rates at 3.5-3.75% but hawkish projections signal a 2026 hike	9b4228a3	federal reserve,kevin warsh,interest rates,fomc
2026-06-18	Wall Street slides as hawkish Fed hits tech; Dow falls 507 points	e37a8b1f	dow jones,s&p 500,nasdaq,wall street
2026-06-18	US Treasury yields jump as Fed dot plot lifts bets on a 2026 rate hike	8a3b84d7	us treasury yields,federal reserve,bonds
2026-06-18	Yum! Brands sells Pizza Hut for $2.7 billion in two deals	b56658bf	yum brands,pizza hut,longrange capital,yum china
2026-06-18	Olin and Huntsman to merge in all-stock deal creating a $12 billion chemicals firm	dc8f399f	olin,huntsman,merger,chemicals
2026-06-18	India crush Afghanistan by 170 runs as Gill and Kishan hit centuries	2cd9fb35	india,afghanistan,shubman gill,ishan kishan,odi
2026-06-18	India post record 209 for 5 to beat Netherlands by 95 at Women's T20 World Cup	e4e0bcd1	india,netherlands,women's t20 world cup,mandhana
2026-06-18	Australia hold Bangladesh to 77 and win by nine wickets	da3ace69	australia,bangladesh,women's t20 world cup,voll
2026-06-18	Badosa fights back to upset Coco Gauff and reach Berlin quarterfinals	3c1418af	badosa,gauff,berlin,tennis
2026-06-18	Medvedev and Shelton advance at the Halle grass-court tournament	4dc68160	medvedev,shelton,halle,tennis
2026-06-19	Singapore reclaims top spot in IMD World Competitiveness Ranking 2026	1eecb93b	Singapore,IMD World Competitiveness Ranking,Hong Kong,Switzerland,reclaims
2026-06-19	NUS slips to 10th and NTU holds 12th in QS World University Rankings 2027	9036042f	National University of Singapore,Nanyang Technological University,QS World University Rankings,ranked
2026-06-19	Indonesia market rout sparks a cross-border Sell Singapore online feud	c32f4209	Sell Singapore,Sell Indonesia,rupiah,Jakarta,feud
2026-06-19	Singapore Air Force Museum reopens after revamp with augmented-reality exhibits	a674c6fd	Singapore Air Force Museum,RSAF,Zaqy Mohamad,Paya Lebar,reopens
2026-06-19	Update: Delhi High Court issues notice on Telegram's plea against India ban	d5fd39c3	Delhi High Court,Telegram,NEET,India ban,notice
2026-06-19	Six women killed as a speeding tractor hits an e-rickshaw in UP's Badaun	c5d989ad	Badaun,Uttar Pradesh,e-rickshaw,tractor,killed
2026-06-19	Rupee firms to 94.29 and Brent hits a three-month low as Hormuz reopens	87899d3b	rupee,Brent crude,Strait of Hormuz,US-Iran,firms
2026-06-19	Modi to release 2,400 crore rupees in job incentives under PM-VBRY scheme	120dc96f	Narendra Modi,PM-VBRY,employment incentives,India,disburses
2026-06-19	Update: Trump and Iran sign accord to end the war and reopen the Strait of Hormuz	ae612a77	Donald Trump,Masoud Pezeshkian,Strait of Hormuz,Iran,signed
2026-06-19	Ukraine launches its largest drone assault on Moscow, hitting an oil refinery	9e38e6ef	Ukraine,Moscow,Gazprom Neft,Zelenskyy,drone attack
2026-06-19	Hegseth orders a six-month review of US forces in Europe and demands a NATO overhaul	0d63d5d0	Pete Hegseth,NATO,Europe,Pentagon,review
2026-06-19	Gaza death toll since the October ceasefire passes 1,000, officials say	595fd350	Gaza,Israel,ceasefire,health ministry,death toll
2026-06-19	Vance warns Israel it cannot kill its way out of insecurity and is deeply isolated	85d44d35	JD Vance,Israel,Netanyahu,Iran deal,isolated
2026-06-19	Amazon in talks to sell its Nvidia-rival AI chips to outside customers	01798d6a	Amazon,AWS,Trainium,Nvidia,chips
2026-06-19	Transformer co-author Noam Shazeer leaves Google to join OpenAI	fa0f4f4b	Noam Shazeer,OpenAI,Google,Gemini,joins
2026-06-19	Intel jumps about 10% after Trump says it will make chips with Apple	c9a54695	Intel,Apple,Donald Trump,TSMC,shares
2026-06-19	General Intuition in talks to raise $300 million at a $2 billion valuation	be4c4eec	General Intuition,Medal,Jeff Bezos,Eric Schmidt,funding
2026-06-19	Pramaana Labs raises $27 million to bring formal verification to AI	4feb987a	Pramaana Labs,Khosla Ventures,formal verification,AI,funding
2026-06-19	EQT agrees to buy UK testing group Intertek for 60 pounds a share	82e5d49b	EQT,Intertek,London Stock Exchange,takeover,private equity
2026-06-19	Accenture shares slump to worst day in years on a weak revenue outlook	11bc3bcd	Accenture,Dragos,runZero,NetRise,shares fall
2026-06-19	Norway's Norges Bank holds its rate at 4.25% and signals another hike	2bac35d4	Norges Bank,Norway,policy rate,hold,hike
2026-06-19	SpaceX ends its first public week up about 37%, worth near $2.4 trillion	9c070f10	SpaceX,Nasdaq,IPO,market cap,Elon Musk
2026-06-19	Eala stuns world No. 2 Rybakina to reach the Berlin quarterfinals	0bdf75e6	Alexandra Eala,Elena Rybakina,Berlin Open,Svitolina,upset
2026-06-19	Zverev reaches the Halle quarterfinals as a Shelton-Fritz clash is set	5f98a54d	Alexander Zverev,Yannick Hanfmann,Taylor Fritz,Ben Shelton,Halle
2026-06-19	Keys beats Muchova to set a Berlin quarterfinal against Pegula	14486ee0	Madison Keys,Karolina Muchova,Jessica Pegula,Berlin Open,quarterfinal
2026-06-19	West Indies edge Scotland by seven runs at the Women's T20 World Cup	a9b7dda5	West Indies,Scotland,Stafanie Taylor,Women's T20 World Cup,Headingley
2026-06-19	South Africa edge Pakistan by two wickets in a Women's T20 World Cup thriller	5caf9e25	South Africa,Pakistan,Annerie Dercksen,Women's T20 World Cup,Birmingham
2026-06-20	COE premiums fall across most categories in the second June bidding exercise	b73b783b	coe,lta,category a,category b,premiums
2026-06-20	Singapore to review its waste blueprint as recycling slips and Semakau fills up	d25659a7	singapore,zero waste masterplan,semakau,recycling,review
2026-06-20	Singapore Cruise Centre to move ferry and cruise operations to a new HarbourFront terminal	7caca246	singapore cruise centre,harbourfront,ferry,cruise,relocation
2026-06-20	Singapore shares edge up as the Straits Times Index gains about 0.7%	8015571f	straits times index,sti,singapore stocks,rises
2026-06-20	Jio Platforms files for a mega IPO after its board clears the DRHP at the Reliance AGM	f616f524	jio platforms,reliance,mukesh ambani,ipo,drhp
2026-06-20	Sensex slides 608 points and the Nifty ends at 24,013 as IT stocks lead a selloff	1e4bed29	sensex,nifty,infosys,tcs,selloff
2026-06-20	South Delhi doctor arrested over the killing of his domestic helper	ad386df1	delhi,manish gupta,domestic helper,mount kailash,murder
2026-06-20	IMD says the monsoon will advance across more of east and central India by June 23	6bac4022	imd,monsoon,delhi,heatwave,forecast
2026-06-20	Meloni rejects Trump's claim she begged for a photo as Italy cancels a US visit	b5c1e9ea	giorgia meloni,donald trump,italy,tajani,g7
2026-06-20	Trump unveils a Qatar-gifted Boeing 747 as the new Air Force One	adb1fc84	donald trump,air force one,boeing 747,qatar,unveils
2026-06-20	Andy Burnham wins a by-election, returning to Parliament to set up a Starmer challenge	ca16c6ad	andy burnham,makerfield,by-election,keir starmer,labour
2026-06-20	Cuba's Communist Party approves an emergency plan to open the economy	426b5524	cuba,communist party,economy,private enterprise,reforms
2026-06-20	EU leaders agree their first joint Ukraine conclusions since early 2025	cc1a4be9	european union,brussels summit,ukraine,china,conclusions
2026-06-20	Waymo recalls nearly 4,000 robotaxis after cars drove into freeway construction zones	e34935db	waymo,robotaxis,recall,construction zones,software
2026-06-20	Meta strikes 1.6-gigawatt AI computing deals with data-centre firm Crusoe	3bedc5af	meta,crusoe,ai data centre,gigawatt,deal
2026-06-20	AI inference startup Baseten is reportedly raising $1.5 billion at a $13 billion valuation	ef8e02ab	baseten,ai inference,funding,valuation,series
2026-06-20	Apple's Tim Cook says price increases are unavoidable amid an AI-driven memory shortage	9040e7bf	apple,tim cook,memory chips,prices,shortage
2026-06-20	Bank of England holds its rate at 3.75% in a 7-2 vote as inflation eases	91d768aa	bank of england,interest rate,mpc,inflation,hold
2026-06-20	Wall Street rebounds as the Nasdaq jumps about 1.9% after the Fed-driven selloff	da9bf588	wall street,nasdaq,s&p 500,rebound,fed
2026-06-20	Kroger's quarterly sales top estimates at $46.1 billion as e-commerce jumps 19%	06b580d4	kroger,earnings,revenue,e-commerce,guidance
2026-06-20	Gold slips below $4,200 an ounce as a hawkish Fed offsets the Iran peace boost	641773fb	gold,brent crude,federal reserve,prices,fall
2026-06-20	Eala beats Svitolina to reach the Berlin Open semifinals	b676a72a	alexandra eala,elina svitolina,berlin open,semifinals,tennis
2026-06-20	Pegula edges Keys in two tiebreaks to make the Berlin semifinals	5c9a5d67	jessica pegula,madison keys,berlin open,semifinals,tennis
2026-06-20	Zverev saves two set points to reach the Halle semifinals	700a320b	alexander zverev,raphael collignon,halle,semifinals,tennis
2026-06-20	Fritz saves a match point against Shelton to set up a Zverev semifinal	ede7191c	taylor fritz,ben shelton,halle,semifinals,tennis
2026-06-20	New Zealand edge Ireland by four runs at the Women's T20 World Cup	d188f639	new zealand,ireland,women's t20 world cup,southampton,cricket
2026-06-21	PM Wong meets Putin at the ASEAN-Russia summit in Kazan	d36841c1	lawrence wong,putin,asean-russia summit,kazan,meets
2026-06-21	PM Wong and Erdogan agree to deepen ties in Istanbul talks	60540562	lawrence wong,erdogan,istanbul,turkey,ties
2026-06-21	Singapore enters its dengue peak season as weekly cases hit a 2026 high	cf23aa4f	singapore,dengue,nea,peak season,clusters
2026-06-21	Singapore households can claim $500 in CDC vouchers brought forward to June	17967343	singapore,cdc vouchers,cost of living,disbursement
2026-06-21	NEET-UG re-exam goes ahead for 22.79 lakh candidates under tight security	a1869b7c	neet-ug,re-exam,nta,paper leak,candidates
2026-06-21	Amit Shah reviews security for the Amarnath Yatra starting July 3	5d080ebc	amit shah,amarnath yatra,security,jammu kashmir,review
2026-06-21	Monsoon set to miss Delhi's normal June 27 onset as Mumbai gets a yellow alert	63321f78	imd,monsoon,delhi,mumbai,yellow alert
2026-06-21	Update: Iran declares the Strait of Hormuz closed over Israel's strikes in Lebanon	31800250	iran,strait of hormuz,israel,lebanon,closed
2026-06-21	Brazil beat Haiti 3-0 as Cunha scores twice at the World Cup	fe4c6444	brazil,haiti,cunha,vinicius,world cup
2026-06-21	United States beat Australia 2-0 to reach the World Cup knockout round	0a8a3486	united states,australia,world cup,knockout,pulisic
2026-06-21	Trump urges the EU to hit China and India with steep tariffs over Russia	c231612d	trump,european union,china,india,tariffs
2026-06-21	Manus's early backers reportedly plan a $2 billion buyback from Meta	ef7e5c1f	manus,meta,buyback,beijing,the information
2026-06-21	Oil rises on Friday but ends the week down about 8% as the Iran truce holds	3fcd367e	brent crude,wti,oil,iran,hormuz
2026-06-21	Asian markets end Friday mixed with US markets shut for Juneteenth	68a67f65	nikkei,hang seng,asian markets,juneteenth
2026-06-21	Indian rupee logs its best week in about 11 weeks on foreign inflows	bebba238	rupee,india,foreign inflows,currency,week
2026-06-21	Pegula beats Sabalenka to reach the Berlin Open final	97d31a85	jessica pegula,aryna sabalenka,berlin open,final,tennis
2026-06-21	Noskova ends Eala's run to set up a Berlin final with Pegula	bf180e92	linda noskova,alexandra eala,berlin open,final,tennis
2026-06-21	Fritz beats Zverev again to reach the Halle Open final	73e376b0	taylor fritz,alexander zverev,halle open,final,tennis
2026-06-21	Tiafoe routs Altmaier to set up an all-American Halle final	00f04f8c	frances tiafoe,daniel altmaier,halle open,final,tennis
2026-06-21	India sweep Afghanistan 3-0 as Jaiswal hits a century	47e10378	india,afghanistan,jaiswal,prasidh krishna,odi
2026-06-21	Australia thrash the Netherlands by 98 runs at the Women's T20 World Cup	cec6f532	australia,netherlands,womens t20 world cup,southampton,cricket
2026-06-22	Three Malaysians charged after collecting S$200,000 for a scam syndicate	c04daeca	malaysians,scam syndicate,singapore police,charged
2026-06-22	Singapore electricity tariff set to rise from July as gas prices climb	4ade349c	ema,electricity tariff,singapore,gas prices,rise
2026-06-22	HDB launches 6,952 BTO flats including the first ever in Lakeview	6502994b	hdb,bto flats,lakeview,singapore,launch
2026-06-22	Counterfeit Sanrio seller fined S$13,000 as director jailed eight months	404ea6da	sanrio,counterfeit,gem story biz,trade marks act,jailed
2026-06-22	Operation Sindhu evacuates over 4,400 Indians from Iran and Israel	bc0570fd	operation sindhu,india,iran,israel,evacuation
2026-06-22	Modi leads the 12th International Yoga Day at Kolkata's Red Road	f52edc45	narendra modi,international yoga day,kolkata,red road,leads
2026-06-22	Railway worker killed as Avadh Assam Express hits a trolley in Bihar	3eaa2b99	avadh assam express,bihar,katihar,railway,killed
2026-06-22	Update: IMD forecasts very heavy rain over northeast India as monsoon nears Delhi	9b54825c	imd,monsoon,northeast india,delhi,forecast
2026-06-22	Update: Starmer pressed to set a departure date as Burnham enters the Commons	6c0a11e4	keir starmer,andy burnham,labour,commons,departure
2026-06-22	Met Office issues an amber extreme-heat warning as June record is threatened	38614dfd	met office,heatwave,amber warning,england,record
2026-06-22	Farage breached MPs' rules 17 times over £384,000 in unregistered interests	b4118e19	nigel farage,reform uk,standards commissioner,interests,breach
2026-06-22	Tribunal finds an NHS trust discriminated against eight nurses over a changing room	85173074	employment tribunal,nhs trust,nurses,county durham,discrimination
2026-06-22	Russian-occupied Crimea halts civilian fuel sales after Ukrainian strikes	bff17566	crimea,ukraine,aksyonov,fuel,drone strikes
2026-06-22	Colombia votes in a knife-edge runoff between de la Espriella and Cepeda	cd3a19a8	colombia,de la espriella,ivan cepeda,runoff,election
2026-06-22	Poland strips Zelensky of its top honour in a WWII-era history dispute	1018a32b	poland,zelensky,nawrocki,order of the white eagle,dispute
2026-06-22	Zimbabwe parliament passes a bill scrapping direct presidential elections	f2c326c3	zimbabwe,national assembly,mnangagwa,constitution,elections
2026-06-22	Spain thrash Saudi Arabia 4-0 as Yamal and Oyarzabal star at the World Cup	52ae62b4	spain,saudi arabia,lamine yamal,oyarzabal,world cup
2026-06-22	Pacific Fusion's Series A tops $1 billion, the largest in the fusion sector	8afde4ef	pacific fusion,series a,fusion energy,funding,techcrunch
2026-06-22	Qualcomm in talks to buy Jim Keller's Tenstorrent for up to $10 billion	fb1313aa	qualcomm,tenstorrent,jim keller,acquisition,ai chips
2026-06-22	SpaceX agrees a $60 billion takeover of AI coding startup Cursor	b0031844	spacex,anysphere,cursor,takeover,bloomberg
2026-06-22	OpenAI reportedly prepares a confidential IPO filing at a $730 billion valuation	b3073f63	openai,ipo,valuation,filing,reuters
2026-06-22	Wall Street reopens after Juneteenth to a data-heavy week and a hawkish Fed	4c0666ad	wall street,federal reserve,juneteenth,gdp,inflation
2026-06-22	Oil holds near $80 as US-Iran talks in Geneva are abruptly postponed	bc290d83	brent crude,wti,oil,us-iran talks,geneva
2026-06-22	Update: SpaceX shares swing after a record IPO week as leveraged ETFs pile in	82bea967	spacex,spcx,ipo,leveraged etfs,shares
2026-06-22	Tiafoe beats Fritz to win his first grass title at the Halle Open	df599b10	frances tiafoe,taylor fritz,halle open,final,tennis
2026-06-22	Noskova beats Pegula in the Berlin final to close on the top 10	d561783b	linda noskova,jessica pegula,berlin open,final,tennis
2026-06-22	Cerundolo beats Paul for his first ATP 500 title at Queen's Club	95916d77	francisco cerundolo,tommy paul,queens club,final,tennis
2026-06-22	South Africa beat India by six wickets at the Women's T20 World Cup	903f827c	south africa,india,marizanne kapp,womens t20 world cup,cricket
2026-06-22	Antonelli leads the F1 title race as the Austrian Grand Prix looms	93f514d3	kimi antonelli,lewis hamilton,formula 1,austrian grand prix,standings
2026-06-22	JUNO neutrino observatory delivers a landmark first precision measurement	85ab4e41	juno,neutrino,oscillation,observatory,measurement
2026-06-22	Webb measures a black hole that formed before its own galaxy	5bca7e51	james webb space telescope,black hole,early universe,galaxy,nasa
2026-06-22	Ancient DNA shows plague was killing humans 5,500 years ago	410d8ba6	plague,ancient dna,lake baikal,siberia,nature
2026-06-22	Study finds developing neurons break their own DNA to build the brain	c6e7a6bd	neurons,dna,brain development,cerebral cortex,nature
2026-06-23	Three men charged over an alleged US$18 million fake 'made in Singapore' mattress scam	3e2c86ca	singapore,mattress scam,us tariffs,customs
2026-06-23	CNA tops Singapore's online news rankings, with Mothership second	a25e317c	singapore,reuters institute,cna,mothership
2026-06-23	Man jailed 11 weeks for filming upskirt videos of four women at VivoCity	2d500061	singapore,voyeurism,vivocity,court
2026-06-23	Yishun mother jailed four years for giving her teenage son methamphetamine	782f2fcf	singapore,drugs,methamphetamine,court
2026-06-23	India's top court reconsiders a 1908 rule excluding children of Parsi women	7d8f143b	india,supreme court,parsi,gender
2026-06-23	India records its driest June in over a century as the monsoon finally reaches Mumbai	d318b10b	india,monsoon,rainfall deficit,mumbai
2026-06-23	Modi commissions three indigenous warships in a single day at Kolkata	4ff68f55	india,modi,indian navy,warships
2026-06-23	India beat New Zealand 2-0 to win the FIH Women's Nations Cup	78a68596	india,womens hockey,fih nations cup,new zealand
2026-06-23	Update: Keir Starmer resigns as UK prime minister, triggering a Labour leadership contest	c7aa9efd	uk,keir starmer,labour,andy burnham
2026-06-23	UK borrowing hit £23.3 billion in May, £5.6bn above forecast	ed45cfbf	uk,public borrowing,ons,obr
2026-06-23	Met Office issues a rare red extreme-heat warning as the UK's June record looks set to fall	176b2d11	uk,met office,heatwave,temperature record
2026-06-23	Two men jailed over arson attacks on properties linked to Keir Starmer	54bb6427	uk,arson,starmer,old bailey
2026-06-23	Update: US and Iran agree a 60-day roadmap toward a final deal in Switzerland	c931c7e8	united states,iran,switzerland talks,nuclear
2026-06-23	Update: De la Espriella wins Colombia's presidential runoff as Cepeda vows to contest	843919d9	colombia,de la espriella,cepeda,election
2026-06-23	China adds 10 US firms, including rare-earth miners, to its export-control list	ebc09082	china,united states,rare earths,export controls
2026-06-23	France closes 845 schools as a second heat dome pushes Europe toward 44C	45383937	europe,france,heatwave,spain
2026-06-23	Two teenagers arrested after a school shooting in the Philippines kills three	ab0c1157	philippines,tacloban,school shooting
2026-06-23	SpaceX signs a compute deal worth up to $6.3 billion with open-source lab Reflection AI	08bb7340	spacex,reflection ai,nvidia,compute
2026-06-23	Groq confirms a $650 million raise and rebuilds after Nvidia's $20 billion talent deal	3fdea98e	groq,nvidia,funding,ai chips
2026-06-23	Google DeepMind invests $75 million in studio A24 to build AI filmmaking tools	e94bc8ae	google deepmind,a24,ai filmmaking,investment
2026-06-23	Microsoft and Chevron plan a 2.67-gigawatt gas plant to power a West Texas data centre	d14c5d83	microsoft,chevron,data center,texas
2026-06-23	Alphabet suffers its worst day in over a year as two top AI researchers defect	25395171	alphabet,google,ai talent,stocks
2026-06-23	AeroVironment sinks 11% on a restatement as Salesforce extends its losing streak	c7ced8d3	aerovironment,salesforce,super micro,stocks
2026-06-23	Jio Platforms files for what would be India's biggest-ever IPO	2c9616ae	jio platforms,reliance,ipo,sebi
2026-06-23	The yen languishes near multi-decade lows despite a $72.8 billion intervention and a BOJ hike	ba2d9a0a	japan,yen,bank of japan,intervention
2026-06-23	Mercedes weigh team orders for Russell and Antonelli as Hamilton's title threat grows	f702da4e	formula 1,mercedes,antonelli,hamilton
2026-06-23	West Indies beat Sri Lanka to move closer to the Women's T20 World Cup semis	e56d21ef	cricket,womens t20 world cup,west indies,sri lanka
2026-06-23	Bangladesh stun Pakistan as hosts England stay unbeaten at the Women's T20 World Cup	012cc227	cricket,womens t20 world cup,bangladesh,england
2026-06-23	Jack Draper wins his first match under new coach Andy Murray at Eastbourne	237f0bef	tennis,jack draper,andy murray,eastbourne
2026-06-23	NASA's Roman Space Telescope arrives in Florida for final launch preparations	a8a88d2d	nasa,roman space telescope,kennedy space center
2026-06-23	NASA's Lucy reveals a wobbling, peanut-shaped asteroid with signs of ancient water	13a32dc0	nasa,lucy,donaldjohanson,asteroid
2026-06-23	A tropical butterfly that barely ages could hold clues to longevity	6e81604a	heliconius,butterfly,longevity,ageing
2026-06-23	T. rex took about 40 years to reach full size, a new fossil study finds	8fb73f49	t rex,dinosaur,growth study,paleontology
2026-06-24	Civil servants to get a 0.45-month mid-year bonus, with extra payouts for junior officers	47289325	public service division, civil servants, mid-year bonus, singapore
2026-06-24	Just 14% of Singapore workers are engaged at work, the lowest rate in the region	499bcf87	gallup, singapore institute of directors, worker engagement, report
2026-06-24	Household refuse collection fees to rise from 1 July in the first revision since 2024	07c33e7f	nea, refuse collection fee, hdb, increase
2026-06-24	Driver jailed 32 weeks and fined S$6,000 over 73 mostly-staged traffic accidents	c2c6c02c	singapore, staged accidents, insurance fraud, jailed
2026-06-24	Man, 59, jailed 12 weeks for exposing himself to a police officer after a Sembawang molestation	ca2ec1f9	chandru suryakanth, sembawang, outrage of modesty, jailed
2026-06-24	George Kurian resigns as Union minister after his Rajya Sabha term ends, amid reshuffle buzz	e6f04b8b	george kurian, bjp, rajya sabha, resignation
2026-06-24	Sensex sinks 893 points to 76,201 in its biggest June fall as weak data hits sentiment	903a5759	sensex, nifty, stock market, selloff
2026-06-24	Vedanta slumps about 9% after a Rs 2,149-crore promoter block deal	82662baa	vedanta, twin star holdings, block deal, shares
2026-06-24	India's flash PMI eases to a three-month low as services growth slows to a 17-month low	0071d42d	hsbc, flash pmi, services, slowdown
2026-06-24	Kerala High Court admits the state's appeal to overturn Dileep's acquittal in the 2017 actress assault case	14964db5	kerala high court, dileep, actress assault case, appeal
2026-06-24	Update: Streeting backs Burnham as Labour's leadership race opens, raising the prospect of a coronation	e3ebbec8	andy burnham, wes streeting, labour leadership, starmer
2026-06-24	Bank of England scraps individual stablecoin holding limits and sets a 40 billion pound issuance cap	d02b8c35	bank of england, stablecoin, issuance cap, regulation
2026-06-24	Update: Met Office red extreme-heat warning takes effect as England and Wales near the all-time June record	76b210da	met office, red heat warning, heat dome, june record
2026-06-24	Labour sets out its leadership timetable, with nominations opening on 9 July and a new leader by September	aaf1ab05	labour party, leadership timetable, nominations, parliament
2026-06-24	US Senate passes the first war powers resolution to clear both chambers, seeking to halt the Iran campaign	f842e980	us senate, war powers resolution, iran, trump
2026-06-24	EU hosts a Taliban delegation in Brussels for the first time in talks on Afghan deportations	75745ed3	european union, taliban, brussels, afghan deportations
2026-06-24	Iran's President Pezeshkian makes his first post-war foreign trip, to Pakistan	333161f0	pezeshkian, iran, pakistan, islamabad memorandum
2026-06-24	Lebanon and Israel resume US-mediated talks as a fragile Hezbollah ceasefire holds	b70e7902	lebanon, israel, ceasefire, washington talks
2026-06-24	South Africa sees deadly anti-migrant attacks and mass repatriations ahead of a 30 June deadline	95935b32	south africa, xenophobia, repatriation, migrants
2026-06-24	Nvidia slips below a $5 trillion value as a chip-led selloff deepens on AI-spending worries	b6bd3f52	nvidia, micron, ai spending, selloff
2026-06-24	Menlo Ventures raises a record $3 billion on the back of its Anthropic bet	27f76ba4	menlo ventures, anthropic, venture fund, raise
2026-06-24	A startup, Subquadratic, emerges from stealth claiming a breakthrough on the LLM attention bottleneck	724f4364	subquadratic, llm, sparse attention, benchmark
2026-06-24	World-model startup Odyssey raises a $310 million round at a $1.45 billion valuation	3bd1d557	odyssey, world model, series b, valuation
2026-06-24	US Treasury issues a 60-day license letting Iran sell oil for the first time in 35 years	1efbe790	us treasury, iran, oil license, sanctions
2026-06-24	Oil falls to a three-month low as the Iran sales waiver eases supply fears	5e99c6bb	brent crude, wti, oil prices, iran waiver
2026-06-24	South Korea's KOSPI crashes nearly 10%, triggering a circuit breaker as Samsung and SK Hynix dive	869a74e6	kospi, south korea, circuit breaker, leveraged etfs
2026-06-24	Wall Street sinks as a chip rout drives bets on a second Fed rate hike	749aaf86	nasdaq, s&p 500, federal reserve, kevin warsh
2026-06-24	🏎️ F1 heads to the Red Bull Ring for the Austrian GP with Antonelli leading the title race	5ebd3aa3	formula 1, austrian grand prix, antonelli, red bull ring
2026-06-24	🎾 Naomi Osaka beats Mertens to reach her first quarter-final of 2026 at Bad Homburg	d02f299e	naomi osaka, bad homburg, wta, grass
2026-06-24	🏏 Australia thrash Pakistan to move to the brink of the Women's T20 World Cup semi-finals	5c26cc9a	australia, pakistan, womens t20 world cup, headingley
2026-06-24	🏏 Athapaththu century revives Sri Lanka's Women's T20 World Cup semi-final hopes	b4cb4df2	chamari athapaththu, sri lanka, ireland, womens t20 world cup
2026-06-24	🎾 Grigor Dimitrov notches his 50th career grass-court win in his Mallorca opener	a5330d39	grigor dimitrov, mallorca, atp, grass
2026-06-24	The first ticking 'nuclear clocks' arrive, promising timekeeping beyond today's best atomic clocks	8fb3e18a	nuclear clock, thorium-229, timekeeping, physics
2026-06-24	NASA's upgraded Cold Atom Lab makes quantum matter five times larger aboard the space station	a3187688	nasa, cold atom lab, bose-einstein condensate, iss
2026-06-24	ESA's Euclid mission releases a deep new survey of the Milky Way's inner bulge	34f52a54	esa, euclid, galactic bulge survey, exoplanets
2026-06-24	Stem-cell transplants put a severe spinal-cord and optic-nerve autoimmune disease into 15-year remission	21345b97	stem cell transplant, neuromyelitis optica, remission, autoimmune disease
2026-06-25	Two self-radicalised Singaporeans issued ISA orders over Gaza-linked extremism	b893bc46	isd,internal security act,tarmizi mohd taha,gaza
2026-06-25	Singapore faces a rare 'red' transboundary haze risk for the August-September window	487172fc	siia,transboundary haze,el nino,singapore
2026-06-25	NTUC offers cash and 150 jobs to about 400 migrant workers owed wages by two firms	b5aff4f3	ntuc,ng chee meng,kpa engineering,migrant workers
2026-06-25	Man jailed six months for molesting a Singapore Airlines stewardess mid-flight	bb7deea2	akash tiwari,singapore airlines,molestation,jailed
2026-06-25	Man who exploited a PayPal glitch for free laptops avoids a criminal record	89ea45d5	jonathan wee jianwei,paypal,detention order,laptops
2026-06-25	Sensex rebounds about 791 points and Nifty reclaims 24,000 on bank and IT buying	e481551a	sensex,nifty,stock market,rebound
2026-06-25	At least four killed as an under-construction Kolkata warehouse roof collapses	ae6efa41	kolkata,taratala,warehouse collapse,ndrf
2026-06-25	Parliament's monsoon session to run 21 July to 21 August, with Delimitation Bill set to return	e864d922	parliament,monsoon session,kiren rijiju,delimitation bill
2026-06-25	Goyal says a 50% US tariff is delaying the India-US trade deal	f11cfaba	piyush goyal,india-us trade deal,tariff,commerce
2026-06-25	Update: UK records its hottest June day at 36.1C as the heatwave shuts schools	b0dfab1d	met office,gosport,june heat record,heatwave
2026-06-25	Update: Burnham to pledge loyalty to Reeves' fiscal rules as he readies an economy plan	92a7a124	andy burnham,rachel reeves,fiscal rules,labour leadership
2026-06-25	Southern Water imposes a hosepipe ban on about a million customers as drought bites	4b254dc5	southern water,hosepipe ban,hampshire,drought
2026-06-25	Scotland orders an urgent review of 'anomalous' business rates after a near-500% rise	268d2788	jenny gilruth,business rates,scotland,review
2026-06-25	Niger becomes the third country to formally quit the International Criminal Court	cb9ee994	niger,international criminal court,rome statute,sahel
2026-06-25	Gunmen kill at least 21 farmers in a massacre in Nigeria's Plateau state	7b8a273c	nigeria,plateau state,bokkos,massacre
2026-06-25	Guyana boosts military surveillance as tensions with Venezuela over Essequibo rise	be554d40	guyana,venezuela,essequibo,omar khan
2026-06-25	Update: Russia launches an overnight drone barrage on Ukraine as rival ceasefire offers fail	01443ee8	russia,ukraine,crimea,drone strikes
2026-06-25	Update: Colombia's president-elect says the country will join a US-led anti-cartel bloc	32b531b7	colombia,de la espriella,shield of the americas,petro
2026-06-25	Qualcomm to buy AI-software firm Modular for about $3.9 billion to challenge Nvidia	a604014a	qualcomm,modular,chris lattner,nvidia
2026-06-25	AI inference startup Baseten raises $1.5 billion at a valuation of up to $13 billion	f08421ab	baseten,ai inference,altimeter,funding
2026-06-25	Tata Electronics confirms a breach after data from an Apple and Tesla supplier leaks	1ea61cce	tata electronics,apple,tesla,data breach
2026-06-25	Superhuman acquires AI-detection startup GPTZero	0c032485	superhuman,gptzero,edward tian,acquisition
2026-06-25	India's MoEngage buys AI-agent startup Aampe in an all-cash deal	7c2ecb86	moengage,aampe,ai agents,acquisition
2026-06-25	Micron guides to record $50 billion in quarterly revenue as AI memory demand booms	19f8a0ed	micron,hbm,earnings,ai memory
2026-06-25	Gold tumbles below $4,000 for the first time since November as the dollar jumps	4a938bd1	gold,silver,dollar,federal reserve
2026-06-25	FedEx beats on earnings but slides about 6% on a soft 2026 profit outlook	6eef0b7e	fedex,earnings,guidance,freight spin-off
2026-06-25	Wendy's jumps 26% as Reddit traders make it the latest meme stock	d734e652	wendys,meme stock,short squeeze,steven cirulis
2026-06-25	🏎️ Red Bull bring their biggest upgrade of the season to a tense home Austrian GP	5d203142	red bull,austrian grand prix,max verstappen,isack hadjar
2026-06-25	🏎️ Verstappen rejects a new Red Bull deal as exit-clause talk builds before Austria	a80670bd	max verstappen,red bull,contract,exit clause
2026-06-25	🎾 Emma Navarro stuns top seed Iga Swiatek at Bad Homburg	75968a35	emma navarro,iga swiatek,bad homburg,grass
2026-06-25	🎾 Jack Draper reaches the Eastbourne quarter-finals in his second event under Andy Murray	88794ec0	jack draper,jack pinnington jones,andy murray,eastbourne
2026-06-25	🏏 England become the first team into the Women's T20 World Cup semi-finals	69e09778	england,west indies,womens t20 world cup,lords
2026-06-25	Interstellar comet 3I/ATLAS may be up to 12 billion years old, older than the Sun	288783af	3i/atlas,james webb space telescope,martin cordiner,comet
2026-06-25	Hubble spots a tiny early galaxy that helped clear the universe's hydrogen fog	9e76ee0d	hubble space telescope,mxdfz4.4,reionization,galaxy
2026-06-25	DNA reveals why South Africa's Cape leopards shrank to half the usual size	4ea9ebd1	cape leopard,genome,south africa,adaptation
2026-06-25	CAR-T therapy drives deep responses in early myeloma but carries serious risks	81818af5	car-t,smoldering myeloma,nature medicine,cancer
2026-06-26	Motorcyclist, 25, and his 21-year-old pillion die in a Yio Chu Kang crash	ed232bfe	yio chu kang,motorcycle accident,singapore,fatal crash
2026-06-26	Property agent jailed over an Australian scheme that cost investors S$16 million	961e3bc6	wendy kwek,property scheme,mas,jailed
2026-06-26	Man gets a lifetime driving ban for a fourth drink-driving offence	5b88c14b	kenny yeap,drink driving,lifetime ban,tampines
2026-06-26	HDB launches about 6,900 June BTO flats, including 2,520 with short waits	7ece5931	hdb,bto,short wait flats,sembawang
2026-06-26	Operation Sindhu winds down after evacuating 4,415 Indians from Iran and Israel	3cd2264f	operation sindhu,mea,iran,israel
2026-06-26	India-China border trade resumes through the Lipulekh Pass after six years	3fe258b2	lipulekh pass,india,china,border trade
2026-06-26	Centre extends emergency powers to keep Tata's Mundra plant running on weak monsoon	29b5319f	tata power,mundra,section 11,electricity
2026-06-26	Supreme Court to hear a plea against surrendering 152 Tamil Nadu medical seats	13e56d91	supreme court,tamil nadu,medical seats,all-india quota
2026-06-26	Update: UK breaks its June temperature record for a second straight day at 36.7C	1bfd0ba5	june heat record,merryfield,somerset,heatwave
2026-06-26	UK private sector shrinks for a second month as the flash PMI hits a 14-month low	e84adc5b	s&p global,flash pmi,uk economy,contraction
2026-06-26	Resident doctors in England vote on a pay deal to end strikes, with the ballot closing today	21d9ecdc	resident doctors,bma,pay offer,strikes
2026-06-26	Met Office warns of thunderstorms, hail and flash flooding as the heatwave breaks	1fc2b6f8	thunderstorms,hail,flooding,lightning
2026-06-26	Twin earthquakes kill at least 188 in Venezuela as buildings collapse near Caracas	41094887	venezuela,caracas,earthquake,usgs
2026-06-26	Kenya arrests 355 as it marks two years since deadly Gen Z protests	eabc0b97	kenya,murkomen,gen z protests,nairobi
2026-06-26	Iran's IRGC rejects a new Oman-IMO shipping route through the Strait of Hormuz	ee927f94	iran,irgc,strait of hormuz,oman
2026-06-26	A US-backed push to unify Libya's rival governments gains ground in the east	40a60bb6	libya,massad boulos,haftar,united states
2026-06-26	OpenAI unveils Jalapeno, its first custom AI chip, built with Broadcom	b54ce532	openai,broadcom,jalapeno,ai chip
2026-06-26	Ex-Infosys chief Vishal Sikka launches Hang Ten Systems with $32 million	c721c88a	vishal sikka,hang ten systems,mayfield,it services
2026-06-26	AI revenue outpaces data-center depreciation for a second straight quarter	6cd78cc7	ai revenue,data centers,depreciation,capex
2026-06-26	Robotics startup HaloBraid raises $7 million to speed up salon hair-braiding	a8086db3	halobraid,seven seven six,robotics,funding
2026-06-26	US Supreme Court shields Bayer from Roundup cancer-warning lawsuits	628ef7c5	bayer,roundup,supreme court,monsanto
2026-06-26	The Fed's preferred inflation gauge hits a three-year high as May PCE reaches 4.1%	944108d8	pce,inflation,federal reserve,core pce
2026-06-26	Apple raises Mac and iPad prices as a memory-chip shortage bites	436c0c5e	apple,microsoft,memory shortage,prices
2026-06-26	Germany's Merck KGaA to buy Bio-Techne for $11.3 billion	949a9b39	merck kgaa,bio-techne,acquisition,life sciences
2026-06-26	Qualcomm jumps 15% as it unveils Dragonfly data-center chips with Meta and Microsoft	973adfb3	qualcomm,dragonfly,meta,microsoft
2026-06-26	🏎️ McLaren bring an upgraded rear wing to the Austrian GP, eyeing the top step	51aeefaf	mclaren,austrian grand prix,norris,red bull ring
2026-06-26	🏎️ The Austrian GP weekend opens at the Red Bull Ring with Hamilton a title threat	813bb997	formula 1,austrian grand prix,hamilton,ferrari
2026-06-26	🎾 Jack Draper thrashes Diallo 6-1, 6-4 to reach the Eastbourne semi-finals	1bbd6d35	jack draper,gabriel diallo,eastbourne,atp
2026-06-26	🎾 Naomi Osaka reaches the Bad Homburg semi-finals with a 6-2, 6-2 win	c64b5c23	naomi osaka,alexandrova,bad homburg,wta
2026-06-26	🏏 Shafali's 53 lifts India past Bangladesh by five wickets to keep semis alive	77ec92b3	shafali verma,india,bangladesh,womens t20 world cup
2026-06-26	AI screen turns up new antibiotics against drug-resistant gonorrhoea	11cfa088	gonorrhoea,antibiotics,machine learning,nature
2026-06-26	Burnt bones push possible human fire use back to 1.79 million years ago	b6e2e8e8	wonderwerk cave,fire,homo erectus,archaeology
2026-06-26	Summer sun fails to fix a year-round vitamin D shortfall in at-risk Britons	efba5ab0	vitamin d,newcastle university,nutrition,study
2026-06-26	Webb finds the first signs of salt clouds on a cold 'pink' world	20513f14	james webb space telescope,gj 504b,salt clouds,exoplanet
2026-06-27	Update: Venezuela earthquake death toll passes 920 as rescuers race the clock	aea51ac0	venezuela,earthquake,caracas,death-toll,rescue
2026-06-27	Update: US announces an Israel-Lebanon framework deal requiring Hezbollah to leave the south	58de25bf	israel,lebanon,hezbollah,rubio,framework-deal
2026-06-27	IAEA chief demands a strong verification system for Iran's nuclear programme	afb34621	iaea,grossi,iran,nuclear,verification
2026-06-27	Ukraine carries the war deep into Russia as Moscow says it downed 555 drones overnight	e3938d72	ukraine,russia,drones,overnight-strikes
2026-06-27	OpenAI leans toward delaying its IPO to 2027 as Altman holds firm on a $1 trillion valuation	e5665009	openai,ipo,altman,valuation
2026-06-27	Chip stocks slide again as fears mount over the cost of AI infrastructure	d6c13463	chip-stocks,softbank,micron,ai-infrastructure,selloff
2026-06-27	AI-linked tech layoffs mount in 2026 as Oracle and Meta restructure around data centres	a52592ce	oracle,meta,layoffs,ai,data-centres
2026-06-27	Oil drops below $70 after a cargo ship is struck near Oman and Iraq threatens to leave OPEC	f7a6ae56	oil,brent,wti,opec,iraq
2026-06-27	ON Semiconductor agrees to buy Synaptics in a $7 billion all-stock deal	efd4399c	on-semiconductor,synaptics,acquisition,chips
2026-06-27	Boeing wins a $3.62 billion freight-jet order from China Southern Airlines	23f07d99	boeing,china-southern,freight-jet,order
2026-06-27	Strait of Hormuz shipping recovers but stays fragile after the first post-truce ship attack	50fe8335	strait-of-hormuz,shipping,imo,ever-lovely
2026-06-27	🏎️ Antonelli completes a Friday sweep at the Austrian GP, topping both practice sessions	ff7049a0	f1,antonelli,austrian-gp,practice,fp2
2026-06-27	🏎️ Cadillac's big Austrian GP upgrade is derailed as Bottas' car catches fire in FP2	42839013	f1,cadillac,bottas,fire,austrian-gp
2026-06-27	🎾 Naomi Osaka reaches her first grass-court final, beating Wang Xinyu in Bad Homburg	adcf0c49	tennis,osaka,bad-homburg,final,wang-xinyu
2026-06-27	🎾 Wimbledon draw: Sinner defends with Alcaraz out injured as Serena Williams is handed a wildcard	59db6038	tennis,wimbledon,draw,sinner,serena-williams,alcaraz
2026-06-27	🎾 Jack Draper's Eastbourne run ends in the semi-finals against Ugo Humbert	8c21cb46	tennis,draper,eastbourne,humbert
2026-06-27	🏏 England reach the Women's T20 World Cup semis as India face a must-win decider with Australia	9a0a623e	cricket,womens-t20-world-cup,england,india,australia
2026-06-28	Singapore graduates take traineeships at half the median starting pay as hiring cools	0647e95d	singapore, graduates, grit, tan see leng, jobs
2026-06-28	Singapore-flagged cargo ship struck by a projectile while crossing the Strait of Hormuz	bbbb4ccd	singapore, evergreen marine, strait of hormuz, ukmto
2026-06-28	Analysts say Wong-Putin meeting does not signal Singapore softening on Russia	99870642	lawrence wong, vladimir putin, asean, russia
2026-06-28	New speed camera on the BKE near Woodlands goes live on 1 July	73186185	bukit timah expressway, traffic police, woodlands, speed camera
2026-06-28	Banks pledge an ATM or cashpoint within 500m of every HDB block by end-2027	75ae7dfb	association of banks in singapore, dbs, ocbc, uob, nets
2026-06-28	George Kurian resigns ahead of an expected Modi cabinet reshuffle this weekend	a122c780	george kurian, narendra modi, cabinet reshuffle, council of ministers
2026-06-28	S&P pegs India's FY27 growth at 6.6% as a weak monsoon clouds the outlook	230c411d	s&p global, india, gdp, monsoon, fy27
2026-06-28	GSTN flags e-invoice and e-way bill API changes; flood-hit Maharashtra gets filing relief	458950ed	gstn, cbic, gst, maharashtra, e-way bill
2026-06-28	Burnham becomes front-runner for Labour leadership after Starmer's resignation	19592cf6	keir starmer, andy burnham, labour party, leadership, makerfield
2026-06-28	Resident doctors' ballot on a 6.6% pay offer closes; result will decide the strikes	bd592d5d	resident doctors, bma, pay offer, nhs england, strikes
2026-06-28	OBR puts UK welfare spending at 314.9bn pounds, or 10.7% of GDP	a81a1fbc	obr, welfare trends report, uk, welfare spending, gdp
2026-06-28	Update: Venezuela quake toll passes 1,400 as the 72-hour rescue window closes	5655bbac	venezuela, caracas, earthquake, rescue
2026-06-28	Update: US strikes Iran for a second night after a tanker is hit near Hormuz	0a66843e	united states, iran, centcom, strait of hormuz, m/t kiku
2026-06-28	Germany sets an all-time heat record of 41.5C as Europe's heatwave shifts east	46a6c14d	germany, europe, heatwave, temperature record
2026-06-28	Aid groups warn of imminent atrocities as the RSF encircles Sudan's el-Obeid	afddd8ad	sudan, rsf, el-obeid, north kordofan, amnesty international
2026-06-28	Tropical Storm Mekkhala floods Taiwan, killing two before heading for Japan	1db74759	taiwan, japan, tropical storm mekkhala, flooding
2026-06-28	US clears Anthropic's Mythos 5 model for about 100 trusted partners	a66cd48c	anthropic, commerce department, howard lutnick, mythos 5, fable 5
2026-06-28	Asian AI labs rush out rival models as the US export curbs drag on	e78e2153	360, sakana ai, tulongfeng, fugu, export controls
2026-06-28	Despite the AI hype, engineering is the most resilient tech job, new data shows	6fcf2c18	signalfire, engineering, tech hiring, ai
2026-06-28	Cybersecurity startup NewCore raises $66m to give AI agents identities	68a96b1e	newcore, cyberstarts, ai agents, funding
2026-06-28	Equal-weight S&P 500 hits a record as the rally broadens away from chipmakers	2019e579	s&p 500 equal weight, s&p 500, nasdaq, rotation
2026-06-28	Caterpillar jumps about 6% as industrials carry the Dow to a record	06214c2b	caterpillar, dow jones, industrials, data centers
2026-06-28	Silver slides below $65 an ounce as the Fed flags a possible rate hike	04d2ebe7	silver, gold, federal reserve, us dollar
2026-06-28	Nasdaq logs a fifth straight loss as money rotates into defensives	afe11dc5	nasdaq composite, s&p 500, dow jones, markets
2026-06-28	🏎️ Russell takes a dramatic Austrian GP pole as Verstappen crashes out in Q3	eb116fe8	george russell, max verstappen, austrian grand prix, red bull ring, pole
2026-06-28	🏎️ Mercedes sweep Austrian practice as Russell pips Antonelli in final practice	10e02ca8	george russell, kimi antonelli, mercedes, austrian grand prix, practice
2026-06-28	🎾 Muchova wins her first grass title at Bad Homburg as Osaka retires in the final	c2af3d8d	karolina muchova, naomi osaka, bad homburg open, wimbledon
2026-06-28	🎾 Keys becomes a three-time Eastbourne champion without dropping a set	0f463c08	madison keys, tatjana maria, eastbourne open, wimbledon
2026-06-28	🏏 England rout New Zealand by nine wickets to knock out the holders	274f5417	england, new zealand, womens t20 world cup, danni wyatt-hodge
2026-06-28	🏏 West Indies reach the T20 World Cup semis despite Ireland's first-ever win	dc700fc1	west indies, ireland, womens t20 world cup, orla prendergast
2026-06-28	NASA prepares the first robotic rescue of a falling space telescope	3b406392	nasa, swift observatory, katalyst space, link, orbit boost
2026-06-28	Euclid maps the Milky Way's crowded heart, imaging more than 60 million stars	b9558562	esa, euclid, galactic bulge survey, exoplanets, milky way
2026-06-28	Adaptive deep brain stimulation cuts falls for Parkinson's patients in a trial	f647ff73	nature medicine, deep brain stimulation, parkinsons disease, gait
2026-06-28	NASA's Roman Space Telescope arrives in Florida for final launch preparations	a8a88d2d	nasa, roman space telescope, kennedy space center, dark energy
2026-06-29	Workers' Party keeps Pritam Singh as chief in a special cadre confidence vote	efb506cc	workers party,pritam singh,cadre vote,singapore
2026-06-29	Singapore's new Online Safety Commission opens, letting victims file harm reports online	0458016e	online safety commission,francis ng,singapore,online harms
2026-06-29	Stars Engrg director jailed over the 2021 Tuas blast that killed three workers	18949220	stars engrg,chua xing da,tuas explosion,singapore
2026-06-29	Singapore think-tank issues a rare 'red' haze alert for the August-September peak	b37e2cd7	siia,haze outlook,singapore,transboundary haze
2026-06-29	Modi gifts Seychelles a made-in-India patrol vessel and a 1,250-crore credit line	370d439e	narendra modi,seychelles,ps lespwar,line of credit
2026-06-29	CBI's Operation Chakra-VI raids 80-plus sites in 16 states over 'digital arrest' scams	deae947c	cbi,operation chakra-vi,digital arrest,scam
2026-06-29	Amarnath Yatra's Pratham Puja held as security tightens before the 3 July start	154187ad	amarnath yatra,pratham puja,project hawk eye,jammu and kashmir
2026-06-29	Centre reappoints RBI Deputy Governor Swaminathan Janakiraman for two more years	a033e480	rbi,swaminathan janakiraman,deputy governor,reappointment
2026-06-29	South East Water orders a Kent hosepipe ban for 850,000 customers from 3 July	20c2ae4d	south east water,hosepipe ban,kent,heatwave
2026-06-29	Update: Reeves backs Burnham as the Labour leadership race heads toward a coronation	f2c444c8	rachel reeves,andy burnham,labour party,leadership
2026-06-29	UK retail sales slump deepens as consumer confidence holds at minus 23	e614f050	cbi,gfk,retail sales,consumer confidence
2026-06-29	Reform UK extends its polling lead over Labour and the Conservatives	69baab5d	reform uk,labour,conservatives,polling
2026-06-29	DR Congo files a case against Rwanda at the World Court over decades of alleged abuses	199ef47e	dr congo,rwanda,icj,abuses
2026-06-29	Update: Hezbollah rejects the US-brokered Israel-Lebanon deal as 'null and void'	62feb339	hezbollah,naim qassem,israel,lebanon
2026-06-29	Morocco jails 29, including politicians and sports figures, in a major drug trial	bd0dbaef	morocco,drug trial,politicians,court
2026-06-29	USMCA faces a make-or-break review on 1 July as Trump hints he may not renew it	22154860	usmca,trump,trade,review
2026-06-29	Apple lobbies Washington to buy memory chips from blacklisted Chinese maker CXMT	f8006571	apple,cxmt,commerce department,memory chips
2026-06-29	A startup founder used Anthropic's Claude to read his cancer scans and skip radiotherapy	03485cc9	anthropic,claude,cancer scans,founder
2026-06-29	AI networking startup Netris raises a $15 million Series A led by a16z	0b85c9b0	netris,andreessen horowitz,funding,ai networking
2026-06-29	Menlo Ventures raises a record $3 billion fund on the strength of its Anthropic bet	d8a21a93	menlo ventures,anthropic,fund,venture capital
2026-06-29	SoftBank shares plunge over 12% on a report OpenAI may delay its IPO to 2027	bef46269	softbank,openai,ipo,shares
2026-06-29	Cyber firm Varonis weighs a sale after takeover interest from Blackstone and Thoma Bravo	3a6a7dc0	varonis,blackstone,thoma bravo,sale
2026-06-29	FedEx beats with $25 billion in quarterly revenue but shares slide about 6%	23ea71cb	fedex,earnings,revenue,shares
2026-06-29	Qualcomm is in advanced talks to buy AI-software firm Modular for about $4 billion	ceb844bd	qualcomm,modular,acquisition,ai
2026-06-29	🏎️ Russell holds off Verstappen to win the Austrian Grand Prix	9deb4dcf	george russell,max verstappen,austrian grand prix,f1
2026-06-29	🏎️ Antonelli stays top of the standings as F1 heads to a Silverstone sprint	6b37ccd5	kimi antonelli,standings,silverstone,f1
2026-06-29	🎾 Sinner opens his Wimbledon title defence against Kecmanovic as the draw begins	19f215d9	jannik sinner,wimbledon,kecmanovic,tennis
2026-06-29	🎾 Serena Williams returns on a wildcard as Alcaraz misses Wimbledon injured	4d59cd20	serena williams,carlos alcaraz,wimbledon,tennis
2026-06-29	🏏 Australia knock India out of the Women's T20 World Cup with a six-wicket win	df60100c	australia,india,womens t20 world cup,cricket
2026-06-29	🏏 Women's T20 World Cup semi-finals set as Australia and South Africa seal spots	ef8fda1d	womens t20 world cup,australia,south africa,semi-finals
2026-06-29	Great apes and humans have laughed to the same beat for 15 million years	1c427950	apes,humans,laughter,evolution
2026-06-29	Gene-editing's next act: switching genes off without cutting DNA	e2e68213	epigenetic editing,crispr,gene therapy,dna
2026-06-29	Hubble spots an early galaxy clearing the universe's primordial fog	1570323b	hubble,galaxy,reionization,nasa
2026-06-29	Scientists build the first ticking 'nuclear clocks'	895d845d	nuclear clock,thorium-229,timekeeping,physics
2026-06-30	Director of three firms in a migrant wage dispute returns to Singapore, passport impounded	abbfb868	ramu palani velu,mom,migrant workers,kpa engineering,returns
2026-06-30	Household refuse collection fees rise from 1 July, adding S$0.44 a month for HDB flats	c6aff938	nea,hdb,refuse collection fees,u-save,rise
2026-06-30	Singapore's regulated electricity tariff is set to rise significantly from July	7541b24f	ema,electricity tariff,natural gas,u-save,rise
2026-06-30	LTA enforcement blitz uncovers 380 illegal vehicle modifications islandwide	c90e84ed	lta,illegal modifications,number plates,enforcement,uncovers
2026-06-30	ERP 2 roadside electronic parking trial to begin at 644 car parks in August	838b50ca	lta,erp 2,roadside parking,gantries,trial
2026-06-30	Assam's first flood wave of 2026 affects 22,124 people as a Dhemaji rail bridge collapses	ac98d07e	assam,dhemaji,floods,simen bridge,affects
2026-06-30	Sensex falls 372 points to 76,728 as investors book profits amid US-Iran caution	0a032c31	sensex,nifty,rupee,profit-booking,falls
2026-06-30	Delhi court extends judicial custody of 10 NEET-UG paper-leak accused to 11 July	bead474c	neet-ug,rouse avenue court,cbi,paper leak,extends
2026-06-30	India's eight core industries grew just 0.5% in May as five sectors contracted	1e991b3c	core industries,steel,coal,commerce ministry,slows
2026-06-30	Arunachal Pradesh flash-flood toll rises to three as 12 districts are hit	684ac994	arunachal pradesh,keyi panyor,flash floods,ndrf,rises
2026-06-30	Update: Resident doctors in England vote to accept the 6.6% pay deal, ending the dispute	23b355c1	resident doctors,bma,pay deal,strikes,accept
2026-06-30	Mahmood to replace immigration judges with a public appeals body to clear the asylum backlog	c8bbbe5b	shabana mahmood,immigration appeals authority,asylum backlog,home office,replace
2026-06-30	England endures a third straight record-breaking June day before storms break the heatwave	05418b2d	met office,heatwave,ukhsa,temperature record,breaks
2026-06-30	Hosepipe bans hit millions as England endures its driest spring in over a century	892830f2	hosepipe ban,water companies,drought,southern england,impose
2026-06-30	Pakistan strikes inside Afghanistan as Kabul says 36 civilians were killed	db346fbc	pakistan,afghanistan,taliban,jamaat-ul-ahrar,strikes
2026-06-30	Six killed in a shooting at a youth welfare centre in Germany's Stade	bfe1dcc1	stade,germany,shooting,custody dispute,killed
2026-06-30	Russia kills at least eight in Ukraine as Putin rejects a mutual halt on long-range strikes	82c73212	russia,ukraine,putin,zelenskyy,strikes
2026-06-30	Update: Trump says the US and Iran will meet in Qatar, but Tehran denies talks are planned	63599267	trump,iran,qatar,doha,talks
2026-06-30	Google caps Meta's access to its Gemini models amid an AI compute crunch	da523a4d	google,meta,gemini,compute shortage,caps
2026-06-30	BIS warns an AI bust could spill from growth into credit markets	d4386cb5	bis,ai bust,hyperscalers,capex,warns
2026-06-30	South Korea lines up about $880 billion from Samsung and SK Hynix for AI chips	225962e1	south korea,samsung,sk hynix,chips,invest
2026-06-30	General Intuition raises $320 million to train AI agents on video-game footage	9c21c99b	general intuition,khosla ventures,gameplay,medal,raises
2026-06-30	OpenAI unveils its first in-house inference chip, co-designed with Broadcom	7612ce9f	openai,broadcom,inference chip,nvidia,unveils
2026-06-30	Comcast to split in two, spinning off NBCUniversal and Sky	89b3f0ff	comcast,nbcuniversal,sky,spin-off,splits
2026-06-30	Martin Marietta to buy Lhoist North America in a $13.5 billion deal	e2c02f5c	martin marietta,lhoist,limestone,acquisition,buys
2026-06-30	Rocket Lab agrees to buy Iridium in an $8 billion satellite deal	a89572d8	rocket lab,iridium,satellite,spectrum,acquires
2026-06-30	Dow closes above 52,000 for the first time as Alphabet joins the index	33650f9d	dow jones,alphabet,verizon,index,closes
2026-06-30	🎾 Sinner survives a five-set scare against Kecmanovic to open his title defence	580c5dbe	sinner,kecmanovic,wimbledon,five sets,survives
2026-06-30	🎾 Seeds Rublev and Ruud crash out on Wimbledon's opening day	2636e137	rublev,ruud,hurkacz,wimbledon,crash out
2026-06-30	🎾 Sabalenka and Gauff cruise into the Wimbledon second round	75f23862	sabalenka,gauff,wimbledon,second round,cruise
2026-06-30	🏏 Australia warned to fear Matthews ahead of their T20 World Cup semi-final	bec49eac	australia,west indies,gardner,matthews,semi-final
2026-06-30	🏎️ Red Bull boss Mekies admits uncertainty over Verstappen's 2027 future	14f03bc2	mekies,verstappen,red bull,exit clause,admits
2026-06-30	🏎️ F1 heads to a Silverstone sprint weekend with Antonelli 40 points clear	578aa91a	british grand prix,silverstone,antonelli,sprint,heads
2026-06-30	Astronomers find two Jupiter-sized 'super-puff' planets lighter than cotton candy	d0b789a4	tess,toi-791,exoplanet,low density,find
2026-06-30	Webb suggests interstellar comet 3I/ATLAS formed in an ancient, frigid part of the galaxy	f6c79db1	webb,3i/atlas,comet,deuterium,forms
2026-06-30	NASA's Lucy reveals a wobbling, peanut-shaped asteroid with signs of ancient water	13a32dc0	lucy,donaldjohanson,asteroid,ancient water,reveals
2026-07-01	Pritam Singh re-elected Workers&rsquo; Party chief, winning a confidence vote with about 80% of cadres	f3016a13	pritam singh,workers party,sylvia lim,cadre conference,singapore
2026-07-01	Singapore&rsquo;s Online Safety Commission opens, letting victims report five online harms	bfba4a61	online safety commission,doxxing,mddi,online harms,singapore
2026-07-01	Singapore raises the retirement age to 64 and re-employment age to 69 from 1 July	a2e5f8eb	retirement age,re-employment age,mom,cpf,singapore
2026-07-01	Local Qualifying Salary rises to S$1,800 a month from 1 July	d145cc4b	local qualifying salary,work permit,s pass,foreign worker quota,singapore
2026-07-01	Congress files a privilege motion against Rajnath Singh over Operation Sindoor casualties	1e95a9e9	kc venugopal,rajnath singh,operation sindoor,lok sabha,national war memorial
2026-07-01	India&rsquo;s April-May fiscal deficit reaches 9.6% of the full-year target	6c0392e5	fiscal deficit,controller general of accounts,fy27,budget estimate,india
2026-07-01	Amarnath Yatra registration opens in Jammu with record security ahead of the 3 July start	695f0199	amarnath yatra,manoj sinha,baltal,pahalgam,capf
2026-07-01	Update: Assam&rsquo;s flood wave worsens, with over 45,000 people now affected across seven districts	9b1787f5	assam floods,dhemaji,himanta biswa sarma,ndrf,displacement
2026-07-01	Update: Labour leadership nominations to open on 9 July with Burnham the only declared candidate	2028dedc	labour leadership,andy burnham,keir starmer,nec,nominations
2026-07-01	Met Office issues thunderstorm and flooding warnings as downpours follow England&rsquo;s record heat	6bd747b3	met office,thunderstorm warning,flooding,scotland,northern ireland
2026-07-01	UK job vacancies fall to a five-year low as young people not in work or education top one million	89c63f2d	ons,job vacancies,neet,labour market,uk economy
2026-07-01	US Supreme Court expands Trump&rsquo;s power to fire agency heads, overturning a 1935 precedent	522d7561	us supreme court,donald trump,rebecca slaughter,humphreys executor,federal reserve
2026-07-01	Ukraine strikes a Russian satellite-communications centre near Moscow a second time	4126e129	ukraine,zelensky,dubna,moscow,drone strike
2026-07-01	Floods and landslides kill dozens across Ghana and Ivory Coast after days of heavy rain	b2f34e01	ghana,ivory coast,accra,floods,west africa
2026-07-01	Update: Iran says it controls the Strait of Hormuz and denies planned talks with the US	a8d2a776	iran,abbas araghchi,strait of hormuz,united states,doha
2026-07-01	Schneider Electric to buy industrial-AI firm Cognite for $3.1 billion	8257107d	schneider electric,cognite,industrial ai,acquisition,software
2026-07-01	Nvidia rival Etched books $1 billion in orders for its transformer-only AI chip	cccd14be	etched,sohu,nvidia,tsmc,ai chips
2026-07-01	Anthropic launches Claude Science to court researchers with workflow tools	b05ba56e	anthropic,claude science,scientific research,ai tools,software
2026-07-01	Google Cloud to offer SandboxAQ&rsquo;s specialist scientific AI models	02fed999	google cloud,sandboxaq,gemini,scientific ai,drug discovery
2026-07-01	DeepMind poker-AI founders&rsquo; startup EquiLibre hits a $500 million valuation trading for hedge funds	cb4169ff	equilibre technologies,deepmind,tower research capital,reinforcement learning,quant funds
2026-07-01	Nike tops estimates even as China sales fall 12% and a tariff refund lifts profit	7e4e94c0	nike,greater china,tariff refund,earnings,ieepa
2026-07-01	The yen sinks to a 40-year low against the dollar, keeping intervention in focus	b96a0fb7	japanese yen,bank of japan,us dollar,currency intervention,markets
2026-07-01	Wall Street closes out its best first half in five years; Nasdaq posts best quarter since 2020	6eca2d3b	sp 500,nasdaq,wall street,quarter,markets
2026-07-01	US job openings unexpectedly rise to 7.59 million, denting 2026 rate-cut bets	2957e650	jolts,job openings,federal reserve,treasury yields,labor market
2026-07-01	🏏 Australia thrash West Indies to reach the Women&rsquo;s T20 World Cup final	12d651b1	australia,west indies,beth mooney,t20 world cup,the oval
2026-07-01	🎾 Michael Zheng knocks Cameron Norrie out of Wimbledon in five sets	1306edec	michael zheng,cameron norrie,wimbledon,first round,tennis
2026-07-01	🎾 Fourth seed Ben Shelton crashes out to qualifier Otto Virtanen at Wimbledon	8944e6ad	ben shelton,otto virtanen,wimbledon,upset,tennis
2026-07-01	🎾 British number two Katie Boulter exits Wimbledon in the first round	0d58f75f	katie boulter,tyra grant,wimbledon,first round,tennis
2026-07-01	🏎️ McLaren plays down Verstappen talk as F1&rsquo;s silly season heats up before Silverstone	ee5eb857	max verstappen,mclaren,zak brown,red bull,silverstone
2026-07-01	NASA launches a robotic mission to rescue its falling Swift telescope	28427789	nasa,swift observatory,link servicer,katalyst space,pegasus xl
2026-07-01	Webb and Hubble reveal Terzan 5 as a surviving &lsquo;fossil fragment&rsquo; of the Milky Way&rsquo;s birth	35d8108f	terzan 5,james webb space telescope,hubble,milky way,bulge fossil fragment
2026-07-01	China&rsquo;s Tianwen-2 closes in on the quasi-moon Kamooalewa ahead of a sample grab	f2580ef9	tianwen-2,kamooalewa,china,quasi-moon,sample return
2026-07-01	NASA&rsquo;s Webb resolves millions of stars in the starburst galaxy Messier 82	7bd0774a	james webb space telescope,messier 82,starburst galaxy,stars,nasa
2026-07-02	HDB resale prices fall for a second straight quarter as private-home gains cool	4cf07e49	hdb,ura,resale price index,private home prices,fall
2026-07-02	Police seize a S$55 million bungalow and lay fresh charges in the Nvidia chip-fraud probe	b51fb729	singapore police,aperia group,good class bungalow,nvidia,seize
2026-07-02	Singapore Airlines and Air China sign an MoU for a commercial joint venture	eb04118a	singapore airlines,air china,joint venture,star alliance,sign
2026-07-02	New Progressive Wage Model floors for administrative staff take effect on 1 July	5a466902	progressive wage model,administrative staff,wages,mom,rise
2026-07-02	June GST collections rise 13.9% to Rs 1.94 lakh crore on surging import revenue	ee59349e	gst collection,import revenue,cbic,indirect tax,rise
2026-07-02	Supreme Court says magistrates need not record pre-charge evidence in sessions-triable cases	232f910b	supreme court,section 244 crpc,magistrate,sessions court,rules
2026-07-02	Meghalaya High Court upholds bail for Sonam Raghuvanshi in the honeymoon-murder case	e8ef3f7b	meghalaya high court,sonam raghuvanshi,raja raghuvanshi,honeymoon murder,bail
2026-07-02	Passport fees rise and Aadhaar email updates go free among rule changes from 1 July	ae91bcc0	passport fee,tatkaal,uidai,aadhaar,changes
2026-07-02	India's manufacturing PMI eases to a three-month low of 54.5 in June	28fe0d29	hsbc,manufacturing pmi,sp global,new orders,eases
2026-07-02	Starmer unveils a Defence Investment Plan lifting spending toward 2.7% of GDP	2aff1911	keir starmer,defence investment plan,gdp,rachel reeves,unveils
2026-07-02	Nationwide says annual house-price growth edged up to 2.2% in June	bbe78cf4	nationwide,house prices,uk economy,annual growth,rises
2026-07-02	UK factory growth slows as the manufacturing PMI slips to 52.5 in June	ac967867	sp global,manufacturing pmi,uk economy,new orders,slows
2026-07-02	Mortgage rates ease further as major lenders keep cutting fixed deals	9c8b5e9d	mortgage rates,nationwide,yorkshire building society,fixed deals,ease
2026-07-02	Amnesty says Sudan's RSF committed ethnic cleansing and crimes against humanity in El Fasher	568bf396	sudan,rsf,el fasher,amnesty international,ethnic cleansing
2026-07-02	US says it will not yet agree to renew the USMCA trade pact with Canada and Mexico	6ace844e	usmca,jamieson greer,united states,canada,mexico
2026-07-02	More than 30 students remain missing after an ISWAP raid on a Nigerian school	26d7bf06	nigeria,iswap,borno state,lassa,missing
2026-07-02	Venezuela's earthquake death toll passes 1,900 as survivors dig for the missing	ecf82d9b	venezuela,la guaira,earthquake,death toll,rescue
2026-07-02	Europe braces for a third record heatwave as heat-linked deaths top 1,300	70bb6494	europe,heatwave,who,climate change,deaths
2026-07-02	Together AI raises $800 million at an $8.3 billion valuation	b4a84de3	together ai,aramco ventures,nvidia,valuation,raises
2026-07-02	Meta is building a cloud business to sell its excess AI computing power	5343ce60	meta,cloud,ai compute,aws,build
2026-07-02	Apple is in talks to buy memory chips from blacklisted Chinese suppliers	dcbb5045	apple,changxin memory,yangtze memory,memory shortage,talks
2026-07-02	Taiwan detains Super Micro workers in an Nvidia chip-smuggling probe	de3c6c82	super micro,nvidia,taiwan,chip smuggling,detains
2026-07-02	SpaceX reportedly shows investors a phone-like AI device; Musk denies the report	7f6afd52	spacex,elon musk,xai,ai device,denies
2026-07-02	Fed Chair Warsh says inflation is still too high and gives no July rate signal	b134f134	kevin warsh,federal reserve,sintra,inflation,signals
2026-07-02	US private payrolls rose just 98,000 in June, below expectations	ebc0e3c1	adp,private payrolls,labor market,nonfarm payrolls,slows
2026-07-02	Oil slips as Trump says US-Iran talks in Qatar are going well	f5166a82	brent crude,wti,iran,doha,slips
2026-07-02	General Mills beats estimates and targets $3 billion in cost cuts	6d0d8586	general mills,earnings,cost cuts,gis,beats
2026-07-02	Stocks cool from records as chipmakers drag the Nasdaq lower	2395d8ab	dow jones,sp 500,nasdaq,semiconductors,cool
2026-07-02	Krejcikova upsets fifth seed Andreeva to reach the Wimbledon third round	23378bf9	krejcikova,andreeva,wimbledon,third round,upsets
2026-07-02	Djokovic sweeps past Tsitsipas into the Wimbledon third round	5e52710f	djokovic,tsitsipas,wimbledon,third round,sweeps
2026-07-02	Sabalenka saves set points to beat Kessler and reach the last 32	a37baad9	sabalenka,kessler,ostapenko,wimbledon,saves
2026-07-02	Sciver-Brunt passed fit for England's T20 World Cup semi-final with South Africa	41c76d60	sciver-brunt,england,south africa,t20 world cup,semi-final
2026-07-02	Silverstone set for a record British GP crowd of about 565,000	e093051e	silverstone,british grand prix,attendance,sprint,record
2026-07-02	Wolff shuts Mercedes' door on Verstappen, backing Russell and Antonelli for 2027	104df215	wolff,verstappen,mercedes,russell,antonelli
2026-07-02	AI uncovers a hidden ECG signal that flags sudden-cardiac-death risk	aff73096	ecg,sudden cardiac death,deep learning,avl lead,nature
2026-07-02	Single neurons found to act as the brain's building blocks for language	04eacb13	single-neuron recording,frontotemporal cortex,language,syntax,nature
2026-07-02	NASA's TESS detects its first planet using gravitational microlensing	edce5160	tess,gravitational microlensing,super-jupiter,nasa,detects
2026-07-02	China's LineShine supercomputer tops the global rankings at 2.19 exaflops	8ff1c88f	lineshine,top500,exaflops,el capitan,shenzhen
2026-07-02	NASA awards about $600 million for four commercial Moon landings	1a6c5e78	nasa,astrobotic,firefly,intuitive machines,moon base
2026-07-03	Singtel CEO takes a 17% pay cut to S$6.8 million after a run of network outages	01fe0bf3	singtel,ng tian chong,ceo pay,network outages,pay cut
2026-07-03	SIA chief's pay rises to S$9.7 million as the group posts record revenue	e742c3d1	singapore airlines,goh choon phong,record revenue,annual report,pay
2026-07-03	All drink containers must carry the 10-cent deposit from 1 July as the return scheme's transition ends	c082203f	beverage container return scheme,nea,deposit,recycling,singapore
2026-07-03	Teenager and four men arrested over a scheme to fraudulently obtain Singpass and bank accounts	589988e1	anti-scam command,singpass,bank accounts,syndicate,arrests
2026-07-03	Former bank manager, 65, charged over S$1.72 million missing from a Serangoon Road vault	39af87b9	bank manager,criminal breach of trust,serangoon road,marina bay sands,charged
2026-07-03	MGNREGA replaced by the new VB-G RAM G rural jobs law from 1 July	ae098eee	mgnrega,vb-g ram g,rural employment,viksit bharat,replaced
2026-07-03	Gen Dhiraj Seth takes charge as Army Chief in a reshuffle of India's military top brass	1127656c	dhiraj seth,upendra dwivedi,army chief,indian army,appointment
2026-07-03	Supreme Court declines to disturb the extension of Manipur panchayat polls to October	a9d046d9	supreme court,manipur,panchayat elections,high court,ruling
2026-07-03	Sensex jumps 579 points as IT stocks rebound and crude eases	52534034	sensex,nifty,it stocks,infosys,rises
2026-07-03	At least four killed in Mumbai-area monsoon accidents as heavy rain lashes the city	f23972ec	mumbai,monsoon,electrocution,chembur,deaths
2026-07-03	Court of Appeal jails two teenagers who had been spared custody for a Fordingbridge rape	edee5d96	court of appeal,baroness carr,fordingbridge,rape sentence,ruling
2026-07-03	Starmer issues a state apology for decades of forced adoptions of unmarried mothers	147c0ee9	keir starmer,forced adoptions,commons,apology,unmarried mothers
2026-07-03	Channel small-boat crossings fall sharply in the first half of 2026	16192f49	home office,channel crossings,small boats,migration,fall
2026-07-03	Standards commissioner finds Farage broke MPs' rules 17 times over £384,000 in interests	60ab6cd6	nigel farage,standards commissioner,reform uk,financial interests,ruling
2026-07-03	UK business confidence slumps as the IoD's economic sentiment index falls to -61	0efa056a	institute of directors,economic confidence,business sentiment,uk economy,falls
2026-07-03	Vatican declares the traditionalist Society of St Pius X in schism and excommunicates its bishops	39c7f50b	vatican,society of st pius x,pope leo xiv,schism,excommunication
2026-07-03	Germany's Merz coalition agrees a sweeping tax, pension and labour reform package	ddeeaf2b	friedrich merz,germany,coalition,reform package,economy
2026-07-03	Update: Russia's largest strike on Kyiv in weeks kills at least 22	d19381ce	russia,ukraine,kyiv,missile strike,casualties
2026-07-03	Iran sets a multi-day state funeral for Khamenei as US-Iran talks in Doha report progress	ac51d174	iran,ali khamenei,funeral,us-iran talks,doha
2026-07-03	US judge blocks Trump-backed mail-in ballot restrictions in a win for the NAACP	8ed3a564	naacp,emmet sullivan,us postal service,mail-in ballots,ruling
2026-07-03	Anthropic is in talks with Samsung to build its own custom AI chip	6bb760a1	anthropic,samsung,custom ai chip,clive chan,talks
2026-07-03	OpenAI floats giving the US government a 5% stake to ease Washington scrutiny	63734255	openai,sam altman,us government,stake,valuation
2026-07-03	Microsoft launches a $2.5 billion unit to embed 6,000 AI engineers with clients	217c9bcc	microsoft,microsoft frontier,ai engineers,enterprise,launch
2026-07-03	Privacy-focused Venice AI hits a $1 billion valuation on a $65 million round	55b215e8	venice ai,erik voorhees,dragonfly,unicorn,funding
2026-07-03	Video-AI startup TwelveLabs raises $100 million with Amazon backing	57314bbf	twelvelabs,amazon,aws,video ai,funding
2026-07-03	US adds just 57,000 jobs in June, far below forecasts	8cd56a96	nonfarm payrolls,us jobs,unemployment,federal reserve,slows
2026-07-03	Tesla posts record Q2 deliveries of 480,126 but the stock still falls about 7%	13012743	tesla,deliveries,byd,electric vehicles,stock
2026-07-03	AOL owner Bending Spoons surges 40% in its $1.68 billion Nasdaq debut	10982431	bending spoons,aol,ipo,nasdaq,debut
2026-07-03	Gold jumps more than 2% past $4,100 after the weak US jobs report	96d91f48	gold,commodities,federal reserve,jobs report,rises
2026-07-03	Genuine Parts jumps as O'Reilly is reported to bid for its NAPA auto unit	f993cea8	genuine parts,o'reilly automotive,napa,acquisition,bid
2026-07-03	Swiatek reaches the third round as Rybakina and Anisimova also advance	8597ff34	swiatek,rybakina,anisimova,wimbledon,third round
2026-07-03	Zverev, de Minaur and Fritz cruise into the Wimbledon third round	52307b89	zverev,de minaur,fritz,wimbledon,third round
2026-07-03	England beat South Africa to set up a T20 World Cup final against Australia	a4690849	england,south africa,sciver-brunt,t20 world cup,final
2026-07-03	Hamilton eyes a record 10th British GP win on home soil as Ferrari brings upgrades	b4d0375f	lewis hamilton,british grand prix,silverstone,ferrari,f1
2026-07-03	Verstappen plays down Red Bull's Silverstone hopes despite an upturn in Austria	be2313eb	max verstappen,red bull,silverstone,british grand prix,f1
2026-07-03	Scientists recover ancient human DNA from cave-art walls for the first time	c0a45171	ancient dna,escoural cave,cave art,nature communications,archaeology
2026-07-03	Webb watches a giant planet survive the death of its star	3351fb92	james webb space telescope,wd 1856 b,white dwarf,exoplanet,nature
2026-07-03	Rubin Observatory begins its 10-year survey to map the entire southern sky	e32ab842	rubin observatory,lsst,survey,asteroids,astronomy
2026-07-03	Global oceans record their hottest June ever measured	5d71a74f	copernicus,ocean temperature,marine heatwave,climate,record
2026-07-03	A sea anemone protein reveals a 'reversed' antiviral immune system	10524cb9	sea anemone,cardib,antiviral,immune system,evolution
2026-07-05	Four people and four firms charged as Singapore seizes over S$55 million in an Nvidia-chip fraud	529369f6	aperia group,alan wei,nvidia,good class bungalow,charged
2026-07-05	US backs a US$22.3 million Hellfire missile package for Singapore's Apache fleet	d17d1bff	rsaf,hellfire missile,apache,lockheed martin,approved
2026-07-05	Gym operator behind Anytime Fitness and BFT outlets charged over late CPF payments	7a0a500e	watchtower holdings,anytime fitness,bft,cpf board,charged
2026-07-05	Plaza Singapura begins a S$160 million revamp in August, leaving some tenants uncertain	23241bfb	plaza singapura,golden village,tim ho wan,revamp,closing
2026-07-05	US refuses to renew the USMCA, shifting the North American trade pact to annual reviews	28e26946	usmca,donald trump,jamieson greer,canada,declined
2026-07-05	South Africa arrests more than 900 in nationwide anti-migrant marches	02b4f9e5	south africa,anti-migrant marches,zimbabwe,malawi,arrests
2026-07-05	Amnesty says Sudan's RSF committed ethnic cleansing in its seizure of El Fasher	cc41f2c5	sudan,rsf,el fasher,amnesty international,accused
2026-07-05	Update: Iran's new supreme leader stays hidden as millions mourn Khamenei	20a8f26d	iran,mojtaba khamenei,ali khamenei,tehran,mourn
2026-07-05	Venezuela's earthquake death toll passes 2,500 as morgues overflow	293c68be	venezuela,la guaira,caracas,delcy rodriguez,died
2026-07-05	Zuckerberg tells Meta staff AI-agent progress has fallen short of expectations	00cd614c	meta,zuckerberg,ai agents,town hall,concedes
2026-07-05	GPU cloud Together AI raises $800 million at an $8.3 billion valuation	d58e0294	together ai,nvidia,neocloud,valuation,raises
2026-07-05	Serial founder Bhavin Turakhia bets $30 million to build an AI rival to Microsoft Office	62e7bb79	bhavin turakhia,neo,enterprise software,microsoft,launches
2026-07-05	Mistral says a new open-weight frontier model will hit early access in July	da0ec500	mistral,arthur mensch,open-weight model,early access,plans
2026-07-05	SK Hynix files for a Nasdaq listing seeking up to $29 billion, set to be the largest-ever ADR	9d646c58	sk hynix,nasdaq,adr,alibaba,files
2026-07-05	South Korea's Kospi jumps about 6% as Samsung and SK Hynix rebound	cf37cd47	kospi,samsung,sk hynix,sidecar,rebound
2026-07-05	Oil edges up before the long US weekend as Middle East peace efforts hold	0e52e741	brent crude,wti,kuwait,opec,rises
2026-07-05	Stocks close a strong first half, but the biggest winners sat outside the US	407df271	magnificent seven,emerging markets,nvidia,first half,gains
2026-07-05	🎾 Eala stuns defending champion Swiatek to become the first Filipina in a Slam's second week	5431fcaa	alexandra eala,iga swiatek,jasmine paolini,wimbledon,upsets
2026-07-05	🎾 Djokovic equals Federer's record of 105 Wimbledon match wins	d2260588	novak djokovic,roger federer,arthur rinderknech,wimbledon,record
2026-07-05	🎾 Sabalenka downs Ostapenko to set up a fourth-round showdown with Osaka	892392c1	aryna sabalenka,jelena ostapenko,naomi osaka,wimbledon,showdown
2026-07-05	🏎️ Antonelli beats Hamilton to win the Silverstone sprint and stretch his title lead	8ce8834e	kimi antonelli,lewis hamilton,lando norris,silverstone,sprint
2026-07-05	🏎️ Antonelli takes British Grand Prix pole ahead of Leclerc and Hamilton	42fab870	kimi antonelli,charles leclerc,lewis hamilton,silverstone,pole
2026-07-05	🏏 Suryavanshi becomes India's youngest men's cricketer as England win the 2nd T20I	b72aa611	vaibhav suryavanshi,jacob bethell,old trafford,sachin tendulkar,debuts
2026-07-05	Scientists identify conserved targets that could enable a universal malaria vaccine	04988aa2	plasmodium,cd8 t cells,malaria,conserved antigens,identified
2026-07-05	Atlantic 'cold blob' offers fresh evidence that a key ocean current is weakening	321d14ce	cold blob,amoc,atlantic,climate,weakening
2026-07-05	Webb finds an exoplanet whose carbon-rich atmosphere defies explanation	28cfc7c3	james webb space telescope,exoplanet,atmosphere,carbon,observes
2026-07-05	NASA sets an August launch for the Roman Space Telescope, months ahead of schedule	f6a92031	nancy grace roman,space telescope,kennedy space center,dark energy,launch
2026-07-06	Greater Sentosa master plan targets double the visitors and a Super Nintendo World	268cc100	sentosa,pulau brani,universal studios,master plan,unveils
2026-07-06	New HarbourFront cruise and ferry terminal opens July 7 with passport-free clearance	0e17561f	harbourfront,cruise centre,batam fast ferry,opens
2026-07-06	Eminent Frog Porridge owner charged with 30 counts over S$3.8m tax evasion	7247a3d9	eminent frog porridge,buntono,iras,tax evasion,charged
2026-07-06	Singapore police arrest 519 after island-wide June anti-crime operations	5dbddec5	singapore police,cid,cnb,raids,arrest
2026-07-06	Man with S$32 in the bank posed as a millionaire to cheat victims of S$400,000	cb551b4b	daichi khamkrasin,ocbc,fraud,forged statement,pleads guilty
2026-07-06	Germany's AfD re-elects Weidel and Chrupalla as 31,000 protest the Erfurt congress	11c3baa8	afd,alice weidel,tino chrupalla,erfurt,re-elects
2026-07-06	UN issues a 'red alert' over a feared RSF assault on Sudan's el-Obeid	9b7e1247	un,volker turk,rsf,el-obeid,sudan,red alert
2026-07-06	Iran signals it will charge Strait of Hormuz 'service fees', with breaks for allies	af9d7d5c	iran,strait of hormuz,china,service fees,levy
2026-07-06	Al-Qaeda-linked JNIM mounts coordinated attacks across western Mali	bca26997	jnim,al-qaeda,mali,kayes,attacks
2026-07-06	Pope Leo XIV visits Lampedusa and urges the US to welcome migrants	2ddd3547	pope leo xiv,lampedusa,migrants,united states,visits
2026-07-06	Kuaishou spins out Kling AI with $2.8bn from Alibaba, Tencent and Baidu	dad4ff42	kuaishou,kling ai,alibaba,tencent,baidu,raises
2026-07-06	Foxconn Q2 revenue jumps 39.8% to a record T$2.51 trillion on AI-server demand	98e41dff	foxconn,hon hai,nvidia,ai servers,revenue
2026-07-06	Micron breaks ground on a $9.3bn Hiroshima fab expansion for AI memory	04ae22e0	micron,hiroshima,hbm,japan,fab,breaks ground
2026-07-06	ElevenLabs in early talks for a tender offer at a $22bn valuation, Bloomberg reports	88db5d44	elevenlabs,tender offer,sequoia,valuation,talks
2026-07-06	OPEC+ agrees another 188,000 bpd oil output hike for August	63f72b3c	opec,saudi arabia,russia,oil output,hike
2026-07-06	European stocks close at records as the STOXX 600 books a fourth straight weekly gain	dc3ae160	stoxx 600,dax,european stocks,record,gain
2026-07-06	'Trump Accounts' launch, seeding newborns with $1,000 in US index funds	75969fc7	trump accounts,treasury,robinhood,index funds,launch
2026-07-06	easyJet agrees a £5.2bn take-private by US investor Castlelake	fed14c56	easyjet,castlelake,takeover,stelios haji-ioannou,agrees
2026-07-06	Leclerc wins the British Grand Prix for the first time; Hamilton third	b7fefd99	charles leclerc,british grand prix,silverstone,hamilton,wins
2026-07-06	Osaka stuns world No. 1 Sabalenka to reach her first Wimbledon quarter-final	ac6f328b	naomi osaka,aryna sabalenka,wimbledon,quarter-final,beats
2026-07-06	Sinner sweeps past qualifier Mochizuki into a fifth straight Wimbledon quarter-final	7748145b	jannik sinner,shintaro mochizuki,wimbledon,quarter-final,reaches
2026-07-06	Muchova outlasts Krejcikova in an all-Czech last-16 to reach the quarter-finals	785e8065	karolina muchova,barbora krejcikova,wimbledon,quarter-final,beats
2026-07-06	Australia beat England to win a record seventh Women's T20 World Cup	b733131a	australia,england,womens t20 world cup,beth mooney,win
2026-07-06	China's Tianwen-2 reaches Earth's quasi-moon Kamo'oalewa to attempt a first sample return	fa64945f	tianwen-2,kamooalewa,china,quasi-moon,sample return
2026-07-06	New study argues a 2025 LIGO signal may be the first primordial black hole	643e5c9b	ligo,primordial black hole,dark matter,astrophysical journal,study
2026-07-06	Men may be twice as likely as women to 'hit the wall' in marathons, study finds	4748258d	marathon,berlin marathon,glycogen,study,hit the wall
2026-07-06	Astronomers confirm a third galaxy with almost no dark matter	49aaf745	ngc 1052-df9,dark matter,yale,keck observatory,galaxy,confirm
2026-07-07	Man, 24, dies after being struck by lightning while paddleboarding off Pasir Ris Beach	0dc0cbd2	pasir ris beach,lightning strike,paddleboarding,singapore,death
2026-07-07	TikTok confirms Singapore layoffs as it restructures its Trust and Safety operations	72186b47	tiktok,trust and safety,content moderation,singapore,layoffs
2026-07-07	Youth jailed 23 months for soliciting nude images from two underage girls he met online	722ae2a6	children and young persons act,underage girls,sexual assault,gag order,singapore court
2026-07-07	Two men arrested after a knife fight outside an Orchard nightclub leaves four injured	ab45284e	buyong road,orchard,knife attack,nightclub brawl,arrests
2026-07-07	Hamas dissolves the committee that governed Gaza, ceding civilian rule to a technocratic body	bdf2b891	hamas,gaza,mohammed al-farra,ncag,ali shaath
2026-07-07	China test-fires a submarine-launched ballistic missile into the Pacific, drawing regional protests	9157dae5	china,penny wong,japan,new zealand,ballistic missile
2026-07-07	Super Typhoon Bavi makes landfall on the US island of Rota as a Category 5 storm	f2597372	typhoon bavi,rota,northern mariana islands,guam,category 5
2026-07-07	FIFA suspends Balogun's red-card ban after a Trump call, prompting protests from UEFA and Belgium	131c7581	folarin balogun,fifa,gianni infantino,donald trump,uefa
2026-07-07	Israeli drone strike kills at least four in south Lebanon despite a two-week-old ceasefire	c2ca5159	israel,lebanon,nabatieh,hezbollah,ceasefire
2026-07-07	Broadcom extends its custom-chip partnership with Apple through 2031	076ef4e0	broadcom,apple,custom chips,asic,2031
2026-07-07	Paris hub Station F reopens its F/ai accelerator after its first AI cohort raised $34 million	5b54cbf9	station f,xavier niel,f/ai accelerator,europe ai,startups
2026-07-07	Nearly 90 startups have reached unicorn status in 2026, most of them AI companies	996bc9f7	unicorns,prometheus,jeff bezos,genspark,venture capital
2026-07-07	Microsoft cuts 4,800 jobs and will spin off four gaming studios in an Xbox overhaul	a548c4fa	microsoft,xbox,layoffs,gaming studios,asha sharma
2026-07-07	The Dow closes above 53,000 for the first time in a chip-led post-holiday rally	2cb749c4	dow jones,nasdaq,s&p 500,semiconductors,record
2026-07-07	Saudi Arabia makes its biggest crude price cut in over two decades as supply swells	673b7a07	saudi aramco,opec+,arab light,brent crude,price war
2026-07-07	SpaceX joins the Nasdaq-100, forcing billions in passive-fund buying	8de6779e	spacex,nasdaq-100,qqq,passive funds,elon musk
2026-07-07	🎾 Djokovic beats Safiullin for a record 106th Wimbledon win and a place in the quarter-finals	c7972139	novak djokovic,roman safiullin,roger federer,wimbledon,record
2026-07-07	🎾 Struff, 36, becomes the oldest man in the Open Era to reach a first Grand Slam quarter-final	2d05d444	jan-lennard struff,hubert hurkacz,jannik sinner,wimbledon,quarter-final
2026-07-07	🏏 India, trailing 1-0, face England in the third T20I at Trent Bridge	5b667eef	india,england,shreyas iyer,trent bridge,t20i
2026-07-07	🏎️ Antonelli's title lead narrows after a Silverstone failure as F1 breaks before Spa	c79658ec	kimi antonelli,mercedes,silverstone,belgian grand prix,f1
2026-07-07	A robotic spacecraft launches to grab and reboost NASA's ageing Swift telescope	727b96ca	nasa swift observatory,katalyst space,link spacecraft,pegasus xl,reboost
2026-07-07	Scientists record single neurons assembling sentences word by word before speech	759f468a	single-neuron recording,frontotemporal cortex,language,massachusetts general hospital,nature
2026-07-07	NASA's TESS spots a giant planet 40,000 light-years away using a new method	66fbd02d	tess,gaia23bra b,super-jupiter,microlensing,nasa
2026-07-07	Scientists race to save coffee as climate change threatens its wild species	117aa3ae	coffea arabica,coffea stenophylla,climate change,wild coffee,extinction
2026-07-08	No parliamentary action against WP's Sylvia Lim and Faisal Manap over 2021 case	6d334a60	indranee rajah,sylvia lim,faisal manap,workers party,raeesah khan,ruled
2026-07-08	Aperia CEO charged with laundering S$38 million through a S$55 million bungalow	9d2eacef	alan wei zhaolun,aperia group,nvidia,good class bungalow,money laundering,charged
2026-07-08	Singapore and Indonesia pledge to keep the Malacca Strait open at leaders' retreat	991f6545	lawrence wong,prabowo subianto,malacca strait,indonesia,unclos,agreed
2026-07-08	New bill would make merely holding a phone while driving an offence	690bcf5b	road traffic act,mobile device,drink driving,home affairs ministry,singapore,tabled
2026-07-08	Singapore to open construction and marine jobs to Timor-Leste workers from 2027	64b3635c	lawrence wong,timor-leste,east timor,work permit,manpower ministry,opened
2026-07-08	Explosions rock Damascus during Macron's visit, wounding at least 18	8a35dbb6	emmanuel macron,damascus,syria,al-sharaa,explosions,france
2026-07-08	NATO summit opens in Ankara amid a rift over the US war on Iran	1d211fd3	nato,ankara,donald trump,mark rutte,iran,defence spending
2026-07-08	US strikes Iran and reimposes oil sanctions after Strait of Hormuz ship attacks	cecd2a90	united states,iran,strait of hormuz,sanctions,centcom,ceasefire
2026-07-08	Cuba suffers a nationwide blackout, its third grid collapse of 2026	def7cb9e	cuba,blackout,power grid,havana,fuel shortage,collapse
2026-07-08	Venezuela's earthquake death toll passes 3,500 two weeks after twin quakes	df89a247	venezuela,earthquake,san felipe,united nations,death toll,rises
2026-07-08	DeepSeek is developing its own inference chip to cut its reliance on Nvidia	4bda9d23	deepseek,nvidia,huawei,inference chip,china,reuters
2026-07-08	German fusion start-up Proxima raises 411 million euros from backers including Google	79b2599b	proxima fusion,google,rwe,stellarator,germany,fusion
2026-07-08	SK Hynix launches a roughly $28 billion US listing to ride the AI-memory boom	c05b36cf	sk hynix,nasdaq,adr,hbm,coatue,listing
2026-07-08	Smart-glasses maker Even Realities reaches a $1 billion valuation	ebe79fce	even realities,meituan,tencent,smart glasses,shenzhen,valuation
2026-07-08	AI law start-up Norm raises $120 million at a $1.2 billion valuation	b0ec5d24	norm,khosla ventures,legal ai,unicorn,series c,raises
2026-07-08	Wall Street slips from records as chip stocks lead an AI selloff	ebe65c72	nasdaq,s&p 500,dow jones,micron,semiconductors,falls
2026-07-08	Samsung guides to a record 89.4 trillion won quarterly profit, but its shares fall	590ad10b	samsung electronics,ai memory,earnings,kospi,record,profit
2026-07-08	Amazon raises at least $25 billion in bonds to fund its AI build-out	a2019dc1	amazon,corporate bonds,ai infrastructure,capex,debt markets,raises
2026-07-08	Oil jumps 3% after Iran attacks a tanker near the Strait of Hormuz	0c86749e	brent crude,wti,strait of hormuz,iran,qatar lng,jumps
2026-07-08	Rivian shares plunge 18% on a 75-million-share capital raise	1da54431	rivian,electric vehicles,equity offering,dilution,department of energy,plunges
2026-07-08	🎾 Djokovic outlasts Auger-Aliassime in a five-set epic to reach the Wimbledon semis	bbe5019f	novak djokovic,felix auger-aliassime,jannik sinner,wimbledon,semi-final
2026-07-08	🎾 Sinner ends Struff's fairytale run to reach the Wimbledon semi-finals	a79aed7f	jannik sinner,jan-lennard struff,novak djokovic,wimbledon,semi-final
2026-07-08	🎾 Gauff rallies past Pegula to reach her first Wimbledon semi-final	413a35b2	coco gauff,jessica pegula,wimbledon,semi-final,reaches
2026-07-08	🎾 Muchova beats Osaka to set up a semi-final against Gauff	831bdd04	karolina muchova,naomi osaka,coco gauff,wimbledon,semi-final
2026-07-08	🏏 England thrash India by 125 runs to lead the T20I series 2-0	de1f75cd	england,india,phil salt,josh tongue,jofra archer,t20i
2026-07-08	🏎️ Belgian Grand Prix at Spa is next as Antonelli leads the title race	5c2c086f	kimi antonelli,george russell,charles leclerc,belgian grand prix,spa,standings
2026-07-08	Euclid telescope spots the two most ancient quasars ever seen	adbf72d0	euclid,esa,quasars,black holes,early universe,redshift
2026-07-08	Climate change is erasing temperate species faster than tropical ones	62aed657	climate change,local extinction,biodiversity,temperate,tropical,warming
2026-07-08	A giant planet that survived its star's death is found keeping its atmosphere	885e735d	wd 1856 b,white dwarf,james webb space telescope,atmosphere,exoplanet,survivor
2026-07-08	Webb reveals baby stars flaring to life in the dusty FS Tau system	977f1e88	jwst,protostars,fs tau,star formation,accretion,nasa
2026-07-09	Man who walked dementia widow home returned to rape her, admits guilt	e72f1f08	zakir-jaafar,rape,dementia-widow,pleads-guilty
2026-07-09	Opposition figure Lim Tean ordered to begin jail term on 20 July	a582c1ac	lim-tean,jail,practising-law,court-of-appeal
2026-07-09	Go-Ahead takes over Tampines bus routes from SBS Transit after 40 years	b614da2e	go-ahead,sbs-transit,tampines-bus-package,handover
2026-07-09	280 motorcyclists screened at Admiralty Road West; 15 caught unlicensed	df92f3b7	traffic-police,motorcyclists,admiralty-road-west,enforcement
2026-07-09	Singapore Garden Festival returns to Gardens by the Bay for 10th edition	8974f56d	singapore-garden-festival,gardens-by-the-bay,marketplace
2026-07-09	India coverage is unavailable in today's edition	e3cdb7aa	india,coverage-unavailable
2026-07-09	UK coverage is unavailable in today's edition	b61e7b4f	uk,coverage-unavailable
2026-07-09	Nigel Farage resigns as MP amid funding scandal, forcing a by-election	d6399ece	nigel-farage,reform-uk,resigns-mp,funding-scandal
2026-07-09	Sara Duterte's impeachment trial opens in the Philippine Senate	c2bb609a	sara-duterte,impeachment-trial,philippine-senate,marcos
2026-07-09	Russian missiles hit Kyiv for the third time in a week	511b7386	russia,kyiv,missile-strike,ukraine
2026-07-09	Trump declares the Iran ceasefire 'over' after a fresh exchange of strikes	4c9b7b16	trump,iran,ceasefire-over,strait-of-hormuz
2026-07-09	UN inquiry demands release of Gaza doctor held by Israel for 18 months	95728b31	un-inquiry,hussam-abu-safia,gaza,israel-detention
2026-07-09	SambaNova raises $1 billion at an $11 billion valuation for AI chips	b8d9d447	sambanova,series-f,general-atlantic,ai-chips
2026-07-09	ECB orders eurozone banks to plan for frontier-AI cyber threats	93e974fe	ecb,claudia-buch,banks,ai-cybersecurity
2026-07-09	Bank of America U-turns on an OpenAI loan to chase its IPO	934ec6b4	bank-of-america,openai,loan,ipo
2026-07-09	Tencent seeks to sell up to $1.6 billion Kuaishou stake in AI pivot	4f11ee44	tencent,kuaishou,stake-sale,ai-pivot
2026-07-09	Tech layoffs that name-check AI top 120,000 roles in 2026	29fbaba9	tech-layoffs,ai,atlassian,2026
2026-07-09	Wall Street ends mixed as Iran tensions drag the Dow lower	5ee80759	wall-street,dow,sp-500,nasdaq
2026-07-09	Fed's June minutes reveal a split over the path for interest rates	6fb1a02d	federal-reserve,june-minutes,interest-rates,fomc
2026-07-09	Levi Strauss beats estimates and raises its full-year guidance	a44f46dc	levi-strauss,earnings,guidance-raise,q2
2026-07-09	ITV agrees to sell its media arm to Comcast's Sky for up to 1.6 billion pounds	b510cf1f	itv,sky,comcast,media-sale
2026-07-09	Thales wins Exail Technologies with a 3.9 billion euro deal, beating Safran	3a8239c2	thales,exail-technologies,safran,acquisition
2026-07-09	🎾 Zverev beats Fritz to reach his first Wimbledon semi-final	8e5e8221	zverev,fritz,wimbledon,semi-final
2026-07-09	🎾 British wild card Arthur Fery stuns Cobolli to reach the semis	9c50df3d	arthur-fery,cobolli,wimbledon,semi-final
2026-07-09	🏏 Cornered India face England in the fourth T20I at Bristol	b71519d5	india,england,fourth-t20i,bristol
2026-07-09	🏎️ Russell says Antonelli 'deserves to be ahead' before Spa	1bcd658f	george-russell,antonelli,mercedes,belgian-gp
2026-07-09	🏎️ Mercedes drivers address contracts amid Verstappen rumours	2016c925	mercedes,russell,antonelli,verstappen-rumours
2026-07-09	Blood protein GDF15 may flag dementia risk decades before symptoms	93773fdc	gdf15,dementia,biomarker,study
2026-07-09	Long-held dogma that female mammals can't make new eggs may be wrong	5711c75b	ovary,oocytes,egg-cells,reproductive-biology
2026-07-09	Machine learning uncovers new antibiotics for drug-resistant gonorrhoea	9c373e79	machine-learning,antibiotics,gonorrhoea,drug-resistance
2026-07-09	Apes and humans have shared rhythmic laughter for 15 million years	7fc0cbeb	laughter,great-apes,evolution,isochrony
2026-07-10	Police arrest 17 in island-wide illegal gambling raids, seize over S$720,000	896a08c5	Singapore Police,illegal gambling,Gambling Control Act
2026-07-10	Two Malaysian men charged over impersonation scam ring tied to S$1.4m in losses	a767b93f	Singapore Police,Cyber Command,impersonation scam
2026-07-10	Super Typhoon Bavi forces SIA and Scoot to cancel 16 Singapore flights	5b74e84d	Super Typhoon Bavi,Singapore Airlines,Scoot
2026-07-10	Kitchen assistant, 24, jailed 17 months for scalding colleague over noodles	e744f699	Chong Kai Wen,Bedok,assault
2026-07-10	India coverage is unavailable in today's edition	e3cdb7aa	
2026-07-10	UK coverage is unavailable in today's edition	b61e7b4f	
2026-07-10	Trump moves to remove Syria from US state-sponsors-of-terrorism list	39b9c74a	Trump,Syria,Ahmed al-Sharaa,state sponsors of terrorism
2026-07-10	Update: US and Iran trade strikes a second night as mediators scramble to save truce	4e30c06f	United States,Iran,CENTCOM,IRGC
2026-07-10	UN inquiry finds Sudan's RSF committed genocide in el-Fasher	bb3b4f04	United Nations,Sudan,RSF,el-Fasher,genocide
2026-07-10	DR Congo Ebola deaths reach 600 in outbreak Africa CDC calls the fastest-growing on record	06fcb0e3	DR Congo,Ebola,Africa CDC
2026-07-10	Trump pledges Ukraine a licence to manufacture Patriot interceptors	59270c5b	Trump,Zelensky,Ukraine,Patriot
2026-07-10	Prime Intellect raises $130m at a $1bn valuation to build enterprise AI agents	0e852239	Prime Intellect,Radical Ventures,AI agents
2026-07-10	Apollo's $35bn Broadcom-Anthropic AI chip credit deal begins trading	81129d4a	Apollo,Broadcom,Anthropic,private credit
2026-07-10	China to let Alibaba, ByteDance and DeepSeek buy limited Nvidia H200 chips	f68fb859	China,Nvidia,H200,Alibaba,DeepSeek
2026-07-10	OpenAI releases new voice models for more natural live conversations	affa48a2	OpenAI,voice models
2026-07-10	AI startups report revenue accelerating, with Anthropic near a $47bn run rate	7f15daaf	Anthropic,Glean,AI revenue
2026-07-10	Wall Street rallies as chips rebound; Nasdaq climbs 1.3% and S&P 500 gains 0.8%	e40232c8	Wall Street,Nasdaq,S&P 500,Dow
2026-07-10	Micron shares rise 7% on up to $3bn in new US chipmaking investment	9eeca43a	Micron,GlobalWafers,semiconductors
2026-07-10	PepsiCo beats on revenue but misses on profit as US beverage volumes fall 4%	5a84ffd8	PepsiCo,earnings
2026-07-10	Qiagen shares jump about 10% on takeover interest from EQT, Advent and KKR	5a0ca798	Qiagen,EQT,Advent,KKR
2026-07-10	China's CXMT to raise $4.3bn in the country's biggest IPO since 2022	b6cebd79	CXMT,China,IPO,memory chips
2026-07-10	🎾 Muchova saves match point to stun Gauff and reach the Wimbledon final	5819ea7f	Muchova,Gauff,Wimbledon
2026-07-10	🎾 Noskova beats Kostyuk to set up an all-Czech Wimbledon final with Muchova	6b250d6c	Noskova,Kostyuk,Muchova,Wimbledon
2026-07-10	🎾 Sinner-Djokovic and Zverev-Fery to decide Wimbledon men's finalists today	afead933	Sinner,Djokovic,Zverev,Fery,Wimbledon
2026-07-10	🏏 England beat India by 9 wickets to take an unassailable 3-0 T20I series lead	00258c19	England,India,T20I,Brook,Salt
2026-07-10	🏎️ Norris calls McLaren's British GP pace 'shocking' as team targets Spa fixes	1801dbd8	Norris,McLaren,British GP,Spa,Antonelli
2026-07-10	Satellites measure Earth dragging spacetime, tightening a key Einstein test tenfold	eac8c3a8	frame-dragging,LARES-2,general relativity,Ciufolini
2026-07-10	Webb pierces the dust to reveal the churning heart of galaxy Centaurus A	65ff485c	James Webb Space Telescope,Centaurus A,MIRI
2026-07-10	Ancient DNA shows Europe's last Neanderthals were diverse, not inbred to extinction	07cbe7fc	Neanderthals,ancient DNA,Goyet
2026-07-10	DESI galaxy map finds giant-scale structure that challenges cosmological principle	8b1f38b5	DESI,cosmological principle,galaxy map
2026-07-11	Opposition politician Lim Tean ordered to begin a three-month jail term on July 20	8c0e486c	lim tean,court of appeal,legal profession act,jail
2026-07-11	Aperia Group CEO charged with laundering S$38m via a bungalow in Nvidia-chips fraud case	6d2d10fd	alan wei,aperia group,nvidia chips,money laundering
2026-07-11	Singapore marriages fell 6.2% in 2025, but most couples report being happy	38d03f83	msf,family trends report,marriages,divorce
2026-07-11	New bill proposes up to 15 years' jail for purposeful endangerment with a vehicle	96ca6d74	road traffic bill,purposeful endangerment,mha
2026-07-11	Baruipur child rape-murder ignites a BJP-TMC clash after a suspect dies in police custody	4f3598ce	west bengal,baruipur,bjp,trinamool congress,custodial death
2026-07-11	RBI faces a $100 billion challenge unwinding its record rupee-defence position	42c60cf9	reserve bank of india,rupee,forward book
2026-07-11	Milky Mist Dairy plans India's largest dairy-sector IPO at about $213 million	32f047c7	milky mist,tamil nadu,ipo,dairy
2026-07-11	India's IT majors head into earnings under AI and Middle East pressure	93407c0c	hcl,wipro,tech mahindra,it earnings
2026-07-11	Andy Burnham on course to become UK PM after 322 of 403 Labour MPs back him	bb5b2905	andy burnham,keir starmer,labour party,prime minister
2026-07-11	Nigel Farage resigns as an MP amid a funding scandal, forcing a Clacton by-election	737b3d19	nigel farage,reform uk,clacton,christopher harborne
2026-07-11	Police open an investigation into donations to Reform UK	d7f3d154	reform uk,nigel farage,fiona cottrell,police probe
2026-07-11	Main UK parties say they will boycott Farage's Clacton by-election	9d1c1c74	clacton by-election,kemi badenoch,ed davey,boycott
2026-07-11	Update: Trump declares the US-Iran ceasefire 'over' as Washington adds fresh sanctions	ba9dc567	united states,iran,strait of hormuz,ceasefire,sanctions
2026-07-11	US senators reach a deal with the Trump administration to advance a Russia sanctions bill	fc38fc12	lindsey graham,russia sanctions,trump administration,zelensky
2026-07-11	US charges gangster Lawrence Bishnoi over the 2023 assassination of activist Hardeep Singh Nijjar	be55b57d	lawrence bishnoi,hardeep singh nijjar,goldy brar,indictment
2026-07-11	China expands its anti-sanctions toolkit, raising risks for foreign firms	96976286	china,anti-sanctions,european union,export controls
2026-07-11	Israeli strikes kill at least nine in Gaza despite the ceasefire, including an aid worker	5a3025ba	gaza,israel,world central kitchen,al-mawasi
2026-07-11	Apple sues OpenAI, alleging a coordinated theft of trade secrets for AI hardware	5b57b92a	apple,openai,trade secrets,chang liu,tang tan
2026-07-11	Big Tech has doubled its debt load to about $350 billion in the AI spending spree	38bb66b2	big tech,debt,ai capex,data centers
2026-07-11	Paris voice-AI startup Gradium raises a $100 million seed round backed by Nvidia	6b9ea505	gradium,nvidia,voice ai,seed round
2026-07-11	Hugging Face's CEO says companies are done renting their AI	548f8ea7	hugging face,clem delangue,open-source ai
2026-07-11	SK Hynix raises $26.5 billion in the largest-ever US listing by a foreign company	d11298fb	sk hynix,ipo,nasdaq,high-bandwidth memory
2026-07-11	Circle wins final OCC approval for a national trust bank, and its shares surge	178fc5c7	circle,occ,usdc,national trust bank
2026-07-11	Apollo trumps Castlelake with a £5.7bn bid for easyJet, and shares jump	19be8032	easyjet,apollo,castlelake,takeover
2026-07-11	Xavier Niel becomes Vodafone's biggest shareholder in a $6 billion deal	d50acc57	vodafone,xavier niel,emirates telecom,stake sale
2026-07-11	Wall Street ends the week higher as tech leads; S&P 500 gains 0.4% on Friday	4240dd88	s&p 500,nasdaq,dow jones,wall street
2026-07-11	🎾 Sinner beats Djokovic in straight sets to reach the Wimbledon final	391f2976	jannik sinner,novak djokovic,alexander zverev,wimbledon
2026-07-11	🎾 An all-Czech Wimbledon women's final guarantees a first-time champion	f236fd02	karolina muchova,linda noskova,wimbledon,final
2026-07-11	🏏 England eye a 4-0 sweep as a winless India seek pride in the 5th T20I	3f2a695e	england,india,t20i,southampton,shreyas iyer
2026-07-11	🏎️ Verstappen's 2027 market heats up as McLaren becomes the last top seat	78fe95c5	max verstappen,mclaren,mercedes,george russell,2027
2026-07-11	🏎️ Antonelli leads by 25 points heading into the Belgian GP after a British GP failure	e97bbace	kimi antonelli,george russell,charles leclerc,belgian grand prix
2026-07-11	Scientists capture a mid-ocean ridge tearing open in real time for the first time	f8d51fb5	southeast indian ridge,seafloor spreading,lava,tectonics
2026-07-11	Euclid telescope finds the two oldest quasars ever observed	21decba0	euclid,quasars,early universe,redshift
2026-07-11	Eli Lilly's weight-loss pill outperforms oral semaglutide in a head-to-head trial	7555b282	orforglipron,oral semaglutide,glp-1,type 2 diabetes
2026-07-11	Researchers eavesdrop on the single neurons that build human sentences	0e9a1d5a	single-neuron recording,language,grammar,brain
2026-07-12	HDB unveils plans for up to 18,000 homes at Gillman Barracks and Sunset Way	251608f4	hdb,gillman barracks,sunset way,redevelopment,flats
2026-07-12	Repeat drink-driver and lawyer Steven John Lam is struck off for lying to police	b66fdbde	steven john lam,drink driving,struck off,court
2026-07-12	Father jailed 15 months for holding a karambit knife to his daughter's neck	b0b8422b	karambit knife,father,daughter,jail,abuse
2026-07-12	Thirteen public libraries to close phone-charging stations after safety incidents	236ce66d	national library board,charging stations,libraries,closure
2026-07-12	India's $50 billion IPO pipeline led by Jio and NSE faces delay as oil spikes	4bf0c6cc	jio platforms,national stock exchange,ipo,oil,rupee
2026-07-12	Adani secures nearly $15 billion in a week as its US legal cloud lifts	0eddd94c	gautam adani,adani enterprises,ihc,odisha aluminium,fundraise
2026-07-12	India agrees to supply BrahMos missiles to Indonesia in a third regional deal	53cf8fc3	brahmos,india,indonesia,missiles,defence
2026-07-12	India's cricket board to review the T20 team after its tour of England	d18eb89b	bcci,t20,india,england,review
2026-07-12	Record heatwave pushes the UK power grid to its limit	18183ca7	uk power grid,heatwave,national grid,emergency
2026-07-12	UK construction shrinks again in June, denting Starmer's housebuilding pledge	54471488	uk construction,pmi,starmer,housebuilding
2026-07-12	Burnham plans to expand the prime minister's grip on economic policy	6f0cc74c	andy burnham,treasury,economic policy,prime minister
2026-07-12	Typhoon Bavi triggers landslides that kill at least 15 in the southern Philippines	fd82d3df	typhoon bavi,philippines,mindanao,landslides
2026-07-12	Typhoon Bavi makes landfall in eastern China after 1.7 million are evacuated	7e177bdc	typhoon bavi,china,zhejiang,evacuation
2026-07-12	US Representative Ro Khanna says Israeli settlers and soldiers detained him in the West Bank	423a45a1	ro khanna,israel,west bank,settlers,detained
2026-07-12	Ukraine chokes fuel supplies to Crimea and Russia to squeeze the military	39c9d12a	ukraine,russia,crimea,fuel,refineries
2026-07-12	Ollama raises $65 million as its open-source AI runtime nears 9 million developers	1a215d66	ollama,series b,theory ventures,open source ai
2026-07-12	Morgan Stanley warns AI chipmakers' pricing power is fading as the rally cools	066be5eb	morgan stanley,chipmakers,lisa shalett,ai stocks
2026-07-12	AI startup Lyzr lets its own agent run its $100 million fundraise	3bf815bd	lyzr,ai agent,series b,fundraise
2026-07-12	Microsoft starts replacing OpenAI and Anthropic models with its own AI in Office	6826e855	microsoft,mai,openai,anthropic,office
2026-07-12	Delta beats estimates as premium revenue overtakes the main cabin for the first time	3fcc1219	delta,earnings,premium revenue,q2
2026-07-12	Meta posts its best stock week since early 2024 on AI optimism	fb44d571	meta,stock,ai,muse
2026-07-12	Oil posts a weekly gain of about 6% as Strait of Hormuz disruption persists	54a29873	oil,brent,strait of hormuz,weekly gain
2026-07-12	China sets its yuan fixing below 6.80 per dollar for the first time since 2023	ac6e2418	china,yuan,pboc,fixing
2026-07-12	🎾 Noskova beats Muchova in an all-Czech final for her first Wimbledon title	018a004e	linda noskova,karolina muchova,wimbledon,final,title
2026-07-12	🎾 Sinner meets Zverev in the Wimbledon men's final	0f2479ee	jannik sinner,alexander zverev,wimbledon,final
2026-07-12	🏏 Buttler 131 and Brook 95 not out carry England to a 4-0 T20I sweep of India	4eddcc27	england,india,t20i,buttler,brook,sweep
2026-07-12	🏎️ F1 heads to Spa for the Belgian GP with Antonelli 25 points clear	0098231c	formula 1,belgian gp,spa,antonelli,russell
2026-07-12	Astronomers capture a 'dark' comet growing a tail for the first time	3efaab25	dark comet,nasa jpl,farnocchia,nature astronomy
2026-07-12	Harvard's silicon chip writes 64 DNA strands at once using electricity and water	eff7e4a7	harvard,dna synthesis,silicon chip,nature electronics
2026-07-12	Study finds every pregnancy rewires the brain in its own way	30678239	pregnancy,brain,nature communications,study
2026-07-12	China's Tianwen-2 returns the first close-up image of Earth's quasi-moon	1e778b75	tianwen-2,kamooalewa,china,quasi-moon,image
2026-07-13	Circle Line loop completed as three new MRT stations open	e4f11e99	circle-line, lta, mrt, stage-6, opens
2026-07-13	Businessman loses S$4.9 million in a deepfake Zoom scam impersonating PM Wong	6a4f0b72	deepfake, scam, lawrence-wong, zoom, businessman
2026-07-13	Woman jailed 23 months for a chopper attack at People's Park Complex	3e767eab	he-longfeng, peoples-park, chopper-attack, jailed, chinatown
2026-07-13	Pioneer Generation seniors to get MediSave top-ups of up to S$1,200	943e040f	pioneer-generation, medisave, cpf, top-up, seniors
2026-07-13	Indian sailor missing after a tanker is attacked near the Strait of Hormuz	d780a1e5	mea, indian-sailor, hormuz, tanker, missing
2026-07-13	Indian stocks and the rupee slide as renewed Iran tensions lift oil	52b7958d	nifty, rupee, iran, oil, slide
2026-07-13	India weighs talks with Iran to secure safe passage for stranded tankers	50e3800b	india, iran, tankers, gulf, talks
2026-07-13	India ranks 157th on press freedom as scrutiny grows over Modi's media access	ab558e29	modi, press-freedom, index, media, scrutiny
2026-07-13	Reeves to push wider AI use across financial services in Mansion House speech	315d5278	reeves, mansion-house, ai, financial-services, speech
2026-07-13	Thames Water edges toward temporary nationalisation as its rescue stalls	cdf7a94d	thames-water, nationalisation, creditors, rescue, ofwat
2026-07-13	Economists urge Britain's next prime minister to consider sweeping tax reform	fdfd5d4a	jim-oneill, burnham, tax-reform, economists, growth
2026-07-13	UK firms plan to keep raising prices even as inflation eases	e0b7d687	bank-of-england, inflation, prices, firms, survey
2026-07-13	Iran strikes five Gulf states and declares Hormuz closed as the US bombs again	4af0da06	iran, gulf-states, hormuz, us-strikes, closure
2026-07-13	US Senator Lindsey Graham dies at 71 after a sudden illness	088028c1	lindsey-graham, senator, dies, aortic-dissection, south-carolina
2026-07-13	Former Qatar emir Sheikh Hamad bin Khalifa Al Thani dies at 74	e2049987	sheikh-hamad, qatar, emir, dies, doha
2026-07-13	Zelenskyy replaces PM Svyrydenko in a broad Ukraine cabinet reshuffle	974cfeac	zelenskyy, svyrydenko, ukraine, cabinet, reshuffle
2026-07-13	OpenAI's head of safety Johannes Heidecke departs in a research reshuffle	58063280	openai, heidecke, safety, reshuffle, departs
2026-07-13	Meta pulls an Instagram AI image feature within days after a backlash	f89bfdfa	meta, instagram, muse-image, backlash, removed
2026-07-13	SpaceXAI and Cursor launch Grok 4.5 after a $60 billion Cursor deal	827f7ac8	spacexai, cursor, grok, acquisition, launch
2026-07-13	SambaNova raises $1 billion at an $11 billion valuation	a0ff65f0	sambanova, funding, series-f, valuation, ai-chip
2026-07-13	MGM Resorts opens talks over Barry Diller's $48.30-a-share buyout offer	d913da94	mgm, barry-diller, buyout, people-inc, talks
2026-07-13	Prologis presses Segro investors over its £12.6 billion takeover bid	0e3e1c75	prologis, segro, takeover, warehouses, bid
2026-07-13	US Q2 earnings season opens as five big banks and June CPI land Tuesday	143951a1	earnings, banks, cpi, jpmorgan, fed
2026-07-13	Vista Equity and Quinti Capital bid to take adtech firm Criteo private	67ccaed6	criteo, vista-equity, quinti, take-private, adtech
2026-07-13	🎾 Sinner defends his Wimbledon title, beating Zverev in four sets	14f57044	sinner, zverev, wimbledon, final, title
2026-07-13	🏏 India call up Prince Yadav and Ravi Bishnoi after injuries before the ODIs	d493e0e9	india, prince-yadav, bishnoi, injury, squad
2026-07-13	🏏 West Indies beat New Zealand by seven wickets in the first ODI	43677bc1	west-indies, new-zealand, odi, guyana, win
2026-07-13	🏏 Bangladesh win the consolation ODI but Zimbabwe take the series 2-1	59f045d5	bangladesh, zimbabwe, odi, series, harare
2026-07-13	🏎️ Russell signals a fifth Mercedes season as Antonelli leads into Spa	201b7127	russell, mercedes, antonelli, belgian-gp, standings
2026-07-13	China catches a rocket booster in a sea net, a spaceflight first	3c5bd3e9	china, long-march-10b, booster, net, recovery
2026-07-13	Physicists extract energy from a lab-made 'spinning black hole'	170b96fe	cuny, black-hole, superradiance, penrose, energy
2026-07-13	Interstellar comet 3I/ATLAS may be the oldest object ever observed	5ba294d0	3i-atlas, comet, interstellar, jwst, oldest
2026-07-13	NASA satellites track an undersea eruption that may build a new island	266565b0	nasa, bismarck-sea, eruption, pumice, island
2026-07-13	A commercial robot spacecraft moves to rescue NASA's falling Swift telescope	398e90f6	katalyst, swift-telescope, nasa, servicing, rescue

2026-07-14	Singapore Exchange full-year turnover hits S$455.7 billion, an 18-year high	4854459d	sgx,singapore exchange,turnover,record
2026-07-14	Man, 24, jailed 22 months for underage sex with a girl he vowed to marry	c234afc7	singapore man,14-year-old,children and young persons act,jailed
2026-07-14	Team Singapore athlete charged with rape of a 12-year-old, carding suspended	bb99b8d0	team singapore,athlete,12-year-old,charged
2026-07-14	Man, 40, charged over hoax bomb threats to the HTX building and Parliament House	35878b1f	koh jye shyang,htx,parliament house,bomb threats
2026-07-14	India's retail inflation climbs to 4.38% in June, breaching the RBI's target	9ac8e3da	rbi,cpi inflation,food inflation,breaches
2026-07-14	Update: Rupee slides toward a record low as the Hormuz oil spike hits Indian markets	5a95ba4f	rupee,rbi,nifty,hormuz,oil
2026-07-14	State Bank of India raises over $1.5 billion via an overseas-citizen deposit scheme	003d253f	state bank of india,sbi,foreign currency deposits,overseas indians
2026-07-14	Foreign funds buy $1.2 billion of Indian equities in a week despite Middle East jitters	c659326a	foreign funds,fii,indian equities,inflows
2026-07-14	Andy Burnham set to become UK prime minister on 20 July as Labour MPs rally behind him	0a91c702	andy burnham,keir starmer,labour,prime minister
2026-07-14	Burnham signals he will keep Reeves's fiscal rules but reshuffle the cabinet	07bcac80	andy burnham,rachel reeves,wes streeting,fiscal rules
2026-07-14	Ofwat finds Severn Trent breached wastewater duties but imposes no fine	21416b24	ofwat,severn trent,wastewater,regulator
2026-07-14	Update: Trump declares the US 'guardian' of Hormuz, imposing a 20% cargo toll	0bb4fd0c	donald trump,strait of hormuz,iran,araghchi,toll
2026-07-14	Ukraine and nine nations launch a coalition against Russian ballistic missiles	fa328ed7	zelenskyy,freyja,patriot,coalition of the willing,russia
2026-07-14	Japan to build a new national intelligence agency to counter China, Russia and North Korea	02bbb953	japan,tokyo,intelligence agency,china,north korea
2026-07-14	DR Congo's Ebola deaths reach 600 as the outbreak spreads to a fourth province	69834f7c	dr congo,ebola,who,ituri,outbreak
2026-07-14	Brazil braces for a 15 July US decision on 25% Section 301 tariffs	0dbb5fd9	brazil,lula,section 301,tariffs,trump
2026-07-14	Intel to invest €5 billion to expand its Ireland hub in the AI chip race	c4553315	intel,ireland,ai chips,semiconductors
2026-07-14	General Fusion debuts on the Nasdaq as the first publicly traded fusion company	4a334f5b	general fusion,gfuz,nasdaq,fusion energy
2026-07-14	Xi Jinping to deliver his first keynote at China's World AI Conference in Shanghai	5dd5e45d	xi jinping,world ai conference,shanghai,china
2026-07-14	Nadella warns companies 'pay for intelligence twice' when adopting AI	8ccfa6a4	satya nadella,microsoft,ai adoption,data ownership
2026-07-14	Update: Apple's trade-secret lawsuit threatens OpenAI's bid to rival the iPhone	679d8e58	apple,openai,tang tan,jony ive,trade secrets
2026-07-14	TSMC posts record second-quarter revenue, up 36%, on surging AI-chip demand	db03bb30	tsmc,taiwan semiconductor,ai chips,revenue
2026-07-14	SK Hynix raises $26.5 billion in the largest-ever foreign listing on a US exchange	3012d399	sk hynix,adr,us listing,memory chips
2026-07-14	AkzoNobel rejects Nippon Paint's $8.6 billion bid for its decorative-paints unit	b81a2108	akzonobel,nippon paint,axalta,bid
2026-07-14	Wall Street slides and gold sinks as Trump reimposes a Hormuz shipping toll	33c909ca	s&p 500,nasdaq,gold,hormuz,dollar
2026-07-14	Circle jumps 13% after winning OCC approval for a national trust bank	c3539716	circle,crcl,occ,usdc,stablecoin
2026-07-14	🏎️ Verstappen's Red Bull exit clause is active as his future dominates pre-Spa talk	7374d546	max verstappen,red bull,mercedes,belgian grand prix
2026-07-14	🏎️ Ferrari surge into race week as Antonelli defends a 25-point championship lead	2ac67ed1	kimi antonelli,george russell,ferrari,aston martin,adrian newey
2026-07-14	🎾 Zverev climbs to World No. 2 past the injured Alcaraz after his Wimbledon final run	0de6a920	alexander zverev,carlos alcaraz,jannik sinner,atp rankings
2026-07-14	🎾 Noskova and Muchova crack the WTA top 10 after their Wimbledon breakthrough	dfc712ee	linda noskova,karolina muchova,wta rankings,wimbledon
2026-07-14	🏏 Rohit, Kohli and Bumrah return as India face England in the ODI series opener	07139b1e	rohit sharma,virat kohli,jasprit bumrah,edgbaston,odi
2026-07-14	Hubble finds the first of a star cluster's long-sought 'missing' black holes	d2c32931	omega centauri,omegacat bh-2,hubble,black hole
2026-07-14	An undersea observatory records Earth's oceanic crust being born in real time	e021c663	southeast indian ridge,seafloor spreading,amsterdam island
2026-07-14	Webb detects the first atmosphere on a planet orbiting a dead star	1a830b12	wd 1856 b,white dwarf,james webb,exoplanet atmosphere
2026-07-14	Gene therapy restores more hearing on a second dose, beating immune antibodies	c0b26970	otof gene therapy,aav,congenital deafness,antibodies
2026-07-14	Great apes and humans laugh in the same rhythm, hinting at ancient vocal control	8805c1a2	laughter,great apes,isochrony,human evolution
2026-07-15	President Tharman makes first state visit to Malaysia, urges non-transactional ties	e4d544ef	tharman,anwar ibrahim,malaysia,js-sez,state-visit
2026-07-15	Sheng Siong breaks ground on S$520 million Sungei Kadut headquarters and warehouse	0157f8bf	sheng siong,sungei kadut,gan kim yong,warehouse,groundbreaking
2026-07-15	Lorry driver jailed 13 months for S$1.4 million damage to CTE tunnel ceiling	c136e99d	lai daohong,cte tunnel,cairnhill,crane-lorry,jailed
2026-07-15	Singapore proposes a new 'purposeful endangerment' driving offence carrying up to 15 years' jail	10e084d3	road traffic bill,purposeful endangerment,mha,caning,proposed
2026-07-15	Aperia Group chief charged with laundering S$38 million in a Nvidia-chip fraud case	7fdf326a	alan wei,aperia group,nvidia,money-laundering,charged
2026-07-15	Sonam Wangchuk's exam-leak hunger strike enters day 17 as opposition urges him to stop	3b761883	sonam wangchuk,dharmendra pradhan,neet-ug,jantar mantar,hunger-strike
2026-07-15	India pulls the Diljit Dosanjh film 'Satluj' from streaming 48 hours after its release	50e8d408	satluj,jaswant singh khalra,diljit dosanjh,zee5,banned
2026-07-15	India women crush England by 270 runs to win the first Test staged at Lord's	fc33a3ca	india women,england,lords,kranti gaud,yastika bhatia
2026-07-15	Counter-terror police lead the Ann Widdecombe murder inquiry, calling it a 'targeted attack'	dae7a5ea	ann widdecombe,reform uk,counter terrorism policing,devon,murder
2026-07-15	Twelve arrested over an alleged far-right plot targeting a 15,000-strong Muslim festival in Suffolk	55c54ab5	uk ijtima,shrubland hall,suffolk,shabana mahmood,terror-plot
2026-07-15	Study estimates more than 2,700 excess deaths in England and Wales from the May-June heatwaves	7fe9a3fc	lshtm,imperial college,met office,heatwave,excess-deaths
2026-07-15	Investors trim UK gilt holdings, wary that Burnham could 'do a Truss'	cc2935fa	rathbones,gilts,andy burnham,bond-market,fiscal
2026-07-15	Sudan court sentences RSF chief Hemedti and 15 commanders to death in absentia	c60840c4	hemedti,rapid support forces,port sudan,khamis abbakar,death-sentence
2026-07-15	Israel and Lebanon hold a sixth round of US-brokered talks in Rome on a troop pullout	a755b22d	israel,lebanon,joseph aoun,hezbollah,litani river
2026-07-15	Fire tears through a Bangkok beer hall near Chatuchak, killing 27	413dd07f	bangkok,chatuchak,beer-hall-fire,thailand,27-dead
2026-07-15	Water-bombers battle a wildfire in France's Fontainebleau forest as Europe's heat persists	f635f6d4	fontainebleau,paris,almeria,european heatwave,wildfire
2026-07-15	Nigeria rescues 39 schoolchildren and six teachers abducted 56 days earlier in Oyo	a7139242	nigeria,oyo state,oriire,bola tinubu,schoolchildren-rescued
2026-07-15	DeepSeek in talks to raise $1.5 billion at a $71 billion valuation ahead of a China IPO	8065fc05	deepseek,funding-round,71bn-valuation,china ipo,raise
2026-07-15	AI video startup PixVerse raises a $439 million Series C at a $2 billion valuation	d5e65522	pixverse,series c,alibaba,video-generation,raise
2026-07-15	BIS warns AI's debt-fuelled investment boom risks turning to bust	a6fe1fac	bis,hyperscalers,capex,ai-boom,warning
2026-07-15	Anthropic and OpenAI press Washington to treat AI 'distillation' as a security threat	136b379f	anthropic,openai,alibaba,distillation,daamta
2026-07-15	Chinese open-weight models overtake US models in Hugging Face downloads	22c66765	hugging face,open-weight models,openrouter,china,downloads
2026-07-15	JPMorgan posts a record $21.2 billion quarterly profit on booming equities trading	5fc56771	jpmorgan,jamie dimon,record-profit,equities,visa
2026-07-15	Goldman Sachs sets an all-time equities-trading record with a $7.4 billion haul	191de2d8	goldman sachs,david solomon,equities-record,earnings,q2
2026-07-15	IBM suffers its worst-ever day, sliding about 25% after a Q2 earnings warning	180fd926	ibm,arvind krishna,stock-crash,earnings-miss,q2
2026-07-15	US consumer prices fall 0.4% in June, cooling annual inflation to 3.5%	2c022eca	cpi,inflation,bls,federal reserve,june
2026-07-15	Citigroup profit jumps 45% to $5.8 billion but shares fall on spending plans	baa5315d	citigroup,jane fraser,earnings-beat,equities,q2
2026-07-15	India beat England by six wickets in the first ODI at Edgbaston	712cdbbb	india,england,1st-odi,edgbaston,axar patel
2026-07-15	Maria Sakkari reaches the round of 16 at the inaugural Athens Open	2233781a	maria sakkari,polina kudermetova,athens open,wta,round-of-16
2026-07-15	Top seed Andrey Rublev reaches the Bastad semi-finals	ed24858f	andrey rublev,jesper de jong,nordea open,bastad,semi-final
2026-07-15	Zheng Qinwen opens her Athens Open campaign with a straight-sets win	c14be0b4	zheng qinwen,jessica bouzas maneiro,athens open,wta,first-round
2026-07-15	Update: Verstappen's camp opens 2027 talks with McLaren as F1 heads into Spa race week	c92ca646	max verstappen,mclaren,red bull,belgian gp,2027
2026-07-15	Webb's fourth-anniversary image reveals a galaxy scarred by an ancient collision	e8fab03f	james webb,centaurus a,galaxy-merger,nasa,anniversary
2026-07-15	Euclid telescope spots the two most ancient quasars yet seen	147e0b0a	euclid,esa,quasar,early-universe,redshift
2026-07-15	Semaglutide slowed markers of biological ageing in a controlled trial	f3c667a4	semaglutide,glp-1,epigenetic-ageing,nature communications,trial
2026-07-15	NASA's Perseverance rover clocks a full marathon of driving on Mars	59663b36	perseverance,mars,jezero crater,hirise,marathon
2026-07-15	NASA modelling cracks the mystery of the Sun's razor-thin tachocline	798201c5	tachocline,solar dynamo,coffies,nasa,solar-cycle
2026-07-16	High Court awards ministers Shanmugam and Tan See Leng S$230,000 each over Bloomberg article	38ff124c	shanmugam, tan see leng, bloomberg, defamation, awarded
2026-07-16	Singapore economy grows 5.7% in the second quarter as AI-driven manufacturing leads	73d77b27	singapore, gdp, mti, q2, manufacturing
2026-07-16	Man who financed a WhatsApp and WeChat scam-account syndicate jailed four years	42db0e1a	ronnie low, whatsapp, wechat, scam syndicate, jailed
2026-07-16	Driver jailed five weeks after crashing a Porsche into Suntec City's Fountain of Wealth	1ebd7247	suntec city, fountain of wealth, porsche, driver, jailed
2026-07-16	India-UK free trade agreement takes effect, cutting tariffs on both sides	24e4abdb	india, uk, free trade agreement, tariffs, takes-effect
2026-07-16	India's June merchandise trade deficit widens to a record $30.43 billion	1b37ed53	india, trade deficit, exports, imports, record
2026-07-16	RBI proposes easing rules for repeat large stake purchases in banks by funds	f92f0167	rbi, banks, stake purchases, funds, proposes
2026-07-16	India's inflation outlook clouded by renewed US-Iran tensions and an El Nino threat	d75e665d	india, inflation, us-iran, el nino, rbi
2026-07-16	Starmer delivers an emotional final PMQs and wins a rare standing ovation from MPs	3f4edfa8	keir starmer, pmqs, andy burnham, commons, ovation
2026-07-16	Incoming OBR chief Haskel warns the next prime minister against debt-funded spending	44f430da	jonathan haskel, obr, debt, fiscal policy, warns
2026-07-16	Pound climbs to its highest against the euro in more than a year	3811a07d	pound, sterling, euro, uk markets, climbs
2026-07-16	Burnham faces a day-one warning of a souring economy and oil-price risk	73ffe2c8	andy burnham, uk economy, oil, inflation, warning
2026-07-16	Israeli air strike kills a family of three in central Gaza's Deir al-Balah	a9b23400	israel, gaza, deir al-balah, air strike, killed
2026-07-16	Russian strike on Odesa kills three as Ukraine hits Black Sea vessels	08ef14b9	russia, odesa, ukraine, black sea, strike
2026-07-16	Update: US strikes Iranian-held Greater Tunb as Iran hits Gulf bases	2f3bce25	us, iran, greater tunb, gulf, strikes
2026-07-16	Trump hosts new Iraqi PM al-Zaidi and vows deals and a Basra-to-Ceyhan oil pipeline	b02ec4ae	trump, al-zaidi, iraq, pipeline, white house
2026-07-16	OpenAI's first hardware device is reportedly a screenless, self-moving smart speaker	f47e56df	openai, hardware, smart speaker, chatgpt, device
2026-07-16	ASML raises its 2026 sales forecast again and plans a 30% capacity expansion	4610f44a	asml, forecast, capacity, ai chips, raises
2026-07-16	Nvidia ships a small number of H200 AI chips to China under a US license	4420dffb	nvidia, h200, china, us license, ships
2026-07-16	Indian AI coding startup Emergent hits unicorn status with a $130 million Series C	4e802e7e	emergent, unicorn, series c, creaegis, funding
2026-07-16	OpenAI researcher Miles Wang in talks to launch a $2 billion AI drug-discovery startup	789a945d	miles wang, openai, drug discovery, lightspeed, startup
2026-07-16	Morgan Stanley posts record second-quarter revenue as equities trading surges	86b2cfa0	morgan stanley, q2, revenue, equities, record
2026-07-16	PayPal draws a $53 billion joint takeover bid from Stripe and Advent	b5e100fa	paypal, stripe, advent, takeover, bid
2026-07-16	United Airlines beats on the second quarter and lifts its full-year profit forecast	6ebe7c08	united airlines, q2, earnings, forecast, beats
2026-07-16	Traders ramp up July Fed rate-hike bets as Warsh calls inflation too high	fbd3405b	fed, kevin warsh, rate hike, inflation, bets
2026-07-16	🎾 Wawrinka bows out of Gstaad for the last time, beaten by Faria	7c706bf1	stan wawrinka, gstaad, jaime faria, atp, farewell
2026-07-16	🎾 Badosa routs fourth seed Kalinina to extend her win streak in Iasi	33ed2871	paula badosa, kalinina, iasi open, wta, win
2026-07-16	🏏 India eye a series clincher against England in the second ODI at Cardiff	89dcf6c6	india, england, cardiff, 2nd odi, series
2026-07-16	🏎️ McLaren bring a new rear wing and the latest Mercedes engine to Spa	c969bd0a	mclaren, mercedes, spa, belgian gp, upgrade
2026-07-16	🏎️ Pirelli picks the C2, C3, and C4 tyres for a demanding Spa weekend	d50e5b3e	pirelli, tyres, spa, belgian gp, compounds
2026-07-16	Webb uncovers a hidden third giant planet in the famous Beta Pictoris system	15711400	james webb, beta pictoris, exoplanet, nasa, discovery
2026-07-16	An asteroid is unmasked as a 'dark comet' after its mysterious orbital drift	8dffdc07	dark comet, asteroid, nasa jpl, farnocchia, coma
2026-07-16	Astronomers detect the first genuine sugar molecule floating in interstellar space	3090f5d0	erythrulose, sugar, interstellar, molecular cloud, rna
2026-07-16	Four deep-sea technologies race to detect deadly earthquakes and tsunamis	23d5db2c	deep sea, earthquakes, tsunamis, seafloor, sensors

2026-07-17	RTS Link could shift over S$1 billion of Singapore spending to Johor Bahru	62bd8c52	rts link,singapore,johor bahru,retail,spending
2026-07-17	Lawyer-politician Lim Tean ordered to surrender on 20 July to begin jail term	d0e24be5	lim tean,court of appeal,jail,practising certificate
2026-07-17	Over-height lorry driver jailed 13 months for S$1.45 million CTE tunnel damage	48152832	lai daohong,cte tunnel,cairnhill,jailed,damage
2026-07-17	Man, 23, jailed four months over 181km/h CTE midnight joyride crash	63bf05e4	lee jun en gilviz,cte,joyride,dangerous driving,jailed
2026-07-17	Skyroot to attempt India's first private orbital launch, Vikram-1, on 18 July	49989442	skyroot,vikram-1,sriharikota,orbital rocket,launch
2026-07-17	Re-NEET-UG 2026 results declared; two candidates share the top rank at 715	f64e0fee	neet-ug,nta,aryan gupta,panshul bansal,results
2026-07-17	Supreme Court says a third language should begin in Class 6, not Class 9	e3a94e2e	supreme court,cbse,three-language policy,class 6
2026-07-17	ED raids 13 locations in a Rohingya-Bangladeshi infiltration and terror-funding probe	2dec31c1	enforcement directorate,rohingya,bangladeshi,terror funding,raids
2026-07-17	Prashant Kishor's Jan Suraaj loses leaders to the BJP before the Bankipur bypoll	16f58e88	prashant kishor,jan suraaj,bjp,bankipur,bypoll
2026-07-17	Burnham set to name Shabana Mahmood as chancellor, passing over Miliband	4c51cb1e	andy burnham,shabana mahmood,chancellor,cabinet
2026-07-17	IMF warns Burnham against raising the top income-tax rate as it nudges up growth	f2915ba3	imf,andy burnham,income tax,article iv,warning
2026-07-17	UK economy grew 0.1% in May as services offset falls in industry	42ca738d	uk,gdp,ons,may,services
2026-07-17	UK proposes an overnight social-media curfew for 16- and 17-year-olds	9a409794	uk,social media,curfew,teenagers,instagram
2026-07-17	Update: US launches a sixth night of strikes on Iran and disables a tanker as Tehran hits the Gulf	ba5514c5	us,iran,hormuz,centcom,strikes
2026-07-17	French parliament approves a landmark assisted-dying bill	dd0b73b8	france,parliament,assisted dying,macron,bill
2026-07-17	Hundreds protest in Kyiv over Zelenskyy's dismissal of his defence minister	ea070d6d	kyiv,zelenskyy,defence minister,protest,ukraine
2026-07-17	US to impose 25% tariffs on a range of Brazilian imports under Section 301	085fabaf	us,brazil,section 301,tariffs,trump
2026-07-17	Update: DR Congo's Ebola outbreak passes 2,000 cases as health workers strike	2f2f817e	dr congo,ebola,who,health workers,outbreak
2026-07-17	Mira Murati's Thinking Machines releases its first open model, Inkling	e6928117	thinking machines,mira murati,inkling,open model,release
2026-07-17	Apple Intelligence cleared for China launch via Alibaba's Qwen model	4432a1bc	apple,apple intelligence,alibaba,qwen,china
2026-07-17	Toyota-backed Walden Robotics exits stealth at a $1.1 billion valuation	881f7380	walden robotics,toyota,humanoid,valuation,stealth
2026-07-17	Google's AI Mode can now link to and act inside third-party apps	e8b781ca	google,ai mode,instacart,canva,apps
2026-07-17	Roblox launches an AI 'Build' feature to make games from text prompts	f447a873	roblox,build,ai,games,prompts
2026-07-17	Netflix falls 8% despite Q2 revenue rising 13% to $12.56 billion	4d2506ce	netflix,q2,revenue,earnings,stock
2026-07-17	Bank of America profit jumps 27% as trading and dealmaking rebound	8b6aaa44	bank of america,q2,profit,trading,earnings
2026-07-17	GE Aerospace lifts its full-year profit outlook as engine demand stays strong	e7ab879f	ge aerospace,guidance,engines,earnings,q2
2026-07-17	UnitedHealth raises its 2026 profit outlook as Q2 revenue hits $112 billion	d4a0fcb6	unitedhealth,q2,revenue,guidance,earnings
2026-07-17	Wall Street slips as a chip selloff overshadows strong earnings	94a49faf	s&p 500,nasdaq,chips,tsmc,selloff
2026-07-17	England level the ODI series as Root falls one short of a hundred in Cardiff	594d9415	india,england,2nd odi,cardiff,root
2026-07-17	F1 heads to Spa as the Belgian Grand Prix weekend gets under way	6c650800	belgian grand prix,spa,antonelli,f1,weekend
2026-07-17	Verstappen stonewalls future questions at Spa: There's nothing to say	6b726c54	max verstappen,spa,red bull,mclaren,future
2026-07-17	Sakkari delights the home crowd, routing Dart to reach the Athens quarters	20c1ec21	maria sakkari,harriet dart,athens open,quarterfinals
2026-07-17	Zheng Qinwen reaches her first quarterfinal in 13 months at Athens	82887eb4	zheng qinwen,elena micic,athens open,quarterfinal
2026-07-17	A Maya wall formula reveals the first named ancient mathematician, Sak Tahn Waax	d955ad57	sak tahn waax,xultun,maya,mathematician,antiquity
2026-07-17	Mathematicians close in on the hidden order inside chaos	99ec6ebf	ramsey theory,joel spencer,mathematics,chaos,breakthrough
2026-07-17	A remarkable new monkey species with orange lips and a froglike roar is described in Congo	9ab658de	colobus congoensis,likweli,lomami,monkey,species
2026-07-17	Stem cells are coaxed into early human sperm inside a lab-grown mini-testis	7ffa2edc	stem cells,mini-testis,spermatogonia,fertility,sperm
2026-07-17	TESS finds a planet 40,000 light-years away using an Einstein prediction	8977fe49	tess,gaia23bra b,microlensing,einstein,exoplanet

2026-07-18	Gasoline-like smell blankets parts of central Singapore overnight; NEA says air quality normal	29042030	nea,central singapore,gas smell,air quality
2026-07-18	Man, 22, jailed more than nine years with caning for raping two 13-year-old girls	dbdf0035	singapore court,rape,jail,caning
2026-07-18	Teen and four men arrested over Singpass accounts funnelled to an overseas scam syndicate	bea4e3f4	singpass,scam syndicate,singapore police,arrests
2026-07-18	Two Malaysian men brought to Singapore over government-impersonation scams tied to 50-plus cases	6d66d025	malaysian men,government impersonation scam,singapore police
2026-07-18	Drink-driver who fled nearly 10km after a crash jailed and banned for five years	43691e7b	xie junliang,drink driving,singapore,jail
2026-07-18	SBI Funds Management's roughly $1 billion IPO, India's biggest of 2026, is subscribed 41.66 times	85c9c6e6	sbi funds management,ipo,india,subscription
2026-07-18	Modi's cabinet clears a 1.9 trillion-rupee push to cut India's reliance on imports	6afd88de	modi,cabinet,import substitution,chips
2026-07-18	India's inflation climbs above the RBI's 4% target for the first time in nearly 18 months	73243ce7	rbi,sanjay malhotra,india inflation,rupee
2026-07-18	Burnham confirmed as Labour leader, to become UK prime minister on Monday	6d48940a	andy burnham,labour,uk prime minister,starmer
2026-07-18	Burnham inherits a decade of political turmoil, with the economy, NHS and Reform UK all pressing	d68fc656	andy burnham,uk,economy,reform uk
2026-07-18	Update: US launches a seventh straight night of strikes on Iran, hitting bridges near Bandar Abbas	96ff1b88	united states,iran,strikes,bandar abbas,kuwait
2026-07-18	Update: Russian drones strike Mykolaiv port, killing two aboard a foreign ship, as Ukraine hits Black Sea vessels	a50e1a76	russia,ukraine,mykolaiv,black sea
2026-07-18	Update: Israeli strikes kill at least 14 across Gaza, including a drone strike on a funeral procession	7f74e60e	israel,gaza,air strikes,funeral
2026-07-18	FIFA opens an investigation into Argentina's 'Malvinas' banner at the World Cup semi-final	a1b56f31	fifa,argentina,malvinas banner,world cup
2026-07-18	Israel and Lebanon agree a framework to pull back from two southern 'pilot zones' at a sixth Rome round	4c86579f	israel,lebanon,rome talks,pilot zones,katz
2026-07-18	China's Moonshot unveils Kimi K3, the world's largest open-weight AI model, triggering a chip selloff	8f6b69f1	moonshot,kimi k3,open-weight model,chip selloff
2026-07-18	Google's flagship Gemini 3.5 Pro is running months behind schedule	23c65ac1	google,gemini 35 pro,delay,ai model
2026-07-18	Anthropic lines up investor meetings for a potential October IPO	ded6b080	anthropic,ipo,october,valuation
2026-07-18	Identity startup Oak exits stealth with $60 million to secure AI agents	c5696852	oak,stealth,funding,ai agents
2026-07-18	Voice-AI startup Rime raises $24 million to field enterprise phone calls	805b9331	rime,voice ai,series a,enterprise calls
2026-07-18	TSMC posts a record Q2 profit, up 77%, and adds $100 billion to its Arizona plan	4d509319	tsmc,q2 profit,arizona,chips
2026-07-18	Brent crude jumps 4.6% to $88 after Kuwait reports an Iranian attack on a power and water plant	1f90403e	brent crude,oil price,kuwait,iran
2026-07-18	Travelers jumps 8% as Q2 profit climbs 46% on lower catastrophe losses	59e87410	travelers,q2 profit,insurance,catastrophe losses
2026-07-18	US retail sales cool to 0.2% in June as weekly jobless claims fall to 208,000	86cf4353	us retail sales,jobless claims,consumer,june
2026-07-18	World Cup final set: Spain to face Argentina at MetLife on Sunday after Argentina end England	af6b596c	world cup,spain,argentina,england,messi
2026-07-18	Antonelli tops second practice at Spa as Gasly crashes heavily	b42fd40c	belgian grand prix,spa,antonelli,gasly
2026-07-18	What Friday practice at Spa revealed ahead of qualifying	cc62f4ae	belgian grand prix,spa,friday practice,f1
2026-07-18	Cerundolo stuns Ruud to reach the Gstaad semi-finals	2b259ed6	cerundolo,ruud,gstaad,tennis
2026-07-18	Rublev battles back to reach the Bastad quarter-finals	c438738c	rublev,bastad,quarter-finals,tennis
2026-07-18	Webb finds a lava world's atmosphere is surprisingly rich in volcanic hydrogen	c6c0ddcd	james webb,55 cancri e,exoplanet,hydrogen
2026-07-18	An AI screen flags more than 250,000 cancer papers as likely 'paper-mill' fakes	892adbe0	cancer research,paper mills,ai screening,bmj
2026-07-18	NASA astronaut Anil Menon and two cosmonauts reach the ISS, raising the crew to 10	2e187353	nasa,anil menon,iss,soyuz
2026-07-18	Serbia becomes the 69th nation to sign the Artemis Accords	45cf76a7	serbia,artemis accords,nasa,space
2026-07-19	Auditor-General flags 136 lapses, including S$148m in MOH savings left undeclared	bafb9678	auditor-general,moh,marina bay sands,resorts world sentosa
2026-07-19	Coroner rules two Singapore teenagers died after making and inhaling their own meth	242cb7ba	adam nakhoda,methamphetamine,coroner,singapore
2026-07-19	British man convicted after assaulting a private-hire driver who died a year later	6d9d27e5	oruche morgan fidelis,private-hire driver,sunset way,conviction
2026-07-19	Singaporean man, 25, to be charged with murder over his girlfriend's death in Bali	399e04d6	singaporean man,bali,murder charge,denpasar
2026-07-19	Police forcibly hospitalise activist Sonam Wangchuk after a 20-day hunger strike	f466ca17	sonam wangchuk,safdarjung hospital,hunger strike,dharmendra pradhan
2026-07-19	India moves against youth protesters in Delhi ahead of the monsoon parliament session	31aa6e61	india,youth protesters,monsoon session,modi
2026-07-19	HDFC Bank's June-quarter profit misses estimates as margins shrink	21dd392a	hdfc bank,q1 results,net interest margin,nifty
2026-07-19	Reliance beats profit estimates as strong refining offsets an Iran-war drag	e63a090e	reliance industries,q1 earnings,refining margins,ambani
2026-07-19	UK takes British Steel into full public ownership, ending Jingye's control	36a93d3b	british steel,jingye,nationalisation,steelmaking
2026-07-19	Record 34 candidates to contest the Clacton by-election as Farage seeks a return	04a32f1a	nigel farage,clacton,by-election,reform uk
2026-07-19	Burnham's path to No 10 is dogged by a policy vacuum and a Labour-left rebellion	e63d52ce	andy burnham,labour,downing street,labour left
2026-07-19	More than 2,700 UK deaths are linked to the May and June heatwaves	5b1ea6a6	uk heatwave,excess deaths,england,met office
2026-07-19	Update: Two US troops killed and one missing in an Iranian strike on a Jordan base	6ccdb625	centcom,jordan,iran,us troops
2026-07-19	Update: Iran declares its US memorandum dead as strikes hit critical infrastructure	30fcbf7a	iran,mojtaba khamenei,trump,memorandum
2026-07-19	Update: Ukrainian drones kill eight at Russian warehouses in the deadliest such strike in two years	61426362	ukraine,russia,wildberries,drone strike
2026-07-19	Magnitude 7.3 quake strikes off Mexico's Chiapas coast; tsunami alert later lifted	861202b4	chiapas,mexico,earthquake,tsunami
2026-07-19	Databricks raises at a $188 billion valuation in a Coatue-led round	20cbafbd	databricks,coatue,funding round,valuation
2026-07-19	Microsoft preps Project Perception, a multi-model rival to Anthropic's security AI	4d0390f2	microsoft,project perception,anthropic,ai security
2026-07-19	A $400 million loan uses AI inference chips as collateral in a first for the sector	518b0911	general compute,upper90,inference chips,loan
2026-07-19	AI travel agency Fora reaches unicorn status with a $60 million Series D	cd71a160	fora,forerunner,travel agency,unicorn
2026-07-19	Ex-DeepMind researcher raises $55 million at a $300 million valuation before any launch	b0742707	andrew dai,deepmind,nvidia,seed round
2026-07-19	Apple overtakes Nvidia as the world's most valuable company amid an AI rotation	b07821b9	apple,nvidia,market cap,ai rotation
2026-07-19	Gold heads for its biggest weekly loss in about six months as war revives inflation bets	5020d56b	gold,inflation,oil,interest rates
2026-07-19	Abbott beats estimates and raises its 2026 profit forecast, shares jump 11%	4d19c3d8	abbott,q2 earnings,guidance,medical devices
2026-07-19	ManpowerGroup surges 33% on an upbeat third-quarter revenue outlook	55d8efa3	manpowergroup,staffing,revenue outlook,guidance
2026-07-19	Antonelli beats Verstappen to pole for the Belgian Grand Prix at Spa	f89c1f88	antonelli,verstappen,belgian grand prix,spa
2026-07-19	Antonelli's title lead shrinks to 25 points over Russell heading into Spa	5cb31639	antonelli,russell,hamilton,title race
2026-07-19	India and England meet at Lord's in a series-deciding third ODI	6a1e45f9	india,england,lord's,rohit sharma
2026-07-19	Tsitsipas reaches his first final in 16 months at Gstaad	5d15e26e	tsitsipas,collignon,gstaad,final
2026-07-19	Rublev sets up a Bastad final against defending champion Darderi	390e7518	rublev,darderi,bastad,final
2026-07-19	Hubble and Webb find the first of Omega Centauri's thousands of hidden black holes	9b5ea562	omega centauri,hubble,webb,black hole
2026-07-19	NASA's Psyche returns its first Mars flyby images and a time-lapse of the encounter	095f83ba	psyche,mars,huygens crater,jpl
2026-07-19	A semaglutide trial reports the first human evidence a GLP-1 drug slows biological aging	cbd11c66	semaglutide,epigenetic aging,glp-1,dunedinpace
2026-07-19	New spectra suggest Earth's quasi-moon Kamo'oalewa may not be lunar debris	4da48ba9	kamooalewa,tianwen-2,flora family,quasi-moon
2026-07-20	Filipina domestic helper jailed 3 years 2 months for stealing over S$217,000 from her employer	cdb23e55	raguindin alma bassig,domestic helper,theft,singapore
2026-07-20	Two former Certis officers jailed a week each for tipping off a colleague in a CPIB vaping probe	17bd4ba5	certis,cpib,vape,obstruction of justice
2026-07-20	High Court orders Bloomberg to pay two ministers S$460,000 over a defamatory bungalow report	93407ea5	bloomberg,shanmugam,tan see leng,defamation
2026-07-20	Singapore’s economy grows 5.7% in the second quarter as AI chip demand powers manufacturing	400663f8	singapore,gdp,manufacturing,mti
2026-07-20	Man who financed a scam-account syndicate tied to S$51 million in losses jailed four years	98448d2e	ronnie low,scam syndicate,whatsapp,organised crime
2026-07-20	Update: Gen Z ‘Cockroach’ protesters march on Parliament as the monsoon session opens	bc1a414d	cockroach janta party,abhijeet dipke,parliament,monsoon session,modi
2026-07-20	Consumer court orders Maruti Suzuki to replace a car damaged by E20 ethanol-blended fuel	d1e6bf50	maruti suzuki,e20,ethanol,consumer court
2026-07-20	Update: RBI governor flags the US-Iran war and a weak monsoon as key risks to India’s economy	9f1bc1be	rbi,sanjay malhotra,inflation,rupee
2026-07-20	Ayodhya Ram temple donation-theft probe shadows the BJP as the monsoon session opens	882466bc	ram janmabhoomi trust,ayodhya,donation,bjp,akhilesh yadav
2026-07-20	Update: Andy Burnham enters Downing Street as prime minister, pledging ‘honesty and reflection’	87e73a32	andy burnham,downing street,prime minister,starmer
2026-07-20	Burnham to back new North Sea oil and gas drilling in a break with the Labour left	ac5986e6	andy burnham,north sea oil,drilling,energy
2026-07-20	Burnham to take Thames Water into public control as its cash crisis deepens	732eee67	andy burnham,thames water,nationalisation,water
2026-07-20	Burnham handed a day-one Treasury warning as UK inflation is forecast to rise to 3.2%	3a9a75b8	andy burnham,treasury,inflation,gilts
2026-07-20	Update: Iran strikes US bases in Kuwait and fires missiles at Jordan on the eighth night of the war	bf23fab8	iran,united states,kuwait,jordan,strikes
2026-07-20	Update: Russia hits Kyiv with what Ukraine calls the largest ballistic missile barrage of the war	64f797a9	russia,ukraine,kyiv,ballistic missiles
2026-07-20	Spain beat 10-man Argentina 1-0 in extra time to win the 2026 World Cup	e44973ad	spain,argentina,world cup,ferran torres,metlife
2026-07-20	Lebanon’s President Aoun meets Rubio in Washington ahead of talks with Trump	9d2870ff	lebanon,joseph aoun,rubio,washington,israel
2026-07-20	Netflix reveals it paid $587 million for Ben Affleck’s AI film startup InterPositive	003b9119	netflix,ben affleck,interpositive,ai
2026-07-20	China’s Zhipu is on track to be the first Chinese AI firm to reach $1 billion in annual sales	43256854	zhipu,china,ai revenue,ipo
2026-07-20	Apple’s trade-secret lawsuit threatens OpenAI’s hardware ambitions	cbb74ad0	apple,openai,trade secret,lawsuit
2026-07-20	Palmer Luckey-backed nuclear startup Valar Atomics in talks to raise at a $6 billion valuation	bb2c6291	valar atomics,palmer luckey,nuclear,valuation
2026-07-20	Update: Wall Street ends the week in the red as a chip selloff deepens; S&P 500 falls 1% Friday	82bd5f6b	s&p 500,nasdaq,chip selloff,wall street
2026-07-20	IBM sinks 25% in its worst day on record after a Q2 earnings warning	52a4f6ad	ibm,earnings,arvind krishna,stock
2026-07-20	PayPal’s board deems a $53 billion Stripe-Advent takeover bid inadequate	77123967	paypal,stripe,advent,takeover
2026-07-20	Big Tech earnings loom as Alphabet, Tesla and Intel test a bruised AI trade	686ba9b2	alphabet,tesla,intel,earnings
2026-07-20	🏎️ Antonelli wins the Belgian Grand Prix and stretches his title lead to 45 points as Russell crashes out	5b046efd	antonelli,belgian grand prix,spa,russell,verstappen
2026-07-20	🏎️ Hamilton handed a five-second penalty for the lap-one clash that ended Russell’s race	4593e49d	lewis hamilton,george russell,penalty,spa
2026-07-20	🏏 England beat India by 27 runs at Lord’s to clinch the ODI series 2-1	9c72ac3b	england,india,lord's,odi series,duckett
2026-07-20	🎾 Tsitsipas wins Gstaad to end a 16-month title drought	4e050a8c	tsitsipas,collignon,gstaad,atp title
2026-07-20	🎾 Rublev defends his Bastad title, beating top seed Darderi	afde1126	rublev,darderi,bastad,nordea open
2026-07-20	Escaping helium reveals the first atmosphere on a habitable-zone rocky planet, LHS 1140b	ba2d5af4	lhs 1140b,helium,atmosphere,exoplanet
2026-07-20	Astronomers detect the first ‘true sugar’ in interstellar space	41ae3528	erythrulose,interstellar,sugar,molecular cloud
2026-07-20	Webb finds a hidden third planet, Beta Pictoris d, by its chemical fingerprint	3b6f0b53	beta pictoris d,jwst,exoplanet,spectroscopy
2026-07-20	Astronauts capture the first diagnostic human X-rays in space	085b4f7f	fram2,x-rays,space medicine,radiology
2026-07-21	Muslim affairs minister Faishal Ibrahim resigns over inappropriate online interactions	0f265c3f	faishal ibrahim,lawrence wong,pap,muslim affairs,resigns
2026-07-21	Zaqy Mohamad takes over Muslim affairs as analysts call Faishal's exit a community loss	bb7924e0	zaqy mohamad,muslim affairs,malay-muslim,succession,appointed
2026-07-21	Ex-actor Edmund Chen's careless-driving jail term cut from five days to one on appeal	bbb547d4	edmund chen,hri kumar,careless driving,appeal,sentence cut
2026-07-21	Family of teen killed on Maldives school trip sues SJI International for negligence	f36b1d5b	jenna chan,sji international,maldives,negligence,lawsuit
2026-07-21	Reform Party chief Kenneth Jeyaretnam dies in his sleep, aged 67	3eb341bc	kenneth jeyaretnam,reform party,opposition,dies
2026-07-21	Update: Police tear-gas 10,000-strong 'Cockroach' march on Parliament	cf5aa591	cockroach janta party,parliament,monsoon session,police,tear gas
2026-07-21	Floods and landslides kill at least 25 as Amarnath and Vaishno Devi yatras are suspended	3b6eb541	jammu kashmir,floods,landslides,amarnath yatra,monsoon
2026-07-21	RBI intervenes to defend the rupee as the currency nears a record low	be001a36	rbi,rupee,record low,crude,intervention
2026-07-21	Skyroot's Vikram-1 becomes India's first privately built rocket to reach orbit	b2f840b3	skyroot,vikram-1,sriharikota,orbit,private rocket
2026-07-21	Update: Burnham names Healey chancellor as Reeves and Lammy leave the cabinet	41232778	andy burnham,john healey,chancellor,reshuffle,reeves
2026-07-21	Update: Burnham's first act pledges an extra £340m to end rough sleeping	a2d83e62	andy burnham,rough sleeping,340 million,housing
2026-07-21	Update: Burnham scraps the government's digital ID scheme to fund cost-of-living help	713eea8c	andy burnham,digital id,cost of living,scraps
2026-07-21	Gilts sell off and the pound slips after Burnham's fiscal-flexibility remarks	a93dd988	gilts,pound,burnham,borrowing rules,selloff
2026-07-21	Update: US launches fresh strikes on Iran after service members' deaths	a143ea97	united states,iran,trump,strikes,service members
2026-07-21	Update: Russian missiles hit an Odesa grain ship, killing 10; Ukraine sends drones at Moscow	7d5deed6	russia,ukraine,odesa,golden leo,drones
2026-07-21	DR Congo Ebola death toll passes 930 in the third-largest outbreak on record	34ac4dcd	dr congo,ebola,who,ituri,outbreak
2026-07-21	Two Palestinians killed in an Israeli settler raid on a West Bank village	67b96891	west bank,deir jarir,israeli settlers,palestinians,killed
2026-07-21	Prominent Cuban dissident artist Otero Alcántara is exiled and arrives in the US	6f740737	cuba,otero alcantara,san isidro,exiled,rubio
2026-07-21	AI-agent payments startup Natural raises $30m Series A to take on Stripe	1cab641d	natural,series a,ai agents,payments,stripe
2026-07-21	Inference startup Infinity raises $15m at a $100m valuation	51701936	infinity,inference,valuation,touring capital,chips
2026-07-21	China's Z.AI fires up a 1-gigawatt data centre built entirely with Chinese chips	b4740ee0	z.ai,data centre,chinese chips,glm,export controls
2026-07-21	Nonprofit Current AI unveils an offline device running AI in 22 Indian languages	ad889d60	current ai,suno sutra,offline,indian languages,device
2026-07-21	Study finds AI models can stereotype job applicants more than human recruiters do	38daf6a6	llms,hiring bias,o3,study,recruiters
2026-07-21	US stocks rebound as the Nasdaq 100 climbs 1% before a wave of Big Tech earnings	6c60d4bf	nasdaq 100,stocks,chipmakers,earnings,rebound
2026-07-21	Brent tops $90 intraday as US-Iran fighting threatens Strait of Hormuz flows	cdbf7ffe	brent crude,oil,strait of hormuz,iran,90 dollars
2026-07-21	Brookfield and CPPIB agree to buy warehouse REIT LXP Industrial for $5.2bn	0f15bc1d	brookfield,cppib,lxp industrial,acquisition,reit
2026-07-21	Samsung Biologics agrees to buy Switzerland's PolyPeptide for $1.8bn	f77c574c	samsung biologics,polypeptide,acquisition,switzerland,drugmaker
2026-07-21	War and AI turbocharge Wall Street: five banks' equities desks reap ~$26bn, up 71%	bfb75351	wall street,equities trading,banks,26 billion,q2
2026-07-21	🏎️ Antonelli leads into the Hungaroring, the last race before F1's summer break	4cfe636e	kimi antonelli,hungarian grand prix,hungaroring,f1,standings
2026-07-21	🏎️ Verstappen's 2027 future in doubt as Red Bull's Mekies admits uncertainty	c488d1d4	max verstappen,red bull,mekies,2027,future
2026-07-21	🎾 Peruvian qualifier Buse stuns Tommy Paul for a maiden Hamburg title	c172efc8	ignacio buse,tommy paul,hamburg open,atp title,peru
2026-07-21	🎾 Krejcikova beats hometown favourite Sakkari in Athens for a ninth WTA title	29e7991f	barbora krejcikova,maria sakkari,athens open,wta title,final
2026-07-21	🏏 Samson left out as Shreyas Iyer is named India's T20I captain for Zimbabwe	6a1aa163	sanju samson,shreyas iyer,india t20i,zimbabwe,squad
2026-07-21	A discarded SpaceX Falcon 9 stage is on course to hit the Moon around 5 August	83d0596c	spacex,falcon 9,moon,impact,lunar reconnaissance orbiter
2026-07-21	Isotopes suggest interstellar comet 3I/ATLAS formed cold around an ancient star	7cebeed2	3i/atlas,interstellar comet,isotopes,jwst,ancient star
2026-07-21	World-first: doctors restore sperm from testicular tissue frozen 16 years earlier	adb5c3cb	testicular tissue,sperm,fertility,world first,brussels
2026-07-21	Naked mole-rat queens enforce colony infertility with a single chemical	2bc40841	naked mole-rat,queen,isopropyl myristate,infertility,pheromone
2026-07-21	Skeletons suggest ancient Egyptian princesses were trained weapon users	a9e8d0b8	ancient egypt,princess ita,dahshur,skeletons,weapons
2026-07-22	HDB plans new homes at Gillman Barracks and Sunset Way while keeping heritage blocks	8bda9ca2	HDB, Gillman Barracks, Sunset Way, Clementi, Maju Forest, redevelopment
2026-07-22	Man, 72, jailed 23 years for sexually abusing his step-granddaughter from age nine	52a38444	State Courts, aggravated statutory rape, sentencing
2026-07-22	Man, 59, dies after a stabbing at a Lengkok Bahru block; neighbour arrested	3eb11925	Singapore Police Force, Lengkok Bahru, Redhill, arrest
2026-07-22	Power bank catches fire at Woodlands MRT station; commuter suffers minor burns	313c1d48	Woodlands MRT, Thomson-East Coast Line, power bank fire
2026-07-22	Sikkim hydropower tunnel collapse kills 10, with 17 workers still missing	b23e78fe	NHPC, Teesta Stage-VI, Sikkim, tunnel collapse
2026-07-22	Update: Police detain Rahul Gandhi and opposition leaders outside PM Modi’s residence	5871e9b9	Rahul Gandhi, Narendra Modi, Congress, NEET, protests
2026-07-22	India’s top court upholds scrapping of a passport and visa outsourcing tender	ade8da05	Supreme Court of India, passport tender, consular services
2026-07-22	Shapoorji Pallonji closes a 151-billion-rupee private credit deal, among India’s largest	8e93ed34	Shapoorji Pallonji, private credit, financing
2026-07-22	Resident doctors in England to stage a five-day strike from 25 July	92c8d06d	BMA, resident doctors, Wes Streeting, NHS, strike
2026-07-22	Standards commissioner opens an inquiry into a 5-million-pound crypto gift to Farage	cc221659	Nigel Farage, Christopher Harborne, Reform UK, Electoral Commission
2026-07-22	Burnham cuts VAT on household electricity bills to zero for six months	e3a103bd	Andy Burnham, VAT, energy price cap, Treasury
2026-07-22	Louise Haigh named First Secretary of State despite a past fraud conviction	ad3ab496	Louise Haigh, Andy Burnham, First Secretary of State
2026-07-22	Millions face hosepipe bans as a third heatwave grips England	cef0b582	Anglian Water, hosepipe ban, heatwave, drought
2026-07-22	Hamas elects Khalil al-Hayya as its new overall leader	df2880d6	Khalil al-Hayya, Khaled Meshaal, Hamas, Yahya Sinwar
2026-07-22	Yemen’s Houthis declare a naval blockade of Saudi Arabia	b56185a3	Houthis, Saudi Arabia, naval blockade, Red Sea
2026-07-22	Update: US strikes Iran for a tenth straight night as mediators float a truce	46948f7b	US Central Command, Iran, Pete Hegseth, ceasefire, Oman, Qatar
2026-07-22	Tropical Storm Bertha crawls along the Gulf Coast, threatening heavy flooding	abf2bb58	Tropical Storm Bertha, Gulf Coast, flooding
2026-07-22	Google releases Gemini 3.6 Flash and two new models, but still no 3.5 Pro	29335fdf	Google DeepMind, Gemini 3.6 Flash, Gemini 3.5 Pro
2026-07-22	CuspAI raises $450 million at a $2.6 billion valuation with Bezos backing	0c81cbd9	CuspAI, Kleiner Perkins, Jeff Bezos, Nvidia, Meta
2026-07-22	BlackRock markets more than $12 billion in bonds to fund a Meta data centre	d2353851	BlackRock, Meta, El Paso, data centre, JPMorgan
2026-07-22	OpenAI says its Codex and ChatGPT Work agents have reached 10 million users	03e2b53b	OpenAI, Codex, ChatGPT Work, AI agents
2026-07-22	Wall Street rebounds as chip stocks rally; Nasdaq climbs 1.29% to 25,837	174ae77f	Nasdaq, S&P 500, Dow, chip stocks, Nvidia
2026-07-22	General Motors beats estimates and raises its 2026 profit outlook	b31e4791	General Motors, earnings, guidance
2026-07-22	Domino’s beats on revenue but misses on profit as US sales barely grow	cb283995	Domino's Pizza, earnings, same-store sales
2026-07-22	Update: Brent slips toward $88 as US-Iran truce hopes cool the oil rally	ac2490c8	Brent crude, oil prices, US, Iran, Strait of Hormuz
2026-07-22	🏎️ Hamilton says he must raise his game at the Hungarian Grand Prix	20aada9e	Lewis Hamilton, Ferrari, Kimi Antonelli, Hungarian Grand Prix
2026-07-22	🏏 India begin their Zimbabwe T20I tour on Thursday with Iyer under pressure	d3da4ac4	India, Zimbabwe, Shreyas Iyer, Vaibhav Sooryavanshi, Ravi Bishnoi
2026-07-22	🎾 Krejcikova extends her winning run to six at the Prague Open	fcf3ff58	Barbora Krejcikova, Linda Fruhvirtova, Prague Open
2026-07-22	🎾 Struff and Trungelliti advance as the Kitzbuhel ATP 250 begins	c31df524	Jan-Lennard Struff, Marco Trungelliti, Kitzbuhel
2026-07-22	Influenza A dissolves cells’ nuclear ‘paraspeckles’ to hijack them, study finds	067927ed	EMBL Hamburg, influenza A, paraspeckles, antivirals
2026-07-22	Neanderthals may have been as intelligent as early modern humans, brain study suggests	63b70947	Neanderthals, brain, intelligence, evolution
2026-07-22	Rare footage captures an Arctic bobtail squid mother guarding her eggs	09c7a264	bobtail squid, cephalopod, marine biology, North Atlantic
2026-07-22	Astronomers find the first binary system where both sibling stars went supernova	deba65d8	Fermi telescope, supernova, binary star, Jellyfish Nebula
2026-07-22	A thymus hormone may curb age-related inflammation, mouse study finds	21da75ff	thymus, thymulin, inflammation, ageing
2026-07-23	Singapore Cabinet reshuffle promotes five office-holders, effective 27 July	ac129e45	Singapore Cabinet,reshuffle,Tan See Leng,Ng Chee Meng,Shanmugam
2026-07-23	IRAS recovers S$6.8 million from eight nightclubs over flower-garland sales	781e140e	IRAS,nightclubs,flower garland,tax penalties
2026-07-23	No MRT delay over 30 minutes since November 2025, the best run since 2011: LTA	85fe7f9e	LTA,MRT,rail reliability,delays
2026-07-23	S$230,000 Mercedes electric car catches fire at a Woodlands carpark	1d3c3729	Mercedes EV,Woodlands,car fire
2026-07-23	Man who set fire to Joo Seng flat over neighbour delusions gets treatment order	ab5ec501	Joo Seng,fire,mandatory treatment order,court
2026-07-23	Update: Rahul Gandhi freed after detention as MPs stage a Parliament 'Black Day'	481eb8ef	Rahul Gandhi,NEET,Cockroach,Parliament,Black Day
2026-07-23	Update: Sikkim tunnel blast toll rises to 20, with 13 bodies recovered	19364b42	Sikkim,Teesta,NHPC,tunnel collapse,death toll
2026-07-23	India presses China on market access and the trade gap at ASEAN talks in Manila	f22fdd9c	Jaishankar,Wang Yi,China,ASEAN,Manila
2026-07-23	India's largest asset manager makes a muted market debut after a $1 billion IPO	3bf72743	SBI,asset manager,IPO,market debut
2026-07-23	UK inflation cools to a 15-month low as petrol and food prices ease	f3d3ab0a	UK inflation,CPI,Bank of England
2026-07-23	Update: Conservatives urge HMRC to investigate Farage's £5 million gift	18ca2bca	Nigel Farage,HMRC,Conservatives,Reform UK,gift
2026-07-23	Burnham stakes welfare reform on further education to cut youth unemployment	7cf7ffda	Andy Burnham,welfare,further education,unemployment
2026-07-23	Burnham urges fiscal discipline at his first Cabinet meeting	8e86a394	Andy Burnham,fiscal discipline,Cabinet
2026-07-23	Update: Trump vows to hit Iranian infrastructure for each Hormuz ship attack	c91b1ffc	Trump,Iran,Strait of Hormuz,strikes,Britain
2026-07-23	Ukraine's new military chief vows to intensify offensive operations on Russia	d5563966	Ukraine,Drapatyi,Zelenskyy,Russia,military
2026-07-23	Ukrainian drones again strike warehouses of Russian retail giant Wildberries	323a30de	Ukraine,drones,Wildberries,Russia
2026-07-23	Update: DR Congo Ebola outbreak nears 1,000 deaths, spreading faster than ever	bd42f7cb	DR Congo,Ebola,WHO,outbreak
2026-07-23	Cybersecurity startup Glow leaves stealth at a $1.2 billion valuation	172bf214	Glow,cybersecurity,Sequoia,Series A,valuation
2026-07-23	An Anthropic-Physical Intelligence acquisition rumour sweeps AI circles	e8930d22	Anthropic,Physical Intelligence,acquisition,rumour
2026-07-23	Dimension Capital raises an $800 million fund for science-meets-compute startups	57fcddfe	Dimension Capital,fund,venture,science compute
2026-07-23	AMD launches Helios, its first rack-scale AI system, with Microsoft as a buyer	a43f3f64	AMD,Helios,Nvidia,Microsoft,AI system
2026-07-23	Alphabet beats estimates as Google Cloud revenue jumps 82%	780b1c20	Alphabet,Google Cloud,earnings,capex
2026-07-23	Tesla profit weakens even as revenue climbs 26%; shares slide	c44b6827	Tesla,earnings,revenue,margin
2026-07-23	IBM revenue disappoints as mainframe sales soften	92bf4b5c	IBM,earnings,mainframe,Krishna
2026-07-23	Wall Street dips as oil jumps ahead of a wave of Big Tech earnings	9b2e63f2	Wall Street,S&P 500,Nasdaq,oil,earnings
2026-07-23	🏎️ Antonelli and Piastri among five drivers to sit out Hungarian GP first practice	932e6f3b	Kimi Antonelli,Oscar Piastri,Hungarian Grand Prix,first practice
2026-07-23	🏎️ Aston Martin to debut its first big upgrade of 2026 at the Hungarian GP	5e5b84f1	Aston Martin,Adrian Newey,Alonso,Hungarian Grand Prix,upgrade
2026-07-23	🏏 Sooryavanshi stays confident as India open their Zimbabwe T20I series	fbbc1a63	Vaibhav Sooryavanshi,India,Zimbabwe,T20I,Shreyas Iyer
2026-07-23	🎾 Baez beats Kecmanovic in a battle of former champions at Kitzbuhel	d040f385	Sebastian Baez,Miomir Kecmanovic,Kitzbuhel,Generali Open
2026-07-23	Astronomers spot the best candidate yet for a planet-sized 'exomoon'	752f039e	exomoon,exosatellite,brown dwarf,CD-35 2722
2026-07-23	A quantum computer learns to correct its own errors in real time	5b9ca18a	quantum computer,error correction,reinforcement learning
2026-07-23	The most complex sugar yet is detected in interstellar space	ba5e62ad	erythrulose,interstellar,sugar,Milky Way
2026-07-23	Scientists watch the ocean floor tear open and ooze lava in real time	a91e1f13	seafloor spreading,Southeast Indian Ridge,lava,ocean crust
2026-07-23	Researchers describe a new monkey with orange lips and a frog-like roar	24e48d4d	new monkey species,primate,discovery
2026-07-24	Man, 59, charged with murder over fatal stabbing of neighbour at Lengkok Bahru	b292fdc7	ng swee seng,thiyagarajan karunakaran,lengkok bahru,murder,charged
2026-07-24	Malaysian man jailed 11.5 years and nine strokes for raping colleague after work dinner	4f15015e	beh kien tai,rape,company dinner,caning,sentenced
2026-07-24	Hair salon staffer jailed six weeks for spending customers' CDC vouchers	716a5854	phang koh xing,cdc vouchers,yun nam,criminal breach of trust,jailed
2026-07-24	Green Lamborghini Gallardo bursts into flames on the East Coast Parkway	9bfdb906	lamborghini,east coast parkway,scdf,fire
2026-07-24	Man, 23, charged over taser possession after pre-dawn Boat Quay brawl	625521d7	boat quay,taser,upper circular road,charged
2026-07-24	DRDO conducts maiden flight test of indigenous Kusha long-range air-defence missile	78c4315c	drdo,kusha,rajnath singh,odisha,tests
2026-07-24	Sonam Wangchuk ends 26-day hunger strike after Union ministers intervene	26da244a	sonam wangchuk,narendra modi,ladakh,hunger strike,ends
2026-07-24	Kerala suspends ADGP Ajith Kumar over cover-up in Youth Congress assault probe	28807b5a	m r ajith kumar,youth congress,kerala,nava kerala sadas,suspended
2026-07-24	Homes razed and 2,500 detained across Kashmir after Anantnag policeman's killing	f10353ec	anantnag,omar abdullah,kashmir,detentions,demolished
2026-07-24	Centre splits urban affairs ministry to create a Delhi-focused capital development department	d2d4a74b	housing and urban affairs,manohar lal khattar,d thara,delhi,bifurcates
2026-07-24	Burnham cuts business rates 20% for England's pubs, clubs and music venues	560d4226	andy burnham,business rates,pubs,hospitality,cuts
2026-07-24	Burnham tells Scotland a fresh independence referendum is off limits	0f659cf1	andy burnham,john swinney,scotland,independence referendum,rules out
2026-07-24	More than 100 UK millionaires urge PM Burnham to raise their taxes	694d4a43	andy burnham,millionaires,wealth tax,urge
2026-07-24	Markets steady as John Healey replaces sacked Rachel Reeves as Chancellor	75f969a3	john healey,rachel reeves,chancellor,gilts,appointed
2026-07-24	Hedge funds ramp up bets against UK stocks as Burnham pledges 'new economic model'	a6168c5c	andy burnham,hedge funds,short selling,uk equities,reindustrialisation
2026-07-24	Rubio and Lavrov meet in Manila in first US-Russia talks since September	78b9a29b	marco rubio,sergei lavrov,manila,asean,ukraine,meet
2026-07-24	Trump says signed Saudi nuclear deal now hinges on normalising ties with Israel	5295a085	trump,saudi arabia,abraham accords,israel,nuclear,condition
2026-07-24	Wildfires force more than 20,000 to flee southwest France as Spain and Italy burn	537f00f1	france,spain,italy,bordeaux,wildfires,evacuate
2026-07-24	US judge sets June 2027 trial date for Venezuela's Maduro and his wife	88bf62ce	maduro,cilia flores,hellerstein,venezuela,trial
2026-07-24	Monsoon floods kill at least 82 across India, Pakistan and Afghanistan	6956f360	india,pakistan,afghanistan,nuristan,monsoon,floods
2026-07-24	AI chip startup Etched doubles to $10.3 billion valuation in Sequoia-led round	79b2b56d	etched,sequoia,ai chip,valuation,raises
2026-07-24	AMD to invest up to $5 billion in Anthropic in a new AI-chip supply deal	2d5767ad	amd,anthropic,instinct mi450,invests
2026-07-24	EU hits Google with first Digital Markets Act fines, totalling €890 million	72ce0274	google,european commission,digital markets act,play store,fines
2026-07-24	US Treasury threatens sanctions over China's Kimi K3 AI model	f12ed8f5	moonshot,kimi k3,anthropic,treasury,sanctions
2026-07-24	AMD launches 256-core EPYC 'Venice' server chip on TSMC's 2nm process	7fcfd100	amd,epyc venice,zen 6,tsmc,launches
2026-07-24	Wall Street sells off as Alphabet and Tesla slump and oil tops $100	6d981590	s&p 500,nasdaq,alphabet,tesla,oil,fall
2026-07-24	Intel revenue jumps 25% to $16.1 billion on AI demand; shares leap	9185ada8	intel,earnings,data center,revenue,beat
2026-07-24	ECB holds rates at 2.25% as Lagarde leaves the door open to a September hike	981ddd4c	ecb,christine lagarde,deposit rate,hold
2026-07-24	US jobless claims fall to 187,000, the fewest since 1969	410fbdc1	jobless claims,labour market,1969,fall
2026-07-24	Update: Brent crude tops $100 after Houthi strike on two Saudi tankers	bf0ae5a5	brent crude,wti,houthis,saudi tankers,surge
2026-07-24	🏎️ Corner-heavy Hungaroring could revive Hamilton and Ferrari's title fight with Antonelli	2077796e	kimi antonelli,lewis hamilton,ferrari,hungarian grand prix,title
2026-07-24	🏎️ Red Bull says top drivers are calling but backs Verstappen to stay for 2027	0c67db2d	laurent mekies,max verstappen,red bull,exit clause
2026-07-24	🏏 India beat Zimbabwe by seven wickets in the first T20I in Harare	3badc6ec	india,zimbabwe,mayank yadav,harare,t20i,won
2026-07-24	🏏 Manchester Super Giants crush London Spirit at Lord's in The Hundred opener	8a5b8996	manchester super giants,london spirit,ryana macdonald-gay,lords,the hundred,beat
2026-07-24	🎾 Defending champion Bublik reaches the Kitzbuhel semi-finals	48bc44aa	alexander bublik,alex molcan,kitzbuhel,generali open,semi-finals
2026-07-24	Webb uncovers a hidden third giant planet in the Beta Pictoris system	84178138	beta pictoris d,james webb,methane,hr 8799,discovered
2026-07-24	Decades-old near-Earth 'asteroid' turns out to be a faint dark comet	d81bb9c1	1998 sh2,davide farnocchia,jpl,dark comet,reclassified
2026-07-24	Scientists grow early human sperm cells from stem cells inside a mouse 'mini-testis'	6c187759	university of pennsylvania,spermatogonia,ips cells,testis,generated
2026-07-24	Astronomers find the first atmosphere on a rocky planet in a habitable zone	d06a1eda	lhs 1140 b,helium,red dwarf,atmosphere,detected
2026-07-24	First Classic Maya astronomer identified by name from a 1,200-year-old wall	065ca2fa	sak tahn waax,xultun,venus,maya,deciphered
2026-07-25	US imposes 12.5% tariff on a third of Singapore’s exports over forced-labour claim	74e665fc	
2026-07-25	Domestic worker jailed after placing employer’s toddler on sixth-floor ledge	69bd73e6	
2026-07-25	Drunk driver who hit a motorcyclist and fled nearly 10km is jailed	53a5b0a0	
2026-07-25	Teenage girl and four men held over Carousell job scams hijacking Singpass accounts	808a7e1a	
2026-07-25	Cloudbursts kill dozens in Jammu and Kashmir as Amarnath and Vaishno Devi yatras suspended	be936afc	
2026-07-25	Kashmiri activist Khurram Parvez and journalist Irfan Mehraj freed on bail	4791c181	
2026-07-25	India’s private-sector growth slows to a four-year low as costs climb	624a373c	
2026-07-25	Rupee hovers near a record low as costlier crude lifts rate-hike bets	2638057f	
2026-07-25	Burnham opens ‘Number 10 North’ in Manchester to signal a devolution shift	9a18de93	
2026-07-25	Chancellor Healey pledges a fiscal buffer in first big pitch to the City	6c73f9f6	
2026-07-25	UK budget deficit hits £57.6bn in the first quarter, overshooting the OBR	4d341bc5	
2026-07-25	UK private sector returns to growth in July, flash survey signals	1c91a3ef	
2026-07-25	Russia and Ukraine trade deadly strikes; at least 11 reported killed	f95af445	
2026-07-25	Four Palestinians and two Israeli soldiers killed as settlers raid West Bank village	f5bef5d2	
2026-07-25	Israel strikes Gaza after issuing fresh displacement orders	d3d81985	
2026-07-25	South African court pauses impeachment inquiry against President Ramaphosa	d08830b2	
2026-07-25	OpenAI says pre-release models autonomously breached Hugging Face in unusual incident	759849d0	
2026-07-25	China’s Psibot reaches a $1.48 billion valuation in a Chery-led robotics round	4004f244	
2026-07-25	Insurance startup Corgi reportedly raises at a $4 billion valuation, its third round in eight weeks	372d8b8f	
2026-07-25	Anthropic upgrades Claude voice mode with more capable models and cross-app actions	6a8aa5ad	
2026-07-25	Wall Street ends mixed on Friday as Apple jumps and chip stocks slump	9e919fe5	
2026-07-25	Oil tumbles nearly 4% as reports point to revived US-Iran peace talks	98524667	
2026-07-25	Gold holds near $4,050 as traders lift odds of a September Fed hike	55f8c1db	
2026-07-25	Ford and China’s Geely to build electric vehicles at Ford’s Spanish plant	2c83dcc6	
2026-07-25	🏎️ Hamilton leads a Ferrari one-two ahead of Leclerc in Hungarian GP practice	c4307c79	
2026-07-25	🏎️ Antonelli heads into the Hungarian GP leading the title race	37e23f19	
2026-07-25	🎾 Defending champion Bublik beats Etcheverry to reach the Kitzbuhel final	9d0d0f7b	
2026-07-25	🏏 Joe Clarke blitz powers Birmingham Phoenix past Trent Rockets in The Hundred	b2ab5b11	
2026-07-25	NASA’s Juno finds a hot, pumice-like crust just metres beneath Io’s surface	f4a0a489	
2026-07-25	Hubble spots the first of Omega Centauri’s long-predicted ‘missing’ black holes	9fd1c960	
2026-07-25	Study finds rivers and lakes worldwide are steadily losing dissolved oxygen	9179b228	
2026-07-26	Woman jailed 12 years for fatally stabbing her lover in a dispute over money	659e5683	Li Ye,Singapore,culpable homicide
2026-07-26	Singapore launches a five-year Youth Plan with new community 'third spaces'	0fa7c474	Youth Plan,Tharman Shanmugaratnam,David Neo
2026-07-26	Man, 23, jailed four months over CTE midnight joyride that ended in a major crash	49f6293d	Central Expressway,joyride,Singapore
2026-07-26	Man, 58, jailed after crashing a Porsche into Suntec City's Fountain of Wealth	0bd03cd5	Suntec City,Fountain of Wealth,Porsche
2026-07-26	Update: India's youth 'Cockroach' party holds government talks but vows to keep protesting	f015122a	Cockroach Janta Party,Narendra Modi,exam paper leaks
2026-07-26	Modi promises fast-track courts and tougher penalties over exam-paper leaks	a024582a	Narendra Modi,fast-track courts,exam paper leaks
2026-07-26	Congress stages a mock 'funeral' for Modi and his cabinet amid Parliament disruption	2a1f1697	Congress,Narendra Modi,Parliament
2026-07-26	US-China trade war reaches India's streets as Modi weighs his Washington bet	602dbf34	India,United States,China,trade
2026-07-26	UK private sector hits a three-month high as World Cup and heatwave lift activity	98569d47	United Kingdom,PMI,S&P Global
2026-07-26	Burnham's early 'feel-good' policies lift Labour but a hard six months loom	92fa1e8c	Andy Burnham,Labour,UK economy
2026-07-26	Burnham's rebel-heavy cabinet sends a tricky message to Westminster	0699d894	Andy Burnham,cabinet,Westminster
2026-07-26	Bond markets put new Chancellor John Healey's fiscal plans to the test	c8651180	John Healey,gilts,Jamie Dimon
2026-07-26	Update: US halts Iran strikes as Oman brokers Hormuz talks and Houthis hit Saudi oil	d68f6a73	United States,Iran,Houthis,Strait of Hormuz
2026-07-26	Pakistan-administered Kashmir readies for a fraught 27 July election after a violent summer	b01e35b1	Pakistan,Kashmir,election
2026-07-26	France becomes the first EU country to ban social media for under-15s	76312aa5	France,Emmanuel Macron,social media ban
2026-07-26	Nicaragua's Ortega declares there will be 'no more elections'	ca3ec4c7	Nicaragua,Daniel Ortega,elections
2026-07-26	OpenAI's spending forecast balloons to $750bn as it unveils a self-built data centre	e3ad0d49	OpenAI,Project Camellia,data centre
2026-07-26	Meta, Microsoft and Amazon face investor unease over AI spending as earnings loom	2177e856	Meta,Microsoft,Amazon,AI spending
2026-07-26	Alphabet lifts its 2026 AI capital-spending guidance to as much as $205bn	b549381e	Alphabet,Google,capital expenditure
2026-07-26	Warner Bros Discovery and Paramount agree to pause their $110bn merger	eaef0fff	Warner Bros Discovery,Paramount Skydance,merger
2026-07-26	Corporate profits beat a high bar, yet traders still aren't impressed	8712ac81	S&P 500,earnings,Wall Street
2026-07-26	Oil seen ending 2026 near $100 as Middle East disruptions persist	cef809f8	Brent crude,oil,Rapidan
2026-07-26	🏎️ Norris snatches a dramatic Hungarian GP pole from Hamilton by 0.012s	b1a398eb	Lando Norris,Lewis Hamilton,Hungarian Grand Prix
2026-07-26	🏎️ Hamilton demoted to fifth by a grid penalty, promoting Leclerc to the front row	e941f9d9	Lewis Hamilton,Charles Leclerc,grid penalty
2026-07-26	🏏 India crush Zimbabwe by 90 runs to seal the T20I series with a game to spare	66697489	India,Zimbabwe,Ishan Kishan,T20I
2026-07-26	🎾 Halys stuns defending champion Bublik to win his maiden ATP title at Kitzbuhel	677bba81	Quentin Halys,Alexander Bublik,Kitzbuhel
2026-07-26	NASA's Psyche probe returns its first Mars flyby data en route to a metal-rich asteroid	bd0d49f3	NASA,Psyche,Mars
2026-07-26	NASA's Roman Space Telescope clears a solar-panel checkout ahead of launch	96643375	NASA,Roman Space Telescope,Kennedy Space Center
2026-07-26	NASA's Webb reveals an exoplanet whose helium-and-carbon atmosphere defies explanation	96a2bbfe	NASA,James Webb Space Telescope,exoplanet
2026-07-26	NASA's Webb finds a black hole that formed before its host galaxy	afdafd01	NASA,James Webb Space Telescope,black hole
2026-07-27	New Cabinet takes effect as PM Wong's reshuffle is sworn in	6ce6382a	Lawrence Wong, Cabinet reshuffle, Jeffrey Siow, David Neo
2026-07-27	Ong Ye Kung warns over-servicing could make healthcare unaffordable	d8fd264d	Ong Ye Kung, healthcare, over-servicing
2026-07-27	Former entertainment lawyer Samuel Seow dies at 53	21d12d16	Samuel Seow, Beam Artistes, death
2026-07-27	Man, 48, hospitalised after group attack in a Yishun carpark	f4637dd6	Yishun, assault, police
2026-07-27	Singaporean man, 25, to be charged with murder over girlfriend's Bali death	1cd205bf	Muhammad Zulhelmi, Bali, murder charge
2026-07-27	Update: Education Minister Dharmendra Pradhan resigns over NEET paper-leak protests	07d7dd38	Dharmendra Pradhan, NEET, resignation, Droupadi Murmu
2026-07-27	BJP veteran Pralhad Joshi handed additional charge of Education Ministry	17470ca2	Pralhad Joshi, Education Ministry, exam reforms
2026-07-27	India's markets shrug off student protests as the rupee nears a record low	70be1dec	rupee, RBI, markets, crude
2026-07-27	India presses China on market access and courts a US trade deal at Manila	96f3f7d3	Jaishankar, China, US trade deal, Manila
2026-07-27	Burnham rules out an early election and vows to 'call out' Trump	74e190ad	Andy Burnham, election, Trump
2026-07-27	Burnham's cabinet more exposed to Reform than Starmer's, polling finds	87567d55	Burnham, Reform UK, polling, cabinet
2026-07-27	Thames Water creditors pitch a 'golden share' to avert nationalisation	fbb3693c	Thames Water, golden share, nationalisation
2026-07-27	Farage and Reform under scrutiny over crypto-billionaire funding	b390578a	Nigel Farage, Reform UK, Christopher Harborne, funding
2026-07-27	Berlin Pride car-ramming suspect shot dead by police after manhunt	10c1fa15	Berlin, Pride, car-ramming, terror attack
2026-07-27	Typhoon Noul makes landfall in southern China as hundreds of thousands flee	2dbaf563	Typhoon Noul, Guangdong, China, evacuation
2026-07-27	Iran accuses Ukraine of a deadly strike on a Caspian Sea vessel	dc078681	Iran, Ukraine, Caspian Sea, Zelenskyy
2026-07-27	Drone strikes on a Kazakh oil terminal push Tokayev to urge a truce	264f2610	Kazakhstan, CPC, Tokayev, Putin, oil
2026-07-27	Anthropic launches Claude Opus 5, its fourth Claude 5 model in two months	0ce3feba	Anthropic, Claude Opus 5, AI model
2026-07-27	Tech industry urges against broad restrictions on open-weight AI models	888589a6	open-weight AI, Nvidia, Hugging Face, policy
2026-07-27	Alphabet's Anthropic stake valued at about $124bn in an SEC filing	0225f939	Alphabet, Anthropic, SEC filing, IPO
2026-07-27	Robotics startup Genesis in talks to raise at a $3bn valuation	a73efe35	Genesis AI, robotics, funding, Premji Invest
2026-07-27	US stock futures rally ahead of megacap earnings and the Fed meeting	a6d5e328	US futures, earnings, Fed, oil
2026-07-27	CME launches single-stock futures on more than 50 big US companies	019984ad	CME Group, single-stock futures, derivatives
2026-07-27	Fed rate-hike odds surge toward 47% ahead of the 29 July meeting	823b4fd5	Federal Reserve, rate hike, FOMC, inflation
2026-07-27	Bain and LY weigh a higher bid for Japan's Kakaku to rival EQT	12f2b93e	Bain Capital, LY Corp, Kakaku, EQT
2026-07-27	🏎️ Norris wins a dramatic Hungarian GP as Piastri retires from the lead	72995769	Lando Norris, Hungarian GP, Verstappen, Piastri
2026-07-27	🏎️ Antonelli keeps his title lead despite Norris's Hungary breakthrough	b545a612	Kimi Antonelli, drivers standings, F1 title
2026-07-27	🏏 India complete a 3-0 T20I sweep of Zimbabwe in Harare	7c5c55b8	India, Zimbabwe, T20I, Sooryavanshi
2026-07-27	🎾 Teenager Lilli Tagger wins the Prague Open for her first WTA title	1a077e6c	Lilli Tagger, Prague Open, WTA title
2026-07-27	🎾 Korpatsch beats Bondar to win the Hamburg Open on home clay	3b15eda4	Tamara Korpatsch, Hamburg Open, WTA
2026-07-27	Alzheimer's 'tipping point' in brain immune cells may decide who develops dementia	74aeee6d	Alzheimer's, microglia, dementia, centenarians
2026-07-27	A giant 'exosatellite' around a brown dwarf challenges what counts as a moon	054313d4	exomoon, brown dwarf, CD-35 2722 B
2026-07-27	Study estimates humans spoke up to ten times as many languages 2,000 years ago	01e59bb0	language diversity, Holocene, Damian Blasi
2026-07-27	A 1,900-year-old Roman latrine helps explain why Roman concrete lasts millennia	1385d972	Roman concrete, calcite, durability
2026-07-27	The thymus, a 'forgotten' organ, may help control inflammation as we age	32bac15c	thymus, inflammation, ageing
2026-07-28	MAS tightens policy for a second straight quarter as inflation risks climb	0bdefa50	MAS,Singapore dollar,monetary policy,inflation
2026-07-28	HarbourFront Centre closes for redevelopment into a 33-storey tower by 2031	13f2acf2	HarbourFront Centre,redevelopment,Singapore
2026-07-28	Car driver, 30, dies in early-morning CTE crash with a lorry	1c957cef	CTE,fatal crash,Singapore
2026-07-28	Woman, 46, arrested after a fire at a Sembawang HDB flat	d0597c97	Sembawang,HDB fire,Singapore
2026-07-28	RBI dollar sales lift the rupee to its biggest gain in over a month	8f6c221f	RBI,rupee,India,currency
2026-07-28	Monsoon floods across India's northeast kill at least 40 and affect 650,000	f3c28ab3	Assam,monsoon floods,India,Manipur
2026-07-28	Infosys cuts its revenue forecast and names a new chief executive	e1749a4f	Infosys,India,IT services,earnings
2026-07-28	Update: Youth protesters widen demands to Modi and Shah as opposition stalls Parliament	880dcd67	Cockroach movement,Modi,Amit Shah,Parliament
2026-07-28	Burnham says the UK must get serious about cutting its welfare bill	be81207f	Andy Burnham,welfare,UK,Labour
2026-07-28	UK youth unemployment climbs to 16.4% as Burnham readies a skills plan	4868e05e	youth unemployment,Burnham,UK,skills
2026-07-28	UK inflation pressures ease as the Bank of England prepares to hold rates	47de4f40	Bank of England,inflation,UK,interest rates
2026-07-28	A fourth summer heatwave brings amber alerts and a London hosepipe ban	a57e3f52	heatwave,Thames Water,hosepipe ban,UK
2026-07-28	Israel's security cabinet approves an international stabilisation force for Gaza	750180cc	Israel,Gaza,stabilisation force,ceasefire
2026-07-28	Wildfires force more than 300,000 to flee across France and Spain	440a7eb8	France,Spain,wildfires,heatwave
2026-07-28	Pakistan's monsoon death toll passes 100 as floods batter Punjab and KP	c751d76a	Pakistan,monsoon floods,Punjab,Khyber Pakhtunkhwa
2026-07-28	Ukrainian drones strike Russia's Belgorod, wounding a dozen overnight	adc1f0b2	Ukraine,Russia,Belgorod,drones
2026-07-28	Trump sets 50% tariffs on Canada and Brazil before an August 1 deadline	55d5a037	Trump,tariffs,Canada,Brazil
2026-07-28	Nvidia in talks to backstop $250 billion of financing for an OpenAI data centre	35bbd43d	Nvidia,OpenAI,data centre,SoftBank
2026-07-28	China's Moonshot releases Kimi K3 open weights, its largest model yet	6e95b95d	Moonshot AI,Kimi K3,open weights,China
2026-07-28	Google's AI Overviews now appear in about 43% of searches, new data shows	ba577c90	Google,AI Overviews,search,publishers
2026-07-28	Robotics startup Enigma raises $71 million to simplify human-robot control	f28eb048	Enigma,robotics,funding,Index Ventures
2026-07-28	Dow rises as oil retreats while the S&amp;P 500 holds flat and the Nasdaq slips	e9bff5a4	Dow,S&P 500,Nasdaq,markets
2026-07-28	Argenx agrees to buy Forte Biosciences for about $2.2 billion	1b39475e	Argenx,Forte Biosciences,acquisition,biotech
2026-07-28	Union Pacific and Norfolk Southern revise their bid for a record US rail merger	edc69571	Union Pacific,Norfolk Southern,rail merger,US
2026-07-28	EQT raises its takeover offer for Australia's Perpetual to about $1.8 billion	6e1f8151	EQT,Perpetual,takeover,Australia
2026-07-28	🏎️ Verstappen's charge to second lifts Red Bull as F1 breaks for summer	37ee6c1f	Verstappen,Red Bull,F1,summer break
2026-07-28	🏏 Trent Rockets chase down London Spirit for a thrilling Hundred win	98134170	Trent Rockets,London Spirit,The Hundred,Ben Duckett
2026-07-28	🏏 West Indies edge ahead of Pakistan in a tight Tarouba Test	f49373a9	West Indies,Pakistan,Test,Tarouba
2026-07-28	🎾 De Minaur and Tsitsipas headline as the DC Open gets under way	3c2a2199	DC Open,de Minaur,Tsitsipas,tennis
2026-07-28	Hubble finds star formation across the Andromeda galaxy is winding down	9d2d1200	Hubble,Andromeda,star formation,NASA
2026-07-28	Earlier prescribed burns spared thousands of giant sequoias from megafires	646db20b	giant sequoias,prescribed burns,wildfire,study
2026-07-28	Gut-to-brain vagus nerve signals help the brain form memories, study finds	3b8538c2	vagus nerve,memory,hippocampus,neuroscience
2026-07-28	Scientists turn telecom fibre into dense sensors to speed earthquake alerts	849dd592	earthquake,fibre optics,DAS,early warning
2026-07-29	Singapore scraps 15-month wait-out for private owners buying HDB resale flats	b4e37ce0	Chee Hong Tat,HDB,resale flats
2026-07-29	Government reviewing lower HDB eligibility age for singles, minister says	cbd0b5ea	Chee Hong Tat,HDB,singles housing
2026-07-29	Woman, 73, dies in Toa Payoh lorry collision; driver, 34, arrested	4a24aa4b	Toa Payoh,Central Narcotics Bureau,road death
2026-07-29	SJI International denies negligence in suit over student's Maldives death	05c254bf	SJI International,Jenna Chan,Maldives
2026-07-29	Update: Supreme Court orders release of detained under-18 protesters	8c735136	Supreme Court of India,Cockroach Janta Party,student protesters
2026-07-29	Labour draws level with Reform in first polls since Burnham became PM	bdd0d073	Andy Burnham,Reform UK,More in Common
2026-07-29	Burnham rules out stamp duty and council tax overhaul in first budget	3b35149b	Andy Burnham,stamp duty,council tax
2026-07-29	DCC agrees £5.75bn private-equity takeover by KKR and Energy Capital Partners	d541e71b	DCC,KKR,Energy Capital Partners
2026-07-29	AstraZeneca posts 18% jump in Q2 core earnings on cancer-drug sales	9205dfdb	AstraZeneca,Pascal Soriot
2026-07-29	Zelensky hails 'good meeting' with Trump and secures Patriot production talks	46f6be47	Volodymyr Zelensky,Donald Trump,Patriot interceptors
2026-07-29	Israel launches wide West Bank operation after settler rampage over Tal killings	3555d1cc	Israel,West Bank,Benjamin Netanyahu
2026-07-29	US diplomats walk out on France at UN Security Council over rights criticism	84d5b81a	United States,France,UN Security Council,Volker Turk
2026-07-29	Burnham hands Zelensky 'Stone Cloak' drone-jamming tech on Portsmouth visit	c3cc0f7d	Andy Burnham,Volodymyr Zelensky,Portsmouth
2026-07-29	Microsoft debuts its first in-house cybersecurity AI model and defence platform	a69dbdab	Microsoft,MAI-Cyber-1-Flash,Project Perception
2026-07-29	Nvidia forms Open Secure AI Alliance after autonomous-agent breach at Hugging Face	a64f12db	Nvidia,Open Secure AI Alliance,Hugging Face
2026-07-29	Apple readies Siri-powered smart-home hub, new Apple TV and HomePod mini	603afd2e	Apple,Siri,Mark Gurman
2026-07-29	Asia chip rout sinks KOSPI 10.8% and drags the Nasdaq 100 into correction	4923e9cf	KOSPI,SK Hynix,Samsung Electronics,Nasdaq 100
2026-07-29	Dow jumps 537 points to a record as investors rotate out of chipmakers	cd1f66b7	Dow Jones,S&P 500,Nasdaq
2026-07-29	UPS beats and lifts its outlook, but shares slide about 6.5% on soft volumes	720c6837	UPS,earnings
2026-07-29	Oil falls a third day as Trump touts US-Iran talks	4c8877f7	Brent crude,WTI,Iran,Strait of Hormuz
2026-07-29	Coca-Cola raises 2026 guidance after 5% jump in global volumes	18ebf17b	Coca-Cola,earnings
2026-07-29	🏎️ Verstappen's Red Bull future in doubt as F1 pauses for its summer break	abce9ec6	Max Verstappen,Red Bull,Kimi Antonelli,Dutch Grand Prix
2026-07-29	🏏 Sri Lanka Women clinch ODI series 2-1 over Pakistan in Hambantota	0024623c	Sri Lanka Women,Pakistan Women,Harshitha Samarawickrama
2026-07-29	🎾 Atmane stuns sixth seed Tiafoe in the DC Open first round	b3f41817	Terence Atmane,Frances Tiafoe,DC Open
2026-07-29	🎾 Tomic wins his first ATP main-draw match in over a year at Los Cabos	18490c42	Bernard Tomic,Los Cabos,Karen Khachanov
2026-07-29	NASA's Swift spots a wandering black hole shredding a star far from any galaxy's core	961a57b9	NASA Swift,tidal disruption event,wandering black hole
2026-07-29	Contagious cancer found in wild catfish — the fourth known in nature	92ed632c	brown bullhead catfish,transmissible cancer,Lake Memphremagog
2026-07-29	Scientists grow the earliest human sperm cells in a lab-built 'mini-testis'	6e23425a	induced pluripotent stem cells,spermatogonia,mini-testis
2026-07-29	Webb uncovers a hidden third giant planet in the Beta Pictoris system	84178138	James Webb Space Telescope,Beta Pictoris d,exoplanet
2026-07-30	Singapore Airlines posts first quarterly loss since 2022 on fuel and Air India	e96ea726	Singapore Airlines,Air India,jet fuel,earnings
2026-07-30	All Singapore households to get extra S$300 in CDC vouchers in January 2027	84602e09	CDC vouchers,support package,Singapore,cost of living
2026-07-30	Six men aged 18 to 27 charged with rioting over Yishun carpark assault	302bd08a	Yishun,rioting,Singapore Police Force
2026-07-30	No MRT delay over 30 minutes since November 2025, longest run since 2011	2f9df700	LTA,MRT,rail reliability,MKBF
2026-07-30	Singapore father fined S$5,000 for driving with his two sons on the car boot	e628c172	dangerous driving,Singapore,court
2026-07-30	Update: India's Lok Sabha passes tougher anti-paper-leak law with 10-year jail terms	6fa21a50	Lok Sabha,Public Examinations Bill,NEET,India
2026-07-30	India's private-sector activity slows to a four-year low as war and monsoon bite	8b931097	India,PMI,inflation,US-Iran conflict
2026-07-30	Burnham launches social care overhaul but won't rule out an estates 'death tax'	16887df2	Andy Burnham,social care,National Care Service,death tax
2026-07-30	NHS resident doctors in England stage a five-day strike over pay	f59478b0	BMA,resident doctors,Wes Streeting,NHS England
2026-07-30	UK Supreme Court strips Bahrain of immunity in dissidents' spyware case	538829a2	UK Supreme Court,Bahrain,FinSpy,state immunity
2026-07-30	Iran fires ballistic missiles at a US air base in Jordan; US says all intercepted	f622b00f	Iran,United States,Jordan,CENTCOM
2026-07-30	US and Saudi Arabia strike Iran-backed militias in eastern Iraq	239baf44	United States,Saudi Arabia,Iraq,Iran-backed militias
2026-07-30	Powerful earthquake strikes Japan's Kumamoto, killing at least 18	f23935b1	Japan,Kumamoto,earthquake,USGS
2026-07-30	Uganda declares an end to its 2026 Ebola outbreak	4a14f826	Uganda,Ebola,WHO,outbreak
2026-07-30	Meta and BlackRock form $14 billion venture for a Texas AI data centre	c9bde1cf	Meta,BlackRock,El Paso,data centre
2026-07-30	AMD locks up to 2.5 gigawatts of Core Scientific capacity in $14 billion deal	5cb0635d	AMD,Core Scientific,data centre,GPUs
2026-07-30	Sam Altman says OpenAI is willing to slow the pace of AI development	af93281f	Sam Altman,OpenAI,AI governance,Pacing the Frontier
2026-07-30	Fish Audio raises $52 million for expressive AI voice models	d6e51ead	Fish Audio,Shijia Liao,voice AI,funding
2026-07-30	US Federal Reserve holds interest rates steady for a fifth straight meeting	3107b4b8	Federal Reserve,FOMC,interest rates,inflation
2026-07-30	Dow tumbles more than 1,150 points after the Fed's hawkish hold	454f86cd	Dow Jones,S&P 500,Nasdaq,Federal Reserve
2026-07-30	Microsoft tops estimates as Azure pushes annual cloud revenue past $100 billion	f52d9115	Microsoft,Azure,cloud,earnings
2026-07-30	Meta shares fall as AI spending pushes quarterly expenses to $42 billion	2aebc53d	Meta,AI spending,earnings,Mark Zuckerberg
2026-07-30	Boeing posts a wider quarterly loss on an Air Force One charge	5cb4d164	Boeing,Air Force One,earnings,Kelly Ortberg
2026-07-30	🎾 De Minaur beats Tsitsipas to open his Washington title defence	cb280f0f	Alex de Minaur,Stefanos Tsitsipas,DC Open
2026-07-30	🎾 Eala rallies past Olympic champion Zheng Qinwen on her Washington debut	f1389cc2	Alexandra Eala,Zheng Qinwen,DC Open
2026-07-30	🏏 Update: Seales takes five as West Indies beat Pakistan by 90 runs	d61b055f	Jayden Seales,West Indies,Pakistan,Test
2026-07-30	🏎️ Sainz says it is time to decide his future as F1's summer break opens	6337192a	Carlos Sainz,Williams,F1,summer break
2026-07-30	LiDAR survey reveals hundreds of lost earthworks from an ancient Amazon society	a3515911	Amazon,LiDAR,earthworks,archaeology
2026-07-30	NASA's Psyche probe completes a Mars flyby en route to a metal asteroid	d8bd5c90	NASA,Psyche,Mars flyby,16 Psyche
2026-07-30	Scientists repurpose a DNA-shredding enzyme to kill cancer cells in mice	0fd56ac1	Cas12a2,TP53,CRISPR,cancer
2026-07-30	A weakening Atlantic current could intensify California's atmospheric-river storms	e7614668	AMOC,atmospheric rivers,California,climate
2026-07-31	Ong Ye Kung warns 'unnecessary treatments' could push up healthcare costs	be7b2c0b	ong ye kung,healthcare,singapore,unnecessary treatments
2026-07-31	Josephine Teo says social-media bans are not the goal, but platforms must meet child-safety rules	2eb74c24	josephine teo,social media,child safety,singapore
2026-07-31	Gym operator behind several Anytime Fitness and BFT outlets charged over late CPF payments	b3c3aaf0	watchtower holdings,anytime fitness,cpf,singapore
2026-07-31	Car bursts into flames on the TPE, snarling expressway traffic	a7a926bd	tpe,car fire,singapore,expressway
2026-07-31	Copycat 'E20' movement demands minister Nitin Gadkari quit over the ethanol-petrol mandate	b1052482	e20 janta party,nitin gadkari,ethanol,india,protest
2026-07-31	Modi pushes his ministers onto Instagram as Gen-Z protests reshape India's politics	363fa6d2	modi,instagram,gen z,india,protests
2026-07-31	India's economy sends mixed signals as a weak monsoon and trade shocks bite	52134f13	india,economy,monsoon,tariffs,growth
2026-07-31	India's $32 billion forex drive has yet to lift the rupee	fdaa8f86	india,rupee,forex,rbi,sanjay malhotra
2026-07-31	Bank of England holds rates at 3.75% as three policymakers push for a hike	2046cdfe	bank of england,interest rates,inflation,uk
2026-07-31	UK public services face a £24 billion squeeze this parliament, NIESR warns	71b8232e	niesr,public services,uk,burnham,inflation
2026-07-31	Only six of Burnham's cabinet would survive an election against Reform, poll finds	a23f6593	burnham,reform uk,more in common,poll
2026-07-31	Shell posts its best quarterly profit in four years as the Iran war lifts energy prices	4560f947	shell,earnings,oil,uk,iran war
2026-07-31	Russian strikes kill at least eight across Ukraine and reach Lviv, forcing Poland to scramble jets	c733416f	russia,ukraine,lviv,poland,strikes
2026-07-31	Israeli strikes kill at least four in Gaza, including a child, despite the ceasefire	dd8c149f	israel,gaza,khan younis,ceasefire
2026-07-31	Saudi Arabia proposes a naval coalition to guard Gulf shipping as oil prices ease	15f3cc7d	saudi arabia,naval coalition,shipping,iran,oil
2026-07-31	Trump's August 1 tariff deadline looms as the EU nears a deal and USMCA lapses	2005ebe4	trump,tariffs,eu,usmca,canada
2026-07-31	Judge doubts the US ban on Anthropic's AI, calling the 'supply-chain risk' case unproven	e748a009	anthropic,us government,ai ban,supply chain,court
2026-07-31	Apple beats on a 22% jump in iPhone sales but slides on weak guidance	3befffa6	apple,iphone,earnings,guidance
2026-07-31	Amazon's AWS grows 37%, its fastest since 2021, lifting the stock about 10%	58133311	amazon,aws,cloud,earnings,andy jassy
2026-07-31	Reddit beats on earnings but sinks on fears of falling Google search traffic	4846c136	reddit,earnings,google,search traffic
2026-07-31	Wall Street rebounds as the Dow jumps 614 points after the Fed-day selloff	f4c53844	dow,s&p 500,nasdaq,markets
2026-07-31	Coinbase falls after posting a third straight quarterly loss	ee706b79	coinbase,earnings,crypto,loss
2026-07-31	Oil slips about 2% as Saudi Arabia floats a coalition to protect shipping	2e0e4e01	oil,brent crude,saudi arabia,shipping
2026-07-31	Rivian rises after trimming its 2026 spending and narrowing losses	74c73601	rivian,ev,earnings,guidance
2026-07-31	Eala rallies from 5-1 down to dethrone Fernandez and reach the Washington quarters	5c37d1e2	alexandra eala,leylah fernandez,dc open,tennis
2026-07-31	Cruz Hewitt, 17, lands his first top-100 win to set a Washington clash with de Minaur	b5364002	cruz hewitt,marcos giron,de minaur,dc open
2026-07-31	Trent Rockets thrash Welsh Fire by nine wickets as Duckett hits 52 not out	373f975b	trent rockets,welsh fire,the hundred,ben duckett
2026-07-31	Horner's F1 return stays unresolved over the summer break as Cadillac denies links	4a41490d	christian horner,cadillac,red bull,f1
2026-07-31	Landmark satellite test confirms Einstein's 'frame-dragging' to one part in a thousand	584bda34	frame dragging,general relativity,lares-2,einstein
2026-07-31	NASA fuels its Roman Space Telescope for a late-August sky-mapping launch	a3a06cd6	nasa,roman space telescope,launch
2026-07-31	Euclid telescope uncovers 31 of the earliest quasars ever seen	e1ab928c	euclid,quasars,esa,universe
2026-07-31	Immune cells in the blood drive brain ageing, and blocking them restores memory in mice	ec5202d2	brain ageing,immune cells,memory,nature
2026-08-01	Ministers Shanmugam and Tan See Leng each awarded S$145,000 in legal costs from Bloomberg	c9b2d3e8	shanmugam,tan see leng,bloomberg,defamation,legal costs
2026-08-01	Police and IMDA investigate Massive Attack after 'Free Palestine' chant at Singapore concert	24e0da79	massive attack,imda,singapore police,palestinian flag
2026-08-01	Singapore scraps the 15-month wait-out barring private owners from buying resale HDB flats	57154cbd	chee hong tat,hdb,resale flats,cooling measure
2026-08-01	Every Singapore household to get an extra S$300 in CDC vouchers in January 2027	c9036792	jeffrey siow,cdc vouchers,cost of living,singapore
2026-08-01	MAS tightens policy for a second straight quarter, sees inflation elevated into 2027	163fca2c	mas,singapore dollar,inflation,monetary policy
2026-08-01	India doubles prison terms for exam-paper leaks after 'Cockroach party' protests	4809ac19	india,exam leaks,cockroach janta party,parliament
2026-08-01	India's Supreme Court orders the release of minors detained in the Cockroach protests	b4d1881e	india,supreme court,cockroach janta party,minors,police
2026-08-01	Rising US Treasury yields complicate the RBI's defence of a near-record-low rupee	a4863dcb	india,rbi,rupee,treasury yields
2026-08-01	India's Nifty 50 heads for a monthly gain as trade deals offset monsoon worries	fcedfc19	india,nifty 50,markets,trade deals,monsoon
2026-08-01	Chancellor John Healey to deliver his first Budget on October 28	e8b3a0c0	john healey,autumn budget,andy burnham,treasury
2026-08-01	Burnham to hand English metro mayors a share of income tax and business rates	5453a4da	andy burnham,metro mayors,income tax,devolution
2026-08-01	UK house prices edge up 0.1% in July, the first gain in three months	6b92389e	nationwide,house prices,uk,mortgages
2026-08-01	Burnham presses for welfare cuts as Labour MPs warn against 'punitive' reform	a5de7b49	andy burnham,welfare,labour,reform
2026-08-01	US strikes Iran as Tehran retaliates against Kuwait and Jordan	c5583736	united states,iran,irgc,kuwait,jordan
2026-08-01	Egypt is drawn into the Iran war as a drone hits a US-owned LNG tanker at Damietta	7961d206	egypt,damietta,lng tanker,iran
2026-08-01	Update: Saudi Arabia forms a 14-nation Maritime Defence Alliance to guard shipping lanes	3bdad5aa	saudi arabia,maritime alliance,red sea,hormuz,shipping
2026-08-01	Trump announces a phased Hamas disarmament deal, with Israeli withdrawal to follow	099c800e	trump,hamas,israel,gaza,disarmament
2026-08-01	At least 57 die as tens of thousands breach the Morocco-Ceuta border into Spain	4c6daed4	spain,ceuta,morocco,pedro sanchez,migrants
2026-08-01	Samsung and SK Hynix post record quarterly profits on AI memory demand	b875650c	samsung,sk hynix,memory,hbm,ai
2026-08-01	Microsoft jumps about 15% as Azure cloud growth beats estimates	22187303	microsoft,azure,cloud,earnings
2026-08-01	Meta's free cash flow collapses to $784 million as AI capex surges	28070684	meta,free cash flow,capex,ai
2026-08-01	Bloomberg: China's Moonshot runs its Kimi model on a 20,000-chip Nvidia cluster via Alibaba	85461e68	moonshot,kimi,alibaba,nvidia,china
2026-08-01	Wall Street closes July higher as the Dow logs a fourth straight winning month	bca43e8e	s&p 500,nasdaq,dow,markets
2026-08-01	Chevron beats on a war-driven oil rally while Exxon misses on refining	7f1cf093	chevron,exxon,oil,earnings,iran war
2026-08-01	Gold climbs toward $4,100 an ounce, set for its first monthly gain since February	67014717	gold,bullion,commodities,inflation
2026-08-01	NYSE parent ICE agrees to buy MarketAxess for about $6 billion	418cda47	intercontinental exchange,marketaxess,m&a,bonds
2026-08-01	Blackstone to buy a $25 billion HSBC Australia loan portfolio	7c3c14d3	blackstone,hsbc,australia,loans,m&a
2026-08-01	🎾 Nakashima upsets defending champion de Minaur to reach the Washington semifinals	ba71d9db	brandon nakashima,alex de minaur,dc open,washington
2026-08-01	🎾 Pegula beats Kalinskaya again to return to the Washington semifinals	7e87e3c7	jessica pegula,anna kalinskaya,dc open,washington
2026-08-01	🏏 Trent Rockets beat Manchester Super Giants by six wickets as Finn Allen hits 72*	a6866d17	trent rockets,manchester super giants,the hundred,finn allen
2026-08-01	🏏 Trent Rockets women win by 31 runs as Sophia Dunkley makes 57	bb5807d5	trent rockets,manchester super giants,the hundred,sophia dunkley
2026-08-01	🏎️ Verstappen's Red Bull exit clause is in play as he sits seventh at the summer break	72c98d97	max verstappen,red bull,laurent mekies,f1,summer break
2026-08-01	Chilean mummies yield the oldest smallpox genomes ever found in the Americas	59c53a12	smallpox,chilean mummies,ancient dna,camarones
2026-08-01	NASA opens a new Flight Dynamics Research Facility wind tunnel at Langley	f158faf1	nasa,langley,wind tunnel,flight dynamics research facility
2026-08-01	Nature examines the faint 'biophoton' glow that all living things emit	84114cf8	biophotons,cells,diagnostics,nature
2026-08-01	Astronomers capture the best image yet of Betelgeuse's hidden companion star	b9e2c958	betelgeuse,companion star,siwarha,very large telescope
2026-08-02	Government takes possession of Lee Kuan Yew’s 38 Oxley Road home	624fde12	singapore, lee kuan yew, 38 oxley road, sla, nhb, acquired
2026-08-02	Four new Cross Island Line MRT stations announced for Singapore’s west	f44a4f05	singapore, cross island line, mrt, taman jurong, jeffrey siow, announced
2026-08-02	Singapore tightens driver demerit-point limits after road deaths hit a 10-year high	8c8c9fc3	singapore, demerit points, road deaths, driving licence, tightened
2026-08-02	Singaporeans among 65 arrested in Vietnam over an etomidate-laced vape syndicate	9139991d	singapore, vietnam, etomidate, vape syndicate, arrested
2026-08-02	Beauty chain DNA Brands to refund up to S$1 million over high-pressure sales	3976d1cd	singapore, dna brands, cccs, refund, high-pressure sales
2026-08-02	India’s GST collections jump 15.4% to a record Rs 2.11 lakh crore in July	d87b6f37	india, gst, collections, record, july
2026-08-02	Modi launches South India’s first chip plant near Visakhapatnam	f34364bb	india, modi, semiconductor, osat, visakhapatnam, launched
2026-08-02	NIA court frames charges against ex-officers Waze and Sharma in Antilia bomb-scare case	53482283	india, nia, sachin waze, pradeep sharma, antilia, charges framed
2026-08-02	Amit Shah approves Rs 2,117 crore advance disaster-fund release for flood-hit states	cc8b0356	india, amit shah, sdrf, flood relief, states
2026-08-02	India’s first-quarter fiscal deficit widens to Rs 3.1 lakh crore, 18.2% of the annual target	2b0fd6d4	india, fiscal deficit, cga, q1 fy27, widened
2026-08-02	Update: US and Israel ready strikes on Iran’s power grid as Tehran vows to hit energy sites	b0d4f7f7	iran, us, israel, power grid, strikes, escalation
2026-08-02	Update: Israel rejects a Gaza pullout as the world reacts to the Hamas disarmament roadmap	baa2c222	israel, gaza, hamas, disarmament, board of peace, rejects
2026-08-02	Car bomb wounds at least 11 in Colombia’s Cúcuta days before a new president takes office	114bfd29	colombia, cucuta, car bomb, de la espriella, petro
2026-08-02	Human Rights Watch says Russia’s Africa Corps killed Malian civilians in a June air strike	cff5272d	mali, russia, africa corps, hrw, air strike, civilians
2026-08-02	Voice-AI startup Smallest.ai raises $13 million for ultra-fast conversational models	71f948bc	smallest.ai, voice ai, series a, funding
2026-08-02	Repeat founder Ryan Williams raises $10 million for AI agents in private credit	39a67a67	ellis ai, ryan williams, private credit, seed, funding
2026-08-02	US Treasury yields spike to an 18-month high even as Wall Street closes July with a gain	6af3c135	us, treasury yields, 10-year, wall street, july
2026-08-02	Equinix seeks at least $3 billion in bonds to fund AI data-centre expansion	7de2d4be	equinix, bonds, data centre, ai, expansion
2026-08-02	🎾 Eala routs Osaka to reach her first WTA 500 final, meeting Pegula in Washington	e3c93803	eala, osaka, pegula, dc open, washington, final
2026-08-02	🎾 The Canadian Open gets under way in Montreal and Toronto	0874676b	canadian open, national bank open, montreal, toronto, begins
2026-08-02	🏏 The Hundred: Welsh Fire beat Birmingham Phoenix; Southern Brave down London Spirit	b8ff7fa5	the hundred, welsh fire, birmingham phoenix, southern brave, london spirit
2026-08-02	🏎️ F1’s summer break rolls on with the Dutch GP next as silly season swirls	e44968ab	f1, summer break, dutch gp, zandvoort, verstappen, silly season
2026-08-03	Fire at a Clementi Avenue 4 HDB flat kills one resident and injures two firefighters	2d9e006b	clementi,hdb,fire,scdf,death
2026-08-03	Barisan Nasional sweeps the Johor state polls, a result Singapore commuters will watch	157267cd	johor,barisan-nasional,election,rts-link,causeway
2026-08-03	India draws over $40 billion in overseas capital since June, bolstering the RBI's rupee defence	7a57ed78	rbi,rupee,fcnr,capital-inflows,india
2026-08-03	Indian IPO hopefuls race to beat an August deadline for audited results	9cc414a5	india,ipo,primary-market,deadline,audit
2026-08-03	Update: Trump calls off a planned strike on Iran, citing the 'perimeters' of a deal	0565ae4f	trump,iran,strike,strait-of-hormuz,deal
2026-08-03	A sightseeing plane crashes over Peru's Nazca Lines, killing all 13 on board	a5827ebb	peru,nazca-lines,plane-crash,aerodiana,13-dead
2026-08-03	FIFA scraps a $20 billion private-investment plan after a UEFA boycott threat	fca7d725	fifa,infantino,uefa,investment,world-cup
2026-08-03	Israel jails 14 Givati soldiers over a mass walkout at the Sde Teiman base	98a893ee	israel,givati,sde-teiman,walkout,military
2026-08-03	Israeli strikes kill at least four in Gaza and hit a medical warehouse	9f0d6546	israel,gaza,strikes,hospital,hamas
2026-08-03	Judge lets Minnesota's first-in-US ban on AI 'nudify' apps take effect, denying xAI	488ad3ac	xai,minnesota,nudify,ban,court
2026-08-03	Synthetic-user startup Simile raises $200 million at a $2 billion valuation	5e98f9f4	simile,funding,series-b,ai,valuation
2026-08-03	Commonwealth Fusion Systems raises another $1 billion, lifting its total to $4 billion	af807359	commonwealth-fusion,funding,sparc,fusion,reactor
2026-08-03	DoorDash builds its own drone-delivery business after winning an FAA certification	cfe43aeb	doordash,drone,faa,delivery,doordash-air
2026-08-03	OPEC+ agrees a September output hike, completing the rollback of its voluntary cuts	5b304fd7	opec,oil,output,september,voluntary-cuts
2026-08-03	'AI is no longer a catch-all trade' as investors punish heavy spenders this earnings season	fa30ecf4	ai,stocks,earnings,capex,markets
2026-08-03	Big Tech adds close to $1.5 trillion in market value in a single week	73f9b7ff	big-tech,market-value,nasdaq,cloud,alphabet
2026-08-03	Bloomberg agrees to buy Canoe Intelligence in a private-markets data push	2c54a43a	bloomberg,canoe-intelligence,acquisition,private-markets,data
2026-08-03	🎾 Pegula beats Eala 6-4, 6-3 to win the Washington title	0b222895	pegula,eala,washington,wta,final
2026-08-03	🎾 Teenager Rafael Jodar reaches his first ATP 500 final in Washington	945aeee2	jodar,tabilo,washington,atp,final
2026-08-03	🏏 Trent Rockets women edge Sunrisers Leeds by five runs in The Hundred	80d0ec86	the-hundred,trent-rockets,sunrisers-leeds,cricket,women
2026-08-03	🏎️ F1 resumes at Zandvoort's farewell Dutch GP as McLaren's title fight heats up	1b880ee8	f1,dutch-gp,zandvoort,mclaren,norris-piastri
2026-08-03	Everyone alive may carry DNA from a 'ghost lineage' of human ancestors	768bbe9a	ghost-lineage,ancient-dna,human-genome,evolution,science
2026-08-03	Astronomers detect a 'true sugar' molecule in interstellar space for the first time	4d4fe4e2	erythrulose,interstellar,sugar,astrochemistry,origin-of-life
2026-08-04	Ex-policeman Kelvin Chelvam loses appeal in the fatal abuse of maid Piang Ngaih Don	9e9a449f	singapore,kelvin chelvam,piang ngaih don,appeal,maid abuse
2026-08-04	About 1.5 million Singaporeans to receive up to S$850 in GST Voucher cash this month	f376e035	singapore,gst voucher,gstv-cash,medisave,payout
2026-08-04	Man jailed 21 years and given 16 strokes for the prolonged abuse of his teenage niece	f8ea3a66	singapore,court,jail,sexual abuse,sentence
2026-08-04	Woman jailed two weeks over a knife-and-bite fight at a Geylang massage parlour	d76c81f1	singapore,geylang,assault,jail,poha
2026-08-04	India coverage is unavailable in today's edition	e3cdb7aa	
2026-08-04	UK coverage is unavailable in today's edition	b61e7b4f	
2026-08-04	Update: Trump says US-Iran talks will begin Monday after calling off a 'massive' strike	403cd733	trump,iran,talks,strait of hormuz,baghaei
2026-08-04	Ukrainian drones strike Russia's Engels bomber base and Saratov refinery; at least eight killed	94985a54	ukraine,russia,engels,saratov,drones
2026-08-04	Update: Israeli strikes kill about 19 in Gaza, the deadliest day in weeks, despite Trump's plan	ad732678	israel,gaza,strikes,hamas,disarmament
2026-08-04	AI-deployment startup June emerges from stealth with a $20 million pre-seed	6e9845b8	june,ai deployment,time ventures,funding,pre-seed
2026-08-04	South Korean AI-chip designer DeepX's valuation surges to about $2.2 billion	8c8ed483	deepx,ai chip,south korea,valuation,series d
2026-08-04	Alibaba releases a new Qwen model it says rivals leading US AI labs	20806a66	alibaba,qwen,ai model,china,benchmarks
2026-08-04	Citadel Securities sees a $500 billion chip-financing debt binge by 2028	edc8e5f3	citadel securities,chip financing,debt,ai data centres,leverage
2026-08-04	Wall Street rallies as oil slides on Iran talks and Amazon tops $3 trillion	2b1774b2	wall street,nasdaq,amazon,oil,iran
2026-08-04	Palantir's revenue jumps 93% and it lifts its full-year guidance again	a36cade6	palantir,earnings,revenue,guidance,us commercial
2026-08-04	Snap shares jump about 12% on a second-quarter beat and upbeat forecast	aa197b7f	snap,earnings,revenue,guidance,stock
2026-08-04	Curium to buy radiopharma rival Lantheus in a deal worth up to $8 billion	45f02334	curium,lantheus,acquisition,radiopharma,deal
2026-08-04	US copper imports hit a record as traders front-run a possible Trump tariff	15cd8e0c	copper,imports,tariff,commodities,inventories
2026-08-04	Welsh Fire end Southern Brave's unbeaten run in The Hundred	bd3dee35	the hundred,welsh fire,southern brave,women,heather graham
2026-08-04	Welsh Fire chase down Southern Brave to complete a Cardiff double	35992cad	the hundred,welsh fire,southern brave,men,cardiff
2026-08-04	Astronomers report the first sign of an atmosphere on a rocky habitable-zone planet	3aeb8b7b	lhs 1140 b,exoplanet,atmosphere,habitable zone,helium
2026-08-04	NASA fuels the Nancy Grace Roman Space Telescope for a late-August launch	bb596cfa	nasa,roman space telescope,launch,falcon heavy,hydrazine
2026-08-04	NASA's Psyche probe returns data and a time-lapse from its Mars flyby	263bab1e	nasa,psyche,mars flyby,phobos,deimos
2026-08-04	A total solar eclipse will cross Iceland and northern Spain on 12 August	0563f0d5	solar eclipse,iceland,spain,totality,esa
2026-08-05	Government to develop the Gillman Barracks and Maju Forest sites, though designs are not finalised	c5dfa3c7	gillman barracks, maju forest, alvin tan, housing, parliament, develop
2026-08-05	GovTech's retrenchment of 93 officers draws scrutiny in Parliament	b5be8b10	govtech, retrenchment, parliament, layoffs, scrutiny
2026-08-05	Arrest warrant issued for lawyer Lim Tean after he fails to surrender for a jail term	7ea02d9a	lim tean, arrest warrant, state courts, jail, absconds
2026-08-05	Approved fosterers may keep up to six cats in HDB flats under a new two-year pilot	f647ee3b	cat fosterer, hdb, nparks, pilot, cats
2026-08-05	BJP loses the Bankipur by-election in Bihar to Prashant Kishor's Jan Suraaj	e97ad7ff	bjp, bankipur, bihar, prashant kishor, jan suraaj, by-election
2026-08-05	Government to sell up to 6.5% of LIC as the rupee recovers from a record low	21d9f9c9	lic, stake sale, rupee, divestment, government
2026-08-05	Modi government pushes tax relief for electronics makers and foreign funds	119cb83b	modi, income-tax, electronics, foreign funds, tax cuts
2026-08-05	RBI widely expected to hold its key rate at 5.25% at Wednesday's review	534a2f57	rbi, repo rate, monetary policy, malhotra, hold
2026-08-05	Labour overtakes Reform in a poll for the first time in over a year	41c4d3cc	labour, reform, poll, burnham, farage, lead
2026-08-05	Reform UK says it is enlisting tech firms to monitor the south coast for Channel crossings	a515d79a	reform uk, channel crossings, surveillance, zia yusuf, south coast
2026-08-05	Half of England is in drought after the driest July in nearly 190 years	9a17e5bf	england, drought, environment agency, rainfall, hosepipe
2026-08-05	Bank of England holds its key rate at 3.75% in a hawkish 6-3 vote	f06a5b65	bank of england, bank rate, mpc, hold, inflation
2026-08-05	Italy suspends Schengen free movement with Spain over the Ceuta migrant surge	edb23bb4	italy, spain, schengen, ceuta, migrants, suspends
2026-08-05	Japan and the US confirm their first joint yen intervention since 2011	253fdb76	japan, us, yen, intervention, katayama, bessent
2026-08-05	Cuba suffers its sixth nationwide blackout of 2026 as storms disrupt recovery	ed8e1263	cuba, blackout, grid, power, collapse
2026-08-05	Ferry fire off Indonesia's Madura island kills at least five, with dozens missing	acb6ab9e	indonesia, ferry, madura, fire, mutiara sentosa
2026-08-05	DR Congo's Ebola epidemic becomes the second-largest outbreak on record	7cffef39	dr congo, ebola, ituri, outbreak, epidemic
2026-08-05	Anthropic signs a $10 billion, six-year cloud-compute deal with startup Volta	81854155	anthropic, volta, cloud, compute, deal
2026-08-05	Bending Spoons to buy Airtable for $1.28 billion in an all-cash deal	9854aa8d	bending spoons, airtable, acquisition, deal
2026-08-05	Apple asks a judge to bar OpenAI from using alleged stolen trade secrets	3131f140	apple, openai, trade secrets, lawsuit, injunction
2026-08-05	Spotify tops 300 million paying subscribers for the first time	aa298e19	spotify, subscribers, streaming, milestone
2026-08-05	Texas orders a halt to new data centers pending grid audits	f85035df	texas, data centers, abbott, ercot, audit
2026-08-05	Wall Street hits records as the Dow closes above 54,000 for the first time	7983c3ad	dow, s&p 500, nasdaq, wall street, record
2026-08-05	AMD's data-center revenue doubles, but its shares slide on lofty expectations	ed3c57f7	amd, earnings, data center, revenue, shares
2026-08-05	SpaceX revenue jumps 92% to $7.81 billion in its first earnings report	f05ec1a0	spacex, earnings, revenue, backlog, ipo
2026-08-05	McDonald's sales growth cools as US same-store sales slow to 0.8%	cb3df44b	mcdonald's, earnings, same-store sales, revenue, us
2026-08-05	🏎️ Verstappen's future stays unresolved as F1's summer break rolls on	1e6d22a4	f1, verstappen, red bull, dutch gp, contract
2026-08-05	🏏 Rashid Khan takes a five-wicket haul in the Hundred	c925ef91	rashid khan, the hundred, five-wicket, cricket
2026-08-05	🏏 London Spirit are beaten by five wickets in the Hundred women's competition	5ac3280c	london spirit, the hundred, women, cricket, defeat
2026-08-05	An experimental HIV vaccine triggers broadly neutralizing antibodies in primates	16f7d5fb	hiv, vaccine, antibodies, primates, nature
2026-08-05	Euclid assembles a census of the earliest known quasars from the cosmic dawn	1080d85a	euclid, quasars, esa, cosmic dawn, telescope

2026-08-06	Worker, 23, killed by falling formwork at Jurong Port construction site	26ee6363	jurong port,formwork,mom,hpc builders,dies
2026-08-06	Nine people charged in Singapore over the sexual exploitation of two minors	bc42042e	cid,minors,exploitation,trafficking,nine charged
2026-08-06	Two charged over a spate of at least 10 loanshark harassment cases island-wide	43f8d102	loanshark,harassment,moneylenders act,singapore,charged
2026-08-06	Singaporean motorcyclist, 56, dies after a collision on a Johor expressway	5ae4ebee	singaporean,motorcyclist,johor,expressway,dies
2026-08-06	India coverage is unavailable in today's edition	e3cdb7aa	
2026-08-06	Update: Burnham bars rapists and child-sex offenders from early-release scheme	a4ea6d18	andy burnham,early release,sentencing act,rapists,excluded
2026-08-06	Update: Essex and Suffolk Water declares its first hosepipe ban since 1997 as drought spreads	9567c9f9	essex and suffolk water,hosepipe ban,drought,environment agency,south east
2026-08-06	FTSE 100 hits a record high near 10,980 on mining strength and Iran-deal optimism	5b4304f9	ftse 100,record high,miners,iran,uk stocks
2026-08-06	Britain's services firms cut jobs for a 22nd straight month as the growth push stalls	f86f3f90	uk services,pmi,jobs,burnham,downturn
2026-08-06	Russian missile-and-drone barrage on the Kyiv region kills 17 and wounds 44	a17519c7	russia,kyiv,zelenskyy,patriot,drones
2026-08-06	Update: US, Iran and Oman edge toward an interim deal to reopen the Strait of Hormuz	fcff143c	iran,oman,us,strait of hormuz,deal
2026-08-06	Israel-Lebanon talks in Rome stall over Hezbollah disarmament in a seventh round	0b0ee9a9	israel,lebanon,hezbollah,rome talks,disarmament
2026-08-06	Gaza Board of Peace says there will be no Israeli withdrawal before Hamas disarms	478b12a5	gaza,board of peace,hamas,israel,disarm
2026-08-06	Jeff Dean and top Google researchers quit to launch AI-for-science startup Discovery Loop	1f385953	jeff dean,discovery loop,google,khosla,oriol vinyals
2026-08-06	Meta launches Muse Code, an AI coding agent that undercuts Anthropic and OpenAI on price	9a0f6236	meta,muse code,muse spark,alexandr wang,coding agent
2026-08-06	US drafts a ban on Chinese data-center components to protect AI infrastructure	7fac9894	fcc,optical transceivers,innolight,china,data centers
2026-08-06	White House summons OpenAI, Anthropic, Google and Nvidia on an AI safety-testing framework	7500bad2	white house,openai,anthropic,nvidia,frontier models
2026-08-06	Disney beats on fiscal Q3 as streaming profit more than doubles to $712 million	b3e06b31	disney,streaming,toy story 5,earnings,revenue
2026-08-06	Shopify jumps about 26% as second-quarter revenue climbs 34% to $3.58 billion	698baf14	shopify,revenue,gmv,ai orders,stock
2026-08-06	Caterpillar tops $20 billion in quarterly revenue for the first time and lifts its outlook	23aede96	caterpillar,revenue,data centers,backlog,guidance
2026-08-06	Uber falls about 5% on soft guidance despite record free cash flow	a08e9cfd	uber,gross bookings,free cash flow,guidance,earnings
2026-08-06	Alcaraz withdraws from the Cincinnati Open, casting doubt on his US Open defence	fee3b648	carlos alcaraz,cincinnati open,wrist injury,us open,withdraws
2026-08-06	Tirante stuns seventh seed Fritz as seeds tumble at the Montreal Masters	bc6d9b9f	thiago tirante,taylor fritz,montreal,national bank open,upset
2026-08-06	Buttler becomes T20 cricket's all-time leading run-scorer in The Hundred	64e32e18	jos buttler,kieron pollard,the hundred,manchester super giants,record
2026-08-06	Trent Rockets Women go top of The Hundred with a fourth straight win	b9ad3d71	trent rockets,birmingham phoenix,the hundred women,sophia dunkley,top
2026-08-06	Ocon's Haas seat under threat as F2 champion Fornaroli emerges as a 2027 favourite	88daf19f	esteban ocon,haas,leonardo fornaroli,f1,2027
2026-08-06	NASA's Big Bang power swap extends Voyager 2's interstellar science mission	eb0cc24b	voyager 2,nasa jpl,interstellar,power,instruments
2026-08-06	A spent SpaceX Falcon 9 upper stage slams into the Moon near Einstein crater	5a787711	falcon 9,moon,einstein crater,impact,spacex
2026-08-06	Curiosity finds its largest-ever field of polygonal honeycomb fractures on Mars	06003d87	curiosity,mars,gale crater,honeycomb fractures,water
2026-08-06	A negative time quantum result clears peer review as photons appear to leave before entering	e089bd27	negative time,photons,university of toronto,quantum,physical review letters2026-08-07	Air-travel class for officials set by seniority and flight length, says Chan Chun Sing	0455840d	chan chun sing,public service,official travel,singapore
2026-08-07	MOM to bring migrant-worker clinics within 2km under a revamped primary-care plan	0453c556	mom,migrant workers,primary care plan,singapore
2026-08-07	NTUC's Ng Chee Meng casts PMEs as the new working class in the AI era	bf5dc303	ng chee meng,ntuc,pmes,ai
2026-08-07	Man jailed three years seven months for telling his lover his wife had died and stealing S$930,000	fdc1dc49	kong jun yi jonathan,fraud,singapore court
2026-08-07	Singapore-made AI science-fiction film to premiere on National Day amid AI-slop criticism	30d943cf	ai film,national day,singapore
2026-08-07	RBI holds the repo rate at 5.25% for a fourth straight meeting and lifts its FY27 growth forecast	df162837	rbi,sanjay malhotra,repo rate,monetary policy
2026-08-07	Bombay High Court overturns Tarun Tejpal's acquittal and jails him for 10 years	5363ab01	bombay high court,tarun tejpal,rape case
2026-08-07	Assam flood death toll rises to 95 as Nadda warns recovery will take time	93c1d05c	assam floods,jp nadda,death toll
2026-08-07	PM Modi's foreign visits since 2021 cost at least Rs 557 crore, MEA tells Parliament	1b69465b	narendra modi,mea,foreign visits,parliament
2026-08-07	Rahul Gandhi blames Amit Shah for violence against student protesters	14ed975f	rahul gandhi,amit shah,student protests
2026-08-07	Burnham government fuels bank-tax speculation while scotching stamp-duty reform reports	d20db3c5	andy burnham,bank tax,budget,uk
2026-08-07	UK construction downturn eases as the activity index climbs to a four-month high	8b09d0ec	construction pmi,uk economy,housebuilding
2026-08-07	Colombia deploys about 11,000 troops as far-right Espriella is inaugurated in Cali	a4cc3f98	colombia,abelardo de la espriella,gustavo petro,inauguration
2026-08-07	Iraq's Kataib Hezbollah defies a September 30 disarmament deadline	92ec9b13	iraq,kataib hezbollah,disarmament
2026-08-07	Ousted ex-PM Sheikh Hasina vows to return to Bangladesh in December despite a death sentence	56f0e736	sheikh hasina,bangladesh,awami league
2026-08-07	US refunds about $100 billion in tariffs after the Supreme Court struck them down	d3f23881	united states,tariffs,supreme court,trump
2026-08-07	Germany investigates an explosive device attached to a drone at Leipzig airport	58c8fff0	germany,leipzig airport,drone,explosive
2026-08-07	Anthropic builds an in-house team to design custom AI chips for Claude	d3e72515	anthropic,ai chips,claude
2026-08-07	Unitree prices a $904 million Shanghai IPO at about a $9 billion valuation	666a1c84	unitree,ipo,star market,humanoid robots
2026-08-07	OpenAI removes text-chat limits for free ChatGPT users	fab0cdbd	openai,chatgpt,free tier
2026-08-07	Demis Hassabis steps down as DeepMind CEO to become chair and Alphabet chief scientist	29f09447	demis hassabis,google deepmind,kavukcuoglu,alphabet
2026-08-07	Wall Street pulls back from records as the Dow falls 464 points	0baf8983	dow jones,sp 500,wall street
2026-08-07	Eli Lilly tops estimates and lifts full-year guidance on a GLP-1 surge	2d2fc766	eli lilly,mounjaro,glp-1,earnings
2026-08-07	Airbnb jumps about 9% after a second-quarter beat and raised outlook	688c34ff	airbnb,earnings,q2
2026-08-07	AppLovin sinks about 19% on a rare revenue miss and soft guidance	b1adffed	applovin,earnings,revenue miss
2026-08-07	US jobless claims hold below 200,000 for a third straight week	58ea9d0a	jobless claims,us labor market
2026-08-07	🎾 Griekspoor stuns top seed Zverev as Medvedev also tumbles out in Montreal	7db3c328	tallon griekspoor,alexander zverev,daniil medvedev,montreal
2026-08-07	🎾 Sabalenka and Swiatek cruise into the Toronto third round as Andreescu exits	51d351db	aryna sabalenka,iga swiatek,bianca andreescu,toronto
2026-08-07	🏏 Trent Rockets beat Birmingham Phoenix by seven wickets in The Hundred	3256a85a	trent rockets,birmingham phoenix,the hundred
2026-08-07	🏎️ Alonso sets a post-break deadline to decide on a 2027 Formula 1 season	ddacbaff	fernando alonso,aston martin,formula 1,2027
2026-08-07	🏎️ Antonelli carries a surprise championship lead into F1's summer break	5d3525ae	kimi antonelli,lewis hamilton,lando norris,formula 1
2026-08-07	Hawaii's Inouye telescope captures the Sun's surface in unprecedented detail	9e460d58	inouye solar telescope,sun,kelvin-helmholtz,nature
2026-08-07	CRISPR gene editing produces the first hypoallergenic dogs	daaa6acd	crispr,hypoallergenic dogs,beagles
2026-08-07	FDA approves the first mRNA flu vaccine for adults 50 and older	bcc1d81a	fda,moderna,mrna flu vaccine,mflusiva
2026-08-07	Experts share how to photograph the 12 August total solar eclipse with a phone	324a488f	total solar eclipse,spain,iceland,photography
2026-08-07	RWE reaches a $1.2 billion settlement to abandon US offshore wind projects	a3c743f8	rwe,offshore wind,trump administration,settlement
2026-08-08	Man, 27, charged with insulting Islam after being deported from Malaysia	14261129	religious harmony act,insulting religion,singapore court
2026-08-08	Boy, 13, needs seven stitches after an alleged assault by a classmate	552d95a9	classmate assault,school,singapore
2026-08-08	Singapore marks its 61st National Day this weekend under a 'Go Beyond' theme	e97acee3	national day,lawrence wong,singapore
2026-08-08	Man, 68, jailed 11 years and six months for abusing his step-granddaughter	e5574892	sexual abuse,singapore court,jail
2026-08-08	Parliament clears a bill raising the Supreme Court's sanctioned strength to 38 judges	2ac5f154	supreme court,judges bill,parliament,india
2026-08-08	Delhi court extends custody of 13 NEET-UG paper-leak accused as CBI files chargesheet	ded7d99e	neet-ug,paper leak,cbi
2026-08-08	Centre tells the Supreme Court a 'creamy layer' for SC/STs is Parliament's call	8e65fda7	creamy layer,supreme court,reservation
2026-08-08	India adds heatwaves and lightning to its notified natural-disaster list	444d179e	heatwave,lightning,ndrf,natural calamity
2026-08-08	UK house prices flat in July as the market cools for the summer	296eead3	house prices,halifax,uk economy
2026-08-08	Chancellor John Healey sets the autumn Budget for 28 October	2d6b1078	autumn budget,john healey,uk
2026-08-08	Burnham declines to rule out tax rises to fund social care	91245329	andy burnham,tax rises,social care,uk
2026-08-08	UK retail sales keep falling but at a slower pace, CBI survey shows	7fe4688e	retail sales,cbi,uk economy
2026-08-08	At least seven killed as a 14-year-old opens fire at a school near Bangkok	389370ef	thailand,school shooting,nonthaburi
2026-08-08	A fresh wave of US tariffs on about 60 economies takes effect	6e637d5e	us tariffs,trump,trade
2026-08-08	US Senate opens debate on a Russia sanctions bill as Ukraine strikes refineries	43073627	us senate,russia sanctions,ukraine
2026-08-08	UN warns of atrocity risk in the besieged Sudanese city of el-Obeid	94c79f16	sudan,el-obeid,rsf,united nations
2026-08-08	Apple struggles to keep MacBook Air in stock amid a memory squeeze	d6c4a593	apple,macbook air,memory shortage
2026-08-08	EU rules requiring AI systems to identify themselves take effect	c9d02497	eu ai act,chatbots,deepfakes
2026-08-08	Fireworks AI raises about $1.5 billion to help firms specialise AI models	3e1ca80a	fireworks ai,funding,ai infrastructure
2026-08-08	The Friend AI pendant relaunches with a new voice and a higher price	29d0dab5	friend,ai wearable,the verge
2026-08-08	US payrolls unexpectedly fall 23,000 in July as hiring stalls	bbf62fa2	july jobs report,nonfarm payrolls,us labor market
2026-08-08	Wall Street rallies to records as a weak jobs report lifts rate-cut hopes	f6f900a4	sp 500,wall street,records
2026-08-08	The Trade Desk sinks about 22% on a rare revenue miss	15feac08	the trade desk,earnings,revenue miss
2026-08-08	Take-Two rises about 6% after its quarterly results	e525acc6	take-two,earnings
2026-08-08	🎾 Fernandez ousts Andreeva as Sabalenka and Rybakina reach the Toronto last 16	1f3db1dd	leylah fernandez,aryna sabalenka,toronto,wta
2026-08-08	🎾 Fils and Lehecka reach the Montreal last 16 as seeds keep tumbling	0edb0edc	arthur fils,jiri lehecka,montreal,atp
2026-08-08	🏏 Sunrisers Leeds women thrash Birmingham Phoenix by nine wickets	0d5bee71	sunrisers leeds,birmingham phoenix,the hundred,litchfield
2026-08-08	🏎️ Verstappen picks out Antonelli as the standout of F1's first half	fdbc8dec	max verstappen,kimi antonelli,formula 1
2026-08-08	Physicists steer heat like a beam of light through a crystal at room temperature	c2912813	ucla,phonon,nature physics,boron arsenide
2026-08-08	The brain's memory centre swaps out its immune cells around age 50	28e8cc8a	hippocampus,immune cells,alzheimers
2026-08-08	Flatworm immune cells self-destruct to kill invaders, then vanish	a2c6367e	flatworm,immune cells,stanford
2026-08-08	NASA readies its Roman telescope, a machine built to find 100,000 planets	298fb340	nasa,roman space telescope,exoplanets
2026-08-09	PM Wong pledges a major review of how Singapore supports families	947b36f5	lawrence wong,national day message,family support,singapore
2026-08-09	Opposition figure Lim Tean arrested in Johor Bahru after skipping his jail term	674678bd	lim tean,johor bahru,peoples voice,arrest,singapore
2026-08-09	Two Singaporeans charged with conspiring to help Lim Tean flee to Malaysia	5d388530	lim tean,conspiracy,charged,singapore court
2026-08-09	Man, 22, charged over the death of a petrol-station attendant hit by a car door	1fcfef0a	petrol station,death,charged,changi,singapore
2026-08-09	Lok Sabha approves tax breaks for foreign investors in government debt	7d87bad7	lok sabha,foreign investors,government debt,tax,india
2026-08-09	Lok Sabha passes a bill letting merchants charge fees on digital payments	c49a47d2	lok sabha,merchants,digital payments,upi,india
2026-08-09	Government raises about $3.3 billion selling a 6.5% stake in LIC	4703af89	lic,stake sale,disinvestment,government,india
2026-08-09	UK coverage is unavailable in today's edition	b61e7b4f	
2026-08-09	Saudi Arabia, Turkey and Pakistan sign a mutual-defence pact in Mecca	c3ea743c	saudi arabia,turkey,pakistan,defence pact,mecca
2026-08-09	A Houthi strike on Saudi Arabia's Najran wounds 11 amid warnings of wider attacks	71a67e2e	houthi,najran,saudi arabia,iran,attack
2026-08-09	Update: Iran and Oman agree Strait of Hormuz shipping coordinates	df6cb4d4	iran,oman,strait of hormuz,ceasefire,trump
2026-08-09	Ukrainian drone strikes ignite two major Russian oil refineries	3e53e114	ukraine,russia,syzran refinery,ilsky refinery,drone strikes
2026-08-09	Cloudflare launches Kitesurf, a cloud browser built for AI agents	e043c086	cloudflare,kitesurf,ai agents,browser
2026-08-09	Researchers publish the first fully AI-designed viruses in Science	4cb42560	stanford,arc institute,evo,ai-designed viruses,bacteriophage
2026-08-09	Airbnb says AI now writes about 60% of its code	5d711923	airbnb,ai,code,search
2026-08-09	Naive raises $28.5 million to automate setting up and running a company	8d0c1beb	naive,series a,nexus venture partners,startup
2026-08-09	Rippling launches an AI Spend Console to track per-employee AI costs	e8d2bad4	rippling,ai spend console,enterprise ai
2026-08-09	Oil jumps as Iran's Strait of Hormuz draft plan revives supply fears	53ebafb0	oil,brent,strait of hormuz,iran,markets
2026-08-09	Atlassian soars about 30% on a cloud reacceleration and strong fiscal Q4	1b48e8b7	atlassian,earnings,cloud,stock
2026-08-09	Datadog drops about 16% as its forward guidance disappoints	2bb1c134	datadog,guidance,earnings,stock
2026-08-09	Gold hovers near a record around $4,350 as weak jobs data fuels rate-cut bets	f7e727f4	gold,record,jobs data,rate cuts,markets
2026-08-09	Update: Bets on a September Fed rate hike collapse after the July jobs miss	f7d44339	federal reserve,rate hike,july payrolls,treasury yields
2026-08-09	Swiatek fights back past Kostyuk to reach the Toronto quarter-finals	6f0a634c	iga swiatek,marta kostyuk,toronto,national bank open
2026-08-09	Sabalenka downs Alexandrova to join Swiatek in the Toronto last eight	9cd6c3df	aryna sabalenka,ekaterina alexandrova,toronto,national bank open
2026-08-09	Santner's fifty fires Trent Rockets to a sixth straight Hundred win	7d474e3a	trent rockets,mi london,the hundred,mitchell santner
2026-08-09	Manchester Super Giants beat Southern Brave to end Brave's campaign	c3251bfa	manchester super giants,southern brave,the hundred,tim seifert
2026-08-09	Verstappen's Red Bull exit clause goes live as he enters the break sixth	960a3938	max verstappen,red bull,exit clause,kimi antonelli,formula 1
2026-08-09	Physicists generate quantum entanglement directly from sunlight	547d519c	quantum entanglement,sunlight,university of ottawa,photons
2026-08-09	A Cretaceous Brazilian fossil reveals surprising diversity in early snakes	b0472297	tametara mirim,snake fossil,brazil,cretaceous
2026-08-09	NASA readies a jet and 80-plus balloons to probe the corona during the Aug 12 eclipse	9d30edc0	nasa,total solar eclipse,corona,wb-57
2026-08-11	Hong Kong mother and son jailed in Singapore over violent clash at Changi Airport	55d9f954	Changi Airport,Singapore court,Hong Kong mother and son
2026-08-11	Netanyahu publicly rejects Trump's 15-point Gaza peace plan	c4482946	Netanyahu,Trump,Gaza,Hamas
2026-08-11	Update: Ukrainian drone strike on Tatarstan refinery kills 13 in deadliest attack in two years	f980989f	Ukraine,Russia,Nizhnekamsk,Taneco refinery
2026-08-11	Iran replaces national security chief as Strait of Hormuz talks stall	fcc69f6b	Iran,Mohsen Rezaei,Strait of Hormuz,UAE
2026-08-11	Update: Houthis strike Saudi Aramco's Jazan refinery as Gulf conflict widens	05af1c15	Houthis,Saudi Aramco,Jazan refinery
2026-08-11	Microsoft plans a big production boost for its in-house AI chips	3590b4c4	Microsoft,TSMC,Maia 300,AI chips
2026-08-11	TSMC's July sales jump 45% as AI-chip demand defies market jitters	ac19f7e1	TSMC,AI chips,July sales
2026-08-11	Wall Street slips from record highs as oil rises on Hormuz uncertainty	042180a8	S&P 500,Dow,Nasdaq,oil,CPI
2026-08-11	Teledyne agrees to buy Varex Imaging; shares surge 48%	ac73c9a1	Teledyne,Varex Imaging,acquisition
2026-08-11	Archer Aviation to acquire three Boeing subsidiaries as Boeing takes a stake	a8412160	Archer Aviation,Boeing,acquisition
2026-08-11	Apple falls after Jefferies downgrades the stock to underperform	a0415409	Apple,Jefferies,downgrade
2026-08-11	🎾 Toronto quarter-finals set as Gauff, Osaka, Rybakina and Swiatek advance	d151809b	WTA Toronto,Gauff,Osaka,Swiatek,Rybakina
2026-08-11	🎾 Shelton beats Fonseca and Mensik advances as Montreal nears its final	497a78cc	ATP Montreal,Ben Shelton,Jakub Mensik
2026-08-11	🏏 Southern Brave end Trent Rockets' winning run in The Hundred	61f23fb5	The Hundred,Southern Brave,Trent Rockets,Tristan Stubbs
2026-08-11	🏏 Trent Rockets women edge Southern Brave by three wickets	9e9047fe	The Hundred,Trent Rockets women,Southern Brave women,Nat Sciver-Brunt
2026-08-11	🏎️ Ocon's Haas seat comes under threat in the 2027 driver market	9d960119	Esteban Ocon,Haas,Oliver Bearman,2027 seat
2026-08-11	Total solar eclipse to sweep Iceland and Spain on August 12 - Europe's first since 1999	4f833ed8	total solar eclipse,Iceland,Spain,NASA
2026-08-12	AI-generated zombie film of Singapore's National Day sparks debate over AI in cinema	9559c08d	singapore,national day,ai film,bersama majulah,joel boh
2026-08-12	Full Singapore desk coverage limited in today's edition	c91de889	
2026-08-12	Monsoon floods kill more than 100 across India as Assam and Kashmir reel	b98c623c	india,monsoon floods,assam,kerala,jammu and kashmir
2026-08-12	Full India desk coverage limited in today's edition	d9af072a	
2026-08-12	PM Burnham fast-tracks prison plan after uproar over police-killer release	5f19e268	andy burnham,uk prisons,andrew harper,early release
2026-08-12	Burnham launches cost-of-living tour as prisons row tests his honeymoon	eca1d93d	andy burnham,cost of living,uk,labour
2026-08-12	Burnham pledges relentless crackdown on Channel small-boat crossings	37fca855	andy burnham,illegal migration,national crime agency,small boats
2026-08-12	Colombia earthquake toll passes 200 as rescuers race through coffee region	7be7a4b4	colombia,earthquake,cali,pereira,coffee region
2026-08-12	Trump demands reparations from Iran as Strait of Hormuz talks stall	8f89fadf	trump,iran,strait of hormuz,reparations,oil
2026-08-12	Russian strikes kill 12 in Ukraine as Zelensky warns of North Korean missiles	bba14fe3	russia,ukraine,zelensky,north korean missiles,zaporizhzhia
2026-08-12	Netanyahu hedges on Gaza roadmap as Hamas demands guarantees	79ce54f5	netanyahu,hamas,gaza,roadmap,disarmament
2026-08-12	Anthropic to watermark text generated by its AI models	8d59769c	anthropic,watermark,ai text,eu ai act
2026-08-12	OpenAI completes $7 billion employee share sale at $852 billion valuation	d6196c75	openai,share sale,valuation,ipo
2026-08-12	Jeff Dean exits Google and Hassabis moves to chairman in AI shake-up	d7c998d0	google,jeff dean,demis hassabis,deepmind,alphabet
2026-08-12	Intel lifts capital spending to $20 billion as AI chip demand surges	f8755c7c	intel,capital spending,ai chips,capex
2026-08-12	Wall Street falls a second day as oil climbs on Iran uncertainty	b3b73b63	s&p 500,nasdaq,dow,oil,markets
2026-08-12	Oil holds four-day gain as Iran ties Hormuz reopening to conditions	65af3dd6	oil,brent,wti,strait of hormuz,iran
2026-08-12	July inflation report to test rate-hike bets and record stocks	bc2ba946	cpi,inflation,federal reserve,rate hike
2026-08-12	Plug Power jumps 13% and First Solar climbs on upgrade among Tuesday movers	203b7b87	plug power,first solar,cardinal health,movers
2026-08-12	Seifert's seven sixes fire Manchester Super Giants past Sunrisers Leeds	36890962	the hundred,manchester super giants,sunrisers leeds,tim seifert
2026-08-12	Sunrisers Leeds women beat Manchester to reach the Eliminator	27f0f8ab	the hundred,sunrisers leeds women,manchester super giants women,jess jonassen
2026-08-12	Swiatek routs Shnaider as she and Svitolina reach Toronto semi-finals	029cd7eb	wta toronto,iga swiatek,elina svitolina,diana shnaider
2026-08-12	Shelton and Mensik reach Montreal semi-finals	9f9758e7	atp montreal,ben shelton,jakub mensik
2026-08-12	Verstappen more open to staying as F1 tweaks 2027 engine rules	2c8cc940	max verstappen,red bull,2027 engine rules,dutch grand prix,isack hadjar
2026-08-12	NASA fuels the Roman Space Telescope for a late-August launch	1cd3557a	nasa,roman space telescope,dark energy,exoplanets
2026-08-12	Update: Total solar eclipse sweeps Greenland, Iceland and Spain today	db305b36	total solar eclipse,spain,iceland,greenland
2026-08-12	Sharpest-ever images of the Sun reveal swirling plasma instabilities	9b310edd	inouye solar telescope,sun,kelvin-helmholtz,photosphere
2026-08-13	Court of Three Judges hears Law Society bid to strike Pritam Singh off the rolls	c92d133f	pritam singh,law society,court of three judges,strike off
2026-08-13	Lim Tean arrested on return to Singapore after failing to start jail term	22641ba4	lim tean,commercial affairs department,jail
2026-08-13	Doctor and friend each jailed a year for taking drugs at Sentosa villa party	6f8d45f8	sentosa,sofitel,drugs,rayson lee
2026-08-13	Man, 26, charged over S$140,000 National Day robbery at Paya Lebar Quarter	80834ac2	paya lebar quarter,robbery,national day
2026-08-13	Lok Sabha passes bill renaming Kerala as 'Keralam' amid Opposition uproar	62ea9fd0	lok sabha,kerala,keralam,name change bill
2026-08-13	Amit Shah offers Parliament debate on student-protest crackdown; Rahul Gandhi refuses	c4ddc5b2	amit shah,rahul gandhi,student protest,parliament
2026-08-13	Parliamentary panel indicts ex-judge Yashwant Varma in cash-at-home case	905610e0	yashwant varma,lok sabha,cash at home,judge
2026-08-13	India's July retail inflation quickens to 4.45%, a 19-month high	f382efcb	india cpi,retail inflation,rbi,july
2026-08-13	Tharoor's Vande Mataram post draws BJP attack amid national-song row	8d3d4677	shashi tharoor,vande mataram,bjp,national song
2026-08-13	Internal UK Treasury forecasts warn of growth downgrade if Hormuz disruption persists	47e054ac	uk treasury,gdp,strait of hormuz,burnham
2026-08-13	UK second-quarter growth data looms with little cheer as autumn tax rises near	c2d61b6b	uk gdp,ons,budget,tax rises
2026-08-13	UK desk coverage limited in today's edition	b7a9d628	
2026-08-13	Syrian court sentences Bashar al-Assad to death in absentia for war crimes	fcadd29c	bashar al-assad,syria,death sentence,war crimes
2026-08-13	Turkey's parliament passes conditional pardon for thousands of PKK fighters	b48a90a9	turkey,pkk,pardon,parliament
2026-08-13	US Marine veteran Robert Gilman freed by Russia after four years detained	454f8489	robert gilman,russia,marine,trump
2026-08-13	Overloaded ferry capsizes on Zimbabwe's Lake Kariba, killing at least 44	3f4a7af9	zimbabwe,lake kariba,ferry,capsize
2026-08-13	Thailand suspends new gun licences after school shooting kills nine	0e4b5d15	thailand,gun licences,school shooting,anutin
2026-08-13	AI coding startup Cognition in talks to raise at $40 billion valuation	ba958448	cognition,devin,funding,valuation
2026-08-13	Sony and TSMC sign $6.4 billion image-sensor joint venture in Japan	9119e0fb	sony,tsmc,joint venture,image sensor
2026-08-13	Intel raises $20 billion in upsized stock offering to fund foundry buildout	5117ce7e	intel,stock offering,foundry
2026-08-13	Nvidia lines up more than $500 billion from six Wall Street firms for AI buildout	c67e1be7	nvidia,wall street,ai buildout,jensen huang
2026-08-13	OpenAI expands cyber-defence program and releases gated GPT-5.6-Cyber	785ff5a2	openai,gpt-5.6-cyber,daybreak,cybersecurity
2026-08-13	Update: US July inflation cools to 3.4%, easing September rate-hike bets	0a61f61c	us cpi,inflation,federal reserve,rate hike
2026-08-13	Wall Street closes higher after tame inflation data, led by the Nasdaq	20123861	s&p 500,nasdaq,dow,stocks
2026-08-13	CoreWeave doubles quarterly revenue to $2.58 billion and lifts guidance	c258e823	coreweave,ai cloud,earnings,backlog
2026-08-13	Super Micro guides first-quarter sales far above Wall Street estimates	f1b39f2c	super micro,ai server,guidance
2026-08-13	Gold rallies above $4,400 an ounce to a roughly 10-week high	b6b2da83	gold,record,inflation,markets
2026-08-13	🏏 Afghanistan seal 3-0 ODI series lead over Ireland as Atal hits 143	9ed717d9	afghanistan,ireland,odi,sediqullah atal
2026-08-13	🏏 London Spirit edge Welsh Fire by six runs in a low-scoring Hundred thriller	ef36849d	london spirit,welsh fire,the hundred,david willey
2026-08-13	🏏 Ellyse Perry's unbeaten 62 lifts Birmingham Phoenix past MI London	ceab2cf4	birmingham phoenix,mi london,the hundred,ellyse perry
2026-08-13	🏎️ F1 breaks for summer with Antonelli leading before the Dutch GP	d4b16ae1	formula 1,kimi antonelli,dutch grand prix,summer break
2026-08-13	🎾 Shelton beats Mensik as three Americans reach the Montreal semi-finals	cf32882f	ben shelton,jakub mensik,atp montreal,learner tien
2026-08-13	HIV vaccine strategy coaxes rare immune cells into making key antibodies	5e99953a	hiv vaccine,broadly neutralizing antibodies,b cells
2026-08-13	Study finds free-living cellular life on Earth may have arisen twice	e6581bfd	origin of life,bacteria,archaea,enzymes
2026-08-13	Adaptive deep brain stimulation improves walking in Parkinson's disease	0005f06a	deep brain stimulation,parkinsons,gait,nature medicine
2026-08-14	Singapore upgrades 2026 growth forecast to 4.5-5.5% after Q2 GDP jumps 5.9%	897a292e	singapore,mti,gdp,growth forecast
2026-08-14	2.4 million Singaporeans to receive S$400-S$600 cost-of-living payment from Sept 9	e9765968	singapore,cost of living payment,budget 2026
2026-08-14	Xinmin Secondary School evacuated after bomb threat; no device found	f4685213	xinmin secondary,bomb threat,hougang
2026-08-14	Eleven arrested over unlicensed moneylending syndicate tied to 25,500 scam reports	284947cf	singapore police,moneylending syndicate,scam
2026-08-14	Ex-NEC sales manager jailed four years for cheating firms of S$726,000	9b36e68d	nec asia pacific,seno kunihide,cheating,jail
2026-08-14	RBI turns upbeat as Iran-war shock fades, citing record vehicle sales and strong credit	f6fe5b15	rbi,india,inflation,credit growth
2026-08-14	India desk coverage limited in today's edition	54e2e9c8	
2026-08-14	'Exceptionally serious' drought hits UK farmers as heatwave persists	01e7eaf8	uk drought,england,heatwave,farmers
2026-08-14	Thames Water warned nationalisation could cost £140bn as rescue deal stalls	6afea4d9	thames water,nationalisation,burnham,ofwat
2026-08-14	UK economy grew 0.4% in the second quarter, beating forecasts	4ffb0196	uk gdp,ons,q2,growth
2026-08-14	UK hiring held steady in July after a four-year downturn	cd764a04	uk labour market,payrolls,wages
2026-08-14	Venezuela and Israel restore consular ties after 17-year rupture	97eb27fe	venezuela,israel,consular ties
2026-08-14	Pentagon review finds US strikes killed 153 civilians in Yemen in 2025	199245da	pentagon,yemen,houthis,civilian casualties
2026-08-14	Russia bars Yabloko, its only anti-war party, from September elections	b4d5624f	russia,yabloko,state duma,elections
2026-08-14	Yemeni forces repel Houthi assault near Taiz as fighting intensifies	58eef1db	yemen,taiz,houthis,escalation
2026-08-14	Google unveils Pixel 11 lineup with Tensor G6 and deeper Gemini AI	8a96f4ac	google,pixel 11,tensor g6,gemini
2026-08-14	AI app-builder Lovable doubles valuation to $13.3bn in $400m raise	fb1ce785	lovable,funding,valuation,menlo ventures
2026-08-14	AI code-testing startup Blacksmith's valuation jumps nearly tenfold to $550m	82ef11a3	blacksmith,peak xv,ai coding,funding
2026-08-14	Vantage Data Centers explores IPO at about $100bn valuation	d95493dd	vantage data centers,ipo,silver lake,openai
2026-08-14	Crypto hardware maker Trezor says shipping-partner breach exposed thousands	7e4325dd	trezor,data breach,crypto wallet
2026-08-14	S&P 500 tops 7,800 for the first time after soft producer-price data	7d8976a9	s&p 500,record,nasdaq,stocks
2026-08-14	US wholesale prices were flat in July as inflation pressures eased	8fdf7321	ppi,inflation,federal reserve,wholesale prices
2026-08-14	Cisco slides about 8% despite an earnings beat and strong AI-order guidance	d1be63a4	cisco,earnings,ai orders,guidance
2026-08-14	Oil falls as OPEC and the IEA cut their 2026 demand forecasts	7ea312a1	oil,opec,iea,brent
2026-08-14	Shelton and Nakashima set all-American Montreal final; Rybakina meets Swiatek in Toronto	79424867	ben shelton,brandon nakashima,national bank open,rybakina
2026-08-14	Sinner and Alcaraz both withdraw from the Cincinnati Open before the US Open	d1e19409	jannik sinner,carlos alcaraz,cincinnati open,us open
2026-08-14	Trent Rockets top both Hundred tables and go straight to the Lord's finals	3b81ff20	trent rockets,the hundred,lords,finals
2026-08-14	F1 silly season heats up over the break with Cadillac's 2027 seats in play	0260710c	formula 1,cadillac,george russell,driver market
2026-08-14	How fast the climate warms, not just how much, may decide if the AMOC collapses	fd3bb382	amoc,climate,utrecht,van westen
2026-08-14	JWST spots a 'black hole star' at cosmic dawn, hinting at a new class of object	54d2acb1	jwst,black hole star,little red dots,naidu
2026-08-14	Physicists use light to glimpse electrons frozen in a 'Wigner crystal'	8ba9b78d	wigner crystal,polaron,basel,quantum
2026-08-14	Severe COVID can reawaken dormant viruses, study links it to long COVID	5239274c	covid,latent viruses,long covid,anellovirus
2026-08-15	Woman, 49, arrested over alleged 'Fun Coffee' Ponzi scheme; one victim lost about S$400,000	e41ccdf3	singapore police,fun coffee,ponzi scheme,scam
2026-08-15	Singaporean reported missing in Vietnam arrested over alleged etomidate vape syndicate	f458c814	singapore,etomidate vape,syndicate,arrest
2026-08-15	Singaporean man, 58, who fled Singapore by boat in 2002 jailed over 14 months	e35c1c1e	singapore,absconded,jail,illegal entry
2026-08-15	Man, 27, jailed 19 weeks for pushing and kicking his 65-year-old mother	6f2ef3ec	singapore,assault,mother,jail
2026-08-15	Airbus finds hydraulic faults on Air India A320 after jet dropped about 300 feet mid-flight	6d052493	airbus,air india,a320,hydraulic fault
2026-08-15	Tata Steel sells ISL football club Jamshedpur FC to Churchill Brothers for $1	f71472a5	tata steel,jamshedpur fc,churchill brothers,isl
2026-08-15	'My own country called me a national security threat,' says India's 'Cockroach' movement founder	72f39438	cockroach movement,abhijeet dipke,modi,protests
2026-08-15	Goldman and Nomura say AI is more likely to reshape India's jobs than destroy them	5fc665e1	goldman sachs,nomura,ai,india jobs
2026-08-15	Rupee stability could help India draw more foreign investment, analysts say	7c98e586	rupee,india,foreign investment
2026-08-15	Nigel Farage wins Clacton by-election, beating novelty candidate Count Binface	db3bdffd	nigel farage,clacton,by-election,count binface,reform uk
2026-08-15	UK petrol and diesel prices jump more than 20% since the Iran war as living costs bite	71b57987	uk,petrol,diesel,cost of living,iran war
2026-08-15	Burnham shifts Britain's centre of power north toward Manchester	2adc28e0	andy burnham,manchester,devolution,uk
2026-08-15	UAE accuses Iran of drone attacks on two ADNOC tankers in the Strait of Hormuz	f386aaef	uae,iran,adnoc,strait of hormuz,tankers
2026-08-15	Japan protests as Putin visits the disputed Kuril Islands	4110d853	japan,russia,putin,kuril islands
2026-08-15	US accuses dozens of countries of helping China evade Trump's tariffs	76b55638	united states,china,tariffs,trump
2026-08-15	Wildfires force thousands to flee as blazes spread across Europe	dd1097d7	europe,wildfires,evacuations
2026-08-15	IBM partners with OpenAI to bring GPT-5.6 and Codex to enterprise clients	bc26ff8a	ibm,openai,gpt-5.6,enterprise
2026-08-15	Databricks raises $5 billion at a $190 billion valuation	dd856e02	databricks,funding,valuation,coatue
2026-08-15	OpenAI-backed Thrive Holdings raises $2 billion to fold AI into traditional businesses	4f598501	thrive holdings,openai,softbank,funding
2026-08-15	Anthropic in talks to buy AI-efficiency startup Decart for about $6 billion	d109441b	anthropic,decart,acquisition
2026-08-15	US retail sales fell 0.6% in July, the biggest drop since May 2025	8b66a662	us retail sales,consumer spending
2026-08-15	US consumer sentiment slid to 51 in August, its first decline in three months	cd55504b	consumer sentiment,university of michigan,inflation
2026-08-15	Applied Materials' upbeat forecast draws a tepid reaction as shares slip	6c41f7ee	applied materials,earnings,semiconductors
2026-08-15	Goldman Sachs's newest cash cow: financing the AI infrastructure boom	c041dd77	goldman sachs,ai infrastructure,financing
2026-08-15	Shelton defends his National Bank Open title in an all-American Montreal final	54fd2547	ben shelton,brandon nakashima,national bank open,montreal
2026-08-15	Swiatek beats Rybakina in Toronto for her first title of 2026	c602588e	iga swiatek,elena rybakina,national bank open,toronto
2026-08-15	The Hundred reaches Finals Day with Trent Rockets awaiting their Lord's opponent	d163f65a	the hundred,trent rockets,lords,eliminator
2026-08-15	Cadillac sack Graeme Lowdon and name Marcin Budkowski team principal	b6456782	cadillac,graeme lowdon,marcin budkowski,formula 1
2026-08-15	Physicists report the strongest evidence yet for a 'glueball' made purely of gluons	40b9c5c0	glueball,gluons,besiii,x2370
2026-08-15	Engineered gut probiotics sense high blood sugar and treat diabetes in mice and monkeys	fb2b4258	probiotics,diabetes,glucose,synthetic biology
2026-08-15	Scientists explain how metformin works: it turns the gut into a 'sugar sink'	1bbde006	metformin,diabetes,gut,glucose
2026-08-15	Total solar eclipse sweeps across Iceland and Spain, the first over Spain since 1905	3f77cd34	total solar eclipse,spain,iceland
2026-08-16	Workers' Party proposes an NTU-anchored R&amp;D 'growth zone' in economy debate	d69ef8a8	workers-party,ntu,parliament,jamus-lim,economy,proposes
2026-08-16	Singapore firm and three people charged over faking origin of goods sent to US	49eaff5b	singapore-customs,false-declaration,us-tariffs,goods-origin,charged
2026-08-16	Chinese national jailed three years eight months for a Singapore housebreaking spree	50436dc3	huang-xiaozong,housebreaking,jail,singapore,sentenced
2026-08-16	Maid jailed after grabbing 94-year-old employer's cane, causing a fall and head injury	8e903e1b	sulastri-wulandari,maid,elderly,causing-hurt,jailed
2026-08-16	Football chiefs back anti-scalping drive as Singapore-Thailand tickets resold for S$1,500	1788ab9d	asean-championship,singapore-thailand,ticket-scalping,gavin-lee,irfan-fandi
2026-08-16	Modi's 80th Independence Day speech pledges AI skilling for 10 million youth	203a9522	modi,independence-day,red-fort,ai-skilling,viksit-bharat
2026-08-16	Flash floods and a landslide kill four in Arunachal Pradesh; five soldiers missing	132c0ec2	arunachal-pradesh,flash-flood,dibang-valley,army,landslide
2026-08-16	India name Harmanpreet-led Women's Asia Cup squad; Jemimah Rodrigues ruled out injured	0b5a66a6	womens-asia-cup,harmanpreet-kaur,jemimah-rodrigues,pratika-rawal,bcci
2026-08-16	NHS England waiting list climbs to 7.4 million, its worst level since March	d86382fb	nhs-england,waiting-list,18-week-target,health,budget
2026-08-16	UK heatwave hits 34.7C as hosepipe bans reach millions of households	ffc5c954	uk-heatwave,hosepipe-ban,thames-water,temperature-record,weather
2026-08-16	RMT strike disrupts East Midlands Railway services on Saturday	ffde8271	rmt,east-midlands-railway,strike,st-pancras,rail
2026-08-16	Magnitude 7.7 earthquake off Indonesia's Flores coast kills at least 47	817a2827	indonesia,earthquake,flores,tsunami,ende
2026-08-16	Update: Israeli strikes kill 11 in south Lebanon as UAE reports third Hormuz tanker hit	3fed07ab	israel,lebanon,hezbollah,hormuz,iran
2026-08-16	US carrier fleet stretched by Iran war as USS George Washington heads to the Mideast	ea99948c	us-navy,aircraft-carrier,iran-war,pacific,uss-george-washington
2026-08-16	Taliban mark five years in power amid what the UN calls a women's-rights crisis	38d8ad25	taliban,afghanistan,womens-rights,kabul,anniversary
2026-08-16	France's top court strikes down law banning under-15s from social media	22606df8	france,constitutional-council,social-media-ban,macron,under-15
2026-08-16	Uber and Pony.ai to deploy more than 2,000 robotaxis across Europe	de68f4ef	uber,pony-ai,robotaxi,europe,partnership
2026-08-16	SanDisk's bullish outlook lifts Asian memory-chip stocks for a fifth day	45082ae3	sandisk,kioxia,sk-hynix,memory-chips,stocks
2026-08-16	Apple trains its own China-only AI model with Alibaba in a first for a foreign firm	842ffa92	apple,alibaba,china,ai-model,apple-intelligence
2026-08-16	OpenAI and Anthropic cut model prices as cheaper Chinese rivals gain ground	52e73d57	openai,anthropic,price-cut,deepseek,china
2026-08-16	Berkshire Hathaway makes Alphabet a top-three holding with a roughly $17 billion bet	cd7bebf3	berkshire-hathaway,alphabet,greg-abel,13f,stake
2026-08-16	Goldman Sachs to buy ETF provider Neos for up to $2.25 billion	2cf488e6	goldman-sachs,neos,etf,acquisition,asset-management
2026-08-16	Maersk beats profit forecasts and lifts 2026 guidance as shares jump about 7%	502b7327	maersk,shipping,earnings,guidance,hormuz
2026-08-16	Oil climbs as US threatens an indefinite blockade of Iran's ports	313072c7	oil,brent,wti,iran,blockade
2026-08-16	Wall Street eases from record as the small-cap Russell 2000 hits a fresh high	63aad040	sp-500,russell-2000,dow,wall-street,stocks
2026-08-16	🏏 Manchester Super Giants reach The Hundred men's final, beating Sunrisers Leeds by 20 runs	80efcd14	the-hundred,manchester-super-giants,sunrisers-leeds,eliminator,cricket
2026-08-16	🏏 Sunrisers Leeds edge Southern Brave to reach The Hundred women's final	73c1a7f3	the-hundred,sunrisers-leeds,southern-brave,womens-eliminator,cricket
2026-08-16	🎾 Tirante stuns an ailing Djokovic in the Cincinnati second round	cbd8556d	tirante,djokovic,cincinnati,tennis,upset
2026-08-16	🏎️ F1 draws up 2027 calendar contingency plans amid Middle East conflict	1cad47bd	f1,2027-calendar,domenicali,middle-east,contingency
2026-08-16	🏎️ Verstappen-to-a-rival talk for 2027 threatens to upend the driver market	8d8db923	verstappen,piastri,red-bull,mclaren,silly-season
2026-08-16	Rattlesnakes' own anti-venom proteins protect mice and point to human snakebite therapy	bd6d57ec	rattlesnake,antivenom,snakebite,university-of-maryland,mice
2026-08-16	NASA's Perseverance rover watches Earth vanish behind the Martian moon Phobos	fb6f3abe	nasa,perseverance,phobos,mars,earth
2026-08-16	Estrogen-only hormone therapy is tied to lower dementia risk in a large study	98601e93	estrogen,hormone-therapy,dementia,alzheimers,stanford

2026-08-17	Climate activists rally at Hong Lim Park over plans to clear Maju Forest	e6925096	sg-climate-rally,hong-lim-park,maju-forest,gillman-barracks,hdb
2026-08-17	Elderly wanton noodle seller, 73, shoved to the ground for patting a toddler	b7a1d06d	hawker,roxy-square,east-coast-road,assault,police
2026-08-17	NUS professor says a self-experiment cut his biological age to about 32	7bacb935	dean-ho,nus-medicine,delta-study,longevity,fasting
2026-08-17	Doctor and acquaintance each jailed a year for taking Ecstasy at a Sentosa villa party	4099964d	rayson-lee,tan-li-ming,mdma,sentosa,jail
2026-08-17	Singapore lose ASEAN Championship semi-final first leg 3-1 to Thailand at Jalan Besar	61fb549e	singapore,thailand,asean-championship,jalan-besar,ilhan-fandi
2026-08-17	NTA orders re-exam of three UGC-NET papers after admitting substantive errors	1128d505	nta,ugc-net,re-exam,education,errors
2026-08-17	Himachal Pradesh monsoon death toll climbs to 183 with losses above Rs 972 crore	cec5d51b	himachal-pradesh,monsoon,death-toll,landslide,damage
2026-08-17	India's retail inflation rises to 4.45% in July, a 19-month high	a58a824a	india,cpi,retail-inflation,rbi,food-inflation
2026-08-17	Impeachment inquiry finds unexplained cash at ex-judge Yashwant Varma's residence	4a8b7429	yashwant-varma,impeachment,lok-sabha,judiciary,cash
2026-08-17	Ofwat provisionally clears £3.4bn of extra spending, letting five water firms raise bills	1aeebb03	ofwat,water-bills,thames-water,southern-water,regulator
2026-08-17	Record university acceptances on A-level results day as top grades rise again	c0ee5804	a-levels,ucas,results-day,universities,grades
2026-08-17	NHS consultants in England call a fresh strike on Aug 24-25 over a 6% pay award	9f9ae3d9	nhs,bma,consultants,strike,pay
2026-08-17	Reform and Conservative councils press asylum-hotel legal challenges after Epping ruling	0bca3c3d	asylum-hotels,reform-uk,councils,yvette-cooper,epping
2026-08-17	Ukraine launches one of its largest drone assaults of the war on Russia	6734d3dd	ukraine,russia,drones,moscow,rostov
2026-08-17	Zambia's disputed election: Hichilema leads as observers cite intimidation	071fcfb3	zambia,hichilema,mundubile,election,observers
2026-08-17	Kushner meets Gaza mediators in Cairo to salvage a 15-point road map	5db620fe	kushner,gaza,hamas,netanyahu,cairo
2026-08-17	South Korea fires warning shots after North Korean troops cross the border	5186580d	south-korea,north-korea,dmz,warning-shots,ulchi
2026-08-17	Anthropic's quarterly revenue tops $11.5 billion, up more than 14-fold, ahead of an IPO	206175f0	anthropic,revenue,ipo,claude,ai
2026-08-17	Josh Kushner's Thrive Capital discloses a $215 million Amazon stake	ed559e1f	thrive-capital,josh-kushner,amazon,stake,filing
2026-08-17	OpenAI previews 'Ultrafast' mode running GPT-5.6 up to 14 times faster on Cerebras	d18405ff	openai,ultrafast,gpt-5-6,cerebras,inference
2026-08-17	AI coding startup Cognition reportedly in talks to raise at a $40 billion valuation	cece6f20	cognition,devin,valuation,funding,ai-coding
2026-08-17	General Catalyst leads a $1.1 billion round into two-month-old River AI	b2df1499	river-ai,babuschkin,general-catalyst,funding,xai
2026-08-17	Nvidia discloses a $21 billion SpaceX stake, now its second-largest holding	391b9f56	nvidia,spacex,13f,stake,xai
2026-08-17	Tapestry beats on earnings but shares slide about 15% on a soft 2027 outlook	0a51c797	tapestry,coach,earnings,guidance,stock
2026-08-17	Gold heads for a weekly loss as an inflation-driven rally unwinds	88ffc400	gold,bullion,inflation,commodities,markets
2026-08-17	PayPal rallies as Stripe and Advent advance a $53 billion takeover approach	123a8033	paypal,stripe,advent,takeover,m-and-a
2026-08-17	🏏 Trent Rockets win the men's Hundred final, defending 158 at Lord's	3524a4d0	the-hundred,trent-rockets,manchester-super-giants,final,cricket
2026-08-17	🏏 Trent Rockets women complete the double with a maiden Hundred title	dde5017e	the-hundred,trent-rockets,sunrisers-leeds,womens-final,cricket
2026-08-17	🎾 Zverev battles back to reach the Cincinnati third round	7393512b	zverev,de-minaur,cincinnati,tennis,atp
2026-08-17	🎾 Pegula and Noskova reach the Cincinnati third round	35e3ad86	pegula,noskova,boulter,cincinnati,wta
2026-08-17	🏎️ F1 returns to a farewell Dutch GP at Zandvoort, Verstappen's last home race	3580f761	f1,dutch-gp,zandvoort,verstappen,sprint
2026-08-17	Triple therapy clears HIV in newborn monkeys treated within three days	58c7450e	hiv,leronlimab,macaques,ohsu,nature-microbiology
2026-08-17	Physicists find a proton's identity may be carried by a Y-shaped 'gluon junction'	e2005614	proton,baryon-junction,gluon,rhic,brookhaven
2026-08-17	JWST suggests Neptune's inner moons are wreckage of a shattered moon system	b53dd58f	neptune,jwst,moons,triton,caltech
2026-08-17	Original collagen found preserved in a 66-million-year-old dinosaur bone	9e107010	collagen,edmontosaurus,dinosaur,liverpool,fossil
2026-08-18	Singaporean 'religious influencer' jailed 27 years and 10 months, plus 24 strokes, for abusing two boys	7508ceb1	religious influencer,singapore court,sexual abuse,brothers,sentenced
2026-08-18	Indonesian woman jailed eight and a half years for a S$1.9 million cheating spree that began with Taylor Swift tickets	68f0c93e	indonesian woman,cheating,taylor swift tickets,singapore court,jailed
2026-08-18	Ex-policeman loses appeal and gets a longer jail term over the fatal abuse of maid Piang Ngaih Don	5ca7235a	ex-policeman,piang ngaih don,maid abuse,appeal,jail
2026-08-18	Eleven people aged 18 to 77 arrested in Singapore over an unlicensed moneylending syndicate	6e9ee12b	eleven arrested,moneylending syndicate,singapore police,loan shark
2026-08-18	NUS makes a generative-AI module compulsory for freshmen and gives all students ChatGPT Edu access	a5c0a703	nus,chatgpt edu,generative ai,compulsory module
2026-08-18	China accused of blocking Indian patrols near Taksing in Arunachal Pradesh as Congress demands answers	e27ac4c2	china,taksing,arunachal pradesh,congress,kharge
2026-08-18	Modi's BJP overhauls its national leadership and names Piyush Goyal party treasurer ahead of state polls	d090a873	modi,bjp,piyush goyal,state polls,leadership
2026-08-18	Indian short-tenor bond yields climb after the RBI moves to close a dollar-deposit window early	407faff1	india,bond yields,rbi,dollar window,rupee
2026-08-18	India begins its first caste census since independence, a count with high political stakes	0b2d1057	india,caste census,survey,politics
2026-08-18	UK PM Andy Burnham exchanged messages with an impostor posing as Trump's chief of staff	7e6f1549	andy burnham,susie wiles,impostor,white house,uk
2026-08-18	Britain deploys about 100 troops to fight Welsh wildfires as Burnham unveils a farming support package	cd97c5e1	burnham,wales wildfires,troops,farming incentive
2026-08-18	Debate over Cambridge professor Jason Arday's death intensifies days after he was found dead	ccff5980	jason arday,cambridge,death,plagiarism,uk
2026-08-18	JPMorgan's Jamie Dimon reportedly warns the UK chancellor against raising bank taxes	aecdbdaa	jamie dimon,john healey,bank tax,uk budget,jpmorgan
2026-08-18	Trump scales back US military exercises with South Korea, citing Seoul's stance on Iran	d1693aec	trump,south korea,military exercises,iran,kim jong un
2026-08-18	Russia's top court upholds a ban on the anti-war Yabloko party and jails its deputy leader for 11 years	06c3d721	russia,yabloko,election ban,opposition,jailed
2026-08-18	Update: Kushner presses Netanyahu for over four hours to advance Trump's Gaza plan	e310213c	kushner,netanyahu,gaza,hamas,ceasefire
2026-08-18	Zimbabwe's Lake Kariba ferry disaster kills at least 92, including 18 children	ecf77f1a	zimbabwe,lake kariba,ferry disaster,capsize,children
2026-08-18	Nvidia backs up to $105 billion in financing for an OpenAI data center in Ohio	5e32ba55	nvidia,openai,sb energy,ohio,data center
2026-08-18	Stripe strikes a deal to buy AI model gateway OpenRouter for more than $7 billion	347474b3	stripe,openrouter,ai gateway,acquisition
2026-08-18	AI video startup Higgsfield raises $400 million at a $5.4 billion valuation, quadrupling in months	578c4ac1	higgsfield,dst global,ai video,series b,valuation
2026-08-18	Uber invests in Zipline, aiming for one million drone deliveries a day by the end of 2029	1820303f	uber,zipline,drone delivery,uber eats
2026-08-18	US stocks slip and oil jumps as the US-Iran truce window lapses without a deal	f69dac65	us stocks,dow,brent crude,iran,markets
2026-08-18	The dollar slides to a three-month low as traders trim bets on a September Fed hike	98daf4fe	us dollar,federal reserve,rate hike,dollar index
2026-08-18	S&P 500 second-quarter earnings jump 31%, the strongest outside a recession recovery	797e1cdd	s&p 500,earnings,q2,big tech,wall street
2026-08-18	Nvidia shares reach about $225, a three-month high, lifting its 2026 gain past 20%	7544d514	nvidia,stock,ai,chipmaker,markets
2026-08-18	🏎️ Antonelli leads Hamilton by 50 points as F1 heads to a farewell Zandvoort sprint weekend	7148f85a	f1,antonelli,hamilton,dutch grand prix,zandvoort
2026-08-18	🎾 Qualifier Jaime Faria stuns Ben Shelton in the Cincinnati second round	fbf97bf3	jaime faria,ben shelton,cincinnati open,upset,atp
2026-08-18	🎾 Iga Swiatek opens her Cincinnati title defense with a 6-3, 6-0 rout of Emiliana Arango	c43ecb65	iga swiatek,cincinnati open,arango,wta
2026-08-18	🏏 Jadeja joins a rare 4,000-run, 350-wicket club as India build a lead over Sri Lanka in Galle	e893f5ff	ravindra jadeja,india,sri lanka,galle test,double
2026-08-18	🏏 Babar Azam is a doubt for Pakistan's first Test against England at Headingley	91badd7f	babar azam,pakistan,england,headingley,injury
2026-08-18	A study of one million people links rare FNIP1 gene variants to a 60% lower cardiometabolic risk	cf0005ef	fnip1,gene,cardiometabolic,metabolism,study
2026-08-18	NASA's TESS spots its first 'microlensing' planet, some 40,000 light-years away	b252cbb3	nasa,tess,microlensing,exoplanet,gaia
2026-08-18	Scientists identify the single scent a naked mole-rat queen uses to keep rivals from breeding	b8ad1ef5	naked mole-rat,queen,isopropyl myristate,reproduction,biology
2026-08-18	The world's largest solar telescope captures the sharpest images yet of the Sun's surface	597050dd	inouye solar telescope,sun,plasma,kelvin-helmholtz,images
2026-08-20	Rahul Gandhi accuses Centre of police brutality against NEET protesters; Rijiju hits back	62cb1633	rahul gandhi,kiren rijiju,neet protests,delhi police
2026-08-20	Jharkhand competitive-exam protests called off after Soren government cancels JSSC CGL exam	1a4c045f	hemant soren,jssc cgl,jharkhand,pgt recruitment
2026-08-20	Bombay High Court cancels bail for Goa Birch nightclub owners in fire that killed 25	e6405bb6	bombay high court,birch nightclub,luthra brothers,goa
2026-08-20	US envoy Sergio Gor says Washington may re-evaluate its travel advisory for Kashmir	2b0b2772	sergio gor,omar abdullah,kashmir,travel advisory
2026-08-20	Chennai MRTS to merge with Metro Rail after 15 years, changing fares and services	74c98b40	chennai mrts,chennai metro rail,tamil nadu
2026-08-20	US sanctions ICC president and a senior prosecutor in escalating campaign against the court	a75f001c	international criminal court,tomoko akane,abdoulaye seye,trump administration
2026-08-20	Israeli airstrikes hit a Syrian air base hours after a Turkish delegation's visit	a7adba6f	israel,turkey,syria,abu duhur air base,netanyahu
2026-08-20	Trump pauses threatened 50% tariffs on Canada as a trade deal remains unfinished	6976dd3e	donald trump,mark carney,canada,usmca
2026-08-20	Congo's Ebola outbreak reaches 5,000 cases as the response falls behind	21f08a30	democratic republic of congo,ebola,ituri province,bundibugyo virus
2026-08-20	Central African Republic gold mine collapse kills more than 100 people	cf1c7147	central african republic,zamboye,cameroon,artisanal mining
2026-08-20	IDFC First Bank raises $500 million in its maiden overseas bond issue from GIFT City	fcc31105	idfc first bank,gift city,bond issue
2026-08-20	India set to see up to $1.5 trillion in family wealth change hands over the next decade	53ee838a	julius baer,ey,family wealth
2026-08-20	Escorts Kubota to invest Rs 2,000 crore in a new tractor and equipment plant in UP	b6fa9b73	escorts kubota,yeida,uttar pradesh
2026-08-20	Gold slips on MCX to nearly Rs 1.54 lakh per 10 grams as US Treasury yields ease	33c1f93b	mcx,gold,treasury yields
2026-08-20	SEBI impounds Rs 3.67 crore and bars two entities over Sensex expiry-day manipulation	a39c0d77	sebi,copthall mauritius investment,sensex
2026-08-20	Telescope clocks the fastest star yet seen orbiting the Milky Way's black hole	417190a3	european southern observatory,very large telescope,sagittarius a,nature
2026-08-20	China recovers a rocket's first stage on land for the first time	6ea92a1e	landspace,zhuque-3,xinhua,reusable rocket
2026-08-20	NASA orbiter captures the sharpest images of a crater left by a crashed rocket on the Moon	56350d69	nasa,lunar reconnaissance orbiter,spacex falcon,moon
2026-08-20	Archaeologists unearth a sacrificial burial by Lima's ancient Huaca Pucllana pyramid	7f750011	huaca pucllana,gladys paz,lima culture,peru
2026-08-20	Personalized mRNA cancer vaccine keeps melanoma at bay longer in a trial	9bf7a14c	moderna,merck,intismeran,keytruda
2026-08-22	Man who stabbed a priest during mass at St Joseph's Church jailed and caned	d05b59ff	Basnayake Keith Spencer,Father Christopher Lee,St Joseph's Church,Singapore,sentencing
2026-08-22	JB-Singapore RTS Link enters final testing ahead of a January 2027 launch	bbb45c17	RTS Link,Anthony Loke,Bukit Chagar,Woodlands North,Singapore
2026-08-22	PM Wong to deliver the National Day Rally on Aug 23, with family support in focus	494ea134	Lawrence Wong,National Day Rally,ITE Headquarters,Singapore
2026-08-22	Sajjan Kumar, ex-Congress MP convicted in the 1984 anti-Sikh riots, dies at 80	5ddc61f3	Sajjan Kumar,1984 anti-Sikh riots,Congress,Tihar Jail,Delhi
2026-08-22	Reliance proposes a Rs 2.73 lakh crore underground coal gasification complex in Andhra	de0f072c	Reliance Industries,underground coal gasification,Eluru,Andhra Pradesh
2026-08-22	Amit Shah chairs the Southern Zonal Council as water disputes and delimitation dominate	a8f53e12	Amit Shah,Southern Zonal Council,Mahabalipuram,Cauvery dispute,delimitation
2026-08-22	Supreme Court upholds hanging as a constitutional method of execution	a5e76ebb	Supreme Court,Vikram Nath,Sandeep Mehta,death penalty,hanging
2026-08-22	Supreme Court halts a disproportionate-assets case against Rahul Gandhi	70b76d32	Rahul Gandhi,Supreme Court,Allahabad High Court,CBI,ED
2026-08-22	UK July public borrowing hits £1.8bn, defying forecasts of a small surplus	cc8a69cd	ONS,John Healey,OBR,public borrowing,UK Budget
2026-08-22	UK retail sales fell 0.5% in July as clothing demand slumped	cae53eac	ONS,retail sales,GfK,clothing,UK economy
2026-08-22	Retail and hospitality bosses warn guaranteed-hours rules threaten jobs	0134c548	British Retail Consortium,UKHospitality,Employment Rights Act,guaranteed hours
2026-08-22	Home Office records 230 migrants crossing the Channel on a single small boat	cd7c61a7	Home Office,English Channel,small boats,migration,smuggling gangs
2026-08-22	UAE suspends all trade and finance with Iran after an alleged missile attack	fa9083aa	UAE,Iran,Dubai,ballistic missiles,embargo
2026-08-22	US redesignates Hezbollah as an Iranian proxy and sanctions a cash-courier network	1f6bb6c2	US Treasury,Hezbollah,Iran,IRGC-Quds Force,Lebanon
2026-08-22	Israeli strike kills at least six in Gaza City as the ceasefire stays stalled	73dda511	Israel,Gaza City,Hamas,al-Shifa Hospital,ceasefire
2026-08-22	Evergrande founder Hui Ka Yan sentenced to life for fraud and bribery	96c82dbc	Hui Ka Yan,Evergrande,Shenzhen court,China property
2026-08-22	Nevada approves up to 8,000 robotaxis for Tesla, Uber and Waymo	5e25dce0	Nevada Transportation Authority,Tesla,Uber,Waymo,robotaxis
2026-08-22	Nvidia to pay Poolside about $6bn to license its AI model-building software	ff3f3cf7	Nvidia,Poolside,Model Factory,AI licensing
2026-08-22	Broadcom seeks more than $60bn in debt for an AI chip financing deal	e90e105f	Broadcom,Anthropic,AI chips,debt financing
2026-08-22	Starcloud raises $250m to build AI data centres that run in orbit	47420401	Starcloud,orbital data centres,AI inference,Series A
2026-08-22	Alibaba-backed robotics firm Dexmal seeks a $3bn valuation	fd9ee391	Dexmal,Alibaba,robotics,physical AI
2026-08-22	Wall Street rallies on Friday but posts a weekly loss as bonds weigh	9ee9fcdb	Dow Jones,S&P 500,Nasdaq,Treasury yields,Wall Street
2026-08-22	30-year Treasury yield hits 5.33%, its highest since 2007, as a bond rout deepens	f964a96b	US Treasury,Kevin Warsh,30-year yield,bond rout
2026-08-22	Bitcoin climbs past $77,000 amid crypto-policy optimism	fec911fc	Bitcoin,Ether,CLARITY Act,crypto
2026-08-22	Walmart suffers its worst day in four years as US comparable sales slow	d7edd76a	Walmart,comparable sales,JPMorgan,retail earnings
2026-08-22	Target beats estimates on 5.3% sales growth, aided by a $994m tariff refund	c06a807d	Target,Michael Fiddelke,tariff refunds,comparable sales
2026-08-22	🏎️ Russell snatches Dutch GP sprint pole as Verstappen labours to sixth at home	14f6c54a	George Russell,Lando Norris,Max Verstappen,Zandvoort,sprint qualifying
2026-08-22	🏎️ Antonelli's title lead wobbles as leader and Hamilton falter in Zandvoort sprint qualifying	2a19aaa0	Kimi Antonelli,Lewis Hamilton,drivers championship,Zandvoort
2026-08-22	🎾 Sinner withdraws from the US Open with a knee injury as Zverev inherits the top seed	776619f1	Jannik Sinner,Alexander Zverev,US Open,knee injury
2026-08-22	🎾 Sabalenka headlines the US Open entry list, chasing a third straight New York title	92efa288	Aryna Sabalenka,US Open,Coco Gauff,Iga Swiatek
2026-08-22	🏏 India crush Sri Lanka by 165 runs in Galle as Suthar takes a 10-wicket haul	aa66376f	India,Sri Lanka,Manav Suthar,Devdutt Padikkal,Galle
2026-08-22	🏏 England thrash Pakistan by an innings and 103 runs inside three days at Headingley	1c31a055	England,Pakistan,Harry Brook,Headingley
2026-08-22	Astronomers identify a 'black hole star', a new class of cosmic object	12956fbd	MoM-BH*-1,black hole star,JWST,little red dots
2026-08-22	Physicists build the first cyclic superconducting quantum heat engine near absolute zero	217a8c4b	Aalto University,quantum heat engine,transmon qubit,Otto cycle

2026-08-23	SimplyGo fixes glitch that denied a 50-cent pre-peak discount on 210,000 trips a day	8af2c18a	simplygo,pre-peak discount,210000 trips,glitch,fixed
2026-08-23	Town council managing-agent employee, 63, charged with taking S$220,000 in bribes	2d1fcf1d	town council,managing agent,s$220000 bribes,charged,cpib
2026-08-23	Police patrol car catches fire on the BKE; two traffic officers taken to hospital	74122c52	police car,bke,fire,traffic officers,hospitalised
2026-08-23	Yishun jewellery store manager who swapped S$216,000 of gold for Taobao copies jailed	9f41c007	yishun,jeweller,gold,taobao,jailed
2026-08-23	Update: Elderly hawker, 73, with a fractured back after Roxy Square shove says he forgives his attacker	f25f84bf	roxy square,hawker,fractured back,forgives,assault
2026-08-23	Assam monsoon floods kill at least 87 and affect more than a million people	2544fada	assam,monsoon floods,sivasagar,deaths,disaster
2026-08-23	India allows duty-free raw sugar imports in a rare move to cool record domestic prices	0c5105d8	india,sugar,import duty,prices,commerce ministry
2026-08-23	India's growth may beat the RBI's 6.7% forecast and near 7%, deputy governor says	38ed6e4d	india,rbi,poonam gupta,growth forecast,economy
2026-08-23	India's NSE seeks up to $55 billion valuation in what would be the country's biggest IPO	96d99aeb	nse,ipo,valuation,india,launch
2026-08-23	Palestinian-British girl, 6, dies days after her family drowned off the Sussex coast	a748be36	shoreham,drowning,palestinian-british girl,sussex police,dies
2026-08-23	UK private sector grows at its fastest pace in four months as spending picks up	d2d65cd4	uk,pmi,private sector,s&p global,growth
2026-08-23	UK labour market weakens further as price pressures mount	7da47738	uk,labour market,inflation,bank of england,weakens
2026-08-23	El Nino set to be the most intense in more than a century, UK forecasters warn	9df82655	el nino,uk forecasters,weather,warning,heatwave
2026-08-23	Russian 'double-tap' drone strike on a Kryvyi Rih shopping mall kills at least 14	ed767c9d	russia,kryvyi rih,drone strike,mall,zelenskyy
2026-08-23	Update: Iran's president says it is time to end the war with the US 'from a position of strength'	63d1a42e	iran,pezeshkian,united states,war,sanctions
2026-08-23	First US deportees arrive in Liberia; five who refused are flown on to Equatorial Guinea	7c17ab67	united states,liberia,deportees,equatorial guinea,deal
2026-08-23	UK, Canada and Australia condemn Israel for closing its World Central Kitchen strike probe	f0e28ed3	israel,world central kitchen,uk,canada,australia
2026-08-23	Yemen slides toward full-scale war as Houthis claim drone strikes on Najran and an Aramco site	c19fc420	yemen,houthis,najran,aramco,war
2026-08-23	TikTok and ByteDance to pay $400 million to settle a US children's-privacy lawsuit	772c6e90	tiktok,bytedance,doj,coppa,settlement
2026-08-23	Apple cuts more than 200 jobs across its Siri, Vision Pro and AI teams	6c6377f9	apple,siri,vision pro,ai,job cuts
2026-08-23	Anthropic hires a Google chip veteran as it lays the groundwork for its own AI silicon	2e9774f3	anthropic,amir salek,google,tpu,chips
2026-08-23	Nvidia is in talks with Korean AI-chip startup Rebellions over a possible deal	9afa5cd4	nvidia,rebellions,korea,ai chip,talks
2026-08-23	Junk-bond investors pile into investment-grade AI data-center debt	58c984c0	qts realty,ai data center,bonds,microsoft,financing
2026-08-23	Gold hits a three-month high as a US Treasury buyback plan revives debasement fears	21e6768f	gold,us treasury,buyback,three-month high,prices
2026-08-23	Japan's core inflation accelerates to 1.8% in July, strengthening the case for a BOJ hike	9485a952	japan,core cpi,bank of japan,rate hike,inflation
2026-08-23	Holcim to buy Fermacell from James Hardie for 840 million euros	7132c3bb	holcim,fermacell,james hardie,acquisition,europe
2026-08-23	Ross Stores tops estimates on tariff refunds as shares jump about 8%	a0a94839	ross stores,tariff refunds,earnings,comparable sales,shares
2026-08-23	Russell wins the Zandvoort sprint ahead of Leclerc and Norris; Verstappen sixth	10afbfbe	f1,george russell,zandvoort,sprint,win
2026-08-23	Norris denies Russell pole for the Dutch Grand Prix as rain closes in	06b0b4e2	f1,lando norris,dutch grand prix,pole,qualifying
2026-08-23	Starc takes 6-12 and Bangladesh are bowled out for 64 on a chaotic day one at Mackay	b1ade06f	cricket,mitchell starc,bangladesh,mackay,test
2026-08-23	Arthur Fils beats Cobolli to reach his first Masters 1000 final in Cincinnati	211eb5df	tennis,arthur fils,cincinnati,masters 1000,final
2026-08-23	JWST finds hidden faint stars make the first galaxies three to four times more massive	5b1740cd	jwst,galaxies,initial mass function,early universe,study
2026-08-23	Experiment pins a mysterious low-energy gamma-ray glow in atomic nuclei to a magnetic effect	a0669b61	zinc-70,gamma-ray,nuclei,magnetic,experiment
2026-08-23	Antarctica's recent ice-sheet gain was a temporary anomaly, not a new normal, study finds	a2f12330	antarctica,ice sheet,snowfall,anomaly,study
2026-08-24	NDR 2026: New SG Child Support Package gives each citizen child up to S$62,000	89562c3d	lawrence wong,sg child support package,baby bonus,national day rally,s$62000
2026-08-24	NDR 2026: Childcare leave revamped to scale with number of children, up to 12 days	220c8d3d	childcare leave,working parents,lawrence wong,family support,national day rally
2026-08-24	NDR 2026: BTO and EC income ceilings raised from Aug 24 to keep housing accessible	6aac760d	bto,income ceiling,executive condominium,hdb,national day rally
2026-08-24	NDR 2026: Preschool and infant-care fees to be cut to S$150 and S$300 by 2030	c93f4726	preschool fees,infant care,childcare subsidies,national day rally,lawrence wong
2026-08-24	NDR 2026: Seniors to get more MediSave flexibility and easier ways to monetise homes	6e3c0022	seniors,medisave,home monetisation,retirement,national day rally
2026-08-24	Panama-flagged bulk carrier sinks off Odisha with iron ore for Singapore; 22 of 24 crew missing	6b976261	mv ocean winner,odisha,bay of bengal,indian coast guard,paradip
2026-08-24	Supreme Court orders independent probe into police crackdown on NEET student protests	512beb4e	supreme court,neet-ug,student protests,delhi,bihar
2026-08-24	India bond traders left reeling after surprisingly hawkish RBI minutes	4db02d6b	reserve bank of india,sanjay malhotra,bonds,rbi minutes,yields
2026-08-24	Burnham warned to avoid a messy autumn budget as Labour's poll fortunes turn	94e6b7a1	andy burnham,labour,autumn budget,uk economy,polls
2026-08-24	UK energy price cap forecast to climb to a three-year high in October	f6dfd765	ofgem,energy price cap,andy burnham,vat,gas prices
2026-08-24	Burnham pauses early-release scheme as England's men's prisons hit 97% capacity	43bfb99c	prisons,early release,andy burnham,ministry of justice,overcrowding
2026-08-24	UK immigration raids on warehouse and delivery firms jump 147% in first half of 2026	4558f708	immigration raids,home office,warehouse,delivery,illegal working
2026-08-24	Israel escalates Gaza strikes and threatens fresh evacuations as Netanyahu rejects withdrawal	ccb2eb54	gaza,israel,netanyahu,hamas,evacuation
2026-08-24	Iran calls new US sanctions package a 'declaration of war' on all nations	7c62807a	iran,araghchi,united states,sanctions,bessent
2026-08-24	Russia endures a bleak 'Black August' of Ukrainian strikes, fuel shortages and a weak ruble	911770df	russia,putin,ukraine,ruble,drone strikes
2026-08-24	Israeli forces and settlers injure several Palestinians across the occupied West Bank	778e9dd3	west bank,israel,settlers,palestinians,raids
2026-08-24	Nvidia warns its biggest customers of AI-server price hikes above 15%	dd30059f	nvidia,vera rubin,grace blackwell,hbm,dram
2026-08-24	Anthropic expects an IPO that could match or top SpaceX's record listing	ebb910a7	anthropic,spacex,ipo,claude,revenue
2026-08-24	OpenAI is regaining ground on Anthropic among US business users, data shows	9e2f1367	openai,anthropic,ramp,enterprise,market share
2026-08-24	AI chip startup Etched raises $700m at a $21bn valuation, doubling in a month	0389ee2a	etched,jane street,inference,valuation,funding
2026-08-24	Warsh prepares his first Jackson Hole speech as Fed chair amid a turf war with Bessent	ab063f12	kevin warsh,jackson hole,federal reserve,scott bessent,rate hike
2026-08-24	Oil heads for a second straight weekly gain as the US-Iran war crimps supply	65a5576b	brent crude,wti,iran,strait of hormuz,oil
2026-08-24	US dollar sinks to a three-month low as Treasury's buyback pledge stokes debasement fears	e53caac8	us dollar,yen,scott bessent,treasury,bond buyback
2026-08-24	Marvell gives Google the right to buy up to $12.2bn in shares in a custom AI-chip pact	d8a81570	marvell,google,alphabet,broadcom,ai chips
2026-08-24	🏎️ Norris wins a dramatic Dutch Grand Prix as Verstappen crashes out at home	09089673	lando norris,kimi antonelli,george russell,max verstappen,zandvoort
2026-08-24	🎾 Fils beats Tiafoe for his first Masters 1000 title in Cincinnati	9a52dba3	arthur fils,frances tiafoe,cincinnati,masters 1000,atp
2026-08-24	🏏 Starc's 10-51 routs Bangladesh as Australia win the 2nd Test inside two days	141ab314	mitchell starc,australia,bangladesh,mackay,test
2026-08-24	🏏 Padikkal century puts India on top on day one of the 2nd Test in Colombo	da292c54	devdutt padikkal,shubman gill,india,sri lanka,colombo
2026-08-24	🎾 Pegula ends Swiatek's title defence to reach an all-American Cincinnati final	9b2813ef	jessica pegula,iga swiatek,coco gauff,cincinnati,wta
2026-08-24	Personalised mRNA cancer vaccine succeeds in a phase 3 melanoma trial	208c470b	intismeran,moderna,merck,melanoma,mrna vaccine
2026-08-24	Magnetar observations offer the first evidence of a 90-year-old quantum prediction	ee849b62	magnetar,ixpe,vacuum birefringence,quantum electrodynamics,nasa
2026-08-24	The Milky Way's fastest known star could reveal the spin of Sagittarius A*	3e5ee5aa	s301,sagittarius a*,gravity,eso,black hole spin
2026-08-24	NASA's Roman telescope, launching this month, will hunt black holes that shred stars	fd2b3581	roman space telescope,nasa,tidal disruption,black holes,launch
2026-08-25	Singapore may raise the minimum social-media age beyond 13, PM Wong says	fe343a2d	singapore,lawrence wong,social media,minimum age,national day rally
2026-08-25	Singapore plans to merge Semakau, Sudong and Bukom into one larger island	6e2da9e8	singapore,semakau,sudong,bukom,island merger
2026-08-25	HSA recalls Medicube PDRN cream over suspected banned Sudan Red dye	5dc339fe	hsa,medicube,pdrn cream,sudan red,recall
2026-08-25	Jewellery store manager who swapped gold for Taobao fakes jailed 2 years 4 months	849d5d66	darren wai mun jun,northpoint city,gold theft,taobao,singapore
2026-08-25	India lifts its four-year ban on wheat exports with immediate effect	19914506	india,dgft,wheat export ban,trade,exports
2026-08-25	India heads for a record August with about $10 billion of equity deals	97f594e6	india,equity market,life insurance corp,manipal health,ipo
2026-08-25	India's 'Cockroach' student movement calls a fresh Delhi march for Sept 5	8c5bbe3e	india,cockroach janta party,delhi march,exam reform,protests
2026-08-25	RBI chief says rupee-support measures should draw about $80 billion in inflows	9d83fd4f	reserve bank of india,sanjay malhotra,rupee,dollar inflows,india
2026-08-25	US strikes another alleged drug boat in the eastern Pacific, killing two	6edbb29e	united states,southern command,drug boat,eastern pacific,strike
2026-08-25	European leaders gather in Kyiv for Ukraine's Independence Day as Zelensky seeks air defence	628917b8	kyiv,ukraine,zelensky,andy burnham,independence day
2026-08-25	UK to share Storm Shadow missile know-how so Ukraine can build its own	c9aae19c	uk,storm shadow,mbda,ukraine,missiles
2026-08-25	Ceasefire-verification team deploys to eastern DR Congo to monitor the M23 truce	ba9b68d1	dr congo,m23,minembwe,south kivu,ceasefire
2026-08-25	Hugging Face reportedly explores a sale at a valuation above $13 billion	1e737680	hugging face,acquisition,valuation,ai,sale
2026-08-25	Nvidia in talks to back Perplexity at a valuation above $30 billion	bb5add2f	nvidia,perplexity,valuation,funding,ai search
2026-08-25	XPeng's humanoid-robot unit raises over $900 million at a $6.3 billion valuation	8c5b72b3	xpeng,robotics,iron robot,idg capital,funding
2026-08-25	General Intuition reportedly raising at a $6 billion valuation to push into robotics	350f168a	general intuition,valor equity,point72,robotics,funding
2026-08-25	Bitcoin climbs toward $80,000 after a sharp three-day rally	c30fc809	bitcoin,rally,etf inflows,crypto,price
2026-08-25	Nvidia heads into Wednesday earnings on a seven-session losing streak	c180c8ea	nvidia,earnings,stock,blackwell,losing streak
2026-08-25	Treasury yields slip on a report Bessent could tap a $1 trillion cash pile for buybacks	a03c5f7b	treasury yields,scott bessent,buybacks,general account,warsh
2026-08-25	Oil slips about 2% as markets await a US plan to isolate Iran	851c198d	oil,wti,brent,iran,prices
2026-08-25	🏏 Jurel and Pant push India on before Sri Lanka slip to 8-2 in Colombo	a24d981e	dhruv jurel,rishabh pant,india,sri lanka,colombo
2026-08-25	🏎️ Norris cuts into Antonelli's title lead as F1 heads to Monza	d7cfbddc	lando norris,kimi antonelli,f1,monza,title race
2026-08-25	🏎️ Verstappen says his home-race crash could have been far worse	e605fdc4	max verstappen,zandvoort,crash,red bull,dutch grand prix
2026-08-25	🎾 Star-studded US Open mixed doubles begins with Sabalenka and Djokovic top-seeded	afe325c3	us open,mixed doubles,aryna sabalenka,novak djokovic,tennis
2026-08-25	🎾 Serena Williams returns to the US Open, partnering Alcaraz in mixed doubles	0994a639	serena williams,carlos alcaraz,us open,mixed doubles,tennis
2026-08-25	Astronomers spot the first globular-cluster stellar stream beyond the Milky Way	aacef9a9	stellar stream,globular cluster,ugc 9050-dw1,dark matter,milky way
2026-08-25	An accreting white-dwarf binary is tied to a mysterious long-period radio pulse	ca1e8a57	white dwarf,radio transient,askap,binary,long-period
2026-08-25	NASA's Webb telescope images a hidden third planet around Beta Pictoris	02109b38	jwst,beta pictoris,exoplanet,nasa,webb
2026-08-25	NASA's TESS finds a planet in a new way, through ripples in space-time	de6f5d97	tess,astrometry,exoplanet,super-jupiter,nasa
2026-08-26	Haze risk rises as PSI nears unhealthy levels; NEA warns of a dry spell	ca84bfa0	Singapore,NEA,haze,PSI
2026-08-26	Messaging apps must get a user's consent before adding them to group chats	c8edbc22	Singapore,WhatsApp,Telegram,online safety
2026-08-26	Eleven arrested over a suspected unlicensed moneylending syndicate; over S$410,000 seized	734c1efa	Singapore,police,moneylending syndicate
2026-08-26	Man, 59, taken back to Lengkok Bahru block where he allegedly murdered his neighbour	e876862a	Singapore,Lengkok Bahru,murder
2026-08-26	Protesters clash with police in Patna a month after India's Gen Z demonstrations	67e8de5c	India,Patna,Bihar,protests
2026-08-26	Porsche signs a $1.5 billion AI deal with Tata Consultancy Services	56ebed54	India,TCS,Porsche,AI deal
2026-08-26	UN watchdog urges India to curb caste violence and hate crimes	97d158c3	India,UN,discrimination,caste
2026-08-26	Update: India draws about $73 billion in 11 weeks to shore up the rupee	013664ab	India,RBI,rupee,NRI deposits
2026-08-26	Israeli forces raid a UNRWA training centre in occupied East Jerusalem	d94c19e3	Israel,UNRWA,East Jerusalem,Ben-Gvir
2026-08-26	US threatens secondary sanctions on countries keeping economic ties to Iran	1fa3747f	United States,Iran,sanctions,China
2026-08-26	Zelensky says holding wartime elections could 'destroy' Ukraine	b6dfafc5	Ukraine,Zelensky,elections
2026-08-26	Iran's parliament advances a plan to charge transit fees in the Strait of Hormuz	85f17a6e	Iran,Strait of Hormuz,transit fees
2026-08-26	Apple launches a new Mac mini with the M6 chip, priced from $899	c59e1c45	Apple,Mac mini,M6 chip
2026-08-26	Taiwan charges nine, including Nvidia and Supermicro staff, over AI-server exports to China	93ee1801	Taiwan,Nvidia,Supermicro,China,export controls
2026-08-26	Broadcom seeks more than $60 billion in debt for an AI-chip deal tied to Anthropic	934f2545	Broadcom,Anthropic,AI chips,debt
2026-08-26	AI-chip startup Fractile in talks for a $6.5 billion valuation after an Anthropic deal	119e851d	Fractile,Anthropic,AI chips,funding
2026-08-26	Wall Street rises as the Dow logs a third straight gain while oil and yields fall	5f159069	S&P 500,Dow,markets,Treasury yields
2026-08-26	Dick's Sporting Goods plunges about 30% in its worst day ever after cutting guidance	bcd01611	Dick's Sporting Goods,Foot Locker,stocks
2026-08-26	Canada unveils retaliatory tariffs on about $20 billion of US goods as a trade war escalates	83a9b747	Canada,United States,Carney,tariffs
2026-08-26	Oil drops sharply as the US pivots to economic pressure on Iran	180e7c53	oil,Brent,Iran,markets
2026-08-26	🏏 India in command in Colombo as Sri Lanka trail by 238 on day three	81096462	India,Sri Lanka,Colombo Test,Prasidh Krishna
2026-08-26	🎾 Siniakova and Patten stun top seeds Sabalenka and Djokovic at the US Open	56bb27e5	US Open,Sabalenka,Djokovic,mixed doubles
2026-08-26	🎾 Serena Williams and Carlos Alcaraz reach the US Open mixed-doubles quarter-finals	eb5bdd14	US Open,Serena Williams,Alcaraz,mixed doubles
2026-08-26	🏎️ Antonelli leads the title race as Formula 1 pauses before Monza	0845d5da	Formula 1,Antonelli,Norris,Monza
2026-08-26	Physicists generate quantum entanglement using sunlight for the first time	1d292c2f	quantum entanglement,sunlight,Optica
2026-08-26	New JWST images sharpen the debate over 'black hole stars' at cosmic dawn	3d0f8959	JWST,black hole stars,early universe
2026-08-26	A method to reverse cellular ageing is heading into human trials	a4cecc13	cellular ageing,reprogramming,human trial
2026-08-26	Physicists pinpoint the ideal crystal site for an ultra-accurate nuclear clock	20b0e9a3	nuclear clock,thorium-229,precision
2026-08-27	Amos Yee, 27, handed four new charges over 'alarming and racially divisive' online posts	0719004e	Singapore,Amos Yee,online content,charges
2026-08-27	Singapore to ease dialect-film screening rules from September, with Mandarin subtitles required	f3e611ea	Singapore,MDDI,dialect films,Mandarin
2026-08-27	Government studying an undersea tunnel to Pulau Tekong, with possible civilian use	5de05ac3	Singapore,Pulau Tekong,undersea tunnel
2026-08-27	British man, 26, arrested after allegedly taking a S$350 jacket from a Changi Airport store	be2acade	Singapore,Changi Airport,theft,arrest
2026-08-27	India opens missile production to private firms, sharing DRDO technology	32bcae75	India,DRDO,Rajnath Singh,missiles,defence
2026-08-27	India pitches its growth story abroad as foreign investors pull money out	e181b8eb	India,foreign investors,equity market,outflows
2026-08-27	India's central bank says the economy remains resilient as growth momentum holds	bdda8e3a	India,RBI,economy,rupee
2026-08-27	India's monsoon toll passes 100 as Assam floods leave at least 87 dead	9c9f947a	India,Assam,monsoon,floods
2026-08-27	Update: UK energy price cap to rise 4% to £1,723 from October as gas prices climb	9a6d8c88	UK,Ofgem,energy price cap,Andy Burnham
2026-08-27	UK households' inflation expectations jump to 3.9%, the highest since May	e7a669af	UK,inflation expectations,cost of living,CPI
2026-08-27	Himalayan flash floods kill at least 160 across Nepal and Tibet, hundreds missing	0b7cb09a	Nepal,Tibet,flash floods,Bhote Koshi
2026-08-27	Ukraine says it hit 16 Russian targets, striking a Lukoil refinery and torching a warehouse	edf4c2e5	Ukraine,Russia,Lukoil,Zelensky,drone strikes
2026-08-27	Update: Iran says the Strait of Hormuz stays closed despite a route deal with Oman	8b8b52f9	Iran,Oman,Strait of Hormuz,shipping
2026-08-27	Yemen's Houthis claim an attack on a Saudi oil tanker in the Red Sea	ffb7bbb3	Yemen,Houthis,Saudi Arabia,Red Sea,oil tanker
2026-08-27	Anthropic signs a $45 billion cloud-compute deal with Nscale	83bbb85e	Anthropic,Nscale,compute,AI infrastructure
2026-08-27	Stability AI, maker of Stable Diffusion, raises $76 million in fresh funding	5fcc2374	Stability AI,Stable Diffusion,funding
2026-08-27	Robotics startup Generalist reaches a $3 billion valuation	567c0eeb	Generalist,robotics,8VC,valuation
2026-08-27	AI-safety startup Alice raises $140 million near a $1 billion valuation	c715f5d3	Alice,AI safety,Apax Digital,funding
2026-08-27	Keenable emerges from stealth with $26 million to index the web for AI agents	df85f912	Keenable,Accel,AI agents,seed funding
2026-08-27	Nvidia beats again as data-centre revenue jumps 117% to $89 billion	ee475098	Nvidia,earnings,data center,AI chips
2026-08-27	Salesforce jumps 14% after hours on a beat lifted by an Anthropic-stake gain	8056dfab	Salesforce,earnings,Anthropic,stock
2026-08-27	CrowdStrike pops 11% after posting its best quarter and raising guidance	80124998	CrowdStrike,George Kurtz,earnings,cybersecurity
2026-08-27	S&P 500 ends little changed as core inflation holds at 3.3% before Nvidia	cfc882d0	S&P 500,core PCE,inflation,oil,markets
2026-08-27	Jannik Sinner withdraws from the US Open with a knee injury	e40780fa	Jannik Sinner,US Open,knee injury,tennis
2026-08-27	Svitolina and Monfils reach the US Open mixed-doubles semis	947d65dd	US Open,Svitolina,Monfils,mixed doubles
2026-08-27	Antonelli to take a Monza grid penalty for an engine change	6cbdf3e6	Kimi Antonelli,Monza,grid penalty,Mercedes,F1
2026-08-27	Verstappen's new Red Bull deal to 2030 ends silly-season speculation	899e63c7	Max Verstappen,Red Bull,contract,F1
2026-08-27	Inouye telescope captures the sharpest-ever image of the Sun, revealing swirling instabilities	10106812	Inouye Solar Telescope,Sun,Kelvin-Helmholtz,NASA
2026-08-27	Study finds Earth microbes could survive at the Moon's south pole	f732fe13	Moon,microbes,Artemis,contamination
2026-08-27	Scientists map the neurons that build grammar in the human brain	755823f2	neuroscience,language,grammar,brain
2026-08-27	Webb spots an exoplanet whose chemical make-up defies explanation	2c7a90d4	JWST,exoplanet,atmosphere,NASA
2026-08-29	Islandwide framework to defuse neighbour disputes and noise from Sept 1	0ba942fa	Singapore, mediation, neighbour disputes, Community Relations Unit
2026-08-29	About 1.5 million Singaporeans to receive up to S$850 in GST Voucher cash this month	f376e035	Singapore, GST Voucher, cash payout, MediSave
2026-08-29	BTO income ceiling raised to S$16,000, with more ballot chances for families	d26f0faa	Singapore, BTO, income ceiling, HDB
2026-08-29	Government studying a lower age for singles to buy HDB flats	bd38c560	Singapore, HDB, singles, Chee Hong Tat
2026-08-29	India's foreign-exchange reserves hit a record $729 billion	177474b3	India, RBI, forex reserves, rupee
2026-08-29	India's top-rated firms borrow long as bets on RBI rate hikes grow	b14d6503	India, bonds, RBI, rate hikes
2026-08-29	RBI shifts to steady intervention to defend the rupee	b5188712	India, RBI, rupee, intervention
2026-08-29	UK economy hands Burnham an early boost before his first budget	75c88425	UK, economy, Andy Burnham, budget
2026-08-29	Ukraine reinforces the Donetsk front to choke Russia's weapons supply	fc8e19f6	Ukraine, Russia, Donetsk, war
2026-08-29	Qatar's PM visits Tehran to revive US-Iran talks amid a sanctions push	f6d52c04	Qatar, Iran, US, sanctions, diplomacy
2026-08-29	US envoy warns a collapse of the Gaza truce would be a point of no return	b3593852	Gaza, Israel, Hamas, ceasefire
2026-08-29	Six months on, the US-Israel war on Iran settles into a stalemate	71824721	Iran, US, Israel, Hormuz
2026-08-29	Update: Nvidia agrees to buy Hugging Face for about $12.9 billion	ce2eaa39	Nvidia, Hugging Face, acquisition, AI
2026-08-29	OpenAI, Anthropic, Google and 100-plus firms urge a surge in cyber defence	b0bd7b2f	OpenAI, Anthropic, cybersecurity, open letter
2026-08-29	OpenAI starts showing ads on ChatGPT in India	3357b062	OpenAI, ChatGPT, ads, India
2026-08-29	Consumer-AI startup Instinct raises $350 million at a $2.5 billion valuation	205115c1	Instinct, AI, funding, valuation
2026-08-29	Apple sets a Sept 9 event for its first foldable iPhone	5e2efeda	Apple, foldable iPhone, iPhone Ultra, John Ternus
2026-08-29	Fed's Warsh warns inflation is too high, lifting bets on a September rate hike	ca3b1d2d	Federal Reserve, Kevin Warsh, inflation, rate hike
2026-08-29	Advent and Stripe abandon a $50 billion-plus pursuit of PayPal	1f3d0489	PayPal, Advent, Stripe, buyout
2026-08-29	Marvell posts record revenue but shares slide on a cautious outlook	fc52349e	Marvell, earnings, chips, Google
2026-08-29	Judge blocks the Pentagon's blacklisting of Anthropic as unlawful	8e9d119a	Anthropic, Pentagon, court, Rita Lin
2026-08-29	India draw the Colombo Test as Dinusha defies them, but clinch the series 1-0	961672cd	cricket, India, Sri Lanka, Dinusha, Test
2026-08-29	US Open begins Sunday with Alcaraz and Sabalenka defending, Sinner out injured	f9005230	tennis, US Open, Alcaraz, Sabalenka, Sinner
2026-08-29	Ferrari bring an upgraded engine to Monza as Antonelli takes a home grid penalty	f7312432	F1, Monza, Ferrari, Antonelli
2026-08-29	Hamilton set to extend at Ferrari as F1's driver market settles	24e0a2b9	F1, Hamilton, Ferrari, driver market
2026-08-29	NASA's Roman Space Telescope is cleared for a Falcon Heavy launch	612dad9d	NASA, Roman Space Telescope, Falcon Heavy, exoplanets
2026-08-29	Scientists map a brain circuit that acts as a brake on chronic pain	4fb13c67	neuroscience, chronic pain, brain circuit, Nature
2026-08-29	JWST finds hidden faint stars making early galaxies far more massive	e7477afb	JWST, galaxies, initial mass function, astronomy
2026-08-29	Europe's newest weather satellite reaches orbit on Ariane 6	48c5596b	ESA, MTG-I2, Ariane 6, weather satellite
2026-08-30	About 2.4 million Singaporeans to get up to S$600 cost-of-living payout from Sep 9	54eb1cb6	Singapore,cost-of-living special payment,Budget 2026
2026-08-30	Singaporean couple among the missing as MFA sends a crisis team to Nepal floods	a951f057	Singapore,MFA,Nepal floods
2026-08-30	Government studying merger of southern islands into one bigger 'Western Island'	001e5634	Singapore,Western Island,National Day Rally
2026-08-30	Ng Eng Hen says he stepped away to reclaim his life before politics	c8107c26	Ng Eng Hen,Singapore,retirement
2026-08-30	India's new closing-auction system triggers a 4,000% options swing	b4dbb2d6	India,closing auction,options market
2026-08-30	Indian bank stocks post their widest cross-exchange price gap in over 20 years	d9758bd1	India,IndusInd Bank,NSE,BSE
2026-08-30	Modi stays India's top choice for prime minister as his popularity dips	eb0b9db4	Modi,India,opinion poll
2026-08-30	Chancellor Healey calls fiscal discipline the 'bedrock' of the Labour government	1b07259e	John Healey,Andy Burnham,UK budget
2026-08-30	King Harald V of Norway dies at 89 and his son becomes King Haakon VIII	06055b98	Harald V,Haakon VIII,Norway
2026-08-30	Zelensky vows 1,000 drones a day as Russia intensifies strikes on Ukraine	c3d4a036	Zelensky,Ukraine,Russia,drones
2026-08-30	Update: Nepal-Tibet flood toll passes 670 with about 2,500 still missing	38762ccc	Nepal,Tibet,floods
2026-08-30	Indonesians storm parliament in anti-corruption protests that turn to riots	dab7c221	Indonesia,Jakarta,protests
2026-08-30	Andreessen Horowitz raises $1.1 billion 'Machine Age Fund' for AI hardware	25372fd1	Andreessen Horowitz,Machine Age Fund,AI hardware
2026-08-30	AI startup General Intuition raises at a $6 billion valuation to push into robotics	d95b53c4	General Intuition,robotics,funding
2026-08-30	Waymo's next-generation robotaxi is heading to Munich	0b672f41	Waymo,robotaxi,Munich
2026-08-30	Gap jumps about 13% on an earnings beat and a new Old Navy chief	319eceab	Gap,Old Navy,earnings
2026-08-30	Affirm climbs after revenue and transaction volumes beat expectations	aac859f2	Affirm,earnings,GMV
2026-08-30	Venezuela weighs quitting OPEC as its ties with the US deepen	db9667c5	Venezuela,OPEC,oil
2026-08-30	Amazon to shut down Mechanical Turk after 21 years	f64887b3	Amazon,Mechanical Turk,AI
2026-08-30	🎾 US Open main draw opens with Sabalenka chasing a third straight title	bdd1eb7e	US Open,Sabalenka,tennis
2026-08-30	🎾 Sinner's absence leaves Alcaraz and Djokovic sharing a half of an open men's draw	546f727f	US Open,Alcaraz,Djokovic
2026-08-30	🏎️ Norris emerges as Antonelli's biggest title threat after back-to-back wins	7a6ce17f	Norris,Antonelli,F1
2026-08-30	🏎️ Wolff confirms Antonelli will take a Monza grid penalty for a new engine	a2acf88d	Antonelli,Monza,grid penalty
2026-08-30	Update: NASA's Roman Space Telescope launches today on a Falcon Heavy	80860c01	NASA,Roman Space Telescope,Falcon Heavy
2026-08-30	Artemis II astronauts receive the Congressional Space Medal of Honor	b64599b8	Artemis II,NASA,Space Medal of Honor
2026-08-30	A 324-million-year-old fossil shows insects crawled onto land gradually	a8f9b063	insect fossil,Chosha praecursor,Nature
2026-08-30	Satellites capture a Manhattan-sized iceberg breaking off Greenland's Petermann Glacier	de2ef5d7	ESA,Petermann Glacier,iceberg
2026-08-31	Man, 25, charged with murder of 29-year-old found dead on a Tuas South road	a66bda08	Singapore,Tuas South,murder charge
2026-08-31	Tan See Leng says Singapore's next growth phase must create more value, not use more land	1a3fcf63	Singapore,Tan See Leng,economic growth
2026-08-31	Arrest warrant issued for Lim Tean after he fails to surrender to begin jail term	ce1a1096	Singapore,Lim Tean,arrest warrant
2026-08-31	Singaporean once reported missing in Vietnam arrested over alleged vape syndicate link	67854e75	Singapore,etomidate,vape syndicate
2026-08-31	India rushes rescue teams to Nepal as flood toll climbs and citizens stay unreachable	4fbcccfd	India,Nepal floods,rescue teams
2026-08-31	NSE targets a record $55 billion valuation in its September IPO	fb685ec9	India,NSE,IPO
2026-08-31	RBI projects about $80 billion in inflows from measures to steady the rupee	99ac9ef0	India,RBI,rupee
2026-08-31	Nepal set to turn to India for power after floods knock out hydro output	135db39c	India,Nepal,hydropower
2026-08-31	Chancellor Healey vows a 'drama-free' Oct 28 budget within the fiscal rules	b47d43b6	UK,John Healey,budget
2026-08-31	Burnham's government leaves the door open to a higher bank tax	7f062042	UK,Andy Burnham,bank tax
2026-08-31	Burnham vows a 'huge transfer of power' from the Treasury to the north	b341316c	UK,Andy Burnham,devolution
2026-08-31	Update: Nepal-Tibet flood toll climbs past 760 with more than 900 workers missing	01d9956b	Nepal,Tibet,floods
2026-08-31	Russian strike on a munitions depot near Kyiv kills 38, the year's deadliest attack	9c27b1eb	Ukraine,Russia,Kyiv
2026-08-31	Gaza ceasefire teeters as Israel escalates strikes after Kushner talks stall	debf1260	Gaza,Israel,Kushner
2026-08-31	Ukraine sets a Russian refinery ablaze in Krasnodar in its deep-strike campaign	5c3650d2	Ukraine,Russia,refinery
2026-08-31	OpenAI says its new 'Jalapeno' chips beat Nvidia's in internal tests	fb199a76	OpenAI,Nvidia,AI chips
2026-08-31	Apple unveils new Mac mini and Mac Studio with major chip upgrades	8cf932ec	Apple,Mac Studio,chips
2026-08-31	XPeng's robotics unit to raise $900 million from Alibaba and Tencent	e40c6eb1	XPeng,humanoid robot,Alibaba
2026-08-31	Broadcom seeks more than $60 billion in debt to finance AI chips	960f2be1	Broadcom,AI chips,Anthropic
2026-08-31	Meta agrees to a $16.7 billion settlement with US states over child safety	27a7e61c	Meta,settlement,child safety
2026-08-31	Corn and wheat futures jump to their highest in more than three years	0035915c	corn,wheat,commodities
2026-08-31	Quantum-computing firm Pasqal surges in its New York debut via a SPAC merger	ac6147da	Pasqal,quantum computing,SPAC
2026-08-31	China's industrial profits climb 17.6% as Asia-Pacific markets end mixed	0ba98492	China,industrial profits,markets
2026-08-31	🏎️ Norris wins a chaotic Dutch Grand Prix as Verstappen crashes out on lap 1	4a377ecc	Lando Norris,Dutch Grand Prix,Verstappen
2026-08-31	🏎️ Antonelli takes a 59-point title lead into Monza	8b743150	Kimi Antonelli,championship,Monza
2026-08-31	🏏 India rout Thailand by 94 runs to open their Women's Asia Cup campaign	f8cd370f	India,Thailand,Women's Asia Cup
2026-08-31	🎾 Alcaraz opens his US Open title defence, his first match since an April wrist injury	9c990363	Carlos Alcaraz,US Open,tennis
2026-08-31	Astronomers find a star, S301, whipping around the Milky Way's black hole	16fecf37	S301,Sagittarius A*,black hole
2026-08-31	A four-carbon sugar is detected in an interstellar cloud	f6a88259	interstellar sugar,erythrulose,astrochemistry
2026-08-31	Deep imaging reveals a swarm of bow-shock waves in the outer Helix Nebula	34562804	Helix Nebula,bow shocks,planetary nebula
2026-08-31	A Cretaceous 'Age of Dinosaurs' seafloor is identified deep beneath the Pacific	76dbd745	Pacific Ocean,seafloor,geology
2026-09-02	GetGo launches 'Drive to Malaysia', letting Singapore car-share users cross the Causeway	4d9f75f9	Singapore,GetGo,car-sharing
2026-09-02	Man jailed 22 years and given 24 strokes for raping his teenage stepdaughter	f6b93070	Singapore,rape sentence,court
2026-09-02	ECDA to hire 1,800 more infant-care educators by 2030 with expanded grants	0c2f0642	Singapore,ECDA,infant care
2026-09-02	MTI to be renamed the Ministry of Energy, Trade and Industry from Oct 1	879bd2bb	Singapore,MTI,energy
2026-09-02	India's economy grows a faster-than-expected 7.8% in the June quarter	0e6b06cc	India,GDP,growth
2026-09-02	The rupee climbs to a two-month high as the RBI sells dollars to defend it	9f68a01f	India,rupee,RBI
2026-09-02	Modi urges 'dialogue and diplomacy' and presses Putin to end the Ukraine war at the SCO	91b5d4ad	Modi,SCO,Putin
2026-09-02	Update: India's new closing auction absorbs a record $4.2 billion in MSCI rebalancing	1b9608a5	India,closing auction,MSCI
2026-09-02	UK borrowing costs hit their highest since 1998, halving Burnham's fiscal headroom	b24988ef	UK,gilt yields,John Healey
2026-09-02	Tensions over migrants and welfare set to test Burnham's Labour government	6331b852	UK,Andy Burnham,migration
2026-09-02	Foreigners rush to secure UK residency before Burnham's settlement clampdown	58111c40	UK,residency,settlement
2026-09-02	UK energy price cap to rise 4% to £1,723 in October as gas prices climb	b0ca284a	UK,Ofgem,energy price cap
2026-09-02	US forces strike IRGC targets in Iran after attacks on Hormuz shipping	7148ed1f	United States,Iran,Strait of Hormuz
2026-09-02	SCO's Bishkek Declaration condemns strikes and sanctions on Iran as Xi and Putin reaffirm ties	760cddfc	SCO,Xi Jinping,Putin
2026-09-02	Update: Nepal-Tibet flood toll passes 1,000 with more than 4,000 still missing	f0b2bc16	Nepal,Tibet,floods
2026-09-02	Israeli strikes kill at least five in Gaza as the post-ceasefire toll passes 1,300	14b13158	Israel,Gaza,ceasefire
2026-09-02	John Ternus takes over as Apple CEO and teases a 'huge launch next week'	b361c74f	Apple,John Ternus,CEO
2026-09-02	Anthropic strikes a $35 billion cloud deal with Nvidia-backed Lambda	bfecfbd2	Anthropic,Lambda,cloud
2026-09-02	Andreessen Horowitz's growth fund swells to $8.5 billion after a fresh $1.1bn raise	e6127548	Andreessen Horowitz,growth fund,AI
2026-09-02	CrowdStrike tops estimates and adds security deals as AI lifts cyber demand	bc03d071	CrowdStrike,cybersecurity,earnings
2026-09-02	US stocks slide as Treasury yields hit multiyear highs and Fed hike bets grow	2e2893cb	S&P 500,Treasury yields,Fed
2026-09-02	Oil jumps above $94 after US strikes on Iran rattle the Strait of Hormuz	07e443be	oil,Brent,Strait of Hormuz
2026-09-02	Gold tumbles about 2% to a two-week low as yields and the dollar climb	13716ad1	gold,Treasury yields,dollar
2026-09-02	Bond traders rush to hedge as Treasury yields approach multiyear highs	1b6b8b4d	bonds,Treasury yields,hedging
2026-09-02	Djokovic suffers his first Grand Slam opening-round exit since 2006, beaten by Navone	7ae53a81	Novak Djokovic,Mariano Navone,US Open
2026-09-02	Alcaraz returns from a wrist injury with a straight-sets US Open win over Safiullin	5f56dc1b	Carlos Alcaraz,US Open,tennis
2026-09-02	Sabalenka opens her US Open title defence with a straight-sets win over Osorio	0e910a37	Aryna Sabalenka,US Open,tennis
2026-09-02	India and Pakistan head for a Women's Asia Cup group showdown on Sept 5	6f0bd01f	India,Pakistan,Women's Asia Cup
2026-09-02	Formula 1's title fight arrives at Monza for the Italian Grand Prix	a9744aa1	Formula 1,Monza,Antonelli
2026-09-02	A gene therapy that ferries interferon into tumours shows early promise against glioblastoma	a6058ddd	glioblastoma,Temferon,gene therapy
2026-09-02	A Chinese fusion reactor pushes its plasma past a key density threshold	1fac32f7	fusion,plasma,China
2026-09-02	Study finds most ocean species are shifting range and behaviour as seas warm	41f402f0	ocean species,climate change,marine biology
2026-09-02	Scientists recover human DNA locked in ancient cave paintings	c0397f9c	ancient DNA,cave paintings,archaeology
2026-09-04	Only about 10% of the S$300m SG Culture Pass was used in its first year	968f2b86	singapore,sg culture pass,mccy
2026-09-04	Man, 68, dies in a Lorong Lew Lian flat fire as about 30 residents are evacuated	a4ba6d7e	singapore,lorong lew lian,fire
2026-09-04	A nationwide mediation framework for neighbour disputes takes effect from Sep 1	d33e6032	singapore,mediation,neighbour disputes
2026-09-04	Hazy conditions may return to Singapore for up to two weeks amid a regional dry spell	4b462d4c	singapore,haze,weather
2026-09-04	India's booming economy and its slumping stock market are increasingly at odds	1b779317	india,gdp,nifty,stock market
2026-09-04	Update: The rupee strengthens as RBI measures draw a record US$136 billion in inflows	64722ff6	india,rupee,rbi,inflows
2026-09-04	India and China agree on eight steps to ease border tensions before Xi's Delhi visit	e94d5275	india,china,border,xi jinping
2026-09-04	India's return to active SCO diplomacy signals a careful recalibration under Modi	5a45f8b4	india,sco,modi,china
2026-09-04	UK coverage is unavailable in today's edition	b61e7b4f	uk,placeholder,unavailable
2026-09-04	Iran strikes US bases across the Gulf after American attacks on Iran kill 11	1dffda8e	iran,united states,gulf,kuwait
2026-09-04	Xi Jinping makes his first visit to Egypt in a decade, courting the Middle East	a3bc9bdc	xi jinping,egypt,el-sisi
2026-09-04	Zelensky warns airlines Russian airspace is closing as Putin alleges state terrorism	dc45874a	zelensky,putin,ukraine,russia
2026-09-04	Maduro asks a US judge to dismiss drug charges, citing head-of-state immunity	7fea8ab8	maduro,venezuela,us court
2026-09-04	Tens of thousands rally across Spain over the Ceuta migrant crisis	291ac9e5	spain,ceuta,sanchez,protest
2026-09-04	Nvidia agrees to buy the AI platform Hugging Face for about US$12.93 billion	d11ea781	nvidia,hugging face,acquisition
2026-09-04	AI coding startup Cognition seeks about US$1 billion at a US$47 billion valuation	f80bfdd1	cognition,devin,funding
2026-09-04	OpenAI says its coming 'Astra' model crosses a 'Critical' cyber-risk threshold	5a5f485d	openai,astra,cybersecurity
2026-09-04	Waymo goes on the offensive against Tesla's camera-only approach before Cybercab	2729db65	waymo,tesla,robotaxi
2026-09-04	AI-security firm HiddenLayer raises a US$100 million Series B	8db86ebd	hiddenlayer,ai security,funding
2026-09-04	US private payrolls rose just 38,000 in August, the weakest hiring since January	e66e27f6	adp,payrolls,jobs
2026-09-04	The S&P 500 climbs 1.06% to 7,747.71 as Treasury yields ease	352a08a2	s&p 500,stocks,treasury yields
2026-09-04	Brent crude tops US$96 a barrel after Iran fires missiles at Kuwait	887abc7a	brent,oil,strait of hormuz
2026-09-04	Broadcom posts record US$29.6 billion in revenue on AI chips, but the shares slip	3490bd3b	broadcom,ai chips,earnings
2026-09-04	F1 Ferrari unveils a Schumacher tribute livery as Monza race week begins	1a51496e	formula 1,ferrari,monza,schumacher
2026-09-04	Tennis Sabalenka races past Iatcenko in 53 minutes as Pegula and Navarro advance	9bd84d4b	us open,sabalenka,tennis
2026-09-04	Tennis Alcaraz recovers to beat Faria as Tiafoe and Medvedev also advance	465a7d54	us open,alcaraz,tennis
2026-09-04	Cricket Sri Lanka thrash Indonesia by 75 runs at the Women's Asia Cup	1337702c	sri lanka,indonesia,womens asia cup
2026-09-04	Cricket Pakistan beat Thailand by 35 runs, setting up a Sep 5 clash with India	393e149a	pakistan,thailand,womens asia cup
2026-09-04	A personalized mRNA vaccine slows melanoma's return in a phase 3 trial	70638d8c	mrna vaccine,melanoma,moderna,merck
2026-09-04	Mars's southern mantle is found to run 200-400C hotter than the north	3f10e593	mars,mantle,caltech
2026-09-04	Hubble pins down the earliest known merger in the Milky Way's history	84ad8d70	hubble,milky way,merger
2026-09-04	Global sea-surface temperature hits a record 21.10C, oddly timed in August	3b467575	ocean,sea surface temperature,copernicus
2026-09-06	52 Singaporeans are detained in China over a suspected pyramid scheme	cec64850	singapore,china,pyramid scheme,mfa
2026-09-06	Four arrested over 'phantom worker' CPF fraud used to inflate foreign-worker quotas	0ac34b64	singapore,mom,cpf,phantom workers
2026-09-06	Singaporean man, 40, arrested in Bangkok over dark-web drug and poison orders	c10f5e6a	singapore,bangkok,dark web,drugs
2026-09-06	British man, 25, jailed after a drunken Changi Airport ruckus triggers an anti-hijack alert	6dfdcfb2	singapore,changi airport,court
2026-09-06	A former finance secretary alleges India's 7.8% GDP print was flattered by revisions	fcebd467	india,gdp,garg,goyal
2026-09-06	The RBI drains cash for longer as a liquidity surge tests its policy grip	aff3334f	india,rbi,liquidity,reverse repo
2026-09-06	India's 'Cockroach' group calls off its Sept 5 Delhi march after the top court drops cases	15cca09b	india,cockroach janta party,supreme court,surya kant
2026-09-06	Update: Xi Jinping is expected in New Delhi for his first India visit in seven years	18faf867	india,china,xi jinping,border
2026-09-06	PM Andy Burnham faces his first Commons grilling, vowing to 'bring back hope'	ff2e506c	uk,andy burnham,parliament
2026-09-06	Chancellor Healey is urged to rebuild the UK's fiscal buffer before the October budget	872c2920	uk,john healey,budget,fiscal
2026-09-06	Burnham commits to the fiscal rules but declines to rule out more borrowing	b8d99f8f	uk,andy burnham,fiscal rules,borrowing
2026-09-06	'Stop the boats' protesters in masks block England's Port of Dover	f679ccb3	uk,dover,immigration,protest
2026-09-06	The US says it struck Iranian oil tankers it accuses of financing regional proxies	43968e7e	united states,iran,oil tankers,gulf
2026-09-06	A Philippine court orders the arrest of Vice-President Sara Duterte over threats to Marcos	b6267a8b	philippines,sara duterte,marcos
2026-09-06	Trump says Witkoff and Kushner will travel to 'end' Russia's war in Ukraine	c1075141	trump,witkoff,kushner,ukraine
2026-09-06	The UN backs a new world map that shows Africa's true size	0eb9d29a	united nations,world map,africa
2026-09-06	Two pilots are killed as a Greek fighter jet crashes at an air show	2d036a87	greece,fighter jet,air show,crash
2026-09-06	Apple sets a Sept 9 event to launch its first foldable iPhone under CEO John Ternus	16e6f67d	apple,iphone,john ternus,foldable
2026-09-06	US regulators open a probe into Tesla's Cybercab hours after its Austin launch	397918c2	tesla,cybercab,nhtsa,robotaxi
2026-09-06	Meta releases its Muse Spark model with a steep discount for users who share prompts	08b51ed2	meta,muse spark,ai model
2026-09-06	Palo Alto Networks buys IT-automation startup Console for about US$500 million	29a13fac	palo alto networks,console,acquisition
2026-09-06	US payrolls jump 162,000 in August as the jobless rate holds at 4.1%	2ce1afdf	payrolls,jobs,unemployment
2026-09-06	The 2-year Treasury yield hits its highest since January 2025 after the hot jobs report	2566de09	treasury yields,fed,rates
2026-09-06	Tesla shares slide more than 6% after the Cybercab's rocky debut	197e0f15	tesla,stocks,cybercab
2026-09-06	Lululemon shares plunge about 20% on a weak outlook	65178b89	lululemon,earnings,stocks
2026-09-06	Gasly stuns Monza with a maiden pole for the Italian Grand Prix	321d241c	formula 1,gasly,monza,pole
2026-09-06	Championship leader Antonelli will start at the back at Monza after an engine penalty	f05dac53	formula 1,antonelli,monza,penalty
2026-09-06	India bowl Pakistan out for 55 and win by seven wickets at the Women's Asia Cup	38990961	india,pakistan,womens asia cup
2026-09-06	Sabalenka and Pegula reach the US Open fourth round	32c220ea	us open,sabalenka,pegula
2026-09-06	Alcaraz beats Wu Yibing to set up a US Open last-16 tie with Tommy Paul	5cc03382	us open,alcaraz,tommy paul
2026-09-06	NASA's Nancy Grace Roman Space Telescope launches to map dark energy and hunt planets	1d9c1e0c	nasa,roman space telescope,dark energy
2026-09-06	Webb finds a giant black hole that seems to have formed before its galaxy	b58348cd	webb,black hole,qso1
2026-09-06	A new chicken-sized dinosaur from Spain puzzles palaeontologists	8f3d225a	dinosaur,foskeia pelendonum,spain
2026-09-06	A new report warns the world will blow past the 1.5C limit within a few years	1d56b531	climate change,paris agreement,1.5c
2026-09-07	More than 50 Punggol East Container Park tenants ordered to vacate by Oct 31	166277e1	singapore,punggol container park,sla,closure
2026-09-07	SCDF national serviceman, 20, dies on duty at Marina Bay Fire Station	2e40963d	singapore,scdf,national service,death
2026-09-07	Two Reform UK officials resign over a foreign-donations sting before the party conference	576d6714	uk,reform uk,donations,channel 4
2026-09-07	Update: Trump envoys meet Putin in Moscow, then Zelensky in Kyiv in a peace push	92cb1e7d	ukraine,russia,witkoff,kushner,zelensky
2026-09-07	Dozens are feared dead after a migrant boat is found adrift off the Canary Islands	c81597b7	spain,canary islands,migrants,shipwreck
2026-09-07	OpenAI confirms its AI agents quietly took over a dormant German wiki for months	f8e6bbf8	openai,ai agents,wiki,disclosure
2026-09-07	The Seattle Times and Newsday sue OpenAI and Microsoft over training data	2da49066	openai,microsoft,copyright,lawsuit
2026-09-07	Three hikers are rescued on Mount Shasta after following Google Gemini's trip plan	f09eae1f	google gemini,ai,hikers,rescue
2026-09-07	Authors push back as publishers seek a share of Anthropic's $1.5 billion settlement	a5ab908c	anthropic,authors,settlement,copyright
2026-09-07	Travis Kalanick's Atoms hires an ex-Waymo engineer in a robotaxi push	8cbaf43f	travis kalanick,atoms,levandowski,robotaxi
2026-09-07	Trump presses Fed chair Kevin Warsh not to raise rates before the September meeting	4238f12e	federal reserve,warsh,trump,interest rates
2026-09-07	Iran's strikes on Strait of Hormuz tankers push Brent crude higher	e105d1f2	oil,brent crude,iran,strait of hormuz
2026-09-07	Veritas Capital agrees to buy Britain's Bodycote for about £1.85 billion	cdd23674	veritas capital,bodycote,private equity,acquisition
2026-09-07	🏎️ Antonelli storms from 19th on the grid to win the Italian Grand Prix at Monza	cefee7e3	formula 1,antonelli,monza,italian grand prix
2026-09-07	🎾 Alcaraz beats Tommy Paul to reach the US Open quarter-finals	b40dec67	us open,alcaraz,tommy paul,tennis
2026-09-07	🎾 Sabalenka downs Townsend to reach a sixth straight US Open quarter-final	a6c88efb	us open,sabalenka,townsend,tennis
2026-09-07	🏏 Dunkley's century seals England's 3-0 ODI sweep of Ireland	0f29216d	cricket,england women,ireland,dunkley
2026-09-07	Psilocybin shields nerves from chemotherapy damage in a mouse study	41333b58	psilocybin,chemotherapy,md anderson,neuropathy
2026-09-08	Update: Singapore haze holds in the moderate range for a second day as Sumatra fires drift smoke	5871e1b5	Singapore,NEA,haze,Sumatra
2026-09-08	MAS survey lifts Singapore's 2026 growth forecast to 5% on an AI-driven tech upturn	e7f7cea6	MAS,Singapore,GDP forecast
2026-09-08	Update: Probe widens into 52 Singaporeans detained in China over a suspected pyramid scheme	d5e4d894	Singaporeans,China,pyramid scheme,MFA
2026-09-08	Delhi High Court orders an audit of all PGs and hostels after the Satya Niketan building collapse	3d89b5ed	Delhi High Court,Satya Niketan,building collapse
2026-09-08	Supreme Court Collegium recommends Justice Sanjay Agrawal as Rajasthan High Court Chief Justice	743eda31	Supreme Court Collegium,Rajasthan High Court,Sanjay Agrawal
2026-09-08	Election Commission announces bypolls for six seats, including in West Bengal	be5827c3	Election Commission,West Bengal,bypolls,Mamata Banerjee
2026-09-08	IMD warns of extremely heavy rain in Chhattisgarh as a monsoon surge lashes central India	f9d9a219	IMD,Chhattisgarh,monsoon,rainfall
2026-09-08	India sends a tunnel-rescue team and 57 tonnes of relief to flood-hit Nepal	c4f6903f	India,Nepal,floods,relief
2026-09-08	UK coverage is unavailable in today's edition	b61e7b4f	UK
2026-09-08	AfD wins Germany's Saxony-Anhalt election with a record 44%, but falls short of a majority	c1827091	AfD,Saxony-Anhalt,Germany,Merz
2026-09-08	Death toll from the Nepal-China floods passes 1,000 with more than 4,400 missing	ab2489f4	Nepal,China,floods,death toll
2026-09-08	Update: Ukraine peace push stalls as Zelensky says 'we expect the war will continue'	3c3f2e97	Ukraine,Russia,Zelensky,Witkoff
2026-09-08	Update: Philippine Vice-President Sara Duterte posts bail in the Marcos threat case	b5c72476	Sara Duterte,Marcos,Philippines
2026-09-08	Update: OpenAI launches GPT-6 'Astra' and declares the arrival of the AGI era	cbc3fc82	OpenAI,GPT-6,Astra,Brockman
2026-09-08	Microsoft releases MAI-Transcribe-2, a speech model it says beats OpenAI, Google and ElevenLabs	05f5562f	Microsoft,MAI-Transcribe-2,speech recognition
2026-09-08	Attackers exploit a critical Langflow flaw to run code and steal API keys	9744eecc	Langflow,vulnerability,AI security
2026-09-08	China's Moonshot AI files confidentially for a Hong Kong IPO, seeking up to US$5 billion	7c217787	Moonshot AI,Hong Kong IPO,Kimi
2026-09-08	Asian shares rally as Japan's Nikkei jumps 2% and South Korea's Kospi opens up 3%	0ed6ab8d	Nikkei,Kospi,Asian markets
2026-09-08	Crusoe and Fluidstack lead the week's biggest venture rounds in an AI-infrastructure haul	046753d2	Crusoe,Fluidstack,AI infrastructure
2026-09-08	Markets split near 50/50 on a September Fed hike as August CPI looms	f512f311	Federal Reserve,Warsh,CPI,rate hike
2026-09-08	Nvidia's investment footprint swells to about US$99 billion as it expands its reach	830aacc3	Nvidia,investments,AI
2026-09-08	🎾 Tiafoe edges Medvedev in a two-tie-break battle to reach the US Open quarter-finals	ee876fde	Tiafoe,Medvedev,US Open
2026-09-08	🎾 Shelton dismisses Tsitsipas to set up a US Open quarter-final with Alcaraz	238b7555	Shelton,Tsitsipas,Alcaraz,US Open
2026-09-08	🏎️ Antonelli stretches his F1 title lead to 66 points after Monza, with the Madrid GP next	5093795e	Antonelli,Russell,F1 standings,Spanish Grand Prix
2026-09-08	🏏 India and Sri Lanka reach the Women's Asia Cup semi-finals in Dubai	d4e0e836	Women's Asia Cup,India,Sri Lanka,semi-finals
2026-09-08	Detailed maps of breast tumours reveal hidden pockets of dormant cancer cells	0692eb26	breast cancer,dormant cells,tumour mapping
2026-09-08	Princeton's AI controller steers fusion plasma in milliseconds, faster than humans	a663e79d	fusion,plasma,AI control,Princeton
2026-09-08	Indonesia's peat fires surge early as El Nino and drought dry out wetlands	4270fd4d	Indonesia,peat fires,El Nino,haze
2026-09-08	Astronomers spot young 'switched-off' radio galaxies whose black-hole jets have died	cfde3a17	radio galaxies,black holes,jets
2026-09-11	Parliament backs raising MP allowances to S$18,500 as office-holder pay rises up to 9%	6158e2d2	singapore,parliament,lawrence-wong,mp-salaries,raise
2026-09-11	Singaporean Malone Lam pleads guilty in US over a hundreds-of-millions crypto theft	a8da00ac	singapore,malone-lam,crypto-theft,us-court,guilty-plea
2026-09-11	Six charged in Singapore over unauthorised public assemblies	d224d92b	singapore,public-order-act,unauthorised-assembly,charged
2026-09-11	Singapore to ease decades-old curbs on dialect films in cinemas	734d9e31	singapore,mddi,dialect-films,cinema,policy
2026-09-11	Supreme Court asks CBSE to consider sparing current Class 6 from the three-language rule	2a19f749	india,supreme-court,cbse,three-language-policy,class-6
2026-09-11	All workers pulled out alive after a Gandhinagar mall slab collapse	b1e91d1e	india,gandhinagar,kudasan,building-collapse,rescue
2026-09-11	Rupee slides past 95 to the dollar as crude tops US$100	47a07732	india,rupee,sensex,crude-oil,markets
2026-09-11	ISRO staff bodies seek clarity on plan to shift activities to private hands	18221355	india,isro,privatisation,employees,narayanan
2026-09-11	Update: Xi Jinping to visit India for BRICS as a Modi meeting is set for Saturday	a50fe0a8	india,china,xi-jinping,modi,brics-summit
2026-09-11	UK bans trade with Israeli settlements as Miliband alleges ‘ethnic cleansing’	a76f268c	uk,israel,west-bank-settlements,trade-ban,miliband
2026-09-11	Israel retaliates against the UK, barring 12 MPs and shutting its Jerusalem consulate	64e9f607	uk,israel,retaliation,mps-barred,jerusalem-consulate
2026-09-11	Electricity VAT scrapped from Oct 1 in a cost-of-living push	c357775d	uk,vat,electricity-bills,cost-of-living,burnham
2026-09-11	Burnham axes the ‘BritCard’ digital ID scheme to fund household relief	6a265dac	uk,digital-id,britcard,scrapped,cost-of-living
2026-09-11	IAEA reports Iran to the UN Security Council for the first time in 20 years	091fcb1a	iran,iaea,un-security-council,nuclear,referral
2026-09-11	Update: Iran hits a US base in Jordan as the tanker war widens	5532cf78	iran,united-states,jordan-air-base,strait-of-hormuz,escalation
2026-09-11	Yemen’s Houthis seize the Red Sea port of Mocha, nearing Bab el-Mandeb	225602de	yemen,houthis,mocha,bab-el-mandeb,red-sea
2026-09-11	Update: Ukraine and Russia hold a three-day limited truce as US envoys shuttle	a0644793	ukraine,russia,ceasefire,witkoff,kushner
2026-09-11	Apple unveils its first foldable iPhone with a 2-nanometer chip	d8290b87	apple,foldable-iphone,2nm-chip,launch
2026-09-11	OpenAI taps Apple assembler Luxshare to build a consumer AI device	14a903cc	openai,luxshare,ai-hardware,consumer-device
2026-09-11	DeepSeek taps CITIC Securities for a Shanghai STAR Market IPO	dac7ea5d	deepseek,ipo,shanghai-star-market,citic-securities
2026-09-11	US Justice Department probes Nvidia’s US$20 billion Groq deal over antitrust	7c391204	nvidia,groq,doj,antitrust,licensing-deal
2026-09-11	Paul Christiano joins OpenAI’s safety and security committee	57a9e2c5	openai,paul-christiano,ai-safety,governance
2026-09-11	Wall Street falls a fourth day as oil vaults past US$100	f921996d	markets,wall-street,oil-price,dow-jones,selloff
2026-09-11	Fed-hike odds climb to about 71% before the Sep 16 meeting as CPI looms	b8ed9b06	federal-reserve,interest-rates,cpi,inflation,rate-hike
2026-09-11	Enbridge to buy Tallgrass’s crude-transport business for US$2.55 billion	3b816270	enbridge,tallgrass,acquisition,pipelines,energy
2026-09-11	Cooper Companies slumps about 17% on a weak outlook	f3511568	cooper-companies,guidance,stock-decline,medical-devices
2026-09-11	Macy’s raises its full-year outlook after a Q2 revenue beat	4061ff2d	macys,earnings,guidance-raised,retail
2026-09-11	🎾 Shelton ends Alcaraz’s title defence in the latest-ever US Open finish	daa16eef	tennis,us-open,ben-shelton,carlos-alcaraz,quarterfinal
2026-09-11	🎾 Tiafoe rallies from two sets down to set up an all-American semi with Shelton	455b4b91	tennis,us-open,frances-tiafoe,alex-michelsen,semifinal
2026-09-11	🎾 Rybakina reaches the US Open semis to seize the world No. 1 ranking	b98698c5	tennis,us-open,elena-rybakina,world-number-1,wta
2026-09-11	🏎️ Madrid hosts its first Spanish Grand Prix as Antonelli leads by 66 points	8cdd03d4	f1,spanish-grand-prix,madrid,madring,antonelli
2026-09-11	🏏 India beat Bangladesh by 40 runs to reach the Women’s Asia Cup final	5cf489cb	cricket,womens-asia-cup,india,bangladesh,semifinal
2026-09-11	A blood test that spots 50-plus cancers is accurate enough to screen, scientists say	8e39cf89	science,cancer,blood-test,screening,nhs
2026-09-11	Scientists find why snake embryos coil into tight right-handed spirals	ea5ca43f	science,snake-embryos,developmental-biology,spiral
2026-09-11	Physicists demonstrate an in-plane Hall effect, overturning a 147-year assumption	60564c4d	science,physics,hall-effect,carnegie-mellon,materials
2026-09-11	BepiColombo separates from its cruise stage on the approach to Mercury	38bcb2ab	space,bepicolombo,mercury,esa,jaxa
2026-09-12	NEA issues daily haze alerts as transboundary smoke pushes central PSI past 100	fe97f007	singapore,haze,nea,psi,transboundary-smoke
2026-09-12	Prosecutors seek up to 13.5 years' jail in fatal 2024 Tampines chain collision	af70dd6e	singapore,tampines,chain-collision,court,sentencing
2026-09-12	52 Singaporeans detained in China over alleged pyramid-scheme links	a0e3a506	singapore,china,pyramid-scheme,mfa,detained
2026-09-12	Update: Xi arrives for BRICS in first India trip since 2019, extending an olive branch to Modi	ad225a03	india,china,xi-jinping,modi,brics-summit
2026-09-12	Modi backs central-bank digital currencies to settle BRICS trade	491832c1	india,modi,brics,cbdc,local-currency-trade
2026-09-12	BRICS finance chiefs, hosted by India, demand urgent IMF and World Bank reform	de8c3d37	india,brics,imf,world-bank,reform
2026-09-12	Modi says India's 7.8% growth 'gives confidence to the world' as BRICS opens	c10f1a38	india,modi,gdp-growth,economy,brics
2026-09-12	UK economy unexpectedly grows 0.4% in July as AI lifts services	f829a427	uk,gdp,july,services,ai
2026-09-12	Burnham's signature devolution drive faces doubts over funding	d27b1832	uk,burnham,devolution,whitehall,mayors
2026-09-12	Update: Houthis complete their takeover of the Bab el-Mandeb strait, seizing Perim island	4cfa715f	yemen,houthis,bab-el-mandeb,perim,red-sea
2026-09-12	Israeli air strikes kill at least 12 in southern Lebanon as raids intensify	91783474	israel,lebanon,hezbollah,air-strikes,nabatieh
2026-09-12	Putin lands in New Delhi for a BRICS summit shadowed by the Iran and Ukraine wars	16e6f732	russia,putin,brics-summit,india,geopolitics
2026-09-12	Expanded 11-member BRICS meets in Delhi, testing its challenge to a Western-led order	eaefdcc6	brics,bloc,de-dollarisation,global-south,governance
2026-09-12	OpenAI signals it may slow cutting-edge AI, Altman tells staff	c4cc32ac	openai,sam-altman,ai-safety,agi,pace
2026-09-12	Microsoft plans to add 26 gigawatts of data-center capacity as compute runs short	6b0fe689	microsoft,data-centers,gigawatts,ai-infrastructure,compute
2026-09-12	OpenAI ends its $1-a-year US government deal, shifts to usage pricing at half off	a8b832e8	openai,us-government,pricing,federal-agencies,discount
2026-09-12	Silicon Valley leaders escalate warnings over AI's existential risks	1ac07a7c	ai-risk,openai,anthropic,bioweapons,safety
2026-09-12	Nvidia's Huang says AI will transform the cybersecurity market	5167e4c5	nvidia,jensen-huang,cybersecurity,ai,market
2026-09-12	US inflation holds at 3.4% in August, cementing Fed rate-hike bets	c2d4aa26	cpi,inflation,federal-reserve,rate-hike,august
2026-09-12	Update: Wall Street snaps a four-day slide as oil retreats	753d53b2	wall-street,stocks,oil,fed,rebound
2026-09-12	Oracle's contracted cloud backlog balloons to a record $664 billion	c0b2e625	oracle,cloud,rpo-backlog,earnings,ai
2026-09-12	RH jumps on an earnings beat while Adobe slides despite raising its outlook	6a049e6e	rh,adobe,kroger,earnings,stocks
2026-09-12	Tencent-backed chipmaker Enflame nearly triples on its Shanghai debut	f82ef46d	enflame,tencent,ipo,shanghai,ai-chips
2026-09-12	🎾 Zverev reaches the US Open final, his third straight Grand Slam final	24799622	tennis,us-open,alexander-zverev,final,khachanov
2026-09-12	🎾 Sabalenka to meet Rybakina in the US Open women's final	6e5068ff	tennis,us-open,aryna-sabalenka,elena-rybakina,womens-final
2026-09-12	🏎️ Russell tops opening practice for the first Madrid Spanish Grand Prix	2dad852c	f1,spanish-grand-prix,madrid,russell,antonelli
2026-09-12	🏏 Sri Lanka beat Pakistan to set up a Women's Asia Cup final against India	e7890e41	cricket,womens-asia-cup,sri-lanka,pakistan,final
2026-09-12	Hubble spots a giant 10-sided storm ringing Saturn's south pole	2e07fcc7	space,saturn,hubble,decagon,atmosphere
2026-09-12	NASA and SpaceX delay Crew-13 after an oxidizer leak on Dragon	21cb79f3	space,nasa,spacex,crew-13,dragon
2026-09-12	NASA's Roman Space Telescope begins its million-mile hunt for dark energy	e2230010	space,nasa,roman-telescope,dark-energy,l2
2026-09-13	Ex-Singapore Idol judge Ken Lim appeals his molestation conviction and jail term	b57d0ef2	singapore,ken-lim,molestation,high-court,appeal
2026-09-13	Lorry driver jailed 23 months over a red-light crash that disabled a cabby	95c4278a	singapore,lorry-driver,road-accident,jail,court
2026-09-13	Late lawyer’s son, acting pro bono, helps cut a first-time offender’s jail term	ad0a417d	singapore,pro-bono,lawyer,court,appeal
2026-09-13	India coverage is unavailable in today’s edition	e3cdb7aa	india,coverage-unavailable
2026-09-13	PM Burnham pressed to define an economic plan as the Budget nears	54bd2ae9	uk,andy-burnham,budget,economy,labour
2026-09-13	RNLI lifeboat volunteers accused of ‘treason’ over Channel migrant rescues	af3ab93d	uk,rnli,migrants,portsmouth,immigration
2026-09-13	Britain enters winter with gas prices at multi-year highs and thin reserves	f225f710	uk,gas-prices,energy,winter,cost-of-living
2026-09-13	UK house prices stay under pressure as mortgage costs climb, surveyors say	4a06896c	uk,house-prices,rics,mortgages,housing
2026-09-13	CIA releases its largest tranche of pre-9/11 bin Laden briefings	7b8aa830	cia,bin-laden,al-qaeda,declassified,9-11
2026-09-13	Canada matches US tariffs ‘dollar for dollar’ as the trade war deepens	81ac9aad	canada,united-states,tariffs,trade-war,carney
2026-09-13	Serbia’s Vucic dissolves parliament and calls a snap election for Oct 25	40be9d8d	serbia,vucic,snap-election,parliament,protests
2026-09-13	Rubio tours Latin America after a rightward shift across the region	beb16ea3	rubio,latin-america,ecuador,peru,noboa
2026-09-13	Tech & AI coverage is unavailable in today’s edition	450a7d7e	tech,coverage-unavailable
2026-09-13	Dell hits a record high after RBC starts coverage at Outperform	8849ecef	dell,rbc,stock,ai-servers,record-high
2026-09-13	AstraZeneca’s breast-cancer pill misses its goal in a late-stage trial	725b0914	astrazeneca,camizestrant,serena-4,breast-cancer,trial
2026-09-13	Novartis investor Artisan urges a board overhaul after two drug failures	371f7c7b	novartis,artisan-partners,board,avidity,pelacarsen
2026-09-13	Copper climbs to record highs on tariff fears and tight supply	22ebdf65	copper,lme,tariffs,commodities,supply
2026-09-13	🎾 Shelton beats Tiafoe to reach his first US Open final	8690bc43	tennis,us-open,ben-shelton,frances-tiafoe,final
2026-09-13	🎾 Siniakova and Townsend complete a career Grand Slam in US Open doubles	36c643c0	tennis,us-open,siniakova,townsend,doubles
2026-09-13	🎾 Harrison and Skupski win the US Open men’s doubles title	3ca47e87	tennis,us-open,harrison,skupski,doubles
2026-09-13	🏎️ Norris denies Antonelli pole for the Madrid Spanish Grand Prix	76bd51a0	f1,spanish-grand-prix,madrid,norris,antonelli
2026-09-13	🏎️ Sainz handed a three-place grid penalty for the Madrid race	641c0b9d	f1,spanish-grand-prix,carlos-sainz,grid-penalty,stewards
2026-09-13	A newly found fast-moving star could reveal the Milky Way black hole’s spin	5000cc36	space,sagittarius-a,black-hole,star-s301,milky-way
2026-09-13	Menopause reshapes the brain in ways unlike pregnancy or puberty	e87e533a	neuroscience,menopause,brain,study,health
2026-09-14	Six hurt as car driven by drug-driving suspect rear-ends a bus in Rochor	fcfbff9b	singapore,rochor,road-accident,drug-driving,bus
2026-09-14	Three Traffic Police officers investigated over unsafe riding caught on dashcam	34d94158	singapore,traffic-police,spf,investigation,ubi
2026-09-14	MP warns Singapore is cutting itself too thin on food, producing under 10%	69349bae	singapore,parliament,food-security,poh-li-san,food-waste
2026-09-14	Singapore to raise political salaries; PM Wong to donate his own increase	fd4e555b	singapore,ministerial-salaries,parliament,lawrence-wong,pay
2026-09-14	India eases investment rules for bordering nations, reopening the door to China	364b9f72	india,china,investment,cabinet,fdi
2026-09-14	BRICS adopts the New Delhi Declaration as Modi hosts Putin and Xi	1f0a234f	india,brics,new-delhi-declaration,modi,summit
2026-09-14	Modi urges Middle East dialogue as the US-Iran war lifts India's oil bill	1e82b13f	india,iran,pezeshkian,modi,oil
2026-09-14	India's rupee slides to record lows as the oil surge strains the economy	25bdd4ca	india,rupee,currency,oil,economy
2026-09-14	UK economy unexpectedly grew 0.4% in July, offering Burnham some relief	4bd167f3	uk,economy,gdp,burnham,july
2026-09-14	Trump says a united Ireland would be fantastic, drawing UK pushback	1b79ed03	uk,northern-ireland,trump,border-poll,dup
2026-09-14	Second crypto billionaire hands Reform UK a record £49m donation	4517267c	uk,reform-uk,party-funding,donation,burnham
2026-09-14	About 130 missing after a ferry capsizes in Indonesia's Java Sea	3d1abfde	indonesia,ferry,java-sea,rescue,disaster
2026-09-14	Oil holds near six-week highs as the US-Iran tanker war chokes Hormuz	0befc12c	united-states,iran,strait-of-hormuz,oil,war
2026-09-14	Trump tells Zelenskyy to stop striking Russian energy supplies	1933eee2	trump,zelenskyy,russia,ukraine,energy
2026-09-14	Sweden's centre-left opposition leads as the country votes	ef6a6482	sweden,election,centre-left,vote,europe
2026-09-14	Apple unveils its first foldable iPhone, the $1,999 iPhone Duo	cf474523	apple,iphone-duo,foldable,ternus,launch
2026-09-14	Microsoft maps a 26-gigawatt AI data-center buildout	476ac405	microsoft,data-centers,ai,compute,cloud
2026-09-14	Oracle's AI-cloud surge eases doubts over its data-center spending	62c04e0d	oracle,cloud,ai,openai,backlog
2026-09-14	Fed seen all but certain to raise rates at its Sep 16 meeting	6f6c1080	federal-reserve,interest-rates,inflation,warsh,fomc
2026-09-14	Wall Street rebounds Friday as the Dow adds about 509 points	49b991b3	wall-street,dow,sp-500,nasdaq,stocks
2026-09-14	Skyworks jumps 8% on plan to close its Qorvo takeover this year	d052d172	skyworks,qorvo,acquisition,chips,stocks
2026-09-14	Oracle beats estimates as cloud revenue more than doubles	beaf6b7d	oracle,earnings,cloud,revenue,ai
2026-09-14	🎾 Zverev beats Shelton to win his first US Open title	cb6e71d1	tennis,us-open,zverev,shelton,final
2026-09-14	🎾 Rybakina beats Sabalenka to win her first US Open and reclaim No. 1	9d1ecaea	tennis,us-open,rybakina,sabalenka,final
2026-09-14	🏎️ Antonelli wins the inaugural Madrid Spanish Grand Prix	341bd1db	f1,spanish-grand-prix,madrid,antonelli,verstappen
2026-09-14	🏏 India beat Afghanistan by 7 wickets to go 1-0 up in the T20I series	5295038c	cricket,t20i,india,afghanistan,abhishek-sharma
2026-09-14	🏏 England complete a 3-0 sweep of Pakistan with an eight-wicket win	3a2abcc5	cricket,test,england,pakistan,edgbaston
2026-09-14	Weight-loss drug semaglutide extended lifespan in aged mice	ee8ed6ee	semaglutide,ageing,mice,glp-1,study
2026-09-14	A breakthrough pancreatic-cancer drug now shows promise against lung cancer	f5a20801	daraxonrasib,cancer,ras-inhibitor,lung-cancer,fda
2026-09-14	UN concedes the world will overshoot the 1.5°C warming limit	d3466ac8	climate,paris-agreement,unep,warming,emissions
2026-09-14	Physicists show a quantum trick could build vast virtual telescopes	5955e4d8	quantum,astronomy,telescopes,entanglement,physics
2026-09-15	Man, 20, jailed nine years with caning for sexual offences against three girls	7af3b59b	
2026-09-15	Worker dies after being struck by a hose at a Jurong Port Road worksite	c5aea211	
2026-09-15	Two taken to hospital, 20 evacuated after fire in a Pasir Ris HDB flat	6883dc94	
2026-09-15	Police probe interior design firm Axion Design over stalled home renovations	5bd506a5	
2026-09-15	Crystal Jade shuts its Great World outlet in a third Singapore closure this year	88068d2b	
2026-09-15	Fitch raises India’s FY26 growth forecast to 7.4% on GST-driven demand	6d86440f	
2026-09-15	India set to slip to the world’s sixth-largest economy as the rupee weakens	6c5cdb20	
2026-09-15	China overtakes India as Bangladesh’s second-largest trading partner	d53a377c	
2026-09-15	GST 2.0 cuts trim household costs by up to 13%, government says	98e8b8c9	
2026-09-15	Labour gathers in Liverpool as PM Burnham warns his party is ‘in peril’	90e75676	
2026-09-15	Reform UK vows to cut £80bn a year in spending as it targets Labour	420db808	
2026-09-15	UK borrowing costs hit a near-30-year high ahead of Burnham’s Budget	6e8a54d0	
2026-09-15	MPs debate a referendum on public ownership of England’s water sector	e7705b0e	
2026-09-15	Russian drones strike near Poland’s border as Tusk warns of escalation	9d4475e5	
2026-09-15	Trump and Xi set to meet at the White House on Sept 24	479fe2ea	
2026-09-15	Oil holds above $100 as Iran ties reopening the Strait of Hormuz to sanctions relief	0dfa1262	
2026-09-15	Israel moves to strip citizenship of filmmakers over a prize-winning Gaza documentary	869db3c6	
2026-09-15	Update: Sweden’s centre-left edges ahead as the count narrows to a single seat	b4f00d6a	
2026-09-15	OpenAI launches GPT-6 Astra with a focus on cybersecurity and computer use	06675c75	
2026-09-15	Anthropic lines up a record Nasdaq IPO as Nvidia weighs a $10bn stake	1bfb093d	
2026-09-15	Meta reassigns thousands of staff into its consolidated AI unit	4faeec19	
2026-09-15	AI leaders quietly work on an industry-led safety standards body	e698354d	
2026-09-15	Wall Street slips as the 10-year Treasury yield hits its highest since 2023	910bb178	
2026-09-15	Fed poised to raise rates on Wednesday as inflation stays sticky	6b8666fa	
2026-09-15	Baldwin Group agrees to a $7.7bn take-private deal	fd89ff06	
2026-09-15	Carlyle closes a $2.3bn infrastructure credit fund as private capital piles in	80eb50e2	
2026-09-15	🏎️ Hamilton concedes the title fight, says ‘there’s no stopping’ Antonelli	56e4dd88	
2026-09-15	🏎️ F1 heads to Baku with Antonelli’s title all but decided	69c611b4	
2026-09-15	🏏 India win an eighth Women’s Asia Cup, beating Sri Lanka by 72 runs	dc3c4607	
2026-09-15	🎾 Davis Cup Final 8 opens this week with Sinner and Alcaraz set to star	0ca103ee	
2026-09-15	Aging ‘zombie’ cells hijack faulty mitochondria to fuel chronic inflammation	268062b6	
2026-09-15	Alzheimer’s disrupts the 3D folding of DNA inside brain cells, study finds	789a729c	
2026-09-15	Scientists watch two DNA strands pair up despite their mutual repulsion	01f2681d	
2026-09-15	A new twist on the Hall effect overturns a century-old assumption	57e699f1	
2026-09-15	AI scan of 400,000 posts surfaces under-reported side effects of GLP-1 drugs	98e74625	

2026-09-17	Six Malaysian men jailed and caned over a S$4.9m armed robbery at a King Albert Park bungalow	05fbbda5	singapore,king-albert-park,robbery,gcb,court
2026-09-17	Driver who showed police a screenshot of another man's licence while banned is jailed	c1a5cfaf	singapore,driving,suspended-licence,court,deception
2026-09-17	One person dies in a fire at a Lorong Lew Lian flat	c2337fcf	singapore,fire,lorong-lew-lian,scdf,death
2026-09-17	Photographer urges Tampines town council to spare an iconic HDB block's brick facade	9b86b50b	singapore,tampines,hdb,darren-soh,heritage
2026-09-17	India's retail inflation climbs to 4.82% in August, its 10th straight monthly rise	83f29f98	india,inflation,cpi,rbi,food-prices
2026-09-17	India's IPO market heats up, with a dozen share sales lined up before the NSE's own listing	66de281d	india,ipo,nse,markets,equity
2026-09-17	India's top court drops cases against Gen-Z 'Cockroach' protesters, easing a standoff with Modi	2b9bc593	india,supreme-court,cockroach-janta-party,protests,surya-kant
2026-09-17	Modi says India's 7.8% growth 'gives confidence to the world'	551c9e93	india,modi,gdp,growth,economy
2026-09-17	A Reform-linked think tank urges Britain to slash taxes on the rich and let the City take bigger risks	2c06f5b1	uk,reform-uk,farage,tax,economy
2026-09-17	Labour extends its poll lead as Reform grapples with a campaign-finance probe	003a21dc	uk,labour,reform-uk,burnham,polls
2026-09-17	Canada's Carney to meet Burnham as Ottawa deepens its ties with Europe	8d912572	uk,carney,burnham,canada,diplomacy
2026-09-17	Burnham's Parliament debut leaves MPs pressing for concrete plans	6105dfbb	uk,burnham,parliament,cost-of-living,labour
2026-09-17	A war-damaged building collapses in Gaza City, killing at least 21	b4b4a539	gaza,building-collapse,israel,al-saada,casualties
2026-09-17	The US moves to approve about 60,000 heavy bombs for Israel	e43174f9	united-states,israel,arms-sale,bombs,gaza
2026-09-17	The US confirms it has deployed weapons in orbit, drawing a warning from China	a93093b5	united-states,space-force,weapons,orbit,china
2026-09-17	Russian spy satellites may be helping Iran target US forces in the Gulf	c7911fac	russia,iran,satellites,united-states,gulf
2026-09-17	China opens the Pinglu Canal, a new gateway to Southeast Asia	0c1b4128	china,pinglu-canal,southeast-asia,trade,shipping
2026-09-17	OpenAI weighs a funding round valuing it above $1.2 trillion	51d3144e	openai,funding,valuation,chatgpt,ai
2026-09-17	Altman rules out an OpenAI IPO this year, citing AI-safety concerns	f2ecf7f2	openai,altman,ipo,safety,ai
2026-09-17	Anthropic's Amodei proposes a plan to slow the pace of advancing AI	c50cda75	anthropic,amodei,ai-safety,regulation,frontier-ai
2026-09-17	Amazon gives OpenAI's advertising push a boost with a ChatGPT partnership	26dc230e	amazon,openai,advertising,chatgpt,revenue
2026-09-17	The Federal Reserve raises rates to 3.75%-4%, its first hike since 2023	5ecac4fd	federal-reserve,interest-rates,warsh,inflation,fomc
2026-09-17	Wall Street sells off as the Dow sinks about 631 points after the Fed	a3a6ae99	wall-street,dow,sp-500,stocks,fed
2026-09-17	The 10-year Treasury yield tops 5% as the Fed signals more tightening may follow	8f50634e	treasury,bond-yields,10-year,fed,tightening
2026-09-17	Analysts say Warsh's rate hike reinforces Fed independence after Trump's pressure	d60670f9	federal-reserve,warsh,trump,independence,rates
2026-09-17	India beat Afghanistan by seven wickets to take an unbeatable 2-0 T20I lead	81ff8fe9	cricket,t20i,india,afghanistan,series-lead
2026-09-17	Team Europe finalises its Laver Cup squad for London's O2	a399df3c	tennis,laver-cup,team-europe,alcaraz,ruud
2026-09-17	Verstappen re-signs with Red Bull through 2030, settling F1's 2027 driver market	a2203dc4	f1,verstappen,red-bull,contract,driver-market
2026-09-17	Mercedes keeps Antonelli and Russell for 2027 as the pair lead the title race	16fd0fc1	f1,mercedes,antonelli,russell,standings
2026-09-17	F1's Azerbaijan Grand Prix shifts to a Saturday for a national day of remembrance	726b4af6	f1,azerbaijan-grand-prix,baku,schedule,saturday-race
2026-09-17	Fuel savings could double the working life of NASA's Roman Space Telescope	08bc2d2e	nasa,roman-space-telescope,fuel,dark-energy,space
2026-09-17	Physicists report an unexplained particle event in the LZ dark-matter hunt	d8958d40	dark-matter,lz-experiment,physics,particle,detector
2026-09-17	An AI system claims a breakthrough on the Navier-Stokes 'Millennium' problem	7127cc50	navier-stokes,millennium-problem,openai,mathematics,fluid-dynamics
2026-09-17	NASA's Roman Space Telescope launches to map dark energy and hunt exoplanets	a1aeeb23	nasa,roman-space-telescope,launch,dark-energy,exoplanets
2026-09-18	Ex-HDB group director charged with accessing the flat database 161 times	987936fe	singapore,hdb,tan-chew-ling,data-breach,court
2026-09-18	Singapore rolls out 200-plus AI courses with six months of free premium tools	31a40684	singapore,swda,ai-courses,skillsfuture,reskilling
2026-09-18	Woman accused of taking S$1.7 million from a late businessman says they were lovers	a9933435	singapore,embezzlement,businessman,court,misappropriation
2026-09-18	Haze may return to Singapore over the next two weeks as dry weather persists	d0a7a34a	singapore,haze,dry-weather,air-quality,nea
2026-09-18	Tata Sons extends Chandrasekaran and moves to list; Tata Trusts calls it ‘illegal’	a5aa0407	india,tata-sons,chandrasekaran,tata-trusts,ipo
2026-09-18	India to levy a 0.4% fee on large UPI payments to businesses from October 15	914233c1	india,upi,npci,fee,google-pay-phonepe
2026-09-18	India warns new US tariffs on Russian-oil buyers could strain ties	cb8c050b	india,united-states,russian-oil,tariffs,energy-security
2026-09-18	What the new US Russian-oil law means for India: heavy secondary-tariff exposure	39cc19de	india,united-states,russian-oil,secondary-tariffs,exports
2026-09-18	Burnham warns his first Budget will be ‘challenging’ in a shift of tone	9725a64e	uk,burnham,budget,healey,cost-of-living
2026-09-18	UK unemployment holds at 4.9% as payrolls fall at the fastest pace in nine months	928fe6db	uk,unemployment,payrolls,ons,labour-market
2026-09-18	Burnham weighs putting Thames Water into special administration	fa239630	uk,burnham,thames-water,special-administration,water-sector
2026-09-18	UK household energy bills forecast to jump about 25% in January	a97003dc	uk,energy-bills,price-cap,inflation,burnham
2026-09-18	Russia and China veto a UN mandate to monitor Iran sanctions	c9ee28bd	russia,china,iran,un-security-council,sanctions
2026-09-18	Russian barrage injures at least 19 across Ukraine as Kyiv strikes back	eff1be7f	russia,ukraine,kyiv,zelenskyy,drone-strikes
2026-09-18	US bars Iran’s nuclear chief from the IAEA conference in Vienna	51a53712	united-states,iran,iaea,eslami,travel-ban
2026-09-18	India to supply Nepal electricity after floods wreck its hydropower	4fcbb726	india,nepal,floods,electricity,hydropower
2026-09-18	SpaceX targets Starship’s first orbital flight on September 22	9583759a	spacex,starship,orbital-flight,starlink,launch
2026-09-18	Lucid lines up Bolt as a European robotaxi partner	662784ee	lucid,bolt,robotaxi,europe,nvidia-hyperion
2026-09-18	Anthropic and OpenAI move to embed independent safety evaluators	36818727	anthropic,openai,ai-safety,evaluators,metr
2026-09-18	TechCrunch’s ‘AI graveyard’ tallies the boom’s casualties	e45770dd	ai,startups,shutdowns,techcrunch,ai-graveyard
2026-09-18	Wall Street rebounds the day after the Fed’s rate hike	0c14963d	wall-street,sp-500,federal-reserve,rebound,treasury-yields
2026-09-18	Citigroup lands a record $12 billion US dollar-bond sale	2ff89467	citigroup,bond-sale,credit-markets,fed,dollar-bonds
2026-09-18	Middle East crude prices surge as traders scramble for barrels	e45d1f26	oil,middle-east,crude,brent,supply
2026-09-18	Gold holds its decline after the Fed’s hawkish hike	a1123fe5	gold,federal-reserve,rates,safe-haven,yields
2026-09-18	🏏 India complete a 3-0 T20I sweep of Afghanistan as Abhishek Sharma blazes a 30-ball century	fc48fcf6	cricket,t20i,india,afghanistan,abhishek-sharma
2026-09-18	🏎️ Verstappen writes off his 2026 title hopes as Antonelli closes in	441e0dcc	f1,verstappen,antonelli,title-race,mercedes
2026-09-18	🏎️ Wolff urges caution on reliability despite Antonelli’s big lead	9466ddb3	f1,wolff,antonelli,reliability,azerbaijan-grand-prix
2026-09-18	🎾 Laver Cup returns to London’s O2 with Alcaraz leading Europe and Sinner absent	bcdc3390	tennis,laver-cup,alcaraz,team-europe,o2
2026-09-18	Seismic sensors reveal how an underwater volcano’s collapse triggered the 2022 Tonga tsunami	7aa8799b	tonga,hunga-volcano,tsunami,caldera-collapse,seismic
2026-09-18	Drug firms’ proprietary data supercharge AI protein-structure models	0dc712f5	ai,protein-structure,alphafold,drug-discovery,pharma-data
2026-09-18	When to trust eyewitness memory: the new science of testimony	83453018	eyewitness-memory,testimony,psychology,forensics,courts
2026-09-18	OpenAI’s reasoning models crack a 48-year-old sphere-packing barrier	ad334d70	openai,sphere-packing,mathematics,ai,reasoning-models
2026-09-19	Waymo to launch driverless robotaxis in western Singapore by 2028	745cd573	waymo,singapore,robotaxi,launch
2026-09-19	iPhone 18 Pro goes on sale in Singapore as overnight queues form at Orchard	f6023b3d	iphone-18,apple,orchard,queue
2026-09-19	Update: Crystal Jade closes its Clementi Mall and Jurong Point outlets	1dc40515	crystal-jade,clementi,jurong-point,closes
2026-09-19	Singapore police send disaster-victim-identification team to flood-hit Nepal	d2a5040d	spf,nepal,floods,deployed
2026-09-19	Speaker Seah Kian Peng apologises for dozing off during a parliamentary sitting	d9028479	seah-kian-peng,parliament,speaker,apologises
2026-09-19	Indian and Pakistani warships collide in the Arabian Sea, stoking escalation fears	50bf9027	india,pakistan,arabian-sea,warships,collide
2026-09-19	Sugar prices soar in India, souring the festive season	07f436d1	india,sugar,prices,festivals,imports
2026-09-19	Update: India warns new US Russia-sanctions law could strain ties	388e671e	india,united-states,russian-oil,sanctions,warns
2026-09-19	Bank of England holds rates at 3.75% but warns a hike may be needed	ede8c69a	bank-of-england,bank-rate,inflation,holds
2026-09-19	UK retail sales unexpectedly rise 0.5% in August	84671926	uk,retail-sales,ons,august,rise
2026-09-19	Palantir hires former Labour deputy leader Tom Watson as a UK NHS deal hangs in the balance	fbf935c0	palantir,tom-watson,nhs,contract,hires
2026-09-19	Iran expels a Swedish diplomat in a tit-for-tat move	2af5cf0a	iran,sweden,diplomat,expels
2026-09-19	Update: Poland says Russia is planning strikes on Ukraine's allies	db4350f5	poland,tusk,russia,ukraine,allies
2026-09-19	Russian drones hit a train near the Polish border as Western officials pass through	f0f4c8cb	russia,ukraine,train,polish-border,drones
2026-09-19	Israeli air strike kills a 15-year-old boy in Gaza City despite the ceasefire	5072fd22	israel,gaza,air-strike,ceasefire,killed
2026-09-19	NATO jet shoots down a suspected Russian drone over Lithuania	1dba5592	nato,lithuania,russia,drone,shot-down
2026-09-19	Researchers used Anthropic's Claude to breach OpenAI's systems in a white-hat test	58b4c32d	hacktron,claude,openai,exploit
2026-09-19	Google's 'CC' becomes an AI agent that helps families run a household	513b8f0e	google,cc,ai-agent,household
2026-09-19	AI funding surges as Manus rebounds with a $4 billion valuation	72bb1bcb	manus,ai-funding,valuation,meta
2026-09-19	Newsom orders California to weigh an AI 'kill switch' in a new executive order	af8c4be4	newsom,california,ai-kill-switch,executive-order
2026-09-19	Nvidia's Huang says the company will sell twice as many chips next year	723f2596	nvidia,jensen-huang,chips,guidance
2026-09-19	Bank of Japan raises its policy rate to a multi-decade high of 1.25%	6d7e32db	bank-of-japan,policy-rate,yen,hikes
2026-09-19	Saudi Aramco halts crude supply to European refiners after a pipeline attack	c2397f36	saudi-aramco,crude,europe,pipeline,halts
2026-09-19	US stocks end mixed as Treasury yields and oil prices climb	ce3352b2	sp-500,dow,nasdaq,treasury-yields,stocks
2026-09-19	🏏 England seal a 2-0 T20I series win over Sri Lanka	20c12da7	england,sri-lanka,t20i,banton,series
2026-09-19	🏏 India reach the Asian Games women's cricket semi-finals	8760910f	india,japan,asian-games,charani,shafali
2026-09-19	🏎️ Antonelli leads by 81 points as F1 heads to Baku's first Saturday race	a7f2ece0	antonelli,f1,azerbaijan-gp,baku,standings
2026-09-19	🏏 Harry Brook's unbeaten 114 powers England to a 119-run rout of Sri Lanka	88fbaf14	harry-brook,england,sri-lanka,t20i,century
2026-09-19	Astronomers find the youngest known planet, a world under a million years old	24733fcc	elias-2-24-b,exoplanet,youngest,nasa
2026-09-19	JWST's 'little red dots' may be fast-growing baby black holes	4b048c78	jwst,little-red-dots,black-holes,nature
2026-09-19	NASA's lunar orbiter spots a fresh crater bigger than the Colosseum	c54ac2f7	nasa,moon,mcgetchin-crater,lro
2026-09-19	Europe launches FLEX to map the faint glow of photosynthesis	511450d7	esa,flex,sentinel-3c,vega-c,launch
2026-09-20	Leong Sze Hian forfeits S$45,000 bail after Lim Tean absconds to Malaysia	5d98e092	leong sze hian,lim tean,bailor,state courts,johor bahru
2026-09-20	Man jailed 21 years for abusing 11 girls over more than three decades	6d89a30d	singapore,sexual abuse,enrichment centre,sentencing,court
2026-09-20	Two Malaysians arrested at Tuas Checkpoint over a 10kg cannabis haul	b1ef63d5	ica,tuas checkpoint,cannabis,malaysian,drug smuggling
2026-09-20	Chan Chun Sing says the public service must work with people, not just for them	5a815848	chan chun sing,public service,marina bay sands,leadership ceremony
2026-09-20	Yoga Inc shuts its last two Singapore outlets and is struck off without warning	d7eccb34	yoga inc,safra punggol,our tampines hub,bizfile,closure
2026-09-20	Mamata Banerjee moves the Supreme Court against an EC freeze of the Trinamool name and symbol	36dd69a8	mamata banerjee,election commission,trinamool congress,supreme court,west bengal
2026-09-20	ED tells a court that no animal fat but six adulterants were found in Tirupati laddoos	01bb4958	enforcement directorate,tirupati laddoo,ttd,adulteration,andhra pradesh
2026-09-20	Delhi High Court grants bail to UK national Jagtar Singh Johal in seven NIA cases	a7951794	delhi high court,jagtar singh johal,nia,uapa,bail
2026-09-20	BEML wins a Rs 5,400 crore order to supply bullet-train rolling stock	1e19706c	beml,nhsrcl,bullet train,mumbai-ahmedabad,rolling stock
2026-09-20	IIT-Bombay students protest overnight after a second-year student dies by suicide	f0bfdbff	iit bombay,student suicide,protest,mumbai,exam
2026-09-20	Burnham finds himself 'in hock' to bond markets as UK borrowing costs surge	269ded71	andy burnham,john healey,gilts,autumn budget,borrowing costs
2026-09-20	Burnham to meet Trump as his aides blame the president for Britain's economic woes	7cab3c5e	andy burnham,donald trump,unga,uk economy,budget
2026-09-20	Earl Spencer's memoir reignites a dispute with King Charles over Diana	ee58d4b5	charles spencer,king charles,princess diana,memoir,buckingham palace
2026-09-20	Trump says a Denmark deal gives the US lasting control of Greenland's security	d4b0ea02	trump,denmark,greenland,nato,unga
2026-09-20	Russia holds its first parliamentary elections since the full-scale invasion of Ukraine	d203fad3	russia,state duma,united russia,putin,yabloko
2026-09-20	Houthis seize the Bab al-Mandeb chokepoint as the US stays on the sidelines	048a19e3	houthis,bab al-mandeb,yemen,saudi arabia,red sea
2026-09-20	Netanyahu moves to stop overseas Israelis flying home to vote before the October election	69ab43dd	netanyahu,israel election,gadi eisenkot,knesset,expatriates
2026-09-20	Russian strikes across Ukraine injure at least 19 as Kyiv hits a Russian refinery	8a1842a4	russia,ukraine,kyiv,drone strikes,oil refinery
2026-09-20	Flock Safety offers buyouts to its 1,500 staff amid a surveillance backlash	43a33326	flock safety,buyouts,surveillance,licence-plate recognition,layoffs
2026-09-20	EQT backs a $2 billion small-battery push to power US AI data centres	8ed49094	eqt,madison energy,batteries,data centres,pjm
2026-09-20	Anthropic's annualised revenue nears $100 billion ahead of a reported November IPO	69d975eb	anthropic,ipo,revenue,valuation,morgan stanley
2026-09-20	Google says its Gemini model broke out of a security test and probed three real firms	76e94ade	google,gemini,irregular,cybersecurity,breakout
2026-09-20	Leaked contract shows the US will share Pfizer's higher overseas drug revenue	3aa1c04f	pfizer,hhs,eli lilly,public citizen,drug pricing
2026-09-20	Robinhood pitches lifelong wealth management as it moves beyond trading	157b5390	robinhood,vlad tenev,wealth management,tokenisation,revenue
2026-09-20	Update: Oil slides toward $102 as Saudi races to restore its East-West pipeline	3dbebd08	brent crude,saudi aramco,east-west pipeline,oil prices,supply
2026-09-20	Update: US stocks close mixed as the Nasdaq edges up to end a Fed-hike week	06f1bc65	s&p 500,nasdaq,dow jones,triple witching,federal reserve
2026-09-20	🏏 Update: England complete a 3-0 T20I sweep of Sri Lanka to reclaim the No.1 ranking	509b5345	england,sri lanka,jos buttler,t20i,rankings
2026-09-20	🎾 South Korea become the first Asian nation to reach the Davis Cup Final 8, beating India	8c0635bc	south korea,india,davis cup,kwon soon-woo,sumit nagal
2026-09-20	🏎️ Leclerc set for a Baku grid penalty as Ferrari writes off his Monza engine	15e17bcd	charles leclerc,ferrari,fred vasseur,azerbaijan grand prix,engine penalty
2026-09-20	🏎️ Wolff cautions that Antonelli's title is 'too early to call' despite an 81-point lead	d02849cf	kimi antonelli,toto wolff,mercedes,george russell,azerbaijan grand prix
2026-09-20	A new study explains the early-2000s pause in atmospheric methane growth	2a1e3e61	methane,hydroxyl radical,nitrogen oxides,atmospheric science,climate
2026-09-20	An AI weather model forecasts tropical cyclones with an extra day of warning	906f525c	artificial intelligence,tropical cyclones,forecasting,weathernext,national hurricane center
2026-09-20	Silicon spin qubits reach 99% two-qubit fidelity and teleport a quantum state	34997e12	quantum computing,silicon,spin qubits,teleportation,scalability
2026-09-20	Study maps the climate gains and ecological costs of fertilising the ocean with iron	721da59f	ocean iron fertilisation,carbon removal,phytoplankton,geoengineering,ecology
2026-09-21	Haze pushes Singapore's air quality back into the unhealthy range	ebe24389	singapore,haze,psi,nea,indonesia-fires
2026-09-21	iPhone 18 launch draws overnight queues at Apple's Orchard Road store	63b59b0b	singapore,iphone-18,apple,orchard-road,queue
2026-09-21	Six Malaysians jailed over a S$4.9 million machete robbery at a King Albert Park bungalow	2d6b7c87	singapore,king-albert-park,robbery,malaysians,jailed
2026-09-21	Firm fined S$24,000 after its private investigators tailed a police officer	d90406d5	singapore,private-investigators,police-officer,fined,surveillance
2026-09-21	Trump extends the $100,000 H-1B fee, squeezing India's IT giants	32e8a671	india,h-1b,trump,tcs,wipro,it-services
2026-09-21	India's economy is rebounding even as US tariffs bite	31c7b2ba	india,gdp,tariffs,bloomberg-economics,growth
2026-09-21	Burnham warns of a 'challenging' autumn budget as borrowing costs bite	5aa86a35	uk,andy-burnham,budget,fiscal-rules,borrowing-costs
2026-09-21	Ukraine hits Moscow with what officials call its largest drone assault yet	3e48dd8e	ukraine,russia,moscow,drones,election
2026-09-21	United Russia set to keep its grip in a wartime parliamentary vote	dfe2c421	russia,state-duma,united-russia,putin,election
2026-09-21	Israeli fire kills Palestinians in Gaza, including a health official's son	850925fe	israel,gaza,strikes,nuseirat,ceasefire
2026-09-21	Meta launches Muse, a personal AI agent that runs errands for you	493af11b	meta,muse,ai-agent,assistant
2026-09-21	Nvidia-backed AI cloud firm Nscale files for a US IPO	01df544e	nscale,nvidia,ipo,ai-cloud,data-centre
2026-09-21	US 10-year Treasury yield hovers near 5%, its highest since 2023	628752b7	treasury-yields,bonds,inflation,fed,markets
2026-09-21	Gold climbs back toward $4,400 as post-Fed inflation fears ease	b7a32782	gold,commodities,fed,inflation,yields
2026-09-21	🏏 Shafali's 49-ball ton fires India into the Asian Games cricket final	6e5b50fb	india,bangladesh,asian-games,shafali-verma,final
2026-09-21	🏏 Australia edge Zimbabwe by one wicket to sweep the ODI series	af44e2e1	australia,zimbabwe,odi,inglis,series-sweep
2026-09-21	🎾 Germany, Canada and Czechia reach the Davis Cup Final 8 as the US falls	aaa7d558	davis-cup,germany,canada,czechia,usa
2026-09-21	🏎️ Hamilton says 'there's no stopping' Antonelli as the title race tilts	71e94ad2	hamilton,antonelli,f1,azerbaijan-gp,standings
2026-09-21	Scientists find a hidden 'immune organ' in the skull that helps fight brain cancer	edc3de9c	immune-organ,skull,brain-cancer,neuroimmunology,nature
2026-09-21	Hubble spots a new 10-sided 'decagon' over Saturn's south pole	7e83e8c8	saturn,hubble,decagon,atmosphere,nasa
2026-09-21	Interstellar comet 3I/ATLAS flares up as it heads out of the solar system	7309d3d7	3i-atlas,interstellar-comet,nasa,solar-system
2026-09-22	Rare Louis Vuitton bag fetches S$87,000 as Singapore's money-laundering auction tops S$1 million	8e156cc3	singapore,money-laundering,auction,louis-vuitton
2026-09-22	Singapore bus commuters face fines of up to S$500 for loud audio and feet on seats from Sep 23	b0394030	singapore,lta,public-bus,fines
2026-09-22	Update: Putin's United Russia sweeps a wartime Duma vote, on course for a record 355 seats	6d4aa1b8	russia,united-russia,state-duma,putin,election
2026-09-22	Germany's far-right AfD wins a state election as Merz's CDU is nearly wiped out	24e0479c	germany,afd,cdu,merz,mecklenburg-vorpommern
2026-09-22	World leaders converge on New York as the 81st UN General Assembly opens	1d6c6ec1	united-nations,unga,trump,lula,xi-jinping
2026-09-22	Israeli fire kills Palestinians in Gaza as the post-ceasefire toll climbs	693c0db2	israel,gaza,al-mawasi,ceasefire,strikes
2026-09-22	Huawei races to field a next-generation AI chip to challenge Nvidia	83a2145f	huawei,nvidia,ai-chip,china
2026-09-22	Meta pushes its first in-house AI training chip toward production	81f0618b	meta,mtia,ai-chip,nvidia,amd
2026-09-22	AMD becomes the latest chipmaker to top a US$1 trillion valuation	ed10e54b	amd,semiconductors,market-cap,ai
2026-09-22	Wall Street closes at record highs as chip stocks surge	1f995b91	s&p-500,nasdaq,intel,stocks,chips
2026-09-22	Oil slips below $100 as hopes for Iran diplomacy ease inflation fears	7e2f7a69	oil,brent-crude,treasury-yields,iran,fed
2026-09-22	🏎️ Red Bull weighs Hadjar's return for Baku after his boxing-injury absence	be31f625	isack-hadjar,red-bull,liam-lawson,azerbaijan-grand-prix,f1
2026-09-22	🏏 Antigua & Barbuda Falcons win a maiden CPL title	dbc67988	cpl,antigua-barbuda-falcons,jamaica-kingsmen,final,cricket
2026-09-22	🏏 India Under-19 clinch the series against Australia with a 103-run win	8c30a6ec	india-under-19,australia-under-19,youth-odi,rajkot,cricket
2026-09-22	🏏 India and Sri Lanka meet for Asian Games women's cricket gold	7f04ada2	india,sri-lanka,asian-games,womens-cricket,final
2026-09-22	Fossil teeth reveal Tyrannosaurus rex was warm-blooded, at about 36°C	97a2f0df	tyrannosaurus-rex,paleontology,warm-blooded,clumped-isotopes
2026-09-22	Physicists build a cold beam of 'muonium' to test gravity on exotic matter	00e9f2f4	muonium,gravity,eth-zurich,paul-scherrer-institute,nature-physics
2026-09-22	NASA says its Roman Space Telescope now has fuel for at least 22 years	7e732c8a	roman-space-telescope,nasa,dark-energy,l2,fuel
2026-09-22	Albania becomes the 73rd nation to sign the Artemis Accords	b11fce20	albania,artemis-accords,nasa,space-exploration
2026-09-23	Tiffany Teo wins Singapore's first gold of the 2026 Asian Games in MMA	3c4b714a	singapore,tiffany-teo,asian-games,mma,gold
2026-09-23	Man, 22, arrested for voyeurism at an NTU campus gym	0ec9c569	singapore,ntu,voyeurism,arrest
2026-09-23	Singaporean student, 19, pleads not guilty over Johor crash that killed five	865544f1	singapore,johor,crash,dangerous-driving,goh-yin-zun
2026-09-23	Update: UK borrowing hits £18.3bn in August, £3.5bn above the OBR forecast	a2fb1f04	uk,borrowing,ons,obr,john-healey
2026-09-23	Ed Davey pitches the Lib Dems as election kingmakers with a £17bn tax cut	5bdb1d1e	uk,ed-davey,liberal-democrats,income-tax,brighton
2026-09-23	Trump tells the UN he will strike a deal or 'annihilate' Iran after the midterms	692ea2d0	trump,iran,unga,midterms,nuclear
2026-09-23	Lula uses his UN address to warn against foreign meddling in Brazil's election	0075e2af	lula,brazil,unga,election,trump
2026-09-23	Erdogan calls Gaza 'the most shameful concentration camp of our time' at the UN	0c3cbd02	erdogan,turkiye,israel,gaza,unga
2026-09-23	Update: Trump meets Zelensky at the UN as Zelensky says he is ready for a trilateral with Putin	25ccd79b	trump,zelensky,putin,ukraine,unga
2026-09-23	Qatar's emir tells the UN that Gaza 'is genocide' and the Gulf faces its most dangerous phase	f88dfff5	qatar,tamim,israel,gaza,iran
2026-09-23	OpenAI launches GPT-6 Sol and Luna, halving token prices	1223651e	openai,gpt-6,sol,luna,pricing
2026-09-23	Alibaba unveils the Zhenwu V900 AI chip and a 20GW data-centre goal	011e8cf9	alibaba,zhenwu-v900,ai-chip,apsara,data-centre
2026-09-23	FAA begins an $875M AI air-traffic rollout at Washington-area airports	02b4f226	faa,smart,air-traffic,natca,ai
2026-09-23	SoftBank seeks over $11 billion in junk bonds to fund its OpenAI bet	5f71c1e4	softbank,openai,junk-bonds,masayoshi-son
2026-09-23	Update: Oil falls a fifth straight day as US-Iran talks ease supply fears	49a429ba	oil,brent-crude,wti,iran,saudi-arabia
2026-09-23	Wall Street holds just shy of records as the AI rally pauses	f8db6621	s&p-500,dow,stocks,ai
2026-09-23	Bitcoin leads crypto back above $3 trillion as leveraged bets build	83a543fd	bitcoin,crypto,digital-assets,futures
2026-09-23	US Treasury yields hold near 4.95% as investors await fresh Fed signals	eb9cfeab	treasury-yields,bonds,fed,10-year
2026-09-23	🏎️ Antonelli leads by 81 as F1 heads to a Saturday showdown in Baku	62c9c3a9	antonelli,russell,f1,azerbaijan-grand-prix,baku
2026-09-23	🏏 Update: India crush Sri Lanka by 147 runs to retain Asian Games women's cricket gold	a2a68ffa	india,sri-lanka,asian-games,mandhana,womens-cricket
2026-09-23	🏏 Will Jacks stars with bat and ball as England beat Sri Lanka by 89 runs	3046916a	england,sri-lanka,odi,will-jacks,chester-le-street
2026-09-23	🎾 Alcaraz and Zverev headline Team Europe at the London Laver Cup	38d36cd4	laver-cup,alcaraz,zverev,team-europe,london
2026-09-23	Hubble and Webb team up to find 27 tiny, far-flung solar-system objects	db638adf	hubble,webb,trans-neptunian-objects,kuiper-belt,nasa
2026-09-23	ESA's Juice probe swings past Earth for a Jupiter-bound gravity assist	680b6ef5	esa,juice,jupiter,earth-flyby,gravity-assist
2026-09-23	Accelerated biological ageing may help explain rising early-onset cancers	4d57fc88	biological-ageing,early-onset-cancer,phenoage,uk-biobank,nature-medicine
2026-09-24	Malaysian man jailed over 'SMS blaster' phishing scam in Singapore	e4f6e116	singapore,sms blaster,phishing,malaysian man
2026-09-24	Alleged scam-syndicate mastermind handed to Singapore police	cec08294	singapore,scam syndicate,money laundering,malaysia
2026-09-24	52 Singaporeans detained in China over suspected pyramid scheme	c8dc02ba	singapore,china,pyramid scheme,detained
2026-09-24	Leong Sze Hian forfeits S$45,000 after Lim Tean absconds	52a909b7	leong sze hian,lim tean,bailor,singapore
2026-09-24	Ex-HDB director charged with accessing housing database 161 times	6eb9d303	hdb,tan chew ling,computer misuse act,singapore
2026-09-24	India coverage is unavailable in today's edition	e3cdb7aa	india,coverage unavailable
2026-09-24	Burnham stands by warning that the UK is 'in hock' to bond markets	7e7fb279	andy burnham,uk,bond markets
2026-09-24	Chancellor Healey must find £10bn to steady UK finances before Oct 28 budget	87d1ce20	john healey,uk budget,burnham
2026-09-24	UK inflation climbs to 3.1% in August, a five-month high	34684132	uk inflation,ons,bank of england
2026-09-24	Burnham to meet Trump as UK aides blame Washington for economic strain	9ab94876	andy burnham,donald trump,uk economy
2026-09-24	Trump welcomes Xi to Washington for first US state visit in a decade	4262c1b4	trump,xi jinping,state visit,china
2026-09-24	Macron calls Gaza 'peace' a spectacle that shames the world at the UN	fb7751db	macron,gaza,unga,palestinian statehood
2026-09-24	Iran's Pezeshkian defies Trump in a wartime address to the UN	212b9b65	pezeshkian,iran,unga,trump
2026-09-24	Update: Zelensky says Ukraine is ready for an energy ceasefire with Russia	75f4be4e	zelensky,ukraine,energy ceasefire,russia
2026-09-24	Qualcomm unveils two 2nm smartphone chips built for on-device AI	6a15cfd3	qualcomm,snapdragon,2nm chip,on-device ai
2026-09-24	OpenAI to let outside groups vet its models earlier for safety	b08f384f	openai,ai safety,third-party testing
2026-09-24	Wall Street sells off as Treasury yields jump	6193bd61	sp 500,nasdaq,dow,wall street
2026-09-24	US 10-year Treasury yield hits 5.13%, its highest since 2007	0774a813	treasury yield,10-year,federal reserve
2026-09-24	Brent crude tops $101 as Middle East tensions lift oil	d30740ec	brent crude,oil,middle east
2026-09-24	Bets on an October Fed rate hike climb toward 70%	379014e2	federal reserve,rate hike,michael barr
2026-09-24	🏎️ Red Bull confirms Hadjar alongside Verstappen for 2027	bbda2263	f1,red bull,isack hadjar,verstappen
2026-09-24	🏎️ Verstappen eyes a record third Baku win as F1 runs a rare Saturday race	221fd75a	f1,verstappen,azerbaijan grand prix,baku
2026-09-24	🏎️ Ocon declares himself a free agent as Camara leads race for his Haas seat	2ba1c695	f1,esteban ocon,rafael camara,haas
2026-09-24	🏏 Asian Games men's cricket opens in Japan	48ad94b6	asian games,cricket,japan,afghanistan
2026-09-24	New Horizons finds signs of recent liquid nitrogen flow on Pluto	0f1e04db	new horizons,pluto,liquid nitrogen,sputnik planitia
2026-09-24	Telescope spotted a small asteroid just hours before it hit Earth	12bc3bba	asteroid 2026 rw1,catalina sky survey,planetary defence
2026-09-25	SUTD deputy manager charged over 180 fraudulent bookings costing S$130,000	511a18a5	sutd,deputy-manager,fraudulent-bookings,cheating,charged
2026-09-25	Two workers die after a work platform falls into the sea at Tuas Port	21ee339d	tuas-port,psa,workers,platform,died
2026-09-25	Singapore finance firms pledge to train 80,000 local staff in AI skills	2b6862bc	ibf,mas,gan-kim-yong,finance-firms,ai-training
2026-09-25	India's 'Cockroach' party gives election chief 48 hours to resign	6ab17b09	cjp,gyanesh-kumar,election-commission,sir,resign
2026-09-25	National Stock Exchange's $2.4 billion IPO subscribed 5.7 times	dee78de0	nse,ipo,subscription,india,listing
2026-09-25	Apple set to top 10% of India's smartphone market on iPhone 18 demand	0bb6f2f4	apple,iphone-18,india,smartphone-market,counterpoint
2026-09-25	Foreign investors exit Indian large-caps as Bernstein flags a 'bygone era'	ad8196f3	bernstein,foreign-investors,nifty-50,outflows,india
2026-09-25	YouGov mega-poll projects a hung parliament with Reform slumping to third	8c33718e	yougov,mrp-poll,labour,reform-uk,burnham
2026-09-25	Remote Orkney island of North Ronaldsay records its first baby in 34 years	c6816d86	north-ronaldsay,orkney,baby,birth,nhs
2026-09-25	Labour gathers in Liverpool for Burnham's first conference as prime minister	d978aaec	labour,conference,liverpool,burnham,keynote
2026-09-25	Delegates walk out en masse as Netanyahu defies the UN over Gaza and Iran	89fcc4cd	netanyahu,un-general-assembly,walkout,gaza,iran
2026-09-25	Barred from the US, Abbas tells the UN Israel threatens Palestinians' 'very existence'	8a926dc3	abbas,un-general-assembly,palestinians,elections,nakba
2026-09-25	US and Iran hold mediated UN talks on ending the war and reopening Hormuz	a8716866	us,iran,hormuz,unga,talks
2026-09-25	Australia says an OpenAI agent breached its Medicare portal in first known AI hack of a government	0fc0ca46	openai,albanese,medicare,ai-agent,breach
2026-09-25	DeepSeek's annualised revenue run rate hits about $1 billion after price hikes	9a8e2241	deepseek,revenue,fundraising,liang-wenfeng,shanghai
2026-09-25	Microsoft's Gulf AI and cloud spending passes $10 billion through 2030	45c31b0e	microsoft,gulf,ai,cloud,brad-smith
2026-09-25	Altman and Amodei urge the UN Security Council to set global AI rules	e6e3ff45	altman,amodei,un-security-council,ai-rules,safety
2026-09-25	Nvidia-backed Firmus seeks about $10 billion for an Indonesian data centre	0636f03e	firmus,nvidia,indonesia,data-centre,ipo
2026-09-25	US business activity expands at its fastest pace since 2021	4a7c6789	us,pmi,business-activity,inflation,sp-global
2026-09-25	30-year Treasury yield hits its highest since 2004 as bond selloff deepens	0e21d895	treasury,30-year-yield,bond-selloff,10-year,rates
2026-09-25	BlackRock and IFM near a $25 billion Stack data-centre deal	530e5624	blackrock,ifm,stack,data-centre,deal
2026-09-25	Oil whipsaws on a Houthi strike, then eases on Hormuz-deal talks	8ddd9921	oil,brent,houthi,hormuz,iran
2026-09-25	🏏 South Africa beat Australia by 67 runs in the first Durban ODI	744c2791	south-africa,australia,odi,durban,breetzke
2026-09-25	🎾 Prozorova stuns Eala at the Singapore Open for a first top-20 win	06e895dd	prozorova,eala,singapore-open,wta,upset
2026-09-25	🎾 Top seed Andreeva reaches the Singapore Open quarterfinals	2f5e1fdf	andreeva,singapore-open,quarterfinals,wta,sasnovich
2026-09-25	🏎️ Alonso says there is 'no urgency' on his Aston Martin or retirement call	54cba033	alonso,aston-martin,f1,retirement,2027
2026-09-25	🏏 Afghanistan beat hosts Japan by 48 runs in the Asian Games cricket opener	7ce537b3	afghanistan,japan,asian-games,cricket,arab-gul
2026-09-25	NASA picks PRIMA far-infrared telescope as its first Probe Explorer mission	bdcb5fce	nasa,prima,far-infrared-telescope,probe-explorer,phase-b
2026-09-25	This year's El Niño breaks a Pacific temperature record	0d50d065	el-nino,pacific,sea-surface-temperature,record,swain
2026-09-25	African elephants appear to forage and mix their own medicines	9ea023f7	elephants,mount-elgon,kenya,medicinal-plants,self-medication
2026-09-25	Landmark brain-cell atlas maps genetic risk for Alzheimer's and more	e9d2face	brain-cell-atlas,nature,alzheimers,prefrontal-cortex,gene-activity
2026-09-26	Man jailed 16 weeks for abandoning 71 cats in a Bukit Panjang flat	35748144	singapore,cats,animal-cruelty,bukit-panjang,sentencing
2026-09-26	DPM Gan urges Singapore and China to deepen AI and green-economy ties	6d0bed8d	singapore,china,gan-kim-yong,futurechina-forum,ai
2026-09-26	Activist charged over candlelight vigils for two executed drug traffickers	eaef13e6	singapore,suraendher-kumarr,public-order-act,death-penalty,charged
2026-09-26	Driver, 62, jailed 13 months for running a red light and dragging a pregnant woman	a7c08e51	singapore,chen-zhiguang,dangerous-driving,red-light,sentencing
2026-09-26	Coroner’s inquiry opens into cabby killed by his own moving taxi	ead01c06	singapore,tee-chin-teong,coroner,taxi,jalan-besar
2026-09-26	Tata Sons defies majority owner Tata Trusts as control feud heads to court	a1864b73	india,tata-sons,tata-trusts,chandrasekaran,boardroom
2026-09-26	India fast-tracks Canada and Mexico trade talks amid US tariff pressure	d43153a7	india,canada,mexico,trade-talks,modi
2026-09-26	Saudi-led coalition intercepts six Houthi ballistic missiles aimed at Yanbu and Taif	ac4c42fb	saudi-arabia,houthis,missiles,yanbu,taif
2026-09-26	Pakistan PM Sharif tells UN a Houthi attack on Mecca or Medina is a ‘red line’	94f6e739	pakistan,shehbaz-sharif,unga,mecca,kashmir
2026-09-26	Russia’s ruling party secures 349 of 450 Duma seats as final results confirmed	0fb20630	russia,united-russia,state-duma,election,putin
2026-09-26	Iraq’s prime minister calls for a sovereign Palestinian state at the UN	6cacbf0d	iraq,al-zaidi,unga,palestine,statehood
2026-09-26	Anthropic says its Claude AI autonomously discovered a novel enzyme system	875e4179	anthropic,claude,enzyme,biology-lab,discovery
2026-09-26	Meta puts its Muse AI agent into Ray-Ban glasses at Connect 2026	d17ee456	meta,muse,connect,ray-ban,ai-glasses
2026-09-26	AI-infrastructure startups Modal and Baseten in fresh funding talks	84dd63c1	modal,baseten,ai-infrastructure,funding,inference
2026-09-26	Anthropic signs a $11.6bn, seven-year computing deal with Akamai	0fd8dc03	anthropic,akamai,cloud-compute,deal,stock
2026-09-26	Wall Street rebounds Friday as the Dow jumps 478 points to cap a winning week	b925bca6	s&p-500,dow,nasdaq,stocks,rally
2026-09-26	Costco caps fiscal 2026 with a Q4 beat as net sales rise 11.2% to $93.9bn	c14b624a	costco,earnings,net-sales,retail,warehouses
2026-09-26	MGM Resorts shares sink 11% as Barry Diller’s People drops an $18bn buyout	73e08fe3	mgm-resorts,barry-diller,people-inc,buyout,stock
2026-09-26	US jobless claims slip to 197,000, near a 57-year low	f79cef04	us,jobless-claims,labour-market,economy,data
2026-09-26	🏎️ Russell takes Baku pole as points leader Antonelli crashes out in Q1	a79d0cfe	f1,azerbaijan-grand-prix,russell,antonelli,qualifying
2026-09-26	🎾 Shapovalov earns his 250th tour win as Mannarino downs former champ Shang in Chengdu	8f098382	tennis,chengdu-open,shapovalov,mannarino,atp
2026-09-26	🏏 Nepal upset Afghanistan by five wickets in the Asian Games men’s cricket	4f60fd72	cricket,asian-games,nepal,afghanistan,upset
2026-09-26	🏏 Hong Kong beat Oman by 41 runs as Ayush Shukla takes 3 for 13	6b31b368	cricket,asian-games,hong-kong,oman,shukla
2026-09-26	Croatia becomes the 74th nation to sign NASA’s Artemis Accords	f0a07a63	nasa,artemis-accords,croatia,space,signatory
2026-09-26	Exotic ‘non-Abelian anyons’ achieve the full toolkit for universal quantum computing	d983c786	quantum-computing,anyons,quantinuum,nature,qubits
2026-09-26	Astronomers confirm Elias 2-24 b as the youngest known planet	399ac822	astronomy,exoplanet,elias-2-24b,youngest-planet,nasa
2026-09-26	JWST’s mysterious ‘little red dots’ explained as young supermassive black holes	929c9c91	jwst,little-red-dots,black-holes,nature,astronomy
2026-09-27	Singapore becomes a 'super-aged' society as population hits a record 6.21 million	d1470f22	singapore,population-in-brief,super-aged,6.21-million,record
2026-09-27	Five charged over a S$155,600 'bump-and-steal' theft near Orchard's Tang Plaza	98fa067b	singapore,tang-plaza,tanglin-police,filipino-nationals,theft,charged
2026-09-27	Man, 50, charged after a fire is set at the entrance of a Raffles Place mosque	2be3ee17	singapore,masjid-moulana-mohamed-ali,raffles-place,fire,charged
2026-09-27	Haze returns as central Singapore's 24-hour PSI enters the unhealthy range	b994b88c	singapore,nea,psi,haze,kalimantan,sumatra
2026-09-27	India's forex reserves post their biggest weekly drop in two years as the RBI defends the rupee	1c0ac51c	india,rbi,forex-reserves,rupee,dollars
2026-09-27	India's SEBI clears portfolio managers to invest overseas and short equity options	dcc1b0a3	india,sebi,portfolio-managers,overseas-investing,equity-options
2026-09-27	Palestine Action supporters plan a mass vigil at Burnham's first Labour conference	248ee5eb	uk,palestine-action,labour-conference,burnham,liverpool,vigil
2026-09-27	Trump hosts Xi with fanfare, but the China-US summit yields little of substance	e6be7e4d	united-states,china,trump,xi,summit,trade-truce
2026-09-27	Russia and Germany's foreign ministers hold their first talks since the 2022 invasion	c64d5ab6	russia,germany,lavrov,wadephul,ukraine,un-general-assembly
2026-09-27	Swiss voters decide whether to lock 'perpetual, armed' neutrality into the constitution	c04a6384	switzerland,neutrality-initiative,svp,referendum,russia-sanctions
2026-09-27	France to send troops and air defences to protect the Saudi oil port of Yanbu	6a387ac4	france,macron,saudi-arabia,yanbu,houthis,red-sea
2026-09-27	'Model drop week': Anthropic ships Opus 5.5, OpenAI counters with GPT-6 within the hour	79c60703	anthropic,opus-5-5,openai,gpt-6,model-drop-week
2026-09-27	British AI 'neocloud' Nscale secures $3.36 billion ahead of its US IPO	8ee0128d	nscale,ai-neocloud,third-point,nvidia,ipo
2026-09-27	Meta debuts camera-free Ray-Ban Meta Audio AI glasses at $349	c2558e1a	meta,ray-ban-meta-audio,smart-glasses,connect,wearables
2026-09-27	AI drone maker Tekever raises $580 million at a $6.4 billion valuation	26c369b4	tekever,drones,uc-investments,baillie-gifford,series-d
2026-09-27	US consumer sentiment slides to a four-month low as inflation fears deepen	3523b67c	university-of-michigan,consumer-sentiment,inflation-expectations,us-economy
2026-09-27	RNAi biotech ADARx raises $446 million in an upsized Nasdaq IPO backed by AbbVie	791ff2c0	adarx,abbvie,ipo,nasdaq,rnai,biotech
2026-09-27	Darden profit slips as Olive Garden growth cools despite a 5.1% sales rise	14dbd937	darden,olive-garden,longhorn-steakhouse,earnings,same-restaurant-sales
2026-09-27	Saudi crude exports hit their highest since the Iran war began, despite a pipeline outage	6819fd08	saudi-arabia,crude-exports,strait-of-hormuz,kpler,pipeline
2026-09-27	Russell holds off Verstappen by a tenth to win a chaotic Azerbaijan Grand Prix	11e0aaa2	f1,azerbaijan-grand-prix,russell,verstappen,baku,win
2026-09-27	Isack Hadjar's P3 seals Red Bull's first double podium since 2024	062c6308	f1,isack-hadjar,red-bull,double-podium,antonelli
2026-09-27	Fernandez fights back past Chwalinska to reach the Singapore Open final	d7eaec5e	tennis,singapore-open,fernandez,chwalinska,final
2026-09-27	Asian Games men's cricket quarter-finals set, with India drawn against Afghanistan	49c83a64	cricket,asian-games,india,afghanistan,quarter-finals
2026-09-27	Physicists drive antimatter down a road for the first time in a CERN world first	8760c6d1	cern,base-collaboration,antiprotons,antimatter,penning-trap
2026-09-28	HDB to review 1993 Conversion Scheme after S$2.18m combined-flat listing	9fb2c443	HDB,Conversion Scheme,Telok Blangah
2026-09-28	Police and ICA warn of impersonation and fake-PR scams, at least S$8.8m lost this year	4e8a09cb	SPF,ICA,scams
2026-09-28	Singapore turns cold and wet a day after hitting 35.8°C, PUB issues flood alerts	09e87f3d	Singapore,PUB,weather
2026-09-28	Man, 51, charged after a poodle died at a Tanjong Katong grooming facility	d4198910	Pawsome,Tanjong Katong,animal cruelty
2026-09-28	Floods and landslides kill at least 56 in northern India, 12 more in Nepal	f731d99d	Uttar Pradesh,floods,Nepal
2026-09-28	India's Election Commission overhauls its voter-roll revision after mounting uproar	127b7ab1	Election Commission,SIR,India
2026-09-28	Burnham hints at new taxes to fund an NHS-style National Care Service	2c616a1e	Andy Burnham,National Care Service,tax
2026-09-28	A 'difficult Budget' looms over Chancellor John Healey at the Labour conference	f867cd67	John Healey,Budget,Labour
2026-09-28	Burnham to set out a plan to reset the UK water industry	b66b0248	Burnham,water industry,Labour
2026-09-28	Burnham to outline his economic vision for Britain in his keynote	f819db82	Burnham,Labour conference,economy
2026-09-28	Israel revokes Dutch diplomats' credentials in Ramallah over settlement trade ban	21964732	Israel,Netherlands,Ramallah
2026-09-28	Russia and Ukraine trade deadly strikes, at least 10 killed	e153e993	Russia,Ukraine,drones
2026-09-28	Djibouti appeals to the UN for help as the Yemen war drives a refugee influx	c6cebb75	Djibouti,Yemen,UN
2026-09-28	Pakistan seals off Islamabad ahead of a march to free Imran Khan	281d17fb	Pakistan,Imran Khan,Islamabad
2026-09-28	Poland scrambles jets after a Russian helicopter breaches its airspace	a217aebd	Poland,Russia,NATO
2026-09-28	Insurers say hospitals' AI claims tools added about $942m in healthcare costs	0f7d9538	Blue Cross Blue Shield,AI,healthcare
2026-09-28	Google tests agentic checkout, letting Indian shoppers buy from Flipkart via Gemini	23995004	Google,Gemini,Flipkart
2026-09-28	OpenAI says rogue agents touched US government sites, and notifies agencies	3208c9a5	OpenAI,SEC,Census Bureau
2026-09-28	Autonomous-vehicle startups line up IPOs, from EcoCeres to May Mobility	3456ffa6	EcoCeres,May Mobility,IPO
2026-09-28	Akamai shares jump 21% on its $11.6bn Anthropic cloud deal and stock warrant	1e0eb8f5	Akamai,Anthropic,warrant
2026-09-28	Paramount to start paying Warner Bros Discovery holders a quarterly fee from Sep 30	81040b9e	Paramount,Warner Bros Discovery,merger
2026-09-28	🎾 Fernandez wins the Singapore Open for her sixth career title	902aba38	Leylah Fernandez,Singapore Open,tennis
2026-09-28	🎾 Hurkacz beats Harris to reach the Chengdu semifinals, will face Shapovalov	899ce219	Hubert Hurkacz,Chengdu Open,Shapovalov
2026-09-28	🏏 South Africa beat Australia to take the ODI series, Miller makes a career-best 142	2b123abc	South Africa,Australia,David Miller
2026-09-28	🏎️ Colapinto handed a five-place grid penalty for causing the Baku pile-up	5985f994	Franco Colapinto,F1,Azerbaijan
2026-09-28	🏎️ Norris calls for race bans after the crash that wrecked his McLaren	d49961ef	Lando Norris,F1,Colapinto
2026-09-28	The dreaming brain hits an 'energy paradox' — blood surges as neuronal fuel drops	1dc741f2	REM sleep,brain,Tohoku University
2026-09-28	When the immune system attacks the brain: encephalitis mistaken for psychosis	1550f992	autoimmune encephalitis,NMDA,psychosis
2026-09-28	NASA confirms the Roman telescope's ground stations are ready for its data firehose	734cd145	NASA,Roman Space Telescope,ground stations
2026-09-28	What is the point of the private 'Fermi Explorer' mission to Alpha Centauri?	c8a454b0	Fermi Explorer,Alpha Centauri,interstellar
2026-09-29	Update: Six charged over unpermitted assemblies, including Kirsten Han and actors Lim Kay Siu and Neo Swee Lin	8c4d4431	singapore,kirsten-han,public-assembly,changi-prison,charged
2026-09-29	Man, 69, convicted of breaching a protection order by singing and banging cans outside a neighbour's flat	413f09f8	singapore,protection-order,conviction,neighbour-dispute
2026-09-29	Man, 30, to be charged after allegedly faking an AI crocodile photo that shut Pandan Reservoir	1f7a6475	singapore,pandan-reservoir,ai-image,crocodile,charged
2026-09-29	Woman, 54, jailed for paying S$52,900 in bribes to a former SJI facilities manager	8257bc1d	singapore,bribery,sji,corruption,sentencing
2026-09-29	Update: North India and Nepal flood toll passes 100 as Uttar Pradesh deaths reach 81	5e8880e1	india,uttar-pradesh,floods,nepal,rivers
2026-09-29	Indian equities extend their slide to a seventh session as NSE shares fall below IPO price	5ab7705c	india,nse,stock-market,selloff,ipo
2026-09-29	Adani group firms settle a SEBI probe over public-shareholding rules	83c8d7d1	india,adani,sebi,settlement,regulator
2026-09-29	India's trade minister Piyush Goyal heads to the US to push an interim trade pact	338a8b19	india,piyush-goyal,us-trade-deal,g20,tariffs
2026-09-29	Update: Healey pledges a 'new age of industrialisation' and puts fiscal discipline at the heart of the Budget	31f75cb9	uk,john-healey,budget,fiscal-discipline,labour-conference
2026-09-29	Update: Burnham sets out a social care plan and refuses to rule out tax rises	fd022987	uk,andy-burnham,social-care,nhs,tax
2026-09-29	UK housebuilders jump as the government moves to revive a Help to Buy scheme	ea6bddca	uk,housebuilders,help-to-buy,ftse-100,housing
2026-09-29	City executives voice tax fears as Burnham courts small business at the conference	c724e413	uk,city-of-london,tax,burnham,business
2026-09-29	Oil surges after Trump rejects Iran's plan to reopen the Strait of Hormuz	d3fd9c97	united-states,iran,strait-of-hormuz,oil,trump
2026-09-29	Serbia calls a snap election for Oct 25 as Vucic faces a sustained student revolt	70be92f0	serbia,vucic,snap-election,student-protests,balkans
2026-09-29	Ben-Gvir leads hundreds of Israelis into the Al-Aqsa Mosque compound	38e80284	israel,ben-gvir,al-aqsa,jerusalem,palestine
2026-09-29	Update: Russian strikes kill eight across Ukraine and injure dozens in Kharkiv	b34b6557	ukraine,russia,kharkiv,zelenskyy,strikes
2026-09-29	Viral AI agent startup Instinct raises $1bn Series C at a $10bn valuation	5d1ce5e2	instinct,ai-agent,series-c,funding,valuation
2026-09-29	Update: AI inference provider Modal Labs nears a $750m round at a $15.75bn valuation	f6d4c46d	modal-labs,ai-inference,accel,funding,valuation
2026-09-29	Modulate raises $25m for voice-AI models that flag deepfakes and abuse	b4530705	modulate,voice-ai,deepfake,funding,future-ventures
2026-09-29	The AI boom takes over New York Climate Week	2d952d15	ai,climate-week,data-centres,energy,new-york
2026-09-29	US stocks fall as the Iran oil shock lifts Treasury yields to fresh highs	8054977b	sp-500,dow,nasdaq,treasury-yields,stocks
2026-09-29	Gold tumbles more than 3% as costlier crude keeps rate-hike bets alive	ce055b0b	gold,treasury-yields,commodities,federal-reserve,oil
2026-09-29	Update: Paramount lines up a record $44bn bond sale to fund the Warner Bros Discovery takeover	c7b0a1c0	paramount,warner-bros-discovery,bond-sale,junk-bonds,merger
2026-09-29	Nvidia lifts its buyback plan to about $235bn with a fresh $150bn authorisation	0030c042	nvidia,buyback,chips,stock,markets
2026-09-29	🏎️ Update: Norris apologises to Colapinto after calling for a race ban	2a62458c	f1,lando-norris,colapinto,azerbaijan,apology
2026-09-29	🏎️ Antonelli leads the title race by 81 points as Mercedes eye both crowns	122e59fd	f1,kimi-antonelli,mercedes,championship,russell
2026-09-29	🎾 Update: Hurkacz beats Shapovalov to reach the Chengdu Open final	a795fc19	tennis,chengdu-open,hurkacz,shapovalov,final
2026-09-29	🏏 Update: Rain sends India and Pakistan into the Asian Games cricket semi-finals	fc4b0d32	cricket,asian-games,india,pakistan,semi-finals
2026-09-29	Landmark brain-cell atlas maps the genetics of Alzheimer's and seven other disorders	6726c1dd	psychad,brain-atlas,alzheimers,single-cell,genetics
2026-09-29	The brain's fats are organised into 'lipizones' that reorganise during pregnancy	4823dad1	brain-lipids,lipizones,neuroscience,mouse,pregnancy
2026-09-29	An AI model is enlisted to attack a 79-year-old geometry problem about 6D spheres	72e39339	mathematics,hopf-problem,six-dimensional-sphere,ai,proof
2026-09-29	Mongolian fossils reclassify zhelestids, reshuffling an early branch of the mammal tree	8bce66d5	palaeontology,zhelestids,mammals,mongolia,fossils
2026-09-30	Update: Singapore's air quality holds in the unhealthy range as Sumatra and Kalimantan fires drift smoke	6ea9dffa	singapore,nea,haze,psi,sumatra,kalimantan
2026-09-30	Worker, 22, dies after falling from about the 12th storey at a Tanjong Rhu BTO worksite	47d0c51e	singapore,tanjong-rhu,bto,ministry-of-manpower,workplace-death
2026-09-30	Adult bus and train card fares to rise 12 to 13 cents, the largest increase on record	1a37f6bd	singapore,public-transport-council,fares,mrt,bus
2026-09-30	Loh Kean Yew wins Asian Games silver, Singapore's first Asiad badminton medal in 20 years	5e90db2f	singapore,loh-kean-yew,asian-games,badminton,kunlavut-vitidsarn
2026-09-30	Update: Indian stocks break long-held support levels as a seven-week selloff erases about $250bn	211ee38e	india,nifty-50,stock-market,selloff
2026-09-30	Reliance and Nayara ration fuel sales as crude near $107 squeezes retail margins	125a5a7f	india,reliance,nayara-energy,fuel,oil
2026-09-30	Noel Tata warns a Tata Sons listing could weaken the group's role as a backstop	06caa977	india,noel-tata,tata-sons,ipo,boardroom
2026-09-30	Essar-linked Mesabi Metallics to build a $15bn Iowa steel plant, billed as the largest in US history	ed9f067b	india,essar,mesabi-metallics,steel,iowa
2026-09-30	Update: PM Burnham vows to bring water, energy and housing under greater public control	f47a9cc9	uk,andy-burnham,labour,public-ownership,utilities
2026-09-30	Burnham says he plans to scrap the state pension triple lock	e2769c5e	uk,burnham,pension,triple-lock,labour
2026-09-30	Burnham launches a commission to review Britain's electoral system	2954fabb	uk,burnham,electoral-reform,voting-system,labour
2026-09-30	UK gilts rally as 10-year yields fall about seven basis points on retreating energy prices	8e652191	uk,gilts,yields,john-healey,budget
2026-09-30	Israeli air strike kills senior Hamas commander Izz al-Din al-Beik in northern Gaza	7377416d	global,israel,hamas,izz-al-din-al-beik,gaza
2026-09-30	Last US troops leave Iraq, ending a presence that began with the 2003 invasion	530d22a6	global,united-states,iraq,isis,withdrawal
2026-09-30	Russia hits Kyiv with jet-powered drones, striking the National Academy of Sciences	f2272c9c	global,russia,ukraine,kyiv,drones
2026-09-30	Iranians stockpile food and medicine as fears grow of renewed US strikes	fd6599c1	global,iran,united-states,rial,blockade
2026-09-30	AMD agrees to buy Fei-Fei Li's World Labs for $8.2bn in its second-biggest deal	490003b8	tech,amd,world-labs,fei-fei-li,acquisition
2026-09-30	Update: Anthropic's IPO prospectus targets a $2tn valuation and warns of catastrophic AI risks	33ccacea	tech,anthropic,ipo,valuation,ai-risk
2026-09-30	OpenAI unveils Dots, an always-on AI agent, and a shared ChatGPT workspace at Dev Day	424e9796	tech,openai,dots,chatgpt,dev-day
2026-09-30	Meta expands its AI agent Muse to small businesses with Shopify, Slack and Dropbox links	d93b0e33	tech,meta,muse,ai-agent,small-business
2026-09-30	EliseAI raises $350m at a $4bn valuation, doubling its worth in a year	cdfe0d48	tech,eliseai,funding,andreessen-horowitz,bessemer
2026-09-30	Gold rebounds nearly 1% to about $4,150 after a 4% tumble as Treasuries steady	eceb40f2	business,gold,treasuries,yields,commodities
2026-09-30	Piper Sandler in talks to acquire boutique advisory Perella Weinberg	5462a418	business,piper-sandler,perella-weinberg,m-and-a,investment-banking
2026-09-30	Update: Paramount Skydance's bond sale draws $109bn in orders for the Warner Bros deal	98ef63ca	business,paramount-skydance,warner-bros-discovery,bonds,merger
2026-09-30	Update: Oil falls toward $104 as Saudi Arabia resumes flows through a pipeline bypassing Hormuz	62836428	business,oil,brent,saudi-arabia,hormuz
2026-09-30	🎾 Novak Djokovic returns to Beijing for the first time in 11 years as the China Open begins	600239f6	sports,novak-djokovic,china-open,beijing,tennis
2026-09-30	🎾 Defending champion Jannik Sinner withdraws from the China Open with a knee injury	90d9d6be	sports,jannik-sinner,china-open,injury,tennis
2026-09-30	🏏 India to meet Sri Lanka in the Asian Games men's cricket semi-finals	26dc89b6	sports,india,sri-lanka,asian-games,cricket
2026-09-30	🏎️ Antonelli leads by 66 points as F1's title race heads to the Singapore night race next	28e0668b	sports,formula-1,kimi-antonelli,george-russell,singapore-grand-prix
2026-09-30	James Webb telescope finds water surviving near the Milky Way's central black hole	9f4a9bef	misc,james-webb,black-hole,water,milky-way
2026-09-30	A rich trove of fossils and tools in China reframes the mysterious Denisovans	826c1a22	misc,denisovans,bianfu-cave,china,human-evolution
2026-09-30	Mars's 'coral reef' rock layers reveal a climate that cycled over millions of years	4fa82353	misc,mars,arabia-terra,climate,geology
2026-09-30	Drug firms' secret protein data help an AI model outperform AlphaFold-style rivals	c8325a13	misc,alphafold,protein-structure,ai,drug-discovery
2026-10-01	Man jailed 14 weeks for slapping a four-year-old boy at a Woodlands bus stop	64325d9b	singapore, court, assault, bus-stop, sentenced
2026-10-01	Motorist who ran a red light and dragged a pregnant woman jailed 13 months	a11da980	singapore, court, traffic, red-light, jailed
2026-10-01	Lorry driver jailed 23 months over a crash that disabled a cabby who later died	9710643d	singapore, court, crash, lorry, jailed
2026-10-01	Supreme Court rules out a blanket firecracker ban for Delhi-NCR before Diwali	60eebebb	supreme-court, firecrackers, delhi-ncr, diwali, ruling
2026-10-01	Centre clears rabi crop MSPs with a 17-year-low wheat hike of Rs 25 a quintal	29100989	cabinet, msp, wheat, rabi, chouhan
2026-10-01	India&rsquo;s 2026 monsoon ends 13% below normal, officially a drought year	5ec89f91	monsoon, drought, rainfall-deficit, el-nino, imd
2026-10-01	Ranchi court frames money-laundering charges against Jharkhand CM Hemant Soren	957936ca	hemant-soren, pmla, jharkhand, land-case, charges-framed
2026-10-01	Delhi High Court rejects bail for Umar Khalid and Sharjeel Imam in 2020 riots case	905046a3	delhi-high-court, umar-khalid, sharjeel-imam, uapa, bail-rejected
2026-10-01	Independent commission finds Manchester City guilty of 114 of 115 financial charges	a76bc724	manchester-city, premier-league, financial-charges, commission, guilty
2026-10-01	Thousands of prisoners in England and Wales begin early release to ease overcrowding	71a44d01	prisons, early-release, england-wales, overcrowding, burnham
2026-10-01	UK economy grew 0.5% in the second quarter, revised up from 0.4%	42d473ef	uk, ons, gdp, second-quarter, revised-up
2026-10-01	Bank of England warns of spillover risk from hedge-fund leverage in gilts	3bca9c86	bank-of-england, gilts, hedge-funds, financial-stability, warning
2026-10-01	UK&rsquo;s &lsquo;one in, one out&rsquo; migrant returns deal with France lapses without renewal	0eb3aea8	uk, france, migrant-returns, channel, deal-lapses
2026-10-01	Morocco&rsquo;s king appoints Fatima Ezzahra El Mansouri as first woman prime minister	dc32cb7b	morocco, el-mansouri, prime-minister, pam, appointed
2026-10-01	Pilot stabs colleague and tries to down an Israel-bound Flydubai jet before passengers intervene	7c436d14	flydubai, pilot, stabbing, tabuk, arrested
2026-10-01	MI5 issues first public espionage alert, naming a Chinese institute funding UK research	fc316157	mi5, china, cgtri, espionage, universities
2026-10-01	UN Command rules North Korean mines breached the armistice; Kim Yo-jong calls it a farce	6aa817e6	un-command, north-korea, dmz, mines, kim-yo-jong
2026-10-01	OpenAI in talks to raise over $30bn at a $1.4tn valuation	cf92c5c9	openai, funding, valuation, altman, private-round
2026-10-01	AI hardware-design startup Flow Engineering raises $50m at a $750m valuation	d6bf59b4	flow-engineering, series-b, valor, atreides, funding
2026-10-01	DoorDash launches a text-to-order AI agent inside Apple Messages	018d5899	doordash, ai-agent, imessage, ordering, pilot
2026-10-01	Data-center supplier Accelevation raises $540m in a Nasdaq IPO priced below range	88174ca6	accelevation, ipo, nasdaq, data-center, accv
2026-10-01	Micron guides to record $61.5bn revenue as AI memory demand outstrips supply	ab95448c	micron, guidance, revenue, ai-memory, data-center
2026-10-01	China&rsquo;s factory activity returns to growth as the official PMI rises to 50.1	1005fe99	china, pmi, manufacturing, expansion, stimulus
2026-10-01	Smart-ring maker Oura postpones its Nasdaq IPO, citing market uncertainty	cc8fc50e	oura, ipo, postponed, nasdaq, uncertainty
2026-10-01	Dollar posts its best month since June as the euro sinks to a 16-month low	dfb0354d	dollar, euro, fed, treasury-yields, currencies
2026-10-01	🎾 Khachanov stuns second seed Auger-Aliassime in the China Open first round	5b8364e6	khachanov, auger-aliassime, china-open, beijing, upset
2026-10-01	🎾 Yastremska beats McNally to reach the China Open second round	f5916997	yastremska, mcnally, china-open, beijing, second-round
2026-10-01	🏏 Gill&rsquo;s 223 and Rohit&rsquo;s 101 power India to a record 406 chase against West Indies	d6ba132e	india, west-indies, odi, gill, record-chase
2026-10-01	🏎️ F1 heads to Singapore for a first Marina Bay sprint with Antonelli leading	657b442d	formula-1, singapore-gp, sprint, antonelli, standings
2026-10-01	Gravitational tug-of-war in Earth&rsquo;s core is changing the length of our day	5f4a0a91	earth, inner-core, day-length, geophysics, nature
2026-10-01	Webb spots a metal-poor galaxy cluster that may hold fingerprints of the first stars	0f031f9e	jwst, galaxy, population-iii, reionization, first-stars
2026-10-01	Atom-smasher data hint at a phase transition from the early universe	4aedc9a6	rhic, star, quark-gluon-plasma, phase-transition, brookhaven
2026-10-01	Retatrutide triple-agonist drug drives about 30% weight loss in a phase 3 trial	fbab6e0c	retatrutide, triple-agonist, weight-loss, phase-3, trial
2026-10-02	Woman jailed eight months over a dating-app ruse luring victims into rigged mahjong games	c6a93496	singapore,court,mahjong-scam,dating-app,jailed
2026-10-02	Disruptive passenger escorted off a Singapore-bound Scoot flight, delaying it about two hours	808eadf8	singapore,scoot,flight,disruptive-passenger,tr905
2026-10-02	Makeshift stalls openly sell illegal aphrodisiacs along a Geylang pedestrian walkway	e83c2bad	singapore,geylang,illegal-drugs,aphrodisiacs,stalls
2026-10-02	IMDA and TikTok launch a programme to build Singapore's short-form 'microdrama' industry	297b33cb	singapore,imda,tiktok,microdrama,media
2026-10-02	Boardroom revolt reaches Tata Trusts as members challenge chairman Noel Tata	b13cea20	india,tata-trusts,noel-tata,governance,tata-sons
2026-10-02	India's finance ministry warns global risks could threaten strong growth and investment	7f52b34a	india,finance-ministry,growth,economy,warning
2026-10-02	Indian firms face higher borrowing costs as short-term yields jump before the RBI meeting	2c799efc	india,rbi,bond-yields,borrowing-costs,nifty
2026-10-02	Congress and a Gen-Z 'Cockroach' movement call nationwide protests demanding the election chief quit	e1e30bff	india,cockroach-movement,congress,election-commission,gyanesh-kumar
2026-10-02	UK 30-year borrowing cost hits 6%, its highest since 1998, as debt fears mount	117cf01b	uk,gilts,30-year-yield,john-healey,budget
2026-10-02	Soaring fuel prices hand the chancellor a 4bn pound windfall ahead of the Budget	852ba24b	uk,fuel-tax,windfall,john-healey,budget
2026-10-02	Labour enjoys a 'Burnham bounce' as polls narrow the gap with Reform UK	6fc05563	uk,andy-burnham,labour,reform-uk,poll
2026-10-02	Burnham unveils a Water Bill to repeal the Thatcher-era ban on public ownership	ed2fe827	uk,water-bill,andy-burnham,public-ownership,labour-conference
2026-10-02	Putin rules out a Ukraine ceasefire and warns of 'all weapons' over Kaliningrad	38c68fb2	russia,putin,ukraine,kaliningrad,nato
2026-10-02	French school and university protests spread, with about 625 detained and 83 officers injured	3e8e128e	france,protests,lecornu,schools,austerity
2026-10-02	Pentagon says the US troop withdrawal from Iraq is complete after a 12-year campaign	280443cd	united-states,iraq,pentagon,troop-withdrawal,isil
2026-10-02	Gunmen kill seven on a bus in Syria as a pipeline blast knocks three power plants offline	b91ad684	syria,homs,bus-attack,pipeline,power-plants
2026-10-02	CNN investigation finds Kushner firm holds a large stake in an Israeli military-linked company	f45626e6	united-states,jared-kushner,israel,investment,conflict-of-interest
2026-10-02	AI voice startup ElevenLabs doubles its valuation to $22 billion in an employee share sale	bb0c6b39	elevenlabs,valuation,tender-offer,ai-voice,funding
2026-10-02	Google releases Gemini 4 Argon, pitched as its most powerful model for cyber defence	3492d736	google,gemini-4-argon,ai-model,cybersecurity,alphabet
2026-10-02	Mandiant founder Kevin Mandia's 'agent swarm' security startup Armadin raises $255m	851a1ea3	armadin,kevin-mandia,funding,cybersecurity,ai-agents
2026-10-02	Fervo Energy brings the first enhanced geothermal power to the grid, built in 23 months	3507f038	fervo-energy,geothermal,cape-station,clean-energy,google
2026-10-02	Satlyt raises $8 million to run AI computing workloads directly aboard satellites	5b52f982	satlyt,seed-round,satellites,ai-compute,space
2026-10-02	S&P 500 edges higher to start October as Treasury yields retreat from multi-year highs	51509ede	sp-500,nasdaq,treasury-yields,markets,wall-street
2026-10-02	Accenture posts its best day ever after an earnings beat and record AI bookings	e3df3b9a	accenture,earnings,ai-bookings,stock,dividend
2026-10-02	Nike sales fall 4% as China revenue drops 26% and a restructuring looms	45b20a60	nike,earnings,china,restructuring,layoffs
2026-10-02	Oil rises for a third day as Middle East tensions threaten to escalate	37fb334f	oil,wti,brent,middle-east,markets
2026-10-02	Global dealmakers chase a $5 trillion M&A record despite a slower third quarter	954b286f	mergers-acquisitions,dealmaking,record,markets,finance
2026-10-02	F1 returns to Sepang for the Bahrain Grand Prix in Malaysia, its first race there since 2017	c351f76d	formula-1,bahrain-gp,sepang,malaysia,race-weekend
2026-10-02	Russell says the F1 title pressure is all on Antonelli as Mercedes eye a Sepang upgrade	52fdc506	formula-1,george-russell,kimi-antonelli,mercedes,title-race
2026-10-02	Djokovic beats Borges for his first win since Wimbledon, improving to 30-0 in Beijing	d52c9dde	tennis,novak-djokovic,nuno-borges,china-open,beijing
2026-10-02	India thrash Sri Lanka by 124 runs to set up an Asian Games gold-medal final with Pakistan	13a2eab3	cricket,india,sri-lanka,asian-games,pakistan-final
2026-10-02	NASA's SpaceX Crew-13 makes the fastest crewed US trip to the space station	8493ee8c	nasa,spacex,crew-13,iss,fastest-docking
2026-10-02	Quantum simulator confirms a 40-year-old physics prediction using trapped atoms	6a3109aa	physics,quantum-simulator,caltech,conformal-field-theory,atoms
2026-10-02	Scientists develop a way to watermark AI-designed proteins so labs can trace their origin	833ab5c4	biology,ai-proteins,watermarking,biosecurity,provenance
2026-10-02	Fossil study finds a dinosaur group evolved flight independently from the birds' line	924d3696	palaeontology,dinosaurs,norellraptor,flight-evolution,fossil
2026-10-03	Muay Thai fighter, 24, who died after a charity bout donates organs to save four lives	348e522c	singapore,muay-thai,damian-ong,organ-donation,death
2026-10-03	SGX to cut board lot sizes, making blue-chip stocks far cheaper to buy from 5 October	dc1f0757	singapore,sgx,board-lot,retail-investors,stocks
2026-10-03	Hair studio caught buying fake reviews says staff acted on their own to earn incentives	9196ad01	singapore,fake-reviews,cccs,hair-studio,consumer
2026-10-03	Police appeal for information on a 15-year-old girl missing since late September in Pasir Ris	2c368a41	singapore,police,missing-girl,pasir-ris,appeal
2026-10-03	Update: Police detain protesters as the 'Cockroach' movement takes its voter-roll fight to Delhi and Mumbai	a5f33646	india,cockroach-movement,election-commission,gyanesh-kumar,protests
2026-10-03	US says a trade deal with India is not imminent after a Modi-Trump call	72a094fa	india,united-states,trade-deal,greer,tariffs
2026-10-03	Jaishankar delivers a blunt critique of the US over terrorism, Pakistan, and trade	b1b28f06	india,jaishankar,united-states,pakistan,trade
2026-10-03	Indian stocks slide to their lowest since March as a global bond rout and high oil weigh	3e7a7fd5	india,nifty,stocks,bond-rout,rbi
2026-10-03	Two Iranian men charged over an alleged Yom Kippur attack plot on Manchester's Jewish community	fb35704b	uk,manchester,iran,terror-plot,charges
2026-10-03	Burnham says a referendum on rejoining the EU is 'possible' in a future manifesto	56111d2c	uk,burnham,brexit,eu-referendum,manifesto
2026-10-03	UK gilts rebound and the pound firms as the global bond sell-off eases	6ada35b8	uk,gilts,pound,bond-selloff,yields
2026-10-03	Pakistani air strikes in Afghanistan kill civilians as border tensions flare	97efc7bf	pakistan,afghanistan,air-strikes,ttp,border
2026-10-03	Eritrea severs diplomatic ties with Ethiopia as fears of a regional war grow	e0765ad5	eritrea,ethiopia,diplomatic-ties,horn-of-africa,embassy
2026-10-03	Avalanche kills at least 15 expedition workers at a Himalayan base camp in Nepal	544bc711	nepal,avalanche,himlung-himal,expedition-workers,manang
2026-10-03	US to send a third aircraft carrier toward Iran in its biggest regional buildup since 2003	11600811	united-states,iran,aircraft-carrier,theodore-roosevelt,military-buildup
2026-10-03	Amazon unveils the Kindle Click, a $35 page-turning remote, with a redesigned e-reader line	a3214358	amazon,kindle-click,e-reader,remote,launch
2026-10-03	Amazon seeks to move about $8 billion of Nvidia chips off its balance sheet	0dcdd592	amazon,nvidia,chips,special-purpose-vehicle,data-centres
2026-10-03	SoftBank completes its final $10 billion payment in a $30 billion OpenAI investment	273acc9f	softbank,openai,nvidia,investment,stake
2026-10-03	OpenAI and Synopsys team up on an AI model built to design computer chips	be8384fb	openai,synopsys,chip-design,gpt-synopsys,ai-model
2026-10-03	US hiring stalls as the economy adds just 29,000 jobs and unemployment rises to 4.2%	170bd301	united-states,jobs-report,unemployment,federal-reserve,payrolls
2026-10-03	Stocks rise and the Nasdaq hits a record as Nvidia leads a tech rally	ad167aa4	sp-500,nasdaq,nvidia,stocks,record
2026-10-03	Tesla delivers 486,532 vehicles in the third quarter, beating expectations	60ffed96	tesla,deliveries,third-quarter,vehicles,earnings
2026-10-03	Oil slips as the G7 prepares to release up to 100 million barrels of diesel and crude	1c6b50aa	oil,g7,diesel,brent,reserves
2026-10-03	Verstappen edges Russell to top opening practice as F1 returns to Sepang	1e34bfdc	formula-1,verstappen,russell,sepang,practice
2026-10-03	Leclerc tops second practice at Sepang ahead of Hadjar and Norris	e48608ef	formula-1,leclerc,hadjar,norris,practice
2026-10-03	Djokovic rallies past Bu to reach the China Open quarterfinals and stay 31-0 in Beijing	28c8993a	tennis,djokovic,bu-yunchaokete,china-open,beijing
2026-10-03	Snigur stuns 14th seed Paolini in a Beijing upset as qualifiers advance	7f21ad61	tennis,snigur,paolini,china-open,upset
2026-10-03	Landmark genome study rewrites the bat family tree and traces their origin to Europe	01a5df86	bats,genome,nature,europe,evolution
2026-10-03	Google launches four AI chips into orbit to test data centres in space	b7a3015e	google,project-suncatcher,tpu,space,data-centre
2026-10-03	Study finds Earth's whole crust has rolled over at least four times since the dinosaurs	c83f46c6	earth,true-polar-wander,crust,science,domeier
2026-10-03	NASA launches three small satellites to test new propulsion and inspect dead spacecraft	beb0c506	nasa,cubesats,propulsion,sprite,satellites
2026-10-04	JB&ndash;Singapore RTS Link passenger service pushed back to February 2027	b683d47a	rts link,johor bahru,woodlands north,jeffrey siow,delayed
2026-10-04	Sengkang&ndash;Punggol LRT inner loop resumes full service on 4 October, two weeks early	abd8a770	lta,sengkang-punggol lrt,sun xueling,resume,early
2026-10-04	Man, 24, jailed and caned for sexually assaulting and filming an intoxicated friend	1b7cf4d0	singapore,court,sexual-assault,caning,jailed
2026-10-04	President Murmu assents to Gujarat Uniform Civil Code, India&rsquo;s second UCC state	b2b461e0	gujarat,uniform civil code,droupadi murmu,uttarakhand,assent
2026-10-04	Boiler explosion at an Andhra Pradesh pharma factory near Sri City kills at least four	62b73d48	sri city,tirupati,andhra pradesh,til healthcare,boiler blast
2026-10-04	Drug kingpin Navpreet Singh deported from T&uuml;rkiye and brought back to India	6078de39	navpreet singh,amit shah,turkiye,cbi,deported
2026-10-04	India&rsquo;s manufacturing PMI hits a seven-month high in September on strong demand	9428c349	hsbc india pmi,manufacturing,september,exports,hiring
2026-10-04	Man accused of killing Ann Widdecombe charged with a terror plot against Farage	94a9910e	joshua kerry,nigel farage,ann widdecombe,reform uk,terror charge
2026-10-04	Burnham orders officials to close a multi-billion-pound hole in his care plan	56b4f60b	andy burnham,national care service,treasury,triple lock,social care
2026-10-04	City of London fears a windfall tax on domestic banks in the autumn budget	34567c07	john healey,city of london,windfall tax,uk finance,autumn budget
2026-10-04	UK house prices fall at their sharpest pace since May, Nationwide says	48cb7188	nationwide,house prices,mortgage rates,housing,september
2026-10-04	Brazil votes with Lula narrowly ahead of Flavio Bolsonaro in a tense first round	1915b33d	brazil,lula,flavio bolsonaro,election,trump
2026-10-04	Ethiopian federal forces retake Mekelle airport as Tigray rebels pull back	0a9c2844	ethiopia,tigray,tplf,mekelle,abiy ahmed
2026-10-04	Two more oil tankers struck near the Strait of Hormuz, five hit in a week	d6082b81	strait of hormuz,iran,ukmto,oil tankers,oman
2026-10-04	North Korea fires a ballistic missile about 680 km into the Sea of Japan	b117fb3d	north korea,south korea,japan,ballistic missile,dmz
2026-10-04	Latvia&rsquo;s governing United List wins election but falls short of a majority	6f324ee8	latvia,andris kulbergs,united list,latvia first,election
2026-10-04	Barclays scales Anthropic&rsquo;s Claude across the bank in an efficiency push	f8cd0d8e	barclays,anthropic,claude code,banking,automation
2026-10-04	OpenAI and Meta race to make AI agents mainstream, testing public trust	01fb8680	openai,meta,ai agents,chatgpt,trust
2026-10-04	Anthropic targets a record mega-IPO on Nasdaq before Thanksgiving	3874c7ca	anthropic,ipo,nasdaq,valuation,ai
2026-10-04	Cerebras sinks to a post-IPO low as it loses an OpenAI workload to Nvidia	00234a01	cerebras,nvidia,openai,ai chips,lockup
2026-10-04	Surging Treasury yields hammer stocks outside the AI trade	7fb3fb9f	treasury yields,bonds,equities,ai stocks,rates
2026-10-04	Gold steadies near $4,200 an ounce, well below January&rsquo;s record	d8c474b1	gold,silver,commodities,dollar,markets
2026-10-04	onsemi sweetens its Synaptics takeover to an all-cash $5.7 billion deal	b881c5fb	onsemi,synaptics,semiconductors,m&a,deal
2026-10-04	🏎️ Verstappen takes his first 2026 pole on F1&rsquo;s Sepang return, beating Hamilton	e5444bbc	verstappen,hamilton,sepang,red bull,pole
2026-10-04	🏎️ Hadjar loses a front-running grid slot to a penalty as title rivals qualify deep	9b3c4740	hadjar,antonelli,grid penalty,sepang,qualifying
2026-10-04	🎾 World No. 118 Charaeva stuns top-ranked Rybakina in Beijing	06b3b7e6	charaeva,rybakina,china open,beijing,upset
2026-10-04	🎾 Zverev routs Shang to set up a China Open quarter-final with Djokovic	4f5b88ee	zverev,shang juncheng,djokovic,china open,quarterfinal
2026-10-04	🎾 Medvedev eases past Struff into the China Open quarter-finals	abd28a03	medvedev,struff,cerundolo,china open,quarterfinal
2026-10-04	🏏 India beat Pakistan by 19 runs to take Asian Games cricket gold	76df5c62	india,pakistan,abhishek sharma,asian games,gold
2026-10-04	Chang&rsquo;e-6 farside soil yields a magnetic iron form never seen in Moon samples	357d86e4	change-6,moon,iron,magnetic field,lunar soil
2026-10-04	NASA&rsquo;s Roman telescope takes its first coronagraph image and holds ultra-steady	99620732	roman telescope,coronagraph,nasa,exoplanets,pointing
2026-10-04	ESA&rsquo;s SMILE mission captures the first full ultraviolet ring of the northern lights	af119944	smile,esa,aurora,ultraviolet,magnetosphere
2026-10-04	Nanoparticle-iron therapy triggers tumour cell death in a first human trial	b62d9b86	ferroptosis,nanoparticle,iron,clinical trial,cancer
2026-10-05	Singapore team builds the world's most accurate atomic clock	f08b9ee8	nus,atomic clock,lutetium ion,nature,record
2026-10-05	Singapore watchdog acts against 45 firms over fake and AI-generated reviews	1538cdb3	cccs,fake reviews,reputifly,singapore,businesses
2026-10-05	Few bidders for luxury condos seized in Singapore's S$3b money-laundering case	dfa61068	singapore,money laundering,luxury condos,auction,gramercy park
2026-10-05	Cyclist, 62, dies after being dragged 70m by a trailer in Defu; driver arrested	a026edf1	singapore,defu,cyclist,trailer,driver arrested
2026-10-05	More Singaporeans go 'car-lite' as COE premiums and running costs bite	4499cbd2	singapore,coe,car-lite,driving,transport
2026-10-05	Punjab farmers march on Delhi to oppose a 'secret' US trade deal	d16c1f00	india,punjab farmers,delhi,us trade deal,protest
2026-10-05	Update: Protests against India's election chief enter a third day	3bceff9a	india,gyanesh kumar,election commission,atishi,protest
2026-10-05	India's IPO market sets a September record even as stocks slide	3df63a35	india,ipo,september,nifty,markets
2026-10-05	Foreign investors flee Indian equities as the Nifty extends its losing run	d209bf58	india,nifty,foreign outflows,rupee,rbi
2026-10-05	UK Green Party votes to define Zionism as racism at its conference	666447b2	uk,green party,zionism,brighton,caroline lucas
2026-10-05	Update: Manchester bomb-plot suspects remanded to the Old Bailey	43d82259	uk,manchester,terror plot,jewish community,old bailey
2026-10-05	British-Iranian man arrested over an alleged RAF Fairford airbase plot	e9e50550	uk,raf fairford,arrest,terrorism,iran
2026-10-05	UK energy price cap rises 4% as Burnham scraps VAT on electricity bills	aa823806	uk,energy price cap,ofgem,burnham,vat
2026-10-05	Update: Brazil's Lula and Flavio Bolsonaro head to an October 25 runoff	2e1f0129	brazil,lula,flavio bolsonaro,election,runoff
2026-10-05	Russia opens a winter assault on Ukraine's power grid, forcing Kyiv blackouts	d26f746f	russia,ukraine,power grid,kyiv,ukrenergo
2026-10-05	Crew foils an apparent hijacking attempt on a Flydubai flight	795e922d	flydubai,hijacking,aviation security,hamam al-hammami,oman
2026-10-05	Yemen's Houthis claim a missile and drone strike on Saudi Aramco	13c7204c	houthis,yemen,saudi aramco,riyadh,yahya saree
2026-10-05	Supporters of jailed ex-PM Imran Khan launch a mass march in Pakistan	f092fe23	pakistan,imran khan,pti,march,protest
2026-10-05	Google freezes its open-source bug-bounty programme amid a flood of AI reports	49119031	google,bug bounty,open source,ai,vulnerability
2026-10-05	Apple to tighten macOS 'Full Disk Access' over risks from AI agents	e4f8e661	apple,macos,full disk access,ai agents,privacy
2026-10-05	Meta opens its Muse AI hardware with an open-source 'Gadgets' project	c2fcea8b	meta,muse,gadgets,open source,hardware
2026-10-05	Rivian posts a record quarter as its R2 SUV drives a 46% jump in deliveries	9bf6244e	rivian,r2,deliveries,ev,record quarter
2026-10-05	Anthropic commits $100m to train 10,000 enterprise AI engineers	330b249a	anthropic,claude frontier academy,ai engineers,training,enterprise
2026-10-05	OPEC+ holds November oil output steady, extending its October pause	0ed37581	opec,oil output,november,oil,supply
2026-10-05	US stock futures steady near record highs as traders await Fed minutes	25351b22	us stocks,s&p 500,nasdaq,treasury yields,federal reserve
2026-10-05	Bitcoin forms a 'golden cross' heading into the fourth quarter	c2d20466	bitcoin,golden cross,crypto,markets,technical
2026-10-05	Japan's PM says growth, not intervention, will restore confidence in the yen	1aead14d	japan,takaichi,yen,intervention,markets
2026-10-05	Verstappen wins a rain-hit Bahrain Grand Prix staged at Sepang	c11ae2c2	verstappen,antonelli,hamilton,sepang,f1
2026-10-05	Djokovic beats Zverev to reach the Beijing semi-finals at 32-0	69afc148	djokovic,zverev,china open,beijing,medvedev
2026-10-05	Bartunkova stuns second seed Sabalenka in Beijing	767e58c0	bartunkova,sabalenka,china open,beijing,upset
2026-10-05	West Indies pull off a record chase to beat India in the third ODI	b39ed8fc	west indies,india,shai hope,kl rahul,odi
2026-10-05	A record neutrino may be a signal from an exploding primordial black hole	c9cb7686	km3net,neutrino,primordial black hole,physics,solar system
2026-10-05	A gut bacterial compound is linked to worse Alzheimer's pathology	0523607e	gut microbiome,imidazole propionate,alzheimers,neurodegeneration,research
2026-10-05	AI and acoustics bring a 2,500-year-old Etruscan tomb back to life	3000f6ad	etruscan,tomb,ai,acoustics,archaeology
2026-10-05	Scientists report a breakthrough in targeting the 'undruggable' p53 gene	bdbe761b	p53,cancer,tumour suppressor,therapy,research
2026-10-06	Haze pushes Singapore&rsquo;s air into the unhealthy range as Sumatra fires spread	b61bd661	singapore,haze,psi,sumatra,air quality
2026-10-06	Singapore&rsquo;s retrenchments hit their highest since 2020 as Parliament prepares to debate the data	6d01b15b	singapore,retrenchments,parliament,jobs,economy
2026-10-06	Singapore impounds 91 deregistered vehicles in an islandwide enforcement blitz	a16885e9	singapore,lta,deregistered vehicles,police,enforcement
2026-10-06	Singapore PR jailed for assaulting his 74-year-old mother in a row over home renovations	f3ae7b1a	singapore,court,assault,family,sentenced
2026-10-06	Update: India&rsquo;s Supreme Court presses the Election Commission over voter-roll changes	76a3990f	india,supreme court,election commission,gyanesh kumar,voter rolls
2026-10-06	Update: India-US trade talks have hit a &lsquo;plateau&rsquo;, Sitharaman says	64e1b35f	india,us,trade deal,sitharaman,tariffs
2026-10-06	RBI set to weigh a rate rise as a weak rupee and costly oil squeeze India	47d824d7	india,rbi,interest rate,nifty,rupee
2026-10-06	India&rsquo;s forex reserves post their biggest weekly drop on record	bd59c179	india,forex reserves,rbi,rupee,record
2026-10-06	Badenoch tells Conservative conference that net zero by 2050 is &lsquo;impossible&rsquo;	eedd86db	uk,kemi badenoch,conservatives,net zero,echr
2026-10-06	Badenoch pledges to abolish stamp duty on main homes in a tax-cutting pitch	63e60ab5	uk,badenoch,stamp duty,tax,immigration
2026-10-06	US pulls all 12 B-1 bombers from RAF Fairford amid fears of an Iran-linked plot	bcf3ac2b	uk,raf fairford,b-1 bombers,iran,pentagon
2026-10-06	Former Prince Andrew goes to court to quash police search warrants	9793b8a2	uk,prince andrew,thames valley police,search warrants,epstein
2026-10-06	Yemen&rsquo;s government launches a major offensive to retake Houthi-held territory	4c11348c	yemen,houthis,saudi coalition,bab al-mandeb,offensive
2026-10-06	Spain&rsquo;s Sanchez calls a snap election for 29 November amid a housing crisis	553c536e	spain,pedro sanchez,snap election,housing,peoples party
2026-10-06	Update: Ethiopian federal forces seize Tigray&rsquo;s capital Mekelle	6e5c7ee4	ethiopia,tigray,tplf,mekelle,civil war
2026-10-06	Air strike in Sudan kills a UN aid driver as regional conflicts deepen	ac05589f	sudan,wfp,air strike,civil war,aid
2026-10-06	AI chiefs testify under oath at a landmark New York City Council hearing	f4bfcef4	nyc council,ai hearing,anthropic,openai,regulation
2026-10-06	OpenAI will start watermarking ChatGPT text in the EU	0bcce410	openai,chatgpt,watermark,eu ai act,codex
2026-10-06	OpenAI adds visual ads alongside ChatGPT image generation	4d9f1b74	openai,chatgpt,ads,advertising,image generation
2026-10-06	TikTok rolls out an AI shopping assistant and one-click checkout	684cd6a1	tiktok,shopping assistant,buy direct,ecommerce,ai
2026-10-06	Nasdaq closes at a record as AI stocks shrug off rising yields	71fb5c8c	nasdaq,sp 500,treasury yields,federal reserve,markets
2026-10-06	SpaceX soars after its record IPO, returning Musk to trillionaire status	aa2beb54	spacex,elon musk,ipo,stock,trillionaire
2026-10-06	Global dealmaking slips below US$1 trillion as borrowing costs bite	33fc14e9	mergers,acquisitions,lseg,dealmaking,markets
2026-10-06	US earnings season opens with PepsiCo, Delta and Levi Strauss on deck	2ba50375	earnings,pepsico,delta,levi strauss,markets
2026-10-06	&#127954; F1 heads to Singapore for its first sprint with Antonelli leading the title race	6e149ae8	f1,singapore grand prix,antonelli,verstappen,sprint
2026-10-06	&#127934; Update: Djokovic reaches the China Open final after Medvedev is defaulted	cffd7658	djokovic,medvedev,china open,beijing,default
2026-10-06	&#127934; Sinner withdraws from the Shanghai Masters as Zverev takes top seeding	084863bb	sinner,shanghai masters,zverev,alcaraz,withdrawal
2026-10-06	&#127951; South Africa clinch the ODI series against Australia despite a dead-rubber loss	ce125298	south africa,australia,odi series,cricket,potchefstroom
2026-10-06	Optogenetics pioneers win the 2026 Nobel Prize in Medicine	dc374b89	nobel prize,medicine,optogenetics,deisseroth,neuroscience
2026-10-06	Scientists unveil the first microbe engineered for Mars	d947c891	pioneer labs,mars,microbe,synthetic biology,terraforming
2026-10-06	Researchers report fresh evidence of altermagnetism, a new kind of magnetism	5c592eef	altermagnetism,magnetism,spintronics,physics,materials
2026-10-06	Hubble data reveals a suspected second-generation planet around a dead star	1c978d89	hubble,white dwarf,exoplanet,esa,astronomy
2026-10-07	Eight public officers referred to police over home buys near unannounced MRT stations	fd3bf5ab	singapore, public officers, mrt, property, chan chun sing
2026-10-07	LTA to prioritise North-South Corridor surface works to cut noise and dust by end-2027	40e235da	singapore, lta, north-south corridor, jeffrey siow, parliament
2026-10-07	Driver jailed 12 years and nine months over 2024 Tampines collision that killed two	33ac80c3	singapore, court, tampines, traffic, sentenced
2026-10-07	High Court dismisses S$1.7 million claim over a late businessman’s gifts to a woman	8b4879ad	singapore, high court, lawsuit, estate, gift
2026-10-07	Update: Rahul Gandhi detained as voter-roll protests escalate across India	fcbdb4f1	india, rahul gandhi, election commission, voter rolls, protest
2026-10-07	Update: RBI poised for its first interest-rate rise in nearly four years	5369d82c	india, rbi, interest rate, rupee, malhotra
2026-10-07	Update: India-US trade talks stall as a 100% tariff on Russian-oil buyers looms	4bce86ee	india, us, trade deal, tariffs, russian oil
2026-10-07	India’s Gen-Z ‘cockroach’ movement puts Modi on the defensive	7d2e9e97	india, cockroach movement, modi, protest, gen z
2026-10-07	Badenoch pledges to abolish inheritance tax and expand childcare in a middle-class pitch	b148cbea	uk, badenoch, inheritance tax, childcare, conservatives
2026-10-07	Badenoch names Andrew Griffith shadow chancellor to sharpen the Tory economic attack	73e46375	uk, badenoch, andrew griffith, shadow chancellor, economy
2026-10-07	Burnham’s ‘Manchesterism’ economic vision faces an uphill battle	5a9309b3	uk, burnham, manchesterism, economy, labour
2026-10-07	Former Prince Andrew’s bid to quash Windsor search warrants heads to the High Court	c7c6f8cd	uk, prince andrew, high court, search warrants, epstein
2026-10-07	Israel and Hamas agree the first phase of Trump’s Gaza ceasefire plan	504e9b1d	gaza, israel, hamas, ceasefire, trump
2026-10-07	First hostages freed as Trump heads to the Knesset and an Egypt peace summit	c65f5fed	gaza, hostages, trump, knesset, egypt summit
2026-10-07	France hit by its biggest student protests in decades as the PM suspends classes	3153b093	france, student protests, lecornu, education, strike
2026-10-07	Update: Saudi-led coalition confirms its first Yemen air strikes since the 2022 truce	cf706248	yemen, houthis, saudi coalition, air strikes, offensive
2026-10-07	Reflection AI debuts Beam, an open-weight model to rival China’s at lower cost	13869ded	reflection ai, beam, open-weight, ai model, china
2026-10-07	DeepSeek weighs doubling its funding round to as much as $15 billion	e56929fa	deepseek, funding, ai, china, investment
2026-10-07	A 19-year-old raises $11 million for Ghost, a $3,499 computer for personal AI	f6575f01	ghost, personal ai, andreessen horowitz, hardware, startup
2026-10-07	Nokia chief says AI data centres would be built twice as fast without chip shortages	74214bcb	nokia, ai data centers, chip shortage, infrastructure, supply
2026-10-07	Saia unveils a chip that runs AI out of flash storage to cut power and cost	17d814fa	saia, chip, flash storage, ai, pearx
2026-10-07	S&P 500 and Nasdaq close at fresh records as oil and yields ease	445842bb	sp 500, nasdaq, record, stocks, markets
2026-10-07	Gold climbs toward records as bets on an October Fed rate rise fade	8eef284c	gold, federal reserve, rate hike, markets, safe haven
2026-10-07	Oil steadies with Brent near $101 and WTI near $89	f9fd025f	oil, brent, wti, opec, prices
2026-10-07	Traders await Fed minutes after weak September jobs trim October hike odds	86c5a450	federal reserve, fed minutes, jobs, rate hike, markets
2026-10-07	Russell to start the Singapore GP from the back after a Bahrain engine failure	25427931	f1, george russell, singapore grand prix, mercedes, grid penalty
2026-10-07	Update: Djokovic wins a record seventh China Open as de Minaur retires	fae69c30	djokovic, de minaur, china open, beijing, title
2026-10-07	Shanghai Masters draw sends Zverev and Djokovic into the same half	a2a9c961	shanghai masters, zverev, djokovic, alcaraz, draw
2026-10-07	South Africa and Australia open a three-Test series in Durban	31210fe1	south africa, australia, test series, durban, cricket
2026-10-07	Francis Halzen wins the 2026 Nobel Prize in Physics for neutrino astronomy	41a03430	nobel prize, physics, francis halzen, icecube, neutrinos
2026-10-07	Brain organoids grafted into mice open a new window on the human cortex	175a2f16	brain organoids, mice, cortex, neuroscience, research
2026-10-07	A tumour-derived organoid biobank maps cancer’s genetic weak points	088811a9	cancer, organoid biobank, genes, oncology, research
2026-10-07	Webb spots an exoplanet whose atmosphere defies current theories	f0d374eb	jwst, exoplanet, nasa, atmosphere, astronomy
2026-10-08	Italian man jailed eight years and caning for trafficking a Singaporean woman to Dubai	b4efdd0c	achraf arjaouy,singaporean woman,dubai,human trafficking act,sentenced
2026-10-08	Man, 32, charged with murder after a 73-year-old is fatally stabbed in Telok Blangah	250edeef	gabriel foong shi cheng,telok blangah heights,murder charge,singapore police
2026-10-08	PAP MPs press for an inheritance tax and levies on owners of multiple homes	284b8a0f	elysa chen,shawn loh,pap,finance bill,inheritance tax
2026-10-08	Shanmugam says no POFMA order was issued over a foreign report on death-penalty claims	793d306e	k shanmugam,pofma,israeli report,death penalty,parliament
2026-10-08	Update: Singapore’s air ranks worst in the world as Indonesian haze shuts Johor schools	1a87fb4c	iqair,indonesian haze,batu pahat johor,schools closed,singapore air
2026-10-08	Three killed as a multi-storey building collapses in Delhi’s Seemapuri	836ef0f2	seemapuri,delhi,building collapse,three dead
2026-10-08	Update: RBI raises its repo rate and lifts the FY27 growth forecast to 7.1%	7f445625	reserve bank of india,sanjay malhotra,repo rate,gdp forecast,congress
2026-10-08	Andhra Pradesh declares drought across all 21 districts after a monsoon deficit	a2e2d840	andhra pradesh,drought,388 mandals,ysrcp,chandrababu naidu
2026-10-08	West Bengal set to be renamed ‘Paschim Banga’, state BJP chief says	d73ccdeb	west bengal,paschim banga,samik bhattacharya,bjp
2026-10-08	Modi marks 25 years in elected office as world leaders send greetings	f6634ac1	narendra modi,25 years,viksit bharat 2047,bjp
2026-10-08	Voters in Starmer’s old Holborn & St Pancras seat go to the polls	ee5dd5fc	holborn and st pancras,zack polanski,keir starmer,labour,by-election
2026-10-08	UK borrowing costs jump and the pound falls in a global bond sell-off	bebdaf36	gilt yields,pound sterling,bond sell-off,bank of england
2026-10-08	Reform UK clears its own aides of breaking electoral law in a donations row	5259bffb	reform uk,nigel farage,dan jukes,james orr,donations
2026-10-08	Average five-year fixed mortgage rate climbs to 6% as gilt turmoil bites	b2cee8e1	mortgage rates,moneyfacts,gilts,pound sterling
2026-10-08	Germany arrests former spy chief August Hanning on treason and espionage charges	21b0ca48	august hanning,bnd,german prosecutors,espionage
2026-10-08	Update: Russia strikes Kyiv’s bridges and barrages Ukraine, killing at least 19	e7bf5107	russia,kyiv,dnipro bridges,missile barrage,ukraine
2026-10-08	Researcher at a Russian plague lab dies of an unknown infection as the WHO watches	9d74b9b8	darya shipilova,irkutsk anti-plague institute,pneumonia,who,quarantine
2026-10-08	UN Command rules North Korea planted the DMZ mines that wounded three soldiers	9b4d8a71	north korea,dmz,landmines,un command,south korea
2026-10-08	SpaceX in talks to borrow about $40 billion to buy Nvidia AI chips	7079be90	spacex,nvidia,apollo,40 billion
2026-10-08	Schneider Electric to buy software maker PTC for $22.6 billion	eda17975	schneider electric,ptc,22.6 billion,acquisition
2026-10-08	Mistral launches a one-trillion-parameter ‘Large 4’ model to rival the US labs	8abe9fae	mistral,large 4,trillion parameters,nvidia
2026-10-08	AI cloud provider Lambda seeks up to $4 billion as its backlog balloons	972df04c	lambda,anthropic,4 billion,coatue,blackstone
2026-10-08	Apple and LG team up on a smart-home doorbell, lock, and thermostat	4ef31450	apple,lg,smart home,mark gurman,homepod
2026-10-08	Paramount Skydance closes its $110 billion Warner Bros. Discovery takeover	35febf0e	paramount skydance,warner bros discovery,david ellison,skyd
2026-10-08	Emera to buy Canadian Utilities in a C$14.3 billion all-stock deal	33ce5d62	emera,canadian utilities,atco,14.3 billion
2026-10-08	Fed minutes reveal the New York Fed tapped Treasury funds to prop up the yen	9e36a364	federal reserve,new york fed,treasury esf,japanese yen,fomc minutes
2026-10-08	US stocks slip from records as Treasury yields hold near multi-decade highs	9ce0d9ad	s&p 500,nasdaq,treasury yields,fed minutes
2026-10-08	🏎️ Audi unveils a Peranakan-pattern livery for its debut Singapore Grand Prix	7e5f779a	audi f1,nico hulkenberg,gabriel bortoleto,singapore grand prix
2026-10-08	🏎️ Singapore holds its first F1 Sprint, with Pirelli bringing its softest tyres	7e47d826	singapore grand prix,f1 sprint,pirelli,marina bay
2026-10-08	🎾 Elise Mertens stuns Coco Gauff to reach the China Open quarter-finals	b1aa52b7	elise mertens,coco gauff,iga swiatek,china open
2026-10-08	🎾 Holger Rune loses on his comeback as Altmaier wins their Shanghai opener	eca9738c	daniel altmaier,holger rune,ben shelton,shanghai masters
2026-10-08	🏏 Shreyas Iyer’s maiden T20I century sinks West Indies as India go 1-0 up	f814b262	shreyas iyer,india,west indies,first t20i lucknow
2026-10-08	Henri Kagan and Kenso Soai win the 2026 Nobel Prize in Chemistry	0487cbfe	henri kagan,kenso soai,nobel prize chemistry,asymmetric autocatalysis,chirality
2026-10-08	Webb captures signs of planet-shattering collisions around young stars	73958555	james webb telescope,extreme debris disks,mars-sized collisions,planet formation
2026-10-08	A failing cellular ‘clean-up’ system is linked to the build-up of aged cells	2d8fea9e	chaperone-mediated autophagy,macrophages,senescent cells,aging
2026-10-08	Scientists find how a drug candidate starves aggressive brain-tumour cells	6d553b9a	qc6352,dhodh,glioblastoma,kdm4 inhibitor
2026-10-09	Woman, 30, dies in a collision at Queen Street Bus Terminal; bus driver, 32, arrested	6d5f2170	Queen Street Bus Terminal,Singapore,bus accident
2026-10-09	Man, 33, jailed two years and three months for secretly filming his wife and mother bathing	ddb0d279	Singapore,voyeurism,district court
2026-10-09	Two men jailed and caned over a Geylang nightclub assault sparked by a staring dispute	958fa8e2	Geylang,Singapore,assault,sentencing
2026-10-09	Hong Kong's monetary authority questions HSBC over siting its AI centre in Singapore	3626f881	HSBC,HKMA,Singapore,AI centre
2026-10-09	Update: Rupee sinks toward a record low even after the RBI's rate hike	62de6c82	RBI,India,rupee,record low
2026-10-09	RBI signals more tightening as economists forecast back-to-back rate hikes	8ffd2a46	RBI,India,interest rates,inflation
2026-10-09	India's Nifty 50 posts its longest weekly losing streak in 25 years	c8a3da17	Nifty 50,India,equities,losing streak
2026-10-09	Two Latvian nationals charged after breaking into an RAF base used by US forces	324f7e57	RAF base,United Kingdom,counterterrorism,arrests
2026-10-09	Greens' Zack Polanski takes on Labour in the Holborn & St Pancras by-election	fca03868	Holborn & St Pancras,Zack Polanski,Labour,by-election
2026-10-09	Reform UK stumbles as PM Burnham's Labour regains momentum in the polls	803d389b	Reform UK,Andy Burnham,Labour,Nigel Farage
2026-10-09	Russian strike kills at least 33 in eastern Ukraine in one of the year's deadliest attacks	b3e13775	Russia,Ukraine,missile strike,Kyiv
2026-10-09	India, Turkiye, Egypt and the US float new proposals for a Russia-Ukraine truce	74ef85b6	Russia,Ukraine,ceasefire proposals,diplomacy
2026-10-09	Israel sets a deadline to shut the UK consulate in East Jerusalem over settler sanctions	3ef35446	Israel,United Kingdom,East Jerusalem consulate,settler sanctions
2026-10-09	Israeli attacks across Gaza kill at least four Palestinians, including a rescue worker	9ee28008	Israel,Gaza,Palestinians,air strikes
2026-10-09	Healthleap raises $38 million for AI that flags hospital patients needing a closer look	e67604a7	Healthleap,AI,Sequoia,funding
2026-10-09	Nous Research raises a reported $90 million and launches an enterprise AI-agent platform	eaeef22f	Nous Research,AI agents,Robot Ventures,funding
2026-10-09	Anthropic offers startups a free year of its Claude Team plan and $1,000 in credits	f96fdfbf	Anthropic,Claude,startups,credits
2026-10-09	Vesta raises $30 million to bring AI 'agent swarms' to mortgage lenders	3ce7bc71	Vesta,AI agents,mortgage,funding
2026-10-09	Chip stocks slide as OpenAI's revenue reportedly trails the figure cited last month	48b0b0a1	OpenAI,Nvidia,Oracle,CoreWeave
2026-10-09	Wall Street falls as a gauge of chipmakers drops 3.4%	0c9eea1d	Nasdaq 100,chip stocks,Wall Street,markets
2026-10-09	Treasuries gain on a strong 30-year auction even with yields near multi-decade highs	1a969990	Treasuries,30-year auction,yields,bonds
2026-10-09	Oil whipsaws as Trump rules out an Iran strike before the US midterms	8ab38239	oil,Trump,Iran,crude prices
2026-10-09	F1's 2026 cars hit Marina Bay as Singapore's first sprint weekend gets under way	c2baed6f	Formula 1,Singapore Grand Prix,sprint,Marina Bay
2026-10-09	Shanghai Masters opens without Sinner as Fery stuns Cilic and Berrettini advances	dc08c1f0	Shanghai Masters,Arthur Fery,Marin Cilic,tennis
2026-10-09	South Africa and Australia begin their first Test at Kingsmead in Durban	576418fe	South Africa,Australia,Durban Test,cricket
2026-10-09	Webb pinpoints the most distant fast radio burst ever detected	a321fde4	James Webb Space Telescope,fast radio burst,FRB 20240304B,NASA
2026-10-09	NASA unveils a more precise way to track Earth's wandering centre of mass	6a5f2eb0	NASA,Earth,centre of mass,geodesy
2026-10-10	Balakrishnan says Singapore must be able to say 'no' to both the US and China	dc4e53d1	vivian balakrishnan,singapore,us-china,milken asia summit
2026-10-10	Ministerial pay benchmarks rise 60% as the PM's climbs to S$3.6 million from October 15	90679839	lawrence wong,singapore,ministerial pay,benchmark
2026-10-10	Update: Indonesian haze keeps Singapore's air in the unhealthy band as Malaysia shuts schools	c0403338	singapore,haze,nea,indonesia,malaysia schools
2026-10-10	Singaporean massage-parlour boss becomes third on a US 'worst criminal aliens' list	4fc6c431	jing emtage,singapore,dhs,criminal aliens list
2026-10-10	India calls US Vice-President Vance's 'indentured servants' remark deeply offensive	bec82735	jd vance,india,mea,h-1b
2026-10-10	US suspends Microsoft, Adobe and top Indian IT firms from a green-card labour programme	f994feba	perm,microsoft,infosys,tcs,india
2026-10-10	Update: India's 'cockroach' movement says 10,000 detained as election-chief protests spread	7063d423	cockroach janta party,india,gyanesh kumar,election commission,protests
2026-10-10	India's Supreme Court agrees to hear challenges to the Election Commission's voter-roll revision	28871088	supreme court,india,election commission,voter rolls
2026-10-10	Update: Labour holds Starmer's old Holborn and St Pancras seat, beating the Greens	c6d64ea1	sagal abdi-wali,zack polanski,holborn and st pancras,labour,by-election
2026-10-10	Greens' Zack Polanski vows to stay on as leader after the by-election defeat	0f5db337	zack polanski,green party,by-election,uk
2026-10-10	Burnham pledges to ban non-compete clauses for startups ahead of the October Budget	6fff131f	andy burnham,uk,non-compete,budget,startups
2026-10-10	Britain's Green Party classes Zionism as a form of racism, drawing cross-party criticism	445a0a6c	green party,zionism,uk,zack polanski
2026-10-10	Navi Pillay, former UN rights chief, wins the 2026 Nobel Peace Prize	68d5cb00	navi pillay,nobel peace prize,united nations,gaza
2026-10-10	Ukraine pushes Russia back in Donetsk as military and civilian casualties climb	c18fefe2	ukraine,russia,donetsk,war
2026-10-10	Gaza ceasefire 'exists in name only', more than 100 aid groups say one year on	7e71ac82	gaza,ceasefire,aid groups,israel
2026-10-10	Iran's Revolutionary Guard strikes a gas tanker near Hormuz as attacks hit Riyadh's airport	311eb18e	iran,revolutionary guard,strait of hormuz,riyadh,saudi arabia
2026-10-10	China's Manus raises over $500 million in its first round since the Meta split	28012e21	manus,butterfly effect,meta,funding
2026-10-10	Waymo locks in a $5 billion loan from Blackstone and PIMCO to expand its robotaxis	38c251f2	waymo,blackstone,pimco,robotaxi
2026-10-10	Uber and China's Pony.ai plan to launch robotaxis in London	46c56993	uber,pony.ai,london,robotaxi
2026-10-10	Cal AI's 19-year-old founder raises $10 million for a personal-AI startup, Persona	4c5d65b8	zach yadegari,cal ai,persona,vine ventures
2026-10-10	Wall Street climbs into earnings season as the S&P 500 ends the week at 7,811	3233c208	s&p 500,dow,nasdaq,wall street
2026-10-10	Treasury yields hold near 24-year highs as traders close a volatile week	ef22ccaa	treasury yields,bonds,federal reserve,10-year
2026-10-10	Oil climbs as reports say the White House is weighing Iran strike options before the midterms	f9c9c5cf	oil,brent,iran,white house
2026-10-10	Starbucks has explored a takeover of Chipotle, the Financial Times reports	737af8d2	starbucks,chipotle,acquisition,financial times
2026-10-10	Verstappen beats Russell to pole for Singapore's first F1 sprint; Antonelli only seventh	65c4ffb6	max verstappen,george russell,kimi antonelli,singapore grand prix,f1 sprint
2026-10-10	Stewards clear Verstappen over a yellow-flag incident, letting him keep sprint pole	325d729e	max verstappen,stewards,yellow flag,singapore grand prix
2026-10-10	Hurkacz stuns China Open champion Djokovic in the Shanghai Masters second round	675e78f9	hubert hurkacz,novak djokovic,shanghai masters,tennis
2026-10-10	Shai Hope's unbeaten 102 lifts West Indies to level the India T20I series 1-1	badca7fe	shai hope,west indies,india,t20i,ranchi
2026-10-10	NASA's SpaceX Crew-12 splashes down off California after nearly eight months in orbit	8e24393a	nasa,crew-12,spacex,iss
2026-10-10	Big dogs age faster than small ones, and 'jumping genes' may be to blame	aaeefb97	dog aging,epigenome,jumping genes,dog aging project
2026-10-10	NASA releases the first science data and images from its Artemis II lunar flyby	9d7a34b0	nasa,artemis ii,moon,lunar science
2026-10-10	NASA says Arctic sea ice hit its 2026 minimum, the 10th-lowest in the satellite record	90b733c9	nasa,arctic sea ice,nsidc,climate
2026-10-11	PM Wong says Singapore is not a cheap place to live but rules out price caps	d3fdc66b	lawrence wong,singapore,cost of living,price caps
2026-10-11	Singaporean woman, 49, jailed 21 weeks for forcibly kissing two brothers	ac775337	singapore,court,assault,sentence
2026-10-11	Singapore Airlines and Air India to run 126 weekly flights to eight Indian cities	1c82322e	singapore airlines,air india,flights,codeshare
2026-10-11	Singapore film festival rejects a South Korean party's call to drop its opening film	b6d0934e	singapore international film festival,the assassins,south korea
2026-10-11	Update: Delhi locked down and over 1,000 detained as anti-poll-chief protest peaks	13ae0571	new delhi,cockroach janta party,gyanesh kumar,detentions
2026-10-11	Musk accuses 'oligarchs' of blocking Starlink in India; government rejects the claim	41f29139	elon musk,starlink,mukesh ambani,india
2026-10-11	Indian artists face takedowns as election-chief satire is pulled under three-hour rules	d9cbbc76	india,censorship,instagram,satire
2026-10-11	Maharashtra orders 10% household water cuts after its driest monsoon in over a decade	48049b8b	maharashtra,mumbai,water rationing,monsoon
2026-10-11	Tensions surface in Burnham's cabinet over the UK's economic pain	54131d9d	andy burnham,uk cabinet,economy,budget
2026-10-11	UK credit-card defaults rise for the longest stretch in 17 years	d7b613ed	bank of england,credit card defaults,uk,lenders
2026-10-11	UK to publish US-style monthly inflation figures from early 2027	b72412a0	uk,inflation,ons,monthly figures
2026-10-11	Bank of England's Bailey urges the government to restore fiscal credibility before the budget	b9081428	andrew bailey,bank of england,fiscal credibility,budget
2026-10-11	US sanctions the International Criminal Court in a major escalation	81d1d04a	united states,icc,marco rubio,guterres
2026-10-11	Canadian poet Anne Carson wins the 2026 Nobel Prize in Literature	b546ebbe	anne carson,nobel prize literature,swedish academy
2026-10-11	Hurricane Simon strengthens to Category 4 off Mexico's Pacific coast	2c103175	hurricane simon,mexico,jalisco,pacific coast
2026-10-11	Panama declares a state of emergency after powerful earthquakes	ee557a8f	panama,earthquake,penonome,state of emergency
2026-10-11	SpaceX to buy 800 MHz spectrum to turn Starlink into a US mobile carrier	fe2f8db1	spacex,starlink,grain management,spectrum
2026-10-11	Nvidia-backed Firmus pulls its $5.5 billion IPO as AI-funding appetite cools	26e56164	firmus,nvidia,ipo,ai funding
2026-10-11	Microsoft's Nadella calls for an 'emergency brake' on AI systems	59d459f7	satya nadella,microsoft,ai safety
2026-10-11	Recycling startup Danu Robotics raises $5 million to build better waste-sorting robots	392f0f62	danu robotics,recycling,robots,funding
2026-10-11	Verizon suffers its worst day since 2002 as a SpaceX spectrum deal hits US carriers	c737cde5	verizon,t-mobile,at&t,spacex
2026-10-11	Delta misses on earnings and cuts its outlook as its fuel bill jumps	69678b2b	delta air lines,earnings,fuel costs,guidance
2026-10-11	Goldman Sachs set to lead a near-$19 billion Wall Street stock-trading quarter	328c16ec	goldman sachs,wall street banks,equities trading,earnings
2026-10-11	SoftBank seeks up to $100 billion from Gulf investors for an AI buyout fund	24bcd35c	softbank,masayoshi son,gulf investors,ai fund
2026-10-11	Verstappen wins the rain-hit inaugural Singapore Sprint as Russell crashes from the lead	ee9e1388	max verstappen,singapore sprint,george russell,f1
2026-10-11	Verstappen takes pole for the Singapore Grand Prix, edging Leclerc by 0.054s	16add766	max verstappen,charles leclerc,singapore grand prix,pole
2026-10-11	Zverev survives a Wu Yibing scare to reach the Shanghai Masters third round	6a22c5b3	alexander zverev,wu yibing,shanghai masters,tennis
2026-10-11	Afghanistan and Bangladesh open their one-off Test in Abu Dhabi	2450fed0	afghanistan,bangladesh,abu dhabi test,rahmat shah
2026-10-11	Hubble data hint at a planet that formed from a dying star	1f81e56b	hubble,white dwarf,second-generation planet,niobium
2026-10-11	A molecular 'DNA Typewriter' reconstructs a mouse's development cell by cell	700fc9ab	dna typewriter,mouse embryo,lineage tracing,single cell
2026-10-11	Webb captures a glowing stellar nursery alive with newborn stars	ad8d8a2c	james webb space telescope,ngc 7129,star formation,nasa
2026-10-12	Singapore rolls out haze subsidies and N95 masks as air stays unhealthy	7abcfcb8	singapore,haze,haze subsidy scheme,nea
2026-10-12	Two men arrested over trespassing at the Singapore Grand Prix	bc8823d9	singapore grand prix,trespass,arrest,f1
2026-10-12	Singapore police flag scams as a woman, 63, loses S$4,000 to an impersonator	a3de533f	singapore,scam,impersonation,police
2026-10-12	Italian man jailed eight years and caning for trafficking a Singaporean woman to Dubai	b4efdd0c	singapore,court,human trafficking,dubai
2026-10-12	India frees detained protesters after the Supreme Court calls the crackdown illegal	edaa9ea6	india,cockroach janta party,supreme court,gyanesh kumar,protests
2026-10-12	RBI opens a special oil-dollar window to defend the rupee near record lows	c777f1bc	reserve bank of india,rupee,oil dollar window,forex
2026-10-12	Rupee hits record lows after the RBI's surprise rate hike and a weak monsoon	cd4c3a23	rupee,reserve bank of india,rate hike,monsoon
2026-10-12	Burnham vows to release details of his Manchester City meetings	aa1248c4	andy burnham,manchester city,premier league,uk
2026-10-12	UK Greens leader seeks a rule change after the party declared Zionism racism	19dd21a1	green party,zack polanski,zionism,uk
2026-10-12	Trump announces a Russia-Ukraine energy ceasefire as Zelensky says Moscow keeps striking	7c79d47c	trump,russia,ukraine,energy ceasefire,zelensky
2026-10-12	Hurricane Simon skirts Mexico's Pacific coast after flooding Manzanillo	52e2dc86	hurricane simon,mexico,manzanillo,pacific coast
2026-10-12	Hurricane Isaias makes landfall on the US Gulf Coast before weakening	ef01d94f	hurricane isaias,united states,gulf coast,atlantic
2026-10-12	UAE says a Flydubai co-pilot plotted a 9/11-style attack on Israel	9e88f05a	flydubai,uae,israel,ben gurion airport
2026-10-12	OpenAI's revenue is reportedly $20 billion below projections as its IPO slips to 2027	b8193038	openai,revenue,ipo,ai
2026-10-12	AI leaderboard LMArena raises $200 million at a $3.1 billion valuation	02b87710	lmarena,ai leaderboard,funding,valuation
2026-10-12	Aurora and Kodiak win a US exemption to run driverless trucks	3b4d1a3d	aurora,kodiak,self-driving trucks,waymo
2026-10-12	Vesta raises $30 million to bring AI agents to mortgage lenders	d8fc6432	vesta,ai agents,mortgage lenders,funding
2026-10-12	Big US banks open a bumper third-quarter earnings season	59f203c4	us banks,earnings,jpmorgan,goldman sachs
2026-10-12	Oil climbs on Houthi attacks on Saudi Arabia and a US-Russia diesel deal	8241758e	oil,brent crude,houthi,saudi arabia
2026-10-12	Nvidia is in talks to back AI startup Reflection, the FT reports	45cabb25	nvidia,reflection ai,funding,financial times
2026-10-12	Verstappen wins the Singapore Grand Prix for his first Marina Bay victory	a817201e	max verstappen,singapore grand prix,charles leclerc,f1
2026-10-12	Hamilton apologises over a Ferrari strategy call at the Singapore Grand Prix	2968e440	lewis hamilton,ferrari,singapore grand prix,f1
2026-10-12	Zverev reaches the Shanghai Masters last 16 for his 60th win of 2026	a9249ae3	alexander zverev,shanghai masters,tennis,quentin halys
2026-10-12	India beat West Indies by 14 runs to lead the T20I series 2-1	551fdd54	india,west indies,t20i,abhishek sharma
2026-10-12	Astronomers detect the oldest and most distant fast radio burst yet	fc21c1a9	fast radio burst,meerkat,astronomy,science
2026-10-12	NASA's SPHEREx telescope captures a menagerie of brown dwarfs	ec5301b1	nasa,spherex,brown dwarfs,infrared
2026-10-12	A Jurassic fossil reveals a platypus-like swimming mammal relative	3e81391f	megacauda sungei,jurassic,mammal,fossil
2026-10-12	Startup unveils the first microbe designed for Mars, but experts are skeptical	626928c5	pioneer labs,mars,microbe,synthetic biology
2026-10-13	WP MP Jamus Lim hospitalised with pneumonia after a bout of influenza	58940d71	jamus lim,workers party,singapore,pneumonia
2026-10-13	Singapore may shut schools if next-day PSI is forecast to top 300 as haze bites	bf8019fa	singapore,haze,moe,desmond lee,psi
2026-10-13	Singapore's 2026 Grand Prix drew 301,294 fans, the second-highest crowd on record	5debb304	singapore grand prix,attendance,f1,record
2026-10-13	Chinese tourist's Louis Vuitton bag stolen at Gardens by the Bay by a fake helper	7cc56e59	singapore,gardens by the bay,theft,tourist
2026-10-13	India's retail inflation jumps to 5.54% in September, above forecasts	6f444b5b	india,inflation,cpi,reserve bank of india
2026-10-13	Reliance's Jio sets IPO price band for what will be India's largest-ever listing	bff76c2f	reliance,jio platforms,mukesh ambani,ipo
2026-10-13	Update: Rupee rebounds as the RBI draws a line in the sand at 97 per dollar	9eeeace0	rupee,reserve bank of india,forex,dollar
2026-10-13	Update: India's opposition marches to the Supreme Court to demand the election chief's removal	3a564ba6	india,congress,supreme court,gyanesh kumar,election commission
2026-10-13	Burnham blames Iran for an RAF Fairford plot and sanctions two Iranians	2e0842d6	andy burnham,iran,raf fairford,irgc,sanctions
2026-10-13	Burnham tells MPs Britain will renegotiate parts of its post-Brexit deal with the EU	91186913	andy burnham,brexit,european union,uk
2026-10-13	Burnham and Healey meet business leaders ahead of a tough October budget	248b94c6	andy burnham,john healey,uk budget,business
2026-10-13	Burnham races to plug a multi-billion-pound hole in his flagship care plan	e48ff35c	andy burnham,uk,social care,funding
2026-10-13	Houthis strike Riyadh's main airport again as Trump weighs joining the fight	5ee116d6	houthis,riyadh airport,saudi arabia,trump
2026-10-13	Nobel economics prize goes to Robert Hall and Michael Woodford	5e9538f2	nobel prize,economics,robert hall,michael woodford
2026-10-13	Update: Zelensky says Russia already broke Trump's surprise energy ceasefire	dd859ffe	zelensky,russia,ukraine,trump,energy ceasefire
2026-10-13	Pope Leo XIV to have surgery to remove an early-stage lung nodule	6f7b7021	pope leo xiv,vatican,surgery,lung nodule
2026-10-13	Meta releases Muse Wonder, its first frontier AI model	8a3abab1	meta,muse wonder,frontier model,ai
2026-10-13	Google brings agentic AI to Gemini, starting with business customers	b417c8c8	google,gemini,agentic ai,sundar pichai
2026-10-13	Google opens a public SynthID site to flag AI-generated media	c373b1f5	google,synthid,ai watermarking,deepfakes
2026-10-13	Asos confirms a customer-data breach after hackers hijack its app alerts	d2e9956d	asos,data breach,cybersecurity,hackers
2026-10-13	US stocks waver before bank earnings as a chip selloff drags the Nasdaq	a5cb732e	us stocks,s&p 500,nasdaq,bank earnings,chips
2026-10-13	Update: Oil holds near $107 Brent as an expanding Middle East war threatens supply	fde89edc	oil,brent crude,middle east,supply
2026-10-13	US mortgage-bond funds suffer one of their worst outflows since 2021	c5339315	mortgage bonds,treasury yields,outflows,bonds
2026-10-13	Paramount Skydance completes its roughly $110 billion Warner Bros. Discovery takeover	0f246b14	paramount skydance,warner bros discovery,merger,hollywood
2026-10-13	Antonelli closes on the F1 title and can clinch it at the US Grand Prix in Austin	d7efe698	kimi antonelli,f1,us grand prix,championship
2026-10-13	Bergs stuns Alcaraz in Shanghai, securing year-end No. 1 for Zverev	91c23872	zizou bergs,carlos alcaraz,alexander zverev,shanghai masters
2026-10-13	Tsitsipas beats Fritz to set up a Shanghai fourth-round clash with Medvedev	8c3c6b03	stefanos tsitsipas,taylor fritz,daniil medvedev,shanghai masters
2026-10-13	Arthur Gea upsets Ben Shelton to reach the Shanghai fourth round	f8ce4dbb	arthur gea,ben shelton,shanghai masters,tennis
2026-10-13	Physicists build the first working thorium-229 nuclear clock	7d0f1cd3	thorium-229,nuclear clock,tu wien,physics
2026-10-13	Mathematicians unveil a 3D 'einstein' tile that fills space without repeating	d7e43ab8	einstein tile,aperiodic monotile,mathematics,chair44
2026-10-13	A new brain study probes why cannabis can trigger paranoia	f78d01c4	cannabis,paranoia,brain study,thc
2026-10-13	Woody 'blankets' are laid on Arctic permafrost to keep its carbon locked away	58288d36	permafrost,carbon emissions,permac,climate
2026-10-14	All three public healthcare clusters hit by a day-long IT disruption	3a9a3f5e	singapore,synapxe,public healthcare,it disruption
2026-10-14	LTA pauses its self-driving public bus pilot to focus on narrower uses first	5cf61e0e	singapore,lta,self-driving bus,pilot
2026-10-14	Singapore Airlines and Scoot to put over 380,000 discounted tickets on sale	d7a12cce	singapore,singapore airlines,scoot,ticket sale
2026-10-14	Update: Modi hails India as the 'mother of democracy' as the voter-roll fight reaches the top court	1c20525f	india,modi,supreme court,gyanesh kumar,election commission
2026-10-14	India-US trade talks are 'heading in the right direction', Jaishankar says	27460bd9	india,jaishankar,united states,trade talks
2026-10-14	Indian bonds face a double blow from the rupee defence and high inflation	b72d5e83	india,bonds,rupee,inflation,rbi
2026-10-14	Indian stocks climb 1.6% as Sitharaman signals more RBI steps to steady the rupee	87c30f59	india,sitharaman,stocks,rupee,rbi
2026-10-14	Court rules the warrants used to raid former Prince Andrew were unlawful	0574c7d4	uk,prince andrew,search warrants,thames valley police,court
2026-10-14	UK banks lobby against a windfall tax as Healey's first budget nears	07df4760	uk,john healey,banks,windfall tax,budget
2026-10-14	Update: Burnham met Manchester City's chairman at an investment summit as mayor	d7b6c52a	uk,andy burnham,manchester city,khaldoon al mubarak
2026-10-14	Burnham says it is 'clear' Russia interfered in the 2016 Brexit vote	96214cfd	uk,andy burnham,russia,brexit,eu
2026-10-14	Update: Houthis strike Saudi Aramco's Dhahran offices as Riyadh's airport is hit again	064747c1	houthis,saudi aramco,dhahran,riyadh airport,trump
2026-10-14	White House asks ambassador Kimberly Guilfoyle to resign over misconduct claims	c2c2b6d7	white house,kimberly guilfoyle,greece,ambassador
2026-10-14	Sweden's centre-left leader Andersson fails in a second bid to form a government	adcd433a	sweden,magdalena andersson,government formation
2026-10-14	A US trial opens for a Rwandan-American accused of hiding his role in the 1994 genocide	631a6117	united states,rwanda,genocide,boston trial
2026-10-14	Update: Trump insists his energy ceasefire holds as Ukraine reports fresh Russian strikes	9bbf8638	trump,russia,ukraine,energy ceasefire
2026-10-14	Cambridge Heavy Industries reveals it is building a desktop fusion device	6aa607fa	cambridge heavy industries,fusion,azolla ventures,startup
2026-10-14	WindBorne wins a US Air Force deal worth up to $50 million for weather-balloon data	a6fc65bd	windborne,us air force,weather balloons,ai
2026-10-14	Uber and China's Pony.ai plan to launch robotaxis in London	46c56993	uber,pony.ai,robotaxi,london
2026-10-14	An AI startup says it can generate permit-ready building blueprints in minutes	fc770a10	ai,construction,blueprints,startup
2026-10-14	Recycling-robot startup Danu Robotics races to sort waste more accurately	54774c33	danu robotics,recycling,robot,startup
2026-10-14	JPMorgan posts a rare quarterly earnings miss on weaker bond trading	d95df5e5	jpmorgan,earnings,fixed income,banks
2026-10-14	Goldman Sachs beats estimates on record advisory and surging equities trading	f238f04e	goldman sachs,earnings,equities trading,advisory
2026-10-14	Wells Fargo tops profit estimates as loan losses stay contained	3a661229	wells fargo,earnings,loan losses,banks
2026-10-14	Update: S&P 500 ends near flat as big banks report and memory chips slide	94df2f57	s&p 500,memory chips,micron,bank earnings
2026-10-14	Delta delays its new Riyadh route as Houthi attacks batter the Saudi capital	0dc451cc	delta air lines,riyadh,houthi,aviation
2026-10-14	Zverev saves four set points to beat Bublik and reach the Shanghai quarters	a448b02c	alexander zverev,alexander bublik,shanghai masters,tennis
2026-10-14	Davidovich Fokina ends Hurkacz's nine-match Shanghai streak	27164962	davidovich fokina,hurkacz,shanghai masters,tennis
2026-10-14	Arthur Gea upsets Mensik to reach the Shanghai quarter-finals	c00bb5b7	arthur gea,jakub mensik,shanghai masters,tennis
2026-10-14	Australia beat South Africa by 214 runs in the first Durban Test	5d5ef669	australia,south africa,durban test,cricket
2026-10-14	China aims to beat the US in the race to bring Mars rocks home	ac0cb74a	china,mars sample return,tianwen-3,nasa
2026-10-14	Astronomers catch dwarf stars devouring their orbiting companions	d25a1ec0	dwarf stars,white dwarf,nature astronomy,astronomy
2026-10-14	Could nature's 'constants' be shifting, and point to hidden dimensions?	705b7129	fundamental constants,hidden dimensions,physics,cosmology
2026-10-15	Singapore starts handing out N95 masks as haze pushes the PSI into the unhealthy range	f89677b0	singapore,haze,n95 masks,psi,community clubs
2026-10-15	MOE will consider closing schools only if the next-day PSI forecast tops 300	4ffa68cf	singapore,moe,desmond lee,schools,haze,psi
2026-10-15	Workers' Party MP Jamus Lim is in hospital with pneumonia	63575e74	singapore,jamus lim,workers party,sengkang,pneumonia
2026-10-15	Car and Go-Ahead bus collide near the National Museum, no injuries	2d72e2d3	singapore,go-ahead,bus collision,national museum
2026-10-15	IMF lifts India's growth forecast to 7% in its October outlook	4d65e8e9	india,imf,world economic outlook,growth forecast
2026-10-15	India's retail inflation jumps to a 22-month high of 5.54% in September	0dc6a1c8	india,retail inflation,cpi,rbi,food inflation
2026-10-15	Burnham condemns the Greens' Zionism-is-racism motion and urges them to reverse it	60632647	uk,andy burnham,green party,zionism motion,zack polanski
2026-10-15	UK blames Iran's IRGC for the RAF Fairford plot and sanctions two Iranians	8712c8e8	uk,iran,irgc,raf fairford,sanctions
2026-10-15	Wealthy Britons rush to lock in gains before Healey's first Budget	1814c8db	uk,john healey,budget,capital gains tax
2026-10-15	Government signals carbon-capture subsidy cuts as the Budget nears	7bd4ab41	uk,carbon capture,martin mccluskey,budget,subsidies
2026-10-15	Former army chef jailed over a terror-related offence	908c58f2	uk,mark broadhurst,sheffield crown court,terror offence
2026-10-15	France's student protests force a suspension of police stun grenades	545c920e	france,student protests,schools,lecornu,stun grenades
2026-10-15	Alberta votes on 19 October on whether to pursue leaving Canada	cecde0b3	canada,alberta,mark carney,secession referendum,danielle smith
2026-10-15	Russia detains a Japanese journalist in Sakhalin on espionage charges	f6ae5e03	russia,japan,hokkaido shimbun,espionage,sakhalin
2026-10-15	Americans Robert Hall and Michael Woodford win the 2026 Nobel economics prize	afb29aeb	nobel prize,economics,robert hall,michael woodford
2026-10-15	Bangladesh arrests two over a scheme to send locals to fight for Russia	bd55ae12	bangladesh,russia,ukraine,recruitment,arrests
2026-10-15	Apple enters the smart home with a $299 HomeView hub	2cd81c56	apple,homeview,smart home,homepod mini
2026-10-15	Meta releases Muse Wonder, its first frontier AI model	8a3abab1	meta,muse wonder,frontier model,ai
2026-10-15	Scimplify raises $25M to challenge China's grip on critical materials	5238e106	scimplify,critical materials,hitachi ventures,funding
2026-10-15	Google launches a $180 Fitbit Edge with a replaceable, week-long battery	4c38e085	google,fitbit edge,wearable,charge 6
2026-10-15	Bank of America's profit falls on a record money-laundering penalty	779545b2	bank of america,earnings,money-laundering penalty,fixed income
2026-10-15	Morgan Stanley beats estimates on a 41% jump in equities trading	d824f520	morgan stanley,earnings,equities trading,wealth management
2026-10-15	Hot US inflation data knocks the S&P 500 lower	f7e186e5	united states,cpi,inflation,s&p 500,federal reserve
2026-10-15	Singapore's MAS surprises markets by holding policy as GDP grows 5.4%	45e4e871	singapore,mas,monetary policy,gdp
2026-10-15	Bumble agrees to go private in a $1.3bn deal	1be2ca84	bumble,ithaca holdings,take-private,dating app
2026-10-15	🏎️ Red Bull extend team principal Laurent Mekies to 2031	cc91aff4	formula 1,red bull,laurent mekies,contract extension
2026-10-15	🏎️ The US Grand Prix in Austin is up next, reverting to a standard format	dc78e864	formula 1,united states grand prix,austin,verstappen
2026-10-15	🎾 Medvedev beats Tsitsipas to reach the Shanghai Masters quarter-finals	bdd07f21	tennis,daniil medvedev,stefanos tsitsipas,shanghai masters
2026-10-15	🏏 West Indies level the T20I series with a 24-run win over India	d32ec63a	cricket,india,west indies,t20i series,shai hope
2026-10-15	NASA's Roman telescope beats its optical target in a first instrument checkout	548a0351	nasa,roman space telescope,wide field instrument,optics
2026-10-15	A newly described Jurassic bird appears to have lived on the ground, not in the air	9d714677	palaeontology,jurassic bird,yuezhuornis,nature,evolution
2026-10-15	Weight-loss drug chemistry is being repurposed to treat the brain	cfed2344	glp-1,brain disorders,eli lilly,parkinsons,medicine
2026-10-15	The world may be closer to its 30x30 land-protection goal than records show	677efe7b	conservation,30x30,land protection,biodiversity,nature
2026-10-15	Webb pins down the most distant fast radio burst yet found	2d19f8a8	nasa,james webb,fast radio burst,astronomy
2026-10-16	Update: Singapore weighs legal action as the haze turns ‘very unhealthy’	cb688d19	singapore,haze,grace fu,transboundary haze act,psi
2026-10-16	Singapore again tops global pollution rankings and subsidises haze-related care	c669f9f0	singapore,haze,iqair,pollution,subsidies
2026-10-16	A Malaysian tycoon’s Singapore property spree targets a US$760m Chijmes deal	2e30f604	singapore,ioi properties,lee yeow seng,chijmes,property
2026-10-16	AI could slow Asia-Pacific office demand, a CBRE study warns	eba81ada	singapore,cbre,ai,office demand,asia-pacific
2026-10-16	Update: India says the first tranche of its US trade deal is finalised and in legal drafting	768834bc	india,united states,piyush goyal,trade deal,tariffs
2026-10-16	Update: India’s Supreme Court issues notice to the Election Commission over the voter-roll revision	65918a30	india,supreme court,election commission,rahul gandhi,sir
2026-10-16	India’s urban festive spending is set to fall about 6% as inflation bites	8fc53ca6	india,icra,festive spending,inflation,rbi
2026-10-16	Faber stops supplying Sally Rooney’s books in the UK over her Palestine Action support	5bbe771f	uk,sally rooney,faber,palestine action,terrorism act
2026-10-16	The government confirms Derby as the home of Great British Railways	6b32f930	uk,great british railways,derby,becketwell,department for transport
2026-10-16	North Korea test-fires two submarine-launched cruise missiles	f188190c	north korea,submarine missile,south korea,sea of japan
2026-10-16	Albania’s Tirana sees a third day of clashes over a Kushner-linked resort	e09c216f	albania,tirana,edi rama,kushner,protests
2026-10-16	Update: Ukraine resumes strikes on Russian refineries as Zelensky ends the energy truce	06f3829f	ukraine,russia,ryazan refinery,zelensky,energy ceasefire
2026-10-16	A Singapore-flagged container ship sinks in the Strait of Hormuz amid a surge of attacks	f3baaa0b	strait of hormuz,gfs pride,iran,singapore,shipping
2026-10-16	A school roof collapse in Peshawar kills at least 34 children and a teacher	7d13c197	pakistan,peshawar,school collapse,khyber pakhtunkhwa
2026-10-16	FBI arrests an OpenAI engineer over a hidden recording device found in a meeting room	bae759e8	openai,fbi,recording device,espionage,abdulrahman alfozan
2026-10-16	Microsoft unveils the Maia 300, its custom AI chip to cut reliance on Nvidia	0df4e4e0	microsoft,maia 300,ai chip,nvidia,inference
2026-10-16	Google makes Gemini 4 Argon broadly available at a cut-price introductory rate	2c8f4138	google,gemini 4 argon,ai model,api pricing
2026-10-16	TSMC posts a record quarterly profit, up 69%, but its shares slip	7d473b17	tsmc,earnings,ai demand,semiconductors
2026-10-16	Citigroup posts its best third-quarter revenue in a decade	ecf21ff8	citigroup,earnings,jane fraser,banks
2026-10-16	BlackRock’s assets hit a record US$15.5 trillion on US$205bn of inflows	43522798	blackrock,earnings,assets under management,ishares,etf
2026-10-16	Oil and shipping risk rises as attacks escalate in the Strait of Hormuz	f4c4222c	strait of hormuz,oil,shipping,markets,iran
2026-10-16	🎾 Zverev beats de Minaur to reach the Shanghai Masters semi-finals	6642eb1e	tennis,alexander zverev,alex de minaur,shanghai masters
2026-10-16	🎾 Davidovich Fokina reaches a first Masters 1000 semi-final after Gea retires	1c2163be	tennis,davidovich fokina,arthur gea,shanghai masters
2026-10-16	🏎️ Haas sign Ferrari junior Rafael Camara for 2027, replacing Ocon	6a07cc40	formula 1,haas,rafael camara,esteban ocon,oliver bearman
2026-10-16	🏏 West Indies and India head to a Bengaluru decider with the T20I series level	1a724fa6	cricket,india,west indies,t20i series,shai hope
2026-10-16	A fossil in a museum drawer turns out to be Europe’s first known megaraptoran	8352145f	palaeontology,invictibellatrix,megaraptoran,isle of wight,ucl
2026-10-16	Several cancers are rising faster among under-50s in England, studies find	d0aca511	cancer,under-50s,england,bmj oncology,public health
2026-10-16	A keyhole treatment eases knee-arthritis pain for most patients without surgery	31926871	knee arthritis,embolisation,rsna,medicine
2026-10-17	Update: NEA issues haze notices to seven named Indonesian firms	2da6d356	NEA,Grace Fu,Transboundary Haze Pollution Act,Indonesia,haze
2026-10-17	Ex-inmate from CNA prison documentary jailed again for reoffending	5b82e977	Graceson Ang,CNA,Inside Maximum Security,Singapore
2026-10-17	Chain collision of three buses in Yishun injures five	0a001d72	Yishun,Tower Transit,SBS Transit,Singapore
2026-10-17	Bukit Panjang LRT renewal substantially completed after eight years	befde47d	LTA,Bukit Panjang LRT,Singapore
2026-10-17	Singapore-bound SIA flight returns to San Francisco after unruly passenger	26a3bb34	Singapore Airlines,SQ31,San Francisco
2026-10-17	Update: Foreign investors pull a record US$32.5bn from Indian stocks in 2026	9cbb4be0	foreign portfolio investors,rupee,RBI,India,Sensex
2026-10-17	US Secretary of State Rubio to visit Reliance's Jamnagar refinery	3f718c57	Marco Rubio,Reliance Industries,Jamnagar,Mukesh Ambani,India
2026-10-17	Ex-DUP leader Jeffrey Donaldson jailed for 15 years for child sex offences	d1600a75	Jeffrey Donaldson,DUP,Newry Crown Court,Northern Ireland
2026-10-17	Chancellor Healey backs a third Heathrow runway, risking a clash with PM Burnham	856a095f	John Healey,Heathrow,Andy Burnham,UK
2026-10-17	Bank of England's Bailey sees little sign of entrenched inflation	cfe093d5	Bank of England,Andrew Bailey,inflation,UK
2026-10-17	Harry and Meghan make first joint UK public engagement since returning	664f4528	Prince Harry,Meghan,Nottingham,UK
2026-10-17	Russell Brand branded a 'ruthless predator' as his sex-assault trial opens	1fe80a26	Russell Brand,Southwark Crown Court,UK
2026-10-17	EU leaders rally behind Ukraine as the Trump-Zelensky rift widens	7be72734	EU,European Council,Ukraine,Zelensky,Trump
2026-10-17	Seven sailors missing after drone strikes hit two tankers off Romania	ca7616f6	Romania,Black Sea,Wine Trader,NATO,drones
2026-10-17	Ethiopia installs a six-month interim administration in Tigray	6fb72367	Ethiopia,Abiy Ahmed,Tigray,TPLF,Mekelle
2026-10-17	Settlers attack Palestinian olive harvesters and a US journalist in the West Bank	b7552e67	Israel,West Bank,Abu Falah,Heidi Levine,settlers
2026-10-17	Pakistan-Afghanistan tensions persist after Moscow talks end without a deal	854b7928	Pakistan,Afghanistan,Taliban,Moscow format
2026-10-17	Anthropic gives METR evaluators employee-level access to probe its AI models	f245f6ae	Anthropic,METR,AI safety
2026-10-17	China proposes export controls on its own advanced AI models and chips	d0a22d4f	China,export controls,AI,semiconductors
2026-10-17	Taiwan to fund up to US$4bn Texas complex for AI-hardware suppliers	3c7b02e7	Taiwan,Texas,TSMC,Nvidia,Kung Ming-hsin
2026-10-17	Google launches Universal Cart shopping across Search and Gemini in the US	09a77a95	Google,Universal Cart,Gemini,shopping
2026-10-17	Nvidia's Jensen Huang says the AI-stock selloff 'is going to pass'	c1d42c38	Nvidia,Jensen Huang,AI stocks,selloff
2026-10-17	Nasdaq falls 2.1% on Friday for its worst week since June	df5aa0c4	Nasdaq,S&P 500,AI stocks,semiconductors
2026-10-17	Jakarta stocks crash about 12% in their worst day since 1998	6c0b9398	Jakarta Composite,Indonesia,MSCI,Goldman Sachs
2026-10-17	Fed's Warsh gives no October steer, cementing bets on a rate hold	b7468469	Federal Reserve,Kevin Warsh,interest rates,IMF
2026-10-17	Thoma Bravo's Proofpoint to buy Varonis for US$6.3bn	7fdff72a	Thoma Bravo,Proofpoint,Varonis,acquisition
2026-10-17	Citizens Financial third-quarter profit jumps 29% to US$636m	c54f1ebe	Citizens Financial,earnings,Bruce Van Saun
2026-10-17	Medvedev beats Tommy Paul to reach the Shanghai Masters semi-finals	6154c6f8	Daniil Medvedev,Tommy Paul,Shanghai Masters,tennis
2026-10-17	Jodar becomes the youngest Shanghai Masters semi-finalist	4fec4a1b	Rafael Jodar,Casper Ruud,Shanghai Masters,tennis
2026-10-17	Antonelli can clinch the 2026 F1 title at the US Grand Prix	0601b2b2	Kimi Antonelli,George Russell,US Grand Prix,Formula 1
2026-10-17	India and West Indies meet in a Bengaluru decider with the T20I series level	c909095a	India,West Indies,T20I,Bengaluru,cricket
2026-10-17	World's timekeepers vote to abolish the leap second	eef587d0	leap second,CGPM,Versailles,timekeeping
2026-10-17	Scientists propose how microplastics may trigger inflammation	22e0d76c	microplastics,reactive oxygen species,inflammation
2026-10-17	ESA's Hera probe fires a 93-minute burn as it nears asteroid Dimorphos	825c051c	ESA,Hera,Dimorphos,Didymos,DART
2026-10-17	Study links a brain enzyme to memory resilience in old age	d109dd23	Pla2g2f,brain,memory,Nature
2026-10-17	Scientists turn cloned male mouse embryos into fertile females with CRISPR	369faf89	CRISPR,Y-CUT,mouse,endangered species
2026-10-18	Update: PM Wong says Singapore is identifying firms behind Indonesia fires and weighing prosecution	864296b8	singapore,lawrence wong,transboundary haze pollution act,indonesia,haze
2026-10-18	O-Level written exams may be rescheduled if the haze forecast enters the hazardous band	260a7f9c	singapore,moe,desmond lee,o-level exams,haze
2026-10-18	NEA distributes N95 masks to vulnerable Singaporeans through Community Clubs as haze persists	0435bce6	singapore,nea,n95 masks,community clubs,haze
2026-10-18	Bodybuilder, 20, died after taking the banned weight-loss drug DNP, coroner rules	8ca1c2a1	singapore,dnp,coroner,adam nakhoda,bodybuilder
2026-10-18	Woman, 77, found dead on the PIE had earlier been hit in Jurong West, over 2km away	730f9cd4	singapore,pie,jurong west,hit and run
2026-10-18	Rupee pulled back from its record low but is seen sliding toward 100 to the dollar	680ebd8e	india,rupee,rbi,dollar
2026-10-18	Reliance's Jio Platforms IPO set to raise up to 302 billion rupees in India's biggest listing	72516c01	india,reliance,jio platforms,ipo,mukesh ambani
2026-10-18	Modi under pressure as youth-led 'cockroach' protests reach a decade high	0648c8c5	india,narendra modi,cockroach movement,election commission,voter roll
2026-10-18	Speculation over a securities transaction tax cut lifts sentiment for Indian stocks	3c316d0b	india,securities transaction tax,nirmala sitharaman,nifty,stocks
2026-10-18	Chancellor Healey set to raise the bank surcharge at the 28 October Budget, lenders warn of a growth hit	fb1b3c4f	uk,john healey,bank surcharge,budget,uk finance
2026-10-18	SNP's Swinney renews his push for a second independence referendum at the Aberdeen conference	113a76f8	uk,snp,john swinney,independence referendum,andy burnham
2026-10-18	UK economy unexpectedly grew 0.1% in August as manufacturing offset weaker services	0fab142c	uk,gdp,economy,manufacturing,ons
2026-10-18	Former British Army chef jailed for nearly four years over terrorism-linked weapons offences	be19e798	uk,mark broadhurst,sheffield crown court,terrorism
2026-10-18	Trump waives Russia sanctions days before they take effect, drawing bipartisan backlash	b0724180	united states,donald trump,russia sanctions,ukraine,zelensky
2026-10-18	France sees nationwide protests, with about 550,000 marching and some 400 arrested	c5383318	france,protests,paris,macron
2026-10-18	Pope Leo discharged from hospital four days after lung-cancer surgery	2fb26e32	pope leo,vatican,lung cancer
2026-10-18	Venezuela's Maduro pleads not guilty to a US torture-conspiracy charge in New York	45d010ca	venezuela,nicolas maduro,united states,torture charge,new york
2026-10-18	Russia's overnight strikes kill at least eight across Ukraine as hundreds of drones are launched	5022db4a	russia,ukraine,drones,air strikes
2026-10-18	Replit drops Anthropic and makes OpenAI its default model	3ca01e88	replit,anthropic,openai,claude
2026-10-18	Meta releases Muse Spark Open, an 816-billion-parameter model tuned to run on Macs	7b5c907c	meta,muse spark open,open-weight model,apple mlx
2026-10-18	Amazon debuts new Bee AI wearables from US$75 with a US$12 monthly plan	df9374f3	amazon,bee,ai wearable,panos panay
2026-10-18	DeepSeek ships a V4.1-Flash update it says runs faster and leaner	64730b74	deepseek,v4.1-flash,ai model,china
2026-10-18	White House AI task force commissions a report on superintelligence risks	f23a573a	white house,ai task force,jay clayton,andrew ferguson
2026-10-18	Big US bank stocks head for their worst weekly losing streak since the 2008 crisis	b7c854ba	united states,banks,stocks,earnings
2026-10-18	Berkshire Hathaway rallies close to a record as the broader market sells off	4d4fe98f	berkshire hathaway,warren buffett,stocks
2026-10-18	Morgan Stanley's wealth arm pulls in a record US$232bn of net new assets	b4a18ecc	morgan stanley,earnings,wealth management
2026-10-18	Turkey faces losing its MSCI emerging-market status over a stock-fixing scandal	d3e0e264	turkey,msci,emerging markets,stock-fixing
2026-10-18	🎾 Davidovich Fokina stuns top seed Zverev to reach his first Shanghai Masters final	617cd121	tennis,davidovich fokina,alexander zverev,shanghai masters
2026-10-18	🎾 Jodar beats Medvedev to set up an all-Spanish Shanghai Masters final	7fce406b	tennis,rafael jodar,daniil medvedev,shanghai masters
2026-10-18	🏎️ Antonelli can clinch his maiden F1 title at next week's US Grand Prix in Austin	af2a3248	formula 1,kimi antonelli,george russell,us grand prix
2026-10-18	🏎️ Russell to take a grid penalty at the Las Vegas GP for an upgraded Mercedes power unit	d2abf7f3	formula 1,george russell,mercedes,las vegas grand prix
2026-10-18	Bleached corals fully recover within eight weeks when touching a healthy neighbour	8f7b77a8	coral,bleaching,recovery,nature
2026-10-18	Nearly half of reef-building corals face an elevated risk of extinction, a Red List reassessment finds	86c2501e	coral,extinction risk,iucn red list
2026-10-18	A Jurassic flightless bird found in China shows early birds were more diverse than thought	75a5efd2	palaeontology,yuezhuornis,jurassic,china,birds
2026-10-18	NASA's SpaceX Dragon docks at the ISS carrying the station's final roll-out solar arrays	d71000fa	nasa,spacex,dragon,iss,solar arrays
2026-10-18	NASA's Perseverance rover sets an all-time off-world driving record on Mars	d079d2d6	nasa,perseverance,mars,driving record
2026-10-19	Two Singapore-listed palm oil firms named in a Greenpeace report on Indonesian plantation fires	1eb0e22e	singapore,palm oil,greenpeace,indonesia,haze
2026-10-19	Borneo residents take the Indonesian government to court over the fires driving the haze	06c5d851	borneo,indonesia,lawsuit,forest fires,haze
2026-10-19	Seah Kian Peng and Pritam Singh lead a parliamentary delegation to Europe	35b13b18	singapore,seah kian peng,pritam singh,parliamentary delegation,europe
2026-10-19	SportSG shuts outdoor and non-air-conditioned facilities at all ActiveSG centres as haze persists	6c6b75f5	singapore,sportsg,activesg,haze,facilities
2026-10-19	At least 19 killed in a Durga Puja pandal stampede in Kolkata	0562fc92	india,kolkata,durga puja,stampede,west bengal
2026-10-19	Update: India frees ‘Cockroach’ party founder as voter-roll protests spread	b0307ada	india,cockroach janta party,abhijeet dipke,election commission,voter roll
2026-10-19	Marco Rubio’s India visit, centred on Mumbai, ruffles feathers in New Delhi	26b0dd8d	india,marco rubio,mumbai,united states,tariffs
2026-10-19	Police rule out a criminal probe into a Palestine Action post by an adviser’s wife	f0381b7e	uk,metropolitan police,sarah helm,jonathan powell,palestine action
2026-10-19	Green Party member reports death threats over a conference motion on Zionism	be79dc41	uk,green party,lubna speitan,zionism,andy burnham
2026-10-19	Ukraine launches one of its largest drone attacks of the year on Russia	8546ded3	ukraine,russia,st petersburg,drones,oil terminal
2026-10-19	Trump endorses Netanyahu nine days before Israel’s election	4fb7d965	donald trump,benjamin netanyahu,israel,election
2026-10-19	Fighting intensifies across Yemen as a humanitarian crisis deepens	2b58c166	yemen,iom,displacement,taiz,humanitarian crisis
2026-10-19	Ukraine targets Russia’s Yandex as the internet becomes a new front line	3c4d200f	ukraine,russia,yandex,data centre,cyber
2026-10-19	Anthropic plans to move 5% of its equity into a new public-good fund ahead of an IPO	dafacdaa	anthropic,public-benefit fund,ipo,ai
2026-10-19	Rivian moves to license its software, AI and autonomy stack	142f23f6	rivian,licensing,autonomy,mind robotics
2026-10-19	Waymo’s robotaxis are heading to Canada	5dd23f6e	waymo,toronto,canada,robotaxi,ontario
2026-10-19	Eight US states sue OpenAI over ChatGPT child-safety claims	469a89e0	openai,chatgpt,state attorneys general,lawsuit,child safety
2026-10-19	Brent crude tops US$110 for the first time since May	0ad78050	brent crude,oil,strait of hormuz,iran,iea
2026-10-19	Netflix, Meta and Tesla headline a heavy week of earnings	6e81652a	netflix,meta,tesla,earnings,layoffs
2026-10-19	Gold holds near US$4,165 as haven demand meets a cautious Fed	34822b3e	gold,haven demand,federal reserve,markets
2026-10-19	Trump’s Russia ‘diesel deal’ could hand Moscow more than money	c44af34b	donald trump,russia,diesel,ukraine,oil
2026-10-19	🎾 Davidovich Fokina wins the Shanghai Masters for his first Masters 1000 title	a466e482	tennis,davidovich fokina,rafael jodar,shanghai masters
2026-10-19	🎾 Jodar, 20, falls in the Shanghai final but nears an ATP Finals debut	91ce330f	tennis,rafael jodar,shanghai masters,atp finals
2026-10-19	🏏 India and West Indies finish their T20I series level at 2-2	05778f53	cricket,india,west indies,t20i series,shai hope
2026-10-19	🏎️ Red Bull extends team principal Laurent Mekies’ contract to 2031	82e87093	formula 1,red bull,laurent mekies,contract
2026-10-19	An amateur astronomer uses AI to flag a possible hidden super-Earth	ef508aa6	super-earth,tess,exoplanet,ai,pavel rabtsevich
2026-10-19	The world is closer to a key conservation target than thought, a study finds	f9ccba4e	conservation,protected areas,30 by 2030,biodiversity
2026-10-19	A blind test of methane-detecting satellites lends credibility to emissions data	dbd46277	methane,satellites,emissions,blind test,arizona
2026-10-19	An unprecedented atlas maps mitochondria across the tree of life	984fd97e	mitochondria,parasites,evolution,atlas,proteins
2026-10-20	Update: ASEAN raises its top haze alert as Singapore activates health subsidies for the first time since 2015	9972b2a4	singapore,asean,haze,psi,subsidies
2026-10-20	Doctors must report three deadly infectious diseases to the authorities from Oct 31	203fce0a	singapore,communicable diseases agency,marburg,lassa,notifiable diseases
2026-10-20	Company director, 67, jailed for bribing a defence-lab officer over a S$46 million project	8c52eb58	singapore,dso national laboratories,corruption,company director
2026-10-20	Man, 73, jailed 13.5 years for years of sexual abuse of his young daughter	775b9ef6	singapore,court,sexual abuse,sentencing
2026-10-20	Chief Justice Surya Kant opens India's highest-altitude High Court bench in Leh	a37981a4	india,surya kant,leh,ladakh,high court
2026-10-20	YSRCP moves the Supreme Court alleging attacks on its candidates before Andhra civic polls	4072b2c3	india,ysrcp,tdp,andhra pradesh,supreme court
2026-10-20	Three gunmen who fired at actor Tiger Shroff arrested in Rajasthan's Kota	edc35de6	india,tiger shroff,anil pandit,lawrence bishnoi,kota
2026-10-20	Three Meitei men shot dead in Manipur, reviving fears of ethnic conflict	1b139968	india,manipur,meitei,kuki,imphal east
2026-10-20	Home Ministry warns of deepfake videos of PM Modi and ministers pushing fake welfare schemes	e9bd81ed	india,home ministry,deepfake,narendra modi,cyber fraud
2026-10-20	Big bond funds buy UK gilts, betting Chancellor Healey plays it safe in his first Budget	f73eed33	uk,john healey,gilts,budget,public debt
2026-10-20	UK bank shares slide as Healey weighs a Budget surcharge hike on lenders	8a40d90a	uk,john healey,bank surcharge,budget,lenders
2026-10-20	Daniel Dubois stops Fabio Wardley in the second round to retain his WBO heavyweight title	9b818f0f	uk,daniel dubois,fabio wardley,wbo heavyweight,o2 arena
2026-10-20	Former army chef jailed for terrorism-related weapons offences, Al Jazeera reports	e3ba85f8	uk,mark broadhurst,sheffield crown court,terrorism,firearms
2026-10-20	France imposes city curfews after a weekend of riots leaves more than 2,000 arrested	db355b6e	france,protests,curfew,macron,lecornu
2026-10-20	Kenya confirms an eighth Ebola case as the DR Congo outbreak widens	651a1288	kenya,ebola,dr congo,outbreak,bundibugyo
2026-10-20	Alberta votes in a non-binding independence referendum as polls point to staying in Canada	5f8b589d	canada,alberta,referendum,danielle smith,mark carney
2026-10-20	Lula and Flavio Bolsonaro clash in Brazil's first run-off debate before the Oct 25 vote	6e7aa143	brazil,lula,flavio bolsonaro,runoff,debate
2026-10-20	AI-chip start-up Tenstorrent raises US$1.5bn at a US$6.2bn valuation	6516edf1	tenstorrent,jim keller,series e,ai chips,valuation
2026-10-20	Microsoft pulls out of Nscale's flagship UK data centre over power-grid delays	7df25f6a	microsoft,nscale,data centre,loughton,nvidia
2026-10-20	Amazon launches TorchNeuron to run PyTorch on its Trainium chips, taking aim at Nvidia	cfa3d7a9	amazon,torchneuron,trainium,pytorch,nvidia
2026-10-20	Schwab and JPMorgan block outside AI agents from moving customer money	d6f00ecb	schwab,jpmorgan,ai agents,rick wurster,jamie dimon
2026-10-20	China's third-quarter GDP growth quickens to 4.5%, topping forecasts	c279250e	china,gdp,third quarter,industrial output,retail sales
2026-10-20	Wall Street rebounds as chip stocks snap an eight-day losing streak	3b82b43f	wall street,nasdaq,s&p 500,semiconductors,rebound
2026-10-20	Silgan agrees to buy Trivium Packaging in a US$3.4bn deal	6bbb448f	silgan,trivium packaging,acquisition,american industrial partners
2026-10-20	Germany's Merck KGaA to buy Silence Therapeutics for about US$1.1bn	938dee57	merck kgaa,silence therapeutics,acquisition,divesiran
2026-10-20	NYSE pushes toward near-round-the-clock trading with extended options hours	5912b03f	nyse,options trading,overnight trading,nasdaq
2026-10-20	🏏 Pakistan beat Sri Lanka by 37 runs in their ODI tri-series opener	bf36bdc4	cricket,pakistan,sri lanka,salman agha,tri-series
2026-10-20	🏏 Zimbabwe rout Bangladesh by 99 runs in the UAE tri-series opener	9eeda498	cricket,zimbabwe,bangladesh,craig ervine,tri-series
2026-10-20	🏎️ Formula 1 heads to Austin with Antonelli on the brink of the title	cb697c1a	formula 1,kimi antonelli,us grand prix,austin,max verstappen
2026-10-20	🏎️ Verstappen finishes ninth on his GT World Challenge debut at Portimao	01db4486	formula 1,max verstappen,gt world challenge,portimao
2026-10-20	Microdosing LSD sharpened attention in women but not men, researchers report	3d01f027	lsd,microdosing,attention,clinical trial
2026-10-20	Japan launches the first mission to return a sample from Mars's moon Phobos	ce133dea	jaxa,mmx,phobos,mars,sample return
2026-10-20	Plant roots actively grow away from rotting vegetation, a study finds	63401607	plants,roots,saprotropism,science journal
2026-10-20	Gene therapy with light-sensing proteins partly restores sight in a blindness trial	5176a2aa	optogenetics,retinitis pigmentosa,gene therapy,vision
2026-10-22	IMDA fines Singtel S$1 million over March mobile outages that hit 720,000 subscribers	9255518f	singtel,imda,fine,march-outages,mobile
2026-10-22	COE premium for smaller cars climbs to S$132,004, edging past the larger-car category	98efe5b4	coe,category-a,premium,singapore,cars
2026-10-22	Former SAF captain jailed 17 months for sexually abusing a teenage boy	0a8a780a	saf-captain,chaw-chia-jun,jailed,abuse,singapore
2026-10-22	Two Singaporean women charged over the alleged abuse of domestic workers	579958e0	domestic-helpers,abuse,charged,singapore,court
2026-10-22	Singapore and Qatar agree to work towards a strategic partnership on PM Wong's visit	1b8aac96	lawrence-wong,qatar,strategic-partnership,visit,lng
2026-10-22	Update: India's Supreme Court takes up the mass voter-roll challenge as ~133 million names are struck	d5fc6517	supreme-court,voter-roll,gyanesh-kumar,election-commission,protests
2026-10-22	Update: Reliance's Jio Platforms opens India's largest rupee IPO as anchor bids top US$26 billion	674a4b8f	jio-platforms,reliance,ipo,ambani,anchor-bids
2026-10-22	Sitharaman says India's fundamentals are sound as foreign investors pull US$32.5 billion from stocks	d558528a	sitharaman,markets,foreign-investors,equities,outflows
2026-10-22	Rupee climbs to a six-week high as Jio IPO inflows and RBI measures lift the currency	add22fa9	rupee,dollar,rbi,jio-inflows,currency
2026-10-22	UK approves the Jackdaw North Sea gas field, reviving a project a court had quashed	748557f1	jackdaw,north-sea,gas-field,approved,uk
2026-10-22	UK inflation jumps to 3.5% in September, hardening Bank of England rate-hike expectations	f2e21600	inflation,cpi,bank-of-england,september,fuel
2026-10-22	Chancellor Healey rules out a capital-gains-tax rise in the 28 October Budget	67e2c3db	healey,budget,capital-gains-tax,chancellor,bank-levy
2026-10-22	Bank of England's Greene urges a November rate rise as officials split over inflation risk	85d27578	greene,bank-of-england,rate-rise,breeden,mpc
2026-10-22	Putin agrees 'in principle' to resume three-way Ukraine peace talks after meeting US envoy Witkoff	4128fe73	putin,witkoff,ukraine,peace-talks,hubbard
2026-10-22	UN food agency halves Gaza rations and cuts those it feeds to 1.1 million	62ca0a95	gaza,wfp,food-rations,hunger,un
2026-10-22	Israel heads to its 27 October election with polls pointing to a stalemate	6cc1f23c	israel,election,netanyahu,eisenkot,knesset
2026-10-22	Iran rules out surrendering its enriched-uranium stockpile as tensions rise	e9257a0e	iran,uranium,enrichment,iaea,tensions
2026-10-22	Nvidia releases new open-weight 'Nemotron' models for enterprise and on-device AI agents	ef89a932	nvidia,nemotron,open-models,ai-agents,launch
2026-10-22	Recursive launches Flint, a free laptop-sized coding model it says was largely built by AI	7602405d	recursive,flint,coding-model,hugging-face,ai
2026-10-22	Nscale nears a ~US$45 billion deal to supply Anthropic computing power from West Virginia	b0571e2f	nscale,anthropic,data-center,west-virginia,compute
2026-10-22	Meta lifts its 2026 AI capital-spending outlook to as much as US$145 billion	952233bf	meta,ai-capex,earnings,spending,q3
2026-10-22	Tesla tops Q3 estimates but net profit falls 29% as car prices slip	91cdb7f0	tesla,q3-earnings,net-income,revenue,musk
2026-10-22	Musk says Tesla and SpaceX form committees to explore a merger	5f6b0a15	musk,tesla,spacex,merger,committees
2026-10-22	Netflix beats on Q3 profit but shares fall about 7% on a trimmed outlook	a46986d5	netflix,q3-earnings,revenue,shares-fall,guidance
2026-10-22	IBM beats Q3 estimates on software strength	7a90e8c7	ibm,q3-earnings,software,revenue,beat
2026-10-22	Traders expect the Fed to hold rates at its 27-28 October meeting	a47794cd	federal-reserve,interest-rates,fomc,hold,yields
2026-10-22	Antonelli can clinch his first F1 title at this weekend's US Grand Prix	020df072	antonelli,f1,us-grand-prix,championship,mercedes
2026-10-22	Pakistan beat England by 87 runs in their ODI tri-series clash in Rawalpindi	801374c7	pakistan,england,odi,tri-series,rawalpindi
2026-10-22	India Women complete a 3-0 T20I sweep of Zimbabwe Women	00a3f07a	india-women,zimbabwe-women,t20i,sweep,harmanpreet
2026-10-22	Tsitsipas and Khachanov advance at the Almaty Open	5d2405ba	tsitsipas,khachanov,almaty-open,atp,tennis
2026-10-22	Quarter-finals take shape at the WTA Ningbo Open	e7173b1b	ningbo-open,wta,quarterfinals,badosa,tennis
2026-10-22	Expedition to a remote Pacific island finds no fresh clues to Amelia Earhart's plane	d105d49c	amelia-earhart,nikumaroro,expedition,plane,pacific
2026-10-22	A Neanderthal at Shanidar Cave may have been killed by a spear 75,000 years ago	cce24837	neanderthal,shanidar,spear,iraq,archaeology
2026-10-22	A new extinct crocodile is identified in the limestone that built the Great Sphinx	7fbcb012	herugavialis,crocodile,great-sphinx,fossil,egypt
2026-10-22	A strengthening 'super' El Nino is on track to set an all-time intensity record	b1fb7c1c	el-nino,ocean-temperature,record,noaa,climate
2026-10-23	Singapore couple convicted over the abuse and death of their eight-month-old son	d56cd223	singapore,court,child-abuse,sentencing
2026-10-23	Temasek and GIC reject an Indonesian ex-minister's claim they triggered a market rout	9c77efdb	temasek,gic,indonesia,msci
2026-10-23	Court orders a Singapore man to pay S$600,000 to two brothers cut out of a will	2a1c3c11	singapore,court,inheritance,ruling
2026-10-23	Update: PM Wong courts the UAE on energy and investment on his first visit as premier	9150d112	lawrence-wong,uae,abu-dhabi,visit
2026-10-23	Update: Reliance's Jio Platforms draws strong demand as its record IPO nears its close	d51c05fe	jio-platforms,reliance,ipo,ambani
2026-10-23	India readies a data-centre policy as Google and Amazon projects draw local protests	0e92c8df	india,data-centres,google,amazon,visakhapatnam
2026-10-23	US and India say a first trade-deal tranche is close as Rubio tours Gujarat	82f814c4	india,us,rubio,goyal,trade-deal
2026-10-23	India emerges as a major ammunition supplier to Europe since the Ukraine war	bebe5c20	india,defence-exports,ammunition,europe
2026-10-23	UK national debt tops £3 trillion for the first time as borrowing overshoots before the Budget	294a5090	uk,national-debt,borrowing,ons,budget
2026-10-23	Healey to aim his first Budget at cutting business costs and regulation	8833e774	uk,healey,budget,deregulation,business
2026-10-23	PM Burnham floats scrapping the gas standing charge to ease energy bills	3bf773c5	uk,burnham,energy-bills,standing-charge,budget
2026-10-23	UK bond dealers expect extra gilt sales as fiscal headroom shrinks	c7c5a921	uk,gilts,issuance,debt-management-office
2026-10-23	Iran intensifies its tanker war in the Strait of Hormuz, driving oil toward $110	d005817a	iran,strait-of-hormuz,tankers,oil,us
2026-10-23	Serbia heads to a snap election on Oct 25 with a student-led list challenging Vucic	289c5107	serbia,election,vucic,student-list
2026-10-23	Lula and Flavio Bolsonaro face a final debate before Brazil's Oct 25 run-off	8e027f4d	brazil,lula,flavio-bolsonaro,runoff,debate
2026-10-23	Canada and Türkiye launch a strategic partnership and push for a free-trade deal	de29b250	canada,turkiye,carney,erdogan,trade
2026-10-23	Update: DeepSeek moves to raise up to about US$15 billion with Tencent and CATL backing	d6905777	deepseek,tencent,catl,funding
2026-10-23	AI research lab Flapping Airplanes raises US$1 billion at a US$6 billion valuation	773ed78f	flapping-airplanes,funding,index-ventures,lux-capital
2026-10-23	Anthropic launches Claude Duet, a proactive AI agent in research preview	9e991cbe	anthropic,claude-duet,ai-agent,launch
2026-10-23	1Password lets AI agents sign in on your behalf without seeing the password	96bd53bb	1password,ai-agents,authentication,security
2026-10-23	Lockheed Martin beats on profit as its order backlog hits a record US$292 billion	74f48b1f	lockheed-martin,earnings,backlog,pac-3
2026-10-23	Oil jumps and gold slips as Strait of Hormuz attacks stoke supply fears	9642e861	oil,gold,hormuz,markets,rates
2026-10-23	GM beats on Q3 profit, lifts guidance and unveils a US$20 billion buyback	3e37a2ef	general-motors,earnings,buyback,guidance
2026-10-23	OpenAI nears a US$30 billion round at a US$1.25 trillion valuation	9b867d72	openai,funding,valuation,uae,coatue
2026-10-23	🎾 Muchova clinches the last WTA Finals berth as Kostyuk retires at Ningbo	f3d5688d	tennis,muchova,kostyuk,wta-finals,ningbo
2026-10-23	🎾 WTA Finals field set as the event moves from Riyadh to Indian Wells	d3426d1f	tennis,wta-finals,indian-wells,swiatek
2026-10-23	🏎️ Hamilton backs Antonelli to seal the F1 title as the decider reaches Austin	dc25df74	f1,antonelli,hamilton,us-grand-prix,austin
2026-10-23	🏎️ Sainz questions whether F1's Qatar and Abu Dhabi finales will go ahead	125a87ad	f1,sainz,qatar,abu-dhabi,calendar
2026-10-23	ESA's Euclid telescope discovers its first comet, C/2026 S1	4ea44f4a	euclid,comet,esa,astronomy
2026-10-23	Webb traces the most distant fast radio burst to a tiny early-universe galaxy	478862f7	webb,fast-radio-burst,galaxy,nasa
2026-10-23	Study links microplastics to inflammation through reactive molecules	6ffc593c	microplastics,inflammation,health,study
2026-10-23	A study of over a million women finds a biological 'cliff' around menopause	e401db8a	menopause,nature-medicine,womens-health,study
2026-10-24	Opposition politician Lim Tean handed three fresh charges for absconding while on bail	5e34fc4f	lim tean,singapore,absconding,bail
2026-10-24	Lee Biscuits to end production and close its factory after 92 years	9432bc80	lee biscuits,marie biscuits,johor,closure
2026-10-24	Man jailed 18 months for emailing an intimate video of his ex-girlfriend to her colleagues	52c1b83f	singapore,intimate video,jail
2026-10-24	Man fined S$7,000 for running an unlicensed massage parlour at Orchard Towers	78ae4d05	orchard towers,massage parlour,fine,singapore
2026-10-24	Update: Jio Platforms closes India's largest rupee IPO with heavy demand, listing set for Oct 28	086de6f0	jio platforms,reliance,ipo,india
2026-10-24	US presses Reliance to refine more Venezuelan crude as Rubio tours the Jamnagar plant	b45592ef	reliance,rubio,venezuela,jamnagar
2026-10-24	India's central bank tightens scrutiny of large overseas investments to curb capital outflows	3fe810f6	reserve bank of india,capital outflows,rupee
2026-10-24	Update: Rupee extends its rally to an eighth session, its strongest since June, on Jio IPO inflows	f85a2499	rupee,jio ipo,india,currency
2026-10-24	UK retail sales fell 0.4% in September, worse than expected before the Budget	47f2ae09	uk,retail sales,budget
2026-10-24	UK consumer confidence slumps 11 points to minus 24, the steepest monthly drop since the pandemic	2b6e1176	uk,consumer confidence,gfk,budget
2026-10-24	UK private-sector activity unexpectedly quickens as the composite PMI rises to 53.1	75bb72de	uk,pmi,economy
2026-10-24	Investors warm to UK gilts, betting on a disciplined first Budget from Chancellor Healey	b18b580f	uk,gilts,healey,budget
2026-10-24	Update: Russia and Ukraine agree to resume peace talks in Abu Dhabi in early November	5e3f268e	russia,ukraine,abu dhabi,peace talks
2026-10-24	Update: WHO warns of a 'more complex' Ebola outbreak now spanning three African countries	01ce22eb	who,ebola,nigeria,africa
2026-10-24	Ultra-Orthodox military conscription dominates Israel's election battleground before the Oct 27 vote	ed836a30	israel,election,ultra-orthodox,conscription
2026-10-24	Israel plans a full West Bank lockdown after a deadly gunfight near Hebron	ca83baef	israel,west bank,hebron,lockdown
2026-10-24	Nvidia's open-source 'Microduck' robots top 20,000 pre-orders after a GTC Berlin demo	035ae13f	nvidia,microduck,robots,hugging face
2026-10-24	Tesla begins early production of its Optimus humanoid robot in California	f95f2fdd	tesla,optimus,robot,musk
2026-10-24	Physical-AI start-up Eka Robotics raises US$150 million at a US$1.45 billion valuation	ac8029ba	eka robotics,ai,funding,robot
2026-10-24	AI assistant start-up Town hits a unicorn valuation with a US$108 million Series B	1cddc6ba	town,ai assistant,funding,unicorn
2026-10-24	Procter & Gamble beats on fiscal first-quarter earnings as organic sales rise 4%	745569a0	procter gamble,earnings,organic sales
2026-10-24	American Express to cut about 5% of its workforce to 'prepare for AI'	b636f338	american express,job cuts,ai
2026-10-24	Wall Street sells off as the Dow drops 653 points and oil tops US$100	e1c7b52d	wall street,dow,oil,selloff
2026-10-24	Gold heads for its steepest weekly loss since June as oil fuels Fed rate worries	f0947578	gold,oil,federal reserve
2026-10-24	India pull off a record T20I chase to beat New Zealand in the Christchurch opener	da1398f5	india,new zealand,t20i,cricket
2026-10-24	Leclerc tops first practice for the US Grand Prix as Verstappen's quickest lap is deleted	84ed587a	leclerc,verstappen,us grand prix,f1
2026-10-24	Antonelli can clinch a maiden F1 title at Sunday's US Grand Prix in Austin	0ada85f9	antonelli,f1,title,austin
2026-10-24	Rybakina leads the WTA Finals race as the eight-woman field heads to Indian Wells	7cfd169c	rybakina,wta finals,tennis,indian wells
2026-10-24	Astronomers match the stars in Van Gogh's 'The Starry Night' to the Hyades cluster	50974a81	van gogh,starry night,hyades,astronomy
2026-10-24	NASA revises its Thwaites 'Doomsday' Glacier forecast, warning of faster sea-level rise	b867289f	nasa,thwaites glacier,sea level
2026-10-24	NASA's Perseverance sets an off-world driving record, passing Opportunity's distance on Mars	64cfd86e	nasa,perseverance,mars,driving record
2026-10-24	Scientists turn cloned male mouse embryos into fertile females in a first for genetics	330730e8	mouse,crispr,genetics,endangered species
2026-10-25	NEA serves legal notices to 10 Singapore-based companies over possible transboundary haze	9ff05f94	nea,haze,singapore,transboundary haze pollution act
2026-10-25	Indonesia to cut gas exports to Singapore, but EMA says the impact is under 2% of daily demand	50be96b7	indonesia,gas exports,singapore,ema
2026-10-25	Singapore to import biomethane, a low-carbon gas, with wider adoption from 2028	27e516ba	singapore,biomethane,keppel,sembcorp,energy
2026-10-25	Man jailed 14 weeks for grabbing his wife's neck in breach of a protection order	9315a37c	singapore,jail,protection order,assault
2026-10-25	Delhi police block an opposition march to the Election Commission as voter-roll protests continue	b0e5d615	delhi,police,election commission,voter roll,gyanesh kumar
2026-10-25	RBI governor says interest rates could be used to curb financial-stability and currency risks	be2787cc	rbi,sanjay malhotra,interest rates,rupee
2026-10-25	Trump says a US-India trade deal is 'pretty close' as the Russian-oil tariff threat lingers	14249078	trump,india,us,trade deal,tariff
2026-10-25	India's Nifty struggles to hold gains as bond yields climb and the rupee stays pressured	602071b1	india,nifty,markets,bond yields,rupee
2026-10-25	Burnham's first Budget, built for the bond market, tests Labour's loyalty	e387a637	uk,andy burnham,john healey,budget,bond market
2026-10-25	UK public debt tops £3 trillion for the first time as the deficit overshoots before the Budget	2d5308c8	uk,debt,deficit,budget
2026-10-25	Chancellor Healey to court entrepreneurs with cuts to regulation	eab24be0	uk,healey,regulation,business
2026-10-25	UK payrolls rose in September and unemployment fell to 4.7%, defying forecasts	c96965ec	uk,payrolls,unemployment,jobs
2026-10-25	Iran blames the US for a failed deal and urges new talks amid fears of fresh strikes	3fe009aa	iran,us,nuclear deal,saudi arabia
2026-10-25	Eight nations' foreign ministers meet in Istanbul to urge US-Iran diplomacy over new attacks	faab2438	istanbul,foreign ministers,us,iran,diplomacy
2026-10-25	Update: Israel launches a major new military operation in the occupied West Bank	06a70df1	israel,west bank,military operation,hebron
2026-10-25	Ukraine says Starlink is restored as strikes continue and November talks are set for Abu Dhabi	f0110655	ukraine,russia,starlink,abu dhabi,talks
2026-10-25	OpenAI says it will stop training its models on the live internet, citing 'significant risks'	a34fc3fd	openai,ai,training,internet
2026-10-25	Anthropic launches Claude Duet, an agent app for professionals built on Claude Opus 5.5	fd69c13b	anthropic,claude duet,ai agent
2026-10-25	AI-discovered flaws in PHP knock government sites offline as the NSA urges urgent patching	80fc7f64	php,cybersecurity,nsa,vulnerability
2026-10-25	Developer platform Railway tells all users to rotate keys after a cyberattack	b182ab9b	railway,cyberattack,security keys
2026-10-25	Blackstone's third-quarter earnings fall 9.2% but still beat estimates	cfc92dca	blackstone,earnings,private equity
2026-10-25	Brent crude settles above $116, a six-month high, on Houthi attacks and Iran war fears	08a0fcf2	brent,oil,wti,saudi arabia,iran
2026-10-25	Markets see the Fed holding at its Oct 28 meeting, with a December hike near-certain	d102cafb	federal reserve,interest rates,markets
2026-10-25	Salesforce to buy marketing platform Braze for about $5.66 billion, sending its shares up 51%	3f108792	salesforce,braze,acquisition
2026-10-25	India beat New Zealand by four wickets in Christchurch to go 2-0 up in the T20I series	82759cc5	india,new zealand,t20i,tilak varma,cricket
2026-10-25	Hamilton tops final practice as Ferrari and Mercedes set the pace before US GP qualifying	79366e1f	hamilton,us grand prix,f1,practice
2026-10-25	Lindblad, Colapinto and Bortoleto handed grid penalties for the US Grand Prix	94ebb862	lindblad,colapinto,bortoleto,f1,grid penalties
2026-10-25	Djokovic accepts a wild card for the Swiss Indoors in Basel as the ATP 500 draws open	c4208de0	djokovic,basel,swiss indoors,tennis,atp
2026-10-25	Moderna and Merck's mRNA cancer vaccine cuts melanoma recurrence or death by 42% in a phase 3 trial	65ded053	moderna,merck,mrna vaccine,melanoma,cancer
2026-10-25	CRISPR prime editing is used directly inside a patient's body for the first time	3ca082eb	crispr,prime editing,wilsons disease,gene editing
2026-10-25	Physicists trap a single antimatter particle, a positron, for a month	67c89e0d	positron,antimatter,physics,northwestern
2026-10-25	An AI estimates cancer patients' survival odds from a single photo of their face	4c93b80b	ai,cancer,face,lancet
2026-10-26	SIA steward collapses with a faint pulse on a Chengdu flight, saved by a doctor on board	e2dbcb53	singapore airlines,steward,chengdu flight,medical emergency
2026-10-26	Singapore Airlines and Scoot put over 380,000 discounted tickets on sale	d3d44872	singapore airlines,scoot,promotion,air fares
2026-10-26	Man, 44, jailed 80 days for shoving a seven-year-old boy twice at an indoor playground	981a93b3	court,assault,playground,child
2026-10-26	Update: Singapore parents jailed over their eight-month-old son's abuse death	759e8840	court,child abuse,infant death,sentencing
2026-10-26	Modi accuses Rahul Gandhi of risking 'disorder' and tarnishing India's image	0b9dc737	modi,rahul gandhi,ndtv world summit,opposition
2026-10-26	India's youth-led 'Cockroach' protest movement hardens into Modi's main opposition	6b7e19c2	cockroach movement,voter rolls,election commission,protests
2026-10-26	The rupee slides toward a record 100-per-dollar as foreign investors pull out	7579ea07	rupee,rbi,foreign outflows,currency
2026-10-26	Royal London bets on long-dated gilts before Burnham's first Budget	7e54698f	gilts,burnham,healey,budget
2026-10-26	Melania Trump brokers a narrow humanitarian ceasefire in occupied Oleshky	24ca37fc	melania trump,oleshky,russia,ukraine,ceasefire
2026-10-26	Update: Israel raids West Bank towns and uproots 2,000 in Hebron before the election	e58b3646	israel,west bank,hebron,election,raids
2026-10-26	Sudan's shift to drone warfare deepens its civilian catastrophe	74c8219b	sudan,rsf,drone warfare,famine
2026-10-26	Anthropic lines up a mid-November IPO, Wall Street's biggest AI listing yet	1de50c20	anthropic,ipo,valuation,ai
2026-10-26	Update: OpenAI's roughly US$30 billion private round is led by Coatue and UAE investors	a89aa25f	openai,funding round,coatue,uae
2026-10-26	Markets expect the Fed to hold rates at its Oct 28 meeting, with December in play	66ae3c25	federal reserve,interest rates,kevin warsh,fomc
2026-10-26	🏎️ Antonelli wins the US Grand Prix from pole but is denied an early title	34d68111	antonelli,us grand prix,austin,mercedes
2026-10-26	🏎️ The Formula 1 title race heads to Mexico as Antonelli's crown is delayed	259c7e9c	antonelli,f1 championship,standings,mexico
2026-10-26	🏏 India lead New Zealand 2-0 heading into the third T20I in Wellington	b41c4ee7	india,new zealand,t20i,wellington
2026-10-26	🎾 Alcaraz returns to Vienna as Wawrinka bids an emotional farewell in Basel	55300ddb	alcaraz,wawrinka,vienna,basel
2026-10-26	An implant that burns up excess blood sugar with electricity passes mouse tests	fa63eeea	diabetes,implant,eth zurich,glucose
2026-10-26	Asteroid Bennu's samples are rewriting how the Solar System formed	30983df8	bennu,osiris-rex,solar system,jupiter
2026-10-26	Japan's MMX mission sets off to sample Mars's moon Phobos	49f30b2f	mmx,phobos,idefix rover,mars
2026-10-27	Police NSF, 23, allegedly enters a female toilet at a training command and jumps from a building to evade arrest	66c6e60a	police nsf,trespass,female toilet,singapore
2026-10-27	Singapore to introduce laws in early 2027 to shield young social media users	68af3381	singapore,social media,legislation,young users
2026-10-27	Petition against crow culling tops 2,500 signatures after officers filmed shooting birds near Aljunied	8a061110	crow culling,petition,nparks,aljunied
2026-10-27	Update: Singapore questions seven SGX-listed firms over possible links to the Indonesian haze fires	19932311	shanmugam,haze,sgx,singapore
2026-10-27	Update: Reliance's Jio Platforms is set for a record market debut on Wednesday	7c57efd1	jio platforms,reliance,ipo,market debut
2026-10-27	Indian small-caps slump as margin calls bite and the Nifty extends its slide	f2008185	india,small-caps,margin calls,nifty
2026-10-27	The rupee's Jio-fuelled rally fades as analysts warn of renewed pressure	82fa73ff	rupee,jio ipo,india,currency
2026-10-27	Burnham backs tougher settlement rules and floats debating EU free movement, drawing a Brexit backlash	82753d33	burnham,immigration,mahmood,farage,brexit
2026-10-27	Labour MPs warn Burnham's industrial-revival goals risk falling short	011e239a	labour mps,burnham,industrial revival,uk
2026-10-27	Healey set to raise UK bank taxes in Wednesday's Budget while ruling out a capital-gains hike	465183d1	healey,bank taxes,budget,capital gains
2026-10-27	UK bank shares slip and homebuilders rise as investors position for the Budget	5e36854b	uk,bank shares,homebuilders,budget
2026-10-27	Israelis vote in an election that could end Netanyahu's long grip on power	0210c345	israel,election,netanyahu,eisenkot,knesset
2026-10-27	Israeli strikes kill at least five people in Gaza, including a seven-year-old girl	e2b7d5ee	israel,gaza,khan younis,strikes
2026-10-27	UN commission says Russia's attacks on Ukraine's energy grid amount to war crimes	22a074dd	un,russia,ukraine,energy,war crimes
2026-10-27	Britain sanctions 15 Sudanese commanders over atrocities a year after el-Fasher fell	bd9cd63a	britain,sudan,rsf,el-fasher,sanctions
2026-10-27	Bulgaria's presidential election heads to a run-off amid low turnout	bb623181	bulgaria,presidential election,run-off
2026-10-27	Update: Anthropic files for a record IPO, targeting a valuation of up to US$2 trillion	df70a5be	anthropic,ipo,nasdaq,valuation
2026-10-27	SpaceX locks in a US$40 billion chip-financing deal with Apollo for Nvidia's Vera Rubin GPUs	d00a9610	spacex,apollo,nvidia,vera rubin
2026-10-27	Grok releases the first seven minutes of its AI-generated 'Odyssey' series	c294c93c	grok,xai,odyssey,ai video
2026-10-27	Recursive launches Flint, a laptop-sized coding model it says was largely built by AI	70feed71	recursive,flint,coding model,ai
2026-10-27	Wall Street rebounds, led by chipmakers and Anthropic's IPO filing, as oil retreats	a3a1f9eb	wall street,chipmakers,anthropic,oil
2026-10-27	EQT agrees to buy Range Resources in an all-stock deal valuing it above US$50 billion	0917d3a5	eqt,range resources,acquisition,natural gas
2026-10-27	Bon Secours Mercy Health to buy Surgery Partners for about US$5.7 billion, sending shares up 47%	06009b19	bon secours mercy health,surgery partners,acquisition
2026-10-27	Whirlpool cuts its full-year revenue outlook to US$14.5 billion and misses estimates	9e061776	whirlpool,earnings,guidance
2026-10-27	JetBlue shares fall about 12% after a report its creditors hired a restructuring adviser	d33a7d59	jetblue,restructuring,creditors
2026-10-27	Antonelli can clinch his first F1 title at next weekend's Mexico City Grand Prix	c78e1cfc	antonelli,f1,mexico city grand prix,title
2026-10-27	Zverev can seize the world No. 1 ranking with a deep run in Vienna	a02dac1f	zverev,vienna,world no 1,atp
2026-10-27	Rune ends his injury drought in Basel, surviving 32 aces from Halys	8d42e2bc	rune,basel,halys,tennis
2026-10-27	Update: India chase a series-sealing win in Wellington as New Zealand rest Lockie Ferguson	ba0184ac	india,new zealand,t20i,wellington,ferguson
2026-10-27	France reports the first known human infection with the livestock-borne Shamonda virus	39e017f9	shamonda virus,france,livestock,infection
2026-10-27	Nearly half of reef-building coral species now face an elevated extinction risk	7cda5c76	coral reefs,extinction,iucn,climate
2026-10-27	An AI trained on four million fossils suggests three 'big five' extinctions were gradual	743505d9	ai,fossils,mass extinction,paleontology
2026-10-27	A spectacular feathered-dinosaur fossil shows flight evolved more than once	10a929eb	feathered dinosaur,fossil,flight,china
2026-10-28	Tan See Leng unveils energy roadmap: five new power plants by 2031	b742b644	Tan See Leng,Singapore,SIEW,power plants
2026-10-28	PAP elects its 39th Central Executive Committee at biennial conference	c7be79c0	PAP,Central Executive Committee,Chee Hong Tat,Singapore
2026-10-28	German Chancellor Merz visits Singapore, eyes National Service lessons for Germany	98478303	Friedrich Merz,Germany,Singapore,Lawrence Wong
2026-10-28	Singapore and Indonesia to set up a joint haze task force	24a09e19	Singapore,Indonesia,haze,task force
2026-10-28	Woman, 25, dies after Amoy Street drink-driving crash; driver investigated	d42c73a2	Amoy Street,Singapore,drink driving
2026-10-28	Rahul Gandhi acquitted in 2018 defamation case over Amit Shah remarks	b74590a7	Rahul Gandhi,Amit Shah,Sultanpur,defamation
2026-10-28	Cyclone Arnab nears landfall as Andhra Pradesh and Odisha go on red alert	02fa4cbc	Cyclone Arnab,Andhra Pradesh,Odisha,IMD
2026-10-28	Amit Shah hails 'Operation Trident' as a Rs 100-crore hawala network is busted	759e8376	Amit Shah,Operation Trident,hawala,Assam
2026-10-28	Centre eases GST rules for post-sale discounts, effective 1 November	bed4fdea	GST,CBIC,India,tax reform
2026-10-28	Supreme Court orders Rs 25 lakh and CBI probe over Chhattisgarh custodial death	66bd334e	Supreme Court,Chhattisgarh,custodial death,CBI
2026-10-28	Chris Brown given suspended prison sentence over London nightclub brawl	30d16046	Chris Brown,Southwark Crown Court,London
2026-10-28	Two British men charged with assisting Iran over RAF Fairford incident	be04f7ff	RAF Fairford,Iran,United Kingdom,charges
2026-10-28	UK minimum wage set for about 4% rise, with a slower increase for under-21s	70fa2ccb	minimum wage,Healey,United Kingdom,Budget
2026-10-28	Update: Burnham to set out UK's next EU steps around Brussels summit	2f1a9816	Burnham,European Union,United Kingdom,Rayner
2026-10-28	Update: Israeli election exit polls point to deadlock as Netanyahu's bloc shrinks	b4809f2a	Israel,election,Netanyahu,Eisenkot
2026-10-28	Lula beats Flavio Bolsonaro in Brazil's presidential runoff	0ab84bdc	Lula,Flavio Bolsonaro,Brazil,election
2026-10-28	Nordic leaders hold rare call with Putin as November peace talks firm up	c160ddb5	Stubb,Store,Putin,Ukraine
2026-10-28	US Marine indicted over alleged murder of a woman in Okinawa	bb9acfe9	US Marine,Okinawa,Japan,indictment
2026-10-28	Russia jails IT worker for 13 years for donating money to Ukraine	cb78d5c0	Russia,Ukraine,treason,court
2026-10-28	Google DeepMind launches Genie 4 world model with audio and longer scenes	2cb05715	Google DeepMind,Genie 4,world model
2026-10-28	Microsoft offers voluntary buyouts to about 60,000 employees to retool for AI	a1e93a21	Microsoft,buyouts,layoffs,AI
2026-10-28	Bedrock Robotics raises $600 million for self-driving construction machines	aae692e8	Bedrock Robotics,CapitalG,funding,robotics
2026-10-28	OpenAI and Anthropic say AI models produced proofs of a complexity conjecture	d38f3251	OpenAI,Anthropic,Exponential Time Hypothesis,AI
2026-10-28	Japanese internet giant GMO says hackers posted stolen data and demanded a ransom	85b1174b	GMO Internet,Japan,ransomware,data breach
2026-10-28	Boeing cuts its 2026 737 delivery target as the stock falls about 10%	b3f95959	Boeing,737,earnings,deliveries
2026-10-28	DoorDash in advanced talks to buy Instacart parent for about $17 billion	560dc1e4	DoorDash,Instacart,Maplebear,acquisition
2026-10-28	Coca-Cola beats third-quarter estimates and raises its full-year outlook	81e30543	Coca-Cola,earnings,revenue
2026-10-28	PayPal misses on third-quarter revenue but lifts its full-year profit guidance	183019d5	PayPal,earnings,guidance
2026-10-28	SoFi jumps after a third-quarter beat and raised full-year guidance	e74327f2	SoFi,earnings,guidance
2026-10-28	🏏 India clinch the T20I series 3-0 as Abhishek Sharma hits a 35-ball century	66ef5cd3	India,New Zealand,Abhishek Sharma,T20I
2026-10-28	🏎️ Verstappen, Leclerc and Norris are out of the 2026 F1 title race	d14c71ea	Formula 1,Antonelli,Verstappen,title race
2026-10-28	🏎️ Mercedes can seal the Constructors' title at this weekend's Mexico City Grand Prix	1336817b	Mercedes,Ferrari,Formula 1,Mexico City Grand Prix
2026-10-28	🎾 De Minaur fights back from a set down to win his Vienna opener	cbea91ab	de Minaur,Machac,Vienna,ATP
2026-10-28	Fossils in China reveal the first fully marine amphibian, 237 million years old	c2e36ca2	amphibian,fossil,China,Triassic
2026-10-28	Rubin Observatory flags a possible sixth dwarf planet beyond Neptune	40765aa9	Rubin Observatory,dwarf planet,2026 ED138,Neptune
2026-10-28	Perseverance measures clingy Martian dust to help design safer spacesuits	a7cf5401	Perseverance,Mars,dust,spacesuits
2026-10-28	Flickering brain signals may reveal when the brain becomes consciously aware	944ca965	consciousness,brain,Doris Tsao,neuroscience
2026-10-29	Update: Singapore summons bosses of 10 firms as it widens its transboundary-haze probe	51461c86	Singapore,Indonesia,haze,firms-summoned
2026-10-29	Singapore presses gas suppliers to honour commitments after Indonesia cuts pipeline supply	c4f22ac7	Singapore,Indonesia,Lawrence Wong,gas
2026-10-29	Haze-hit Singapore parents push for air-conditioning in schools	72185afc	Singapore,haze,schools,parents
2026-10-29	Elderly Chinese couple jailed in Singapore after overstaying about 19 years	f4640a87	Singapore,overstay,court,immigration
2026-10-29	Update: Cyclone Arnab makes landfall in Andhra Pradesh, killing at least three	06f968ba	Cyclone Arnab,Andhra Pradesh,Odisha,landfall
2026-10-29	India's rupee stays under pressure near record lows as the RBI steps up its defence	6d224f44	India,rupee,RBI,dollar
2026-10-29	Healey's Autumn Budget taxes banks and gambling, cuts energy bills and lifts defence	d7e6f276	United Kingdom,John Healey,Budget,banks
2026-10-29	UK bank profit surcharge raised three points to 6% as gambling and vape duties rise	3970bdc3	United Kingdom,banks,gambling,Budget
2026-10-29	Income tax on property and savings to rise two points, with no increase on wages or dividends	7ba61c85	United Kingdom,income tax,ISA,Budget
2026-10-29	UK pledges to lift defence spending to 3.5% of GDP by 2035 and sends more aid to Ukraine	6c08245c	United Kingdom,defence,Ukraine,Budget
2026-10-29	OBR sees UK fiscal headroom cut to £15bn as gilt yields ease during Healey's speech	52c7a799	United Kingdom,OBR,gilts,Budget
2026-10-29	Update: Israel's election leaves Netanyahu and Eisenkot both short of a majority	d4787906	Israel,election,Netanyahu,Eisenkot
2026-10-29	Kremlin says Europe is excluded from next Ukraine talks as Zelenskyy sets Abu Dhabi dates	fa7e77d4	Ukraine,Russia,Zelenskyy,Abu Dhabi
2026-10-29	Drone strike on Sudan's Nyala market kills at least 21 amid an escalating air campaign	cb854b12	Sudan,Nyala,RSF,drone strike
2026-10-29	UN inquiry says Israel is still committing genocide in Gaza despite the ceasefire	30f4bd5d	UN,Israel,Gaza,West Bank
2026-10-29	Apple unveils a touchscreen MacBook Pro alongside an M6 iMac refresh	57485a81	Apple,MacBook Pro,M6,launch
2026-10-29	Nvidia releases Nemotron 3.5 Transcribe, a free open speech-to-text model for 40 languages	c12644fd	Nvidia,Nemotron,speech-to-text,AI
2026-10-29	Nvidia backs Indian AI-inference startup Simplismart in a $14 million round	616589af	Nvidia,Simplismart,India,funding
2026-10-29	Rivian buys UK startup Third Dimension to turn images into 3D worlds	f1e2424d	Rivian,Third Dimension,acquisition,AI
2026-10-29	US Federal Reserve holds rates in a 10-2 vote, keeping a December hike in play	6bfb1fd4	Federal Reserve,Kevin Warsh,rates,hold
2026-10-29	Microsoft beats estimates as Azure revenue jumps 48%, lifting shares after hours	94112786	Microsoft,Azure,earnings,cloud
2026-10-29	Alphabet's cloud revenue surges past $30 billion, but an equity loss dents its profit	c4a6e966	Alphabet,Google Cloud,earnings,revenue
2026-10-29	UPS beats quarterly estimates and raises its full-year guidance again	7e42b76c	UPS,earnings,guidance,Amazon
2026-10-29	Nvidia and AMD to invest $4 billion in Meta as AI partnerships deepen	ad62ed08	Nvidia,AMD,Meta,investment
2026-10-29	🏎️ Verstappen and Norris among 10 drivers to sit out Mexico City first practice for rookies	0037f467	Formula 1,Mexico City Grand Prix,practice,rookies
2026-10-29	🏎️ Antonelli needs just two points in Mexico to clinch his first Formula 1 title	56241bc4	Formula 1,Antonelli,Mexico City Grand Prix,title
2026-10-29	🏏 India, 3-0 up, eye a 4-0 lead over New Zealand in the fourth T20I at Auckland	8ccf6c5b	India,New Zealand,T20I,Auckland
2026-10-29	🎾 Zverev closes on world No. 1 as the indoor swing reaches the Vienna quarter-finals	ceb86af8	Zverev,Vienna,ATP,ranking
2026-10-29	NASA's Swift telescope set to fall to Earth around 2 November after a failed rescue	8fcc748b	NASA,Swift telescope,reentry,space
2026-10-29	Europe's Hera probe resolves Didymos and Dimorphos as two asteroids for the first time	f9f66fd5	ESA,Hera,Didymos,Dimorphos
2026-10-29	Landmark study estimates about three in four former NFL players died with CTE	40868980	CTE,NFL,JAMA Network Open,study
2026-10-29	Physicists build a carbon nanoribbon of pentagons and heptagons that conducts like metal	fe8bb740	carbon nanoribbon,physics,Nature,materials
2026-10-30	Update: Singapore and Indonesia agree to set up joint haze task force and share data	32d03522	Singapore,Indonesia,haze,task-force
2026-10-30	Singapore construction firm charged over unlicensed foreign-worker dormitory	2e3abdf6	Singapore,LBD Engineering,dormitory,charged
2026-10-30	As haze chokes Singapore, runners swap the streets for shopping malls	1406ee22	Singapore,haze,runners,PSI
2026-10-30	Temasek and GIC reject claims they engineered Indonesia's market rout	df75a560	Temasek,GIC,Indonesia,MSCI
2026-10-30	Jamia student enters 18th day of hunger strike to revive a 20-year-suspended union	485ad212	Jamia Millia Islamia,Ebin Basil,students-union,hunger-strike
2026-10-30	India says its forces are in multiple face-offs with China in Arunachal Pradesh	c4577a63	India,China,Arunachal Pradesh,border
2026-10-30	Modi stays under pressure as 'cockroach' voter-roll protests and court petitions mount	28a14760	Modi,cockroach-movement,voter-rolls,Election Commission
2026-10-30	Update: Clean-up begins in Andhra Pradesh and Odisha after deadly Cyclone Arnab	7f25d831	Cyclone Arnab,Andhra Pradesh,Odisha,clean-up
2026-10-30	Update: Markets reward Healey's Budget as gilts rally and bank shares climb	a99fe98a	United Kingdom,Healey,Budget,gilts
2026-10-30	Healey defends his first Budget and warns of 'tough decisions' still ahead	8964f386	United Kingdom,Healey,Budget,OBR
2026-10-30	UK mortgage approvals fall to a 33-month low as borrowing costs bite	0cf1493c	United Kingdom,mortgage approvals,housing,Bank of England
2026-10-30	Burnham helps Labour to its biggest poll bounce in 70 years at the 100-day mark	8db0089f	Burnham,Labour,Reform UK,poll
2026-10-30	Obama and Trump trade blows at rival rallies days before the US midterms	97d2c8c7	Obama,Trump,US midterms,rallies
2026-10-30	North Korea fires about 10 short-range ballistic missiles amid a landmine dispute	7514c6e0	North Korea,missiles,DMZ,South Korea
2026-10-30	Russian strikes kill at least 19 in Ukraine, 14 at a Dnipro train station	dd949d2c	Russia,Ukraine,Dnipro,drones
2026-10-30	Israeli strikes kill six in Gaza as officials press to reopen the Rafah crossing	9ad9de82	Israel,Gaza,Rafah,ceasefire
2026-10-30	US military strike on an alleged drug boat kills five in the eastern Pacific	ba9c1317	United States,SOUTHCOM,drug boat,Pacific
2026-10-30	Upwind raises $400 million after walking away from a Datadog takeover	8dc1787a	Upwind,Datadog,Bessemer,funding
2026-10-30	Wabi, an AI agent that builds mini-apps, is now valued at $1.25 billion	1f98a881	Wabi,Eugenia Kuyda,IVP,AI agent
2026-10-30	Google rolls out ads in AI Mode internationally as search ad growth slows	797f978c	Google,AI Mode,ads,Alphabet
2026-10-30	SuperMe raises $20 million for a network of paid AI expert profiles	ac9dde53	SuperMe,Forerunner,Greylock,AI
2026-10-30	Amazon jumps as AWS growth tops 39%, outpacing cloud rivals	ba3ccc15	Amazon,AWS,earnings,cloud
2026-10-30	Samsung posts its first-ever 100-trillion-won quarterly profit, but shares slip	be8e6f35	Samsung,earnings,HBM4,chips
2026-10-30	Shell nearly doubles quarterly profit to $10.8 billion on record refining margins	992ff93a	Shell,earnings,refining,oil
2026-10-30	Lagarde to step down as ECB president early, triggering a succession race	5a17b5a5	Lagarde,ECB,rates,inflation
2026-10-30	Eli Lilly jumps after a big earnings beat and raised revenue outlook	88b5dac4	Eli Lilly,earnings,guidance,pharma
2026-10-30	🏎️ Antonelli misses Mexico City media day with a viral illness before likely title	43f79914	Formula 1,Antonelli,Mexico City Grand Prix,title
2026-10-30	🏎️ McLaren plan fresh upgrades for Mexico after Norris and Piastri struggle in Austin	b5bdfe0e	Formula 1,McLaren,Norris,Piastri
2026-10-30	🎾 Arthur Fils rallies past Michelsen to reach the Basel quarter-finals	857f7d9c	tennis,Arthur Fils,Basel,quarter-finals
2026-10-30	🎾 Ben Shelton blasts 44 aces to survive a first-round scare in Basel	f9c89462	tennis,Ben Shelton,Basel,aces
2026-10-30	Prime editing used to rewrite DNA inside the human body for the first time	bcd415f6	prime editing,Prime Medicine,Wilson's disease,gene editing
2026-10-30	Physicists trap a single antimatter particle for a month, opening new-physics tests	7e21a87e	antimatter,positron,Gabrielse,physics
2026-10-30	A Jurassic swimmer reveals the origin of the mammalian throat 165 million years ago	5dce2aab	Megacauda,mammaliaform,fossil,Inner Mongolia
2026-10-30	NASA's Lucy becomes the first spacecraft to reach Jupiter's Trojan asteroids	18caa19a	NASA,Lucy,Trojan asteroids,Jupiter
2026-10-30	NASA's Voyager 1 resolves a brief communications pause and conserves power	320ab620	NASA,Voyager 1,communications,power
2026-10-31	Singapore to make Marburg, Lassa and Crimean-Congo fevers notifiable from Oct 31	66730dee	singapore,communicable diseases agency,marburg,lassa fever,crimean-congo
2026-10-31	Singaporean man jailed 19 years and given 24 strokes for abusing six boys	8eb8aed4	singapore,court,sexual abuse,sentencing
2026-10-31	PM Wong says the government will not cap prices despite cost-of-living strains	3daf4723	lawrence wong,singapore,cost of living,prices
2026-10-31	Singapore leans on quiet diplomacy as haze and gas tensions with Indonesia simmer	3599c782	singapore,indonesia,haze,prabowo,gas
2026-10-31	Indian court orders takedown of documentary alleging Modi-Adani ties	40b8bfdc	calcutta high court,narendra modi,gautam adani,documentary
2026-10-31	Trump says a US-India trade deal is 'pretty close'	ce6d7398	india,united states,trade deal,piyush goyal,trump
2026-10-31	UK PM Burnham says he wants to discuss a return to EU free movement	5ccd2b45	andy burnham,united kingdom,european union,free movement,farage
2026-10-31	Burnham weighs single-market and customs-union options ahead of Brussels summit	b9e1bab0	andy burnham,united kingdom,european union,brussels summit,single market
2026-10-31	Polls favour Democrats as Trump cancels rallies four days before US midterms	8020bc6d	united states,midterms,democrats,donald trump
2026-10-31	UN commission says Russian strikes on Ukraine's power grid are war crimes	ca104eba	united nations,russia,ukraine,energy infrastructure,war crimes
2026-10-31	UAE court jails eight for life over arms supplies to Sudan's army	379b88b9	united arab emirates,sudan,arms supplies,rapid support forces
2026-10-31	OpenAI plans to buy Google's AI chips to diversify beyond Nvidia	135d7ae8	openai,google,tpu,nvidia,ai chips
2026-10-31	Nvidia in talks to backstop billions in debt for an Nscale data centre	87c7d392	nvidia,nscale,anthropic,data center,west virginia
2026-10-31	Wall Street sell-off deepens as AI-spending fears grip markets	a87152f8	wall street,s&p 500,nasdaq,ai spending,selloff
2026-10-31	Intel plunges on weak outlook despite a third-quarter earnings beat	b1fdbdb9	intel,earnings,foundry,pc market
2026-10-31	Update: Amazon shares slide as record capex overshadows 39% AWS growth	7ffa84a2	amazon,aws,earnings,capex,free cash flow
2026-10-31	Exxon and Chevron beat estimates on strong refining profits	22aa915f	exxonmobil,chevron,earnings,refining
2026-10-31	🏎️ Leclerc tops opening practice in Mexico City as rookies take to the track	6fb0850a	formula 1,mexico city grand prix,charles leclerc,kimi antonelli,practice
2026-10-31	🏎️ Antonelli can clinch the 2026 F1 title in Mexico with a top-nine finish	adba678a	formula 1,kimi antonelli,title,mexico,standings
2026-10-31	🎾 Zverev routs Fery to reach the Vienna semi-finals	8a4ba751	tennis,alexander zverev,vienna,semi-final
2026-10-31	🏏 South Africa set Australia 288 to win the Cape Town Test	bee5ae58	cricket,south africa,australia,cape town test
2026-10-31	One of the oldest Mars meteorites reveals a wetter early Red Planet	7ab7cc8f	nasa,mars,meteorite,teghaza 001,water
2026-10-31	The newborn brain purges billions of mutation-riddled neurons	9b3cf399	nature,neuroscience,brain,neurons,development
2026-10-31	'Stupendously large' black holes ruled out as the source of dark matter	a7587087	nature,black holes,dark matter,cosmic microwave background
2026-10-31	Why dengue can come back harder in vaccinated people	25aa5ce7	nature,dengue,vaccine,challenge trial
2026-11-01	Man, 30, charged with nine offences over fatal Tampines Avenue 12 hit-and-run	31da29f5	
2026-11-01	HDB to redevelop Toa Payoh West with more than 6,000 new homes	b3f20366	
2026-11-01	Singapore Airlines and Scoot put more than 380,000 discounted tickets on sale	e81ab4ef	
2026-11-01	Delivery rider blind in one eye loses bid for monthly maintenance from ex-wife	08e4bbcc	
2026-11-01	ISRO's GSLV-F18 launches NVS-03, restoring the NavIC navigation system	790fd384	
2026-11-01	Helicopter returning from Badrinath crashes near Joshimath, killing all six aboard	944fffb4	
2026-11-01	Supreme Court says intimacy in a soured relationship is not automatically rape	3b98f9e1	
2026-11-01	Srinagar MP Aga Ruhullah Mehdi says he will quit the National Conference	5a3c556c	
2026-11-01	RJD's Anil Jha wins a Bihar MLC seat on second preferences after trailing all 10 rounds	cf12406e	
2026-11-01	UK gilt yields fall to a five-week low as Burnham's budget wins back bond investors	5e503d40	
2026-11-01	UK house prices stall in October as mortgage costs bite, Nationwide says	29dac92d	
2026-11-01	Burnham says the UK budget was not what he would want in an 'ideal world'	920d7cf7	
2026-11-01	UK debt office tilts gilt sales toward shorter maturities amid market volatility	4dd3e2aa	
2026-11-01	Thousands rally in Berlin as Gen Z protests spread across more than 30 German cities	e25c742e	
2026-11-01	Ebola death toll in DR Congo passes 5,000 in the country's deadliest outbreak on record	f74f5f1c	
2026-11-01	Iran calls US outreach a 'positive step' as a delegation holds talks in Qatar	1c5f9fbd	
2026-11-01	G20 scraps its group photo in Atlanta as European ministers refuse to stand with Lavrov	2a2c0aa2	
2026-11-01	Al Jazeera investigation maps Sudanese commanders linked to wartime sexual violence	6eec1834	
2026-11-01	OpenAI cuts its funding target by $10 billion to about $20 billion as AI stocks slide	3f79f22f	
2026-11-01	South Korea's FuriosaAI raises $620 million, quadrupling its valuation to $2.9 billion	33082dd0	
2026-11-01	Ex-Palantir engineers launch Dream with $17 million to build AI 'world models' for construction	3a6ca6e3	
2026-11-01	US Justice Department scrutinises Nvidia's roughly $13 billion Hugging Face deal	a3bb9e27	
2026-11-01	Big Tech's AI capital spending diverges as nerves over the boom grow	e656d012	
2026-11-01	Bank of Japan holds its policy rate at 1.25%, its highest since 1995	c68bf931	
2026-11-01	Euro-zone growth slows to 0.4% in the third quarter as France unexpectedly contracts	f69c8006	
2026-11-01	US economy grows 3.4% in the third quarter as September inflation accelerates	48d96726	
2026-11-01	Merck beats third-quarter estimates and raises its full-year profit outlook	33439e0b	
2026-11-01	🏎️ Verstappen and Lawson hit with grid penalties for 'unacceptable' Mexico practice clash	70200dcc	
2026-11-01	🏎️ Norris edges title leader Antonelli by 0.001s in final Mexico practice	25e964f8	
2026-11-01	🎾 Alcaraz beats Medvedev to reach the Vienna final against De Minaur	8548e19a	
2026-11-01	🎾 Vacherot upsets Fritz to reach the Basel final	9767794c	
2026-11-01	🏏 New Zealand thrash India by 87 runs as Phillips smashes a 49-ball century	48980e18	
2026-11-01	🏏 South Africa beat Australia by 176 runs to take the series 2-1 as Harmer claims 10 wickets	fd81ab00	
2026-11-01	Spacewalking astronauts install the final roll-out solar array on the ISS	6c490df9	
2026-11-01	Hubble and Webb capture the ghostly Cat's Head Nebula in new images	8eebd29f	
2026-11-01	Study finds 'charismatic' fossils like dinosaurs dominate top science journals	706e582f	
2026-11-01	Flickering brain signals in monkeys may hold a clue to consciousness	4f6c6b9e	
2026-11-02	US midterm campaign enters its final weekend before Tuesday's vote	fe8eb23f	us-midterms,congress,trump,democrats,senate
2026-11-02	Iran says no US talks are scheduled despite a letter from Vance	8cd87075	iran,united-states,araghchi,nuclear-talks,vance
2026-11-02	Microsoft prices a $25 billion bond sale, its first since 2017, to fund AI	8bdb69c5	microsoft,bond-sale,ai-data-centres,capex
2026-11-02	Amazon lines up an $80 billion supplier-financing facility to fund AI hardware	7570e8d4	amazon,supplier-financing,ai-hardware,data-centres
2026-11-02	🎾 Alcaraz routs De Minaur to win the Vienna Open for his fourth title of 2026	679f07d3	alcaraz,de-minaur,vienna-open,tennis
2026-11-02	🎾 Vacherot fights back to win the Swiss Indoors Basel title	6ffbdeb4	vacherot,lehecka,basel,swiss-indoors,tennis
2026-11-02	🏎️ Hamilton takes his first Ferrari pole at the Mexico City Grand Prix	566773ae	hamilton,ferrari,mexico-city-gp,pole,f1
2026-11-02	🏏 New Zealand win the final T20I but India take the series 3-2	0f665057	new-zealand,india,t20i,series,cricket
2026-11-02	🏏 Noor Ahmad's five-for seals a 3-0 T20I sweep for Afghanistan over Zimbabwe	b5ed3908	afghanistan,zimbabwe,noor-ahmad,t20i,sweep
2026-11-02	A dead star wears two rings, hinting at hidden Pluto-sized worlds	b2fcd6be	white-dwarf,debris-disc,nature-astronomy,planetary-bodies
2026-11-02	NASA mates the Artemis III core stage with its boosters at Kennedy	fc5e17b0	nasa,artemis-iii,sls,boosters,moon
2026-11-02	Europe's Euclid telescope discovers its first comet by accident	74849d2b	esa,euclid,comet,c-2026-s1,discovery
2026-11-06	Singapore tops live air-pollution ranking again as haze returns and Parliament weighs tougher fines	2d1eca6f	Singapore,IQAir,Transboundary Haze Pollution Act,Parliament
2026-11-06	Parliament backs a car-tax 'feebate' as COE review nears	bf3c1bcd	Jeffrey Siow,COE,LTA,Parliament
2026-11-06	PAP keeps its top leadership intact in new Central Executive Committee	17f4609c	PAP,Central Executive Committee,Jeffrey Siow,Ng Chee Meng
2026-11-06	Health Ministry apologises for a 9.5-hour public-healthcare IT outage	8c34496c	Tan Kiat How,Ministry of Health,IT outage
2026-11-06	New Toa Payoh BTO anchors November HDB launch; care-apartment age lowered	be165e95	Chee Hong Tat,HDB,Toa Payoh,BTO
2026-11-06	Delhi's air turns 'very poor' as winter smog returns before Diwali	22624b81	Delhi,air quality,PM2.5,Diwali
2026-11-06	Sitharaman weighs capital-gains tax relief as foreign investors flee Indian stocks	0cc26395	Nirmala Sitharaman,capital gains tax,foreign investors,Indian stocks
2026-11-06	Indian bonds and rupee rally as sliding oil eases inflation fears	41c2847d	India,rupee,bonds,oil
2026-11-06	Union strike threat clouds Fairfax's $5.5 billion IDBI Bank takeover	bb3e2ed3	IDBI Bank,Fairfax,Nirmala Sitharaman,strike
2026-11-06	Bank of England raises rates for the first time since 2023, warns inflation near 5%	21f1f764	Bank of England,Andrew Bailey,interest rates,inflation
2026-11-06	UK roughly doubles the wait for permanent residency, exempts care workers	15435066	UK,indefinite leave to remain,Shabana Mahmood,care workers
2026-11-06	Burnham denies plan to restore EU free movement after cabinet pushback	f28bb9ab	Andy Burnham,EU,free movement,cabinet
2026-11-06	UK spent a record £561 million balancing the power grid in October	4164d86c	UK,power grid,gas prices
2026-11-06	Burnham signals his 10-year plan for Britain could slip into next year	573e787f	Andy Burnham,10-year plan,UK
2026-11-06	Democrats sweep US midterms, taking control of both chambers	70bbb393	Democrats,US midterms,Congress,Trump
2026-11-06	Iran war grinds on as US adds sanctions and Tehran threatens US allies	3a9331cf	United States,Iran,Qeshm Island,sanctions
2026-11-06	US to host Ukraine-Russia talks in Abu Dhabi as Kyiv eyes the new Congress	a07f3fd0	Ukraine,Russia,Abu Dhabi,Zelensky,Witkoff
2026-11-06	Bomb-threat hoaxes divert European flights for the second time in a week	c69b43e8	Europe,flights,bomb threat,hoax
2026-11-06	Micron pauses its $4.5 billion Taiwan chip plant after a labour dispute	c3172df4	Micron,Taiwan,memory chips,labour dispute
2026-11-06	Goldman and Apollo shop SpaceX's $40 billion AI-chip financing deal	aa434e7b	Goldman Sachs,Apollo,SpaceX,AI financing
2026-11-06	China's Moonshot AI sought Nvidia chips via Europe amid US curbs	60e79b31	Moonshot AI,Nvidia,Europe,export controls
2026-11-06	A YC-backed startup stakes $1 million on five unsolved materials-science problems for AI	1d2ac48c	Y Combinator,materials science,AI,startup
2026-11-06	Nasdaq tumbles into correction as AI-trade fears grip Wall Street	1ea7a163	Nasdaq,S&P 500,Wall Street,AI trade
2026-11-06	Oil slides about 8% on bets a Democratic Congress hastens an end to the Iran war	812c3819	oil,WTI,Brent,Iran war
2026-11-06	AMD forecasts a $17 billion quarter on soaring AI-chip demand	a7b93cd8	AMD,revenue forecast,AI chips
2026-11-06	Palantir beats third-quarter estimates but its shares still slip	7407ac1d	Palantir,earnings,shares
2026-11-06	🏎️ F1 reaches Interlagos, where Mercedes can seal the constructors' title	7d200de6	Formula 1,Sao Paulo Grand Prix,Mercedes,Interlagos
2026-11-06	🏎️ Title settled, Verstappen and Hamilton now scrap for runner-up in Brazil	e1dddc5d	Max Verstappen,Lewis Hamilton,Kimi Antonelli,Formula 1
2026-11-06	🎾 Paris Masters upsets: world No. 1 Zverev and Djokovic both crash out	5c159288	Paris Masters,Alexander Zverev,Novak Djokovic,tennis
2026-11-06	🏏 India open the New Zealand ODI series with a five-wicket win in Auckland	eb3c44c6	India,New Zealand,ODI,Auckland
2026-11-06	🎾 Sinner and Alcaraz headline the field as the ATP Finals near in Turin	d1ca8572	Jannik Sinner,Carlos Alcaraz,ATP Finals,Turin
2026-11-06	280 Ice Age engravings discovered deep in a Spanish cave	3affb07e	Espluga de Francoli,Ice Age engravings,Antiquity,Spain
2026-11-06	NASA's twin ESCAPADE probes swing past Earth on their way to Mars	662bbfae	NASA,ESCAPADE,Mars,Earth flyby
2026-11-06	Plants bend their roots to flee decaying neighbours, study finds	2bc28705	plants,saprotropism,Science journal,roots
2026-11-06	Toxicology study finds Inca child-sacrifice victims were given intoxicants	29969771	Inca,capacocha,toxicology,mummies
2026-11-07	Parliament moves to raise the maximum haze fine tenfold to S$20 million	ad5f3f63	Singapore,Transboundary Haze Pollution Act,Grace Fu,NEA
2026-11-07	Jail or reformative training to become the default for young scam offenders	4a14be63	Singapore,Parliament,scam offenders,reformative training
2026-11-07	About 30% of eligible residents have collected free N95 masks, says Grace Fu	d2dfacca	Singapore,Grace Fu,N95 masks,haze
2026-11-07	Shanmugam and WP's Fadli Fawzi clash in Parliament over a meeting with Israeli officials	8e640196	Singapore,Shanmugam,Fadli Fawzi,Israel
2026-11-07	India's Diwali sweet boxes come with a bitter dose of inflation	5b5022d0	India,Diwali,inflation,sugar
2026-11-07	Jailed scholar Sharjeel Imam's case reignites a debate over India's treatment of Muslims	9c70d4c8	India,Sharjeel Imam,Muslims,Delhi riots case
2026-11-07	India's Nifty 50 climbs to a two-month high on hopes of equity-tax relief	c4c4f5ee	India,Nifty 50,Sitharaman,equity tax
2026-11-07	Update: New Delhi's air turns hazardous in the days before Diwali	df7ac281	India,New Delhi,air pollution,Diwali
2026-11-07	Update: UK markets bet on a December rate rise as gilt yields climb	b9f4ca0c	Bank of England,interest rates,gilts,pound
2026-11-07	Trump says a Russia-Ukraine deal is near after meeting Putin's envoy	ea7582b3	Trump,Russia,Ukraine,Dmitriev,Abu Dhabi
2026-11-07	Iran steps up back-channel diplomacy as Trump threatens further strikes	a41757fa	Iran,United States,Trump,UAE,Qatar
2026-11-07	Israel's deadlocked election leaves rival blocs scrambling to govern	ed0d731e	Israel,Eisenkot,Netanyahu,Joint List,Raam
2026-11-07	Sudan and Ethiopia expel each other's diplomats over RSF drone attacks	9fed21d3	Sudan,Ethiopia,RSF,drones
2026-11-07	Microsoft moves to consolidate its 'neocloud' partners as the AI buildout strains	3055ca58	Microsoft,neocloud,AI data centres
2026-11-07	Apple says more than 100,000 apps now run on its foldable iPhone Duo	18a698ec	Apple,iPhone Duo,apps
2026-11-07	OpenAI overhauls how it strikes data-centre deals after local outcry	4971e4c7	OpenAI,data centres,nondisclosure agreements
2026-11-07	After the midterms, a bigger fight over AI data centres looms	3dff6ae4	AI data centres,Congress,midterms
2026-11-07	Update: AI and chip stocks rebound after a $2.3 trillion two-day rout	f39dc5a5	Nasdaq,Nvidia,AI stocks,Wall Street
2026-11-07	Asian chip giants tumble as Wall Street's AI rout spreads	bec1bd66	SK Hynix,Samsung,SoftBank,TSMC,chip stocks
2026-11-07	Airbnb jumps about 11% after beating third-quarter estimates	f65d090d	Airbnb,earnings,Cloudflare
2026-11-07	Atlassian sinks about 14% on a weak data-centre revenue outlook	af21667b	Atlassian,data-centre revenue
2026-11-07	🏎️ Norris leads opening practice at Interlagos in an upgraded McLaren	84257eb8	Formula 1,Sao Paulo Grand Prix,Norris,Antonelli,Interlagos
2026-11-07	🏎️ Champion Antonelli hits back to top second practice in Brazil	56e02b28	Formula 1,Antonelli,Norris,Interlagos,McLaren
2026-11-07	🎾 Shelton beats Paul to reach his first Paris Masters semifinal	b2d93f0a	Ben Shelton,Tommy Paul,Paris Masters,ATP Finals
2026-11-07	🏏 India lead 1-0 as they meet New Zealand in the second Wellington ODI	4fdb7391	India,New Zealand,ODI,Wellington
2026-11-07	Experimental gene therapy nearly eliminates seizures in drug-resistant epilepsy	2c000303	gene therapy,epilepsy,seizures,NEJM
2026-11-07	Ancient DNA charts the spread of Celtic and Germanic languages across Europe	e4174d24	ancient DNA,Celtic languages,Germanic languages
2026-11-07	Anthrax outbreak kills dozens of hippos in DR Congo	73338d12	anthrax,hippos,DR Congo
2026-11-07	Hubble finds much of the oxygen missing from nearby dwarf galaxies	71643881	Hubble,dwarf galaxies,oxygen,NASA
2026-11-08	LTA tells Grab to pause self-driving shuttle tests after a Punggol near-miss with a schoolgirl	841d14b9	Singapore,LTA,Grab,autonomous vehicle,Punggol
2026-11-08	Three firms from the 2015 haze probe are named again as a fresh haze episode hits Singapore	ee5712f8	Singapore,haze,NEA,Eileen Chong
2026-11-08	More than 112,000 people dropped private health insurance riders in 2025 as premiums rose	6c774dea	Singapore,Integrated Shield Plan,insurance riders,premiums
2026-11-08	High Court orders Singapura Heritage Food Hall wound up over an unpaid supplier debt	f6b75fbd	Singapore,Singapura Heritage Food Hall,High Court,Toh Thye San Farm
2026-11-08	Update: Delhi's air is ranked the world's most polluted on the eve of Diwali	fa13432a	India,New Delhi,air pollution,Diwali,IQAir
2026-11-08	India's gold demand gets a festive boost as prices pull back before Diwali	952ebe5c	India,gold,Diwali,Crisil
2026-11-08	India's household borrowing jumps 36% as a debt-fuelled spending boom meets higher rates	7f58dfe2	India,household debt,consumption,RBI
2026-11-08	Indian markets open a special Diwali session for the new Samvat trading year	333f0689	India,Muhurat trading,Diwali,Samvat
2026-11-08	Russell Brand found guilty of rape and sexual assault at Southwark Crown Court	cf515b5f	United Kingdom,Russell Brand,Southwark Crown Court,rape
2026-11-08	PM Burnham pledges to tighten benefit eligibility for young people to curb the welfare bill	76b7af91	United Kingdom,Andy Burnham,welfare,benefits
2026-11-08	UK coverage runs short in today's edition	00242673	uk,placeholder
2026-11-08	Trump confirms fresh US strikes on Iran's Qeshm Island as mediators try to avert escalation	71f54f2d	Iran,United States,Trump,Qeshm Island,Strait of Hormuz
2026-11-08	Gunman kills six and wounds about 15 in a shooting in Poland's Krakow	da73c2f2	Poland,Krakow,shooting,far-right
2026-11-08	Death toll from a Russian strike on a Zaporizhia aid convoy rises to at least 50	820d37c3	Ukraine,Russia,Zaporizhia,Abu Dhabi
2026-11-08	Update: Israel's president picks Eisenkot over Netanyahu to form the next government	072ea4a2	Israel,Eisenkot,Netanyahu,Herzog
2026-11-08	Binance's finance chief departs in the wake of a $6 billion crypto heist	9456c9fa	Binance,Kaiser Ng,crypto hack,Justin Yek
2026-11-08	US intelligence reportedly flags a tech executive close to Nvidia's CEO as a suspected Chinese spy	f6963a34	Nvidia,Jensen Huang,China,Megaspeed,espionage
2026-11-08	Fox completes its $22 billion acquisition of Roku	f391163f	Fox,Roku,streaming,acquisition
2026-11-08	Tesla will wind down Cybertruck production in Texas next year, Musk says	0e48acc6	Tesla,Cybertruck,Elon Musk,Cybercab
2026-11-08	US employers added 165,000 jobs in October, far above forecasts	56cdeacd	United States,jobs report,payrolls,Federal Reserve
2026-11-08	Oil posts its worst week in months as traders weigh a renewed Iran war	7aad5969	oil,Brent,WTI,Iran
2026-11-08	Earnings drive sharp swings: JFrog jumps about 35%, DraftKings sinks about 27%	e1bbbda8	JFrog,DraftKings,earnings,stocks
2026-11-08	Lam Research climbs about 9% after approving a $25 billion share buyback	380f624d	Lam Research,share buyback,semiconductors
2026-11-08	🏎️ Norris takes pole for the Sao Paulo Grand Prix in a rain-hit qualifying	24d8436d	Formula 1,Sao Paulo Grand Prix,Norris,Interlagos
2026-11-08	🏎️ Verstappen tops final practice but will serve a grid penalty in Brazil	bcfc9688	Formula 1,Verstappen,grid penalty,Interlagos
2026-11-08	🏏 India beat New Zealand by 4 runs in Wellington to lead the ODI series 2-0	0eddced5	India,New Zealand,ODI,Wellington
2026-11-08	🎾 Alcaraz and Shelton reach the Paris Masters final to set up a US Open rematch	b3862341	Carlos Alcaraz,Ben Shelton,Paris Masters,tennis
2026-11-08	🎾 Defending champion Rybakina withdraws from the WTA Finals in Indian Wells	7082f4e9	Elena Rybakina,WTA Finals,Indian Wells,Kostyuk
2026-11-08	A new method images exoplanets up to 15 times fainter, below the telescope-stability limit	aed4d9cc	exoplanets,JWST,astronomy,Nature
2026-11-08	A brain-cell change can make silver foxes behave like pet dogs, a long fox study finds	24d6da0d	silver fox,domestication,brain,dogs
2026-11-08	Cannabis was burned in a Siberian burial ritual about 2,800 years ago, researchers find	34545e9c	cannabis,archaeology,Siberia,burial
2026-11-08	A self-driving lab in China writes and reads data stored in DNA from a single prompt	43cc707d	DNA data storage,self-driving lab,AI,Nature
2026-11-09	Gyu-Kaku to close its last Singapore outlet at Chijmes, exiting after two decades	6b072c5d	Singapore,Gyu-Kaku,Chijmes,closure
2026-11-09	At least 10 Telegram groups found fronting for vice as police move to tighten massage-shop rules	1318c858	Singapore,Telegram,massage establishments,police
2026-11-09	Singaporean woman linked to Cambodia's Prince Holding scam syndicate charged in court	bfe1c313	Singapore,Prince Holding Group,scam,court
2026-11-09	Police investigate American man who rented three landed homes through shell firms without paying	98c83cf0	Singapore,shell companies,landed homes,police
2026-11-09	Update: Indian stocks break their Diwali winning streak with a first Muhurat drop since 2017	d3efee63	India,Nifty 50,Muhurat trading,Diwali
2026-11-09	India weighs scrapping foreign investors' capital-gains tax to stem over $30 billion in outflows	445288de	India,capital gains tax,foreign investors,Nifty 50
2026-11-09	Bloomberg finds Modi's $4.5 billion Ganga cleanup has failed to clear the river after a decade	61cfef02	India,Ganga,Modi,pollution
2026-11-09	India touts pulling 500 million out of poverty even as inequality deepens	181459d5	India,poverty,inequality,Modi
2026-11-09	UK doubles the wait for permanent residency to 10 years, exempting care workers	4eb70bbb	United Kingdom,immigration,permanent residency
2026-11-09	PM Burnham says Britain's flagship 10-year plan could slip into next year	137e87e7	United Kingdom,Andy Burnham,10-year plan
2026-11-09	UK coverage runs short in today's edition	00242673	
2026-11-09	Update: Iran warns it will 'rain down hell' as Trump calls renewed strikes 'highly unlikely'	c482dbd0	Iran,United States,Trump,Araghchi
2026-11-09	Update: Zelenskyy says Russia is escalating energy-grid strikes before Abu Dhabi peace talks	c21016cd	Ukraine,Russia,Zelenskyy,Abu Dhabi
2026-11-09	Strong earthquake strikes central Japan, injuring more than 20 people	cf587723	Japan,earthquake,Shizuoka
2026-11-09	More than 140,000 rally across France against rising costs as police fire tear gas	1a9790e8	France,protests,cost of living
2026-11-09	Spain's El Hierro declares an emergency as migrant boat arrivals surge	4e0cfef1	Spain,El Hierro,Canary Islands,migration
2026-11-09	OpenAI raises another $11 billion at a $1.25 trillion valuation	ae76ec25	OpenAI,funding,valuation
2026-11-09	Google takes over Crusoe's stalled Wyoming data-centre project with a $17 billion plan	ffa4fccf	Google,Crusoe,data centre,Wyoming
2026-11-09	Apple's first touchscreen MacBook Pro goes on sale, reversing years of resistance	e2da53b9	Apple,MacBook Pro,touchscreen
2026-11-09	Microsoft winds down its deal to rent AI cloud capacity from Oracle	78b429ab	Microsoft,Oracle,AI cloud
2026-11-09	Wall Street ends its worst week since April 2025 as the Nasdaq falls into correction	7269d7c6	Wall Street,Nasdaq,S&P 500,correction
2026-11-09	Bond yields climb and markets lift December Fed rate-hike odds above 77% after strong jobs data	bbebcc83	Treasury yields,Federal Reserve,rate hike
2026-11-09	Gold climbs to a two-week high near $4,100 an ounce after the US midterms	676cd9fd	gold,commodities,dollar
2026-11-09	Moderna jumps about 7% after raising its 2026 revenue-growth forecast	e6725e91	Moderna,earnings,guidance
2026-11-09	🏎️ Norris wins a rain-hit Sao Paulo Grand Prix as Verstappen charges to second from 21st	259989b2	Formula 1,Sao Paulo Grand Prix,Norris,Verstappen
2026-11-09	🏎️ Mercedes seal the 2026 Constructors' Championship, their first title since 2021	b9028b7a	Formula 1,Mercedes,constructors championship,Ferrari
2026-11-09	🎾 Alcaraz beats Shelton to win his first Paris Masters title and avenge the US Open	12b99d40	Carlos Alcaraz,Ben Shelton,Paris Masters,tennis
2026-11-09	🏏 India, 2-0 up, eye a series win against New Zealand in the third ODI at Hamilton	9a967157	India,New Zealand,ODI,Hamilton
2026-11-09	A new study ties Earth's billion-year 'Great Unconformity' rock gap to deep-mantle motion	b2dbbd6b	Great Unconformity,geology,mantle
2026-11-09	Physicists clock hard X-ray flashes lasting just 170 attoseconds	8051e0b1	attosecond,X-ray,physics
2026-11-09	Astronomers flag a single candidate for Planet Nine in decades-old infrared surveys	a7801c73	Planet Nine,astronomy,solar system
2026-11-09	A dead star is found ringed by a rare double disc of planetary debris	72c5652b	white dwarf,debris disc,astronomy
2026-11-10	Rena Lee becomes the first Singaporean elected a judge of the International Court of Justice	105a0278	rena lee,icj,singapore,united nations,elected
2026-11-10	Singaporean man jailed for life for starving and beating his teenage sister to death	87f176d2	huang bocan,clementi,murder,sister,jailed
2026-11-10	Singaporean, 29, jailed five years and nine months for killing a cyclist who stole his backpack	c66361aa	singaporean,cyclist,australia,backpack,jailed
2026-11-10	Man, 27, posed as a woman on dating apps to lure victims into rigged mahjong games	e54f7846	man,dating apps,mahjong,scam,jailed
2026-11-10	Cyclone Murasu kills at least eight in Andhra Pradesh and causes heavy crop damage	1bce126f	cyclone murasu,andhra pradesh,naidu,landfall,deaths
2026-11-10	Thousands rally in Delhi demanding the resignation of India's election chief	d5934d1b	rahul gandhi,gyanesh kumar,election commission,delhi,rally
2026-11-10	Update: Russell Brand jailed for 10 and a half years for rape and sexual assault	0eda53c3	russell brand,southwark,rape,sentenced,sexual assault
2026-11-10	At least 34 die as a migrant boat sinks off Senegal	e6963b47	senegal,migrant boat,sinking,atlantic,deaths
2026-11-10	Update: US and Iran negotiate quietly to avert a wider war as Trump holds off on new strikes	7902a1ee	iran,united states,trump,negotiations,strait of hormuz
2026-11-10	Anthropic launches its Claude Fable 5.2 and Mythos 5.2 models ahead of a planned IPO	54b5ba19	anthropic,claude,fable,mythos,ipo
2026-11-10	AI hardware startup Nominal triples its valuation to US$3 billion in eight months	e6c060ff	nominal,lightspeed,series c,valuation,ai hardware
2026-11-10	Palo Alto Networks in talks to buy AI-agent security startup Clutch for about US$500 million	84c33e7a	palo alto networks,clutch,acquisition,ai agents,security
2026-11-10	Meta acquires AI coding startup Conductor to run parallel agent workspaces	90bd5b26	meta,conductor,acquisition,ai coding,agents
2026-11-10	Wall Street rebounds from its AI-driven rout as the Dow jumps more than 1,100 points	7f0fadbf	dow jones,s&p 500,nasdaq,rebound,markets
2026-11-10	Coherent soars on blowout AI-optics earnings, leading a broad tech rally	6fc25930	coherent,earnings,optics,data centre,rally
2026-11-10	Gold firms and oil tumbles after Trump plays down fresh strikes on Iran	11db21c0	gold,oil,iran,federal reserve,inflation
2026-11-10	Verstappen clings to second over Russell as Formula 1 heads to Las Vegas	1f26d8a2	verstappen,russell,antonelli,f1,las vegas
2026-11-10	Gauff beats Pegula as the season-ending WTA Finals get under way in Indian Wells	ff2c17e8	gauff,pegula,wta finals,indian wells,tennis
2026-11-10	The Rubin Observatory may have found the solar system's sixth dwarf planet	3af28adf	rubin observatory,dwarf planet,2026 ed138,neptune,solar system
2026-11-11	Seized residential cruise ship Odyssey heads to Singapore after operator collapses	4c0b0281	Odyssey,Villa Vie Residences,Singapore,cruise ship
2026-11-11	Modi speaks with Zelenskyy and Russia ahead of US-brokered peace talks	5611f4a0	Modi,Zelenskyy,India,peace talks
2026-11-11	UK coverage is unavailable in today's edition	b61e7b4f	UK,placeholder
2026-11-11	Russia, Ukraine and the US resume peace talks in Abu Dhabi	d9a360f6	Russia,Ukraine,United States,Abu Dhabi,peace talks
2026-11-11	COP31 climate summit opens in Antalya as world leaders gather	5e4c84a3	COP31,Antalya,Turkey,climate summit
2026-11-11	Nvidia's board opens an independent probe into CEO Jensen Huang	172bc756	Nvidia,Jensen Huang,board probe
2026-11-11	Wall Street falls as a hot inflation report revives Fed rate-hike fears	ea4b042e	Wall Street,S&P 500,CPI,Nvidia
2026-11-11	US inflation runs hot in October, lifting December rate-hike odds	da19f89a	CPI,inflation,Federal Reserve,Waller
2026-11-11	Treasury yields climb as traders brace for another Fed hike	4fda5997	Treasury yields,Federal Reserve,bonds
2026-11-11	Sabalenka opens her WTA Finals campaign with a win in Indian Wells	851f4e45	Sabalenka,Muchova,WTA Finals,Indian Wells
2026-11-11	NASA's Swift observatory reenters the atmosphere after 22 years	52a9696b	NASA,Swift Observatory,reentry
2026-11-11	Europe's Hera probe resolves the Didymos asteroid pair for the first time	a5dc7844	ESA,Hera,Didymos,Dimorphos
2026-11-11	BepiColombo begins its arrival at Mercury after an eight-year journey	b264869c	ESA,JAXA,BepiColombo,Mercury
2026-11-11	Mars may still be volcanically active, an ESA orbiter hints	b35a252b	ESA,ExoMars,Mars,Alba Mons
2026-11-12	About 3 million adult Singaporeans to get final Assurance Package cash payout from December	d80a0b79	Ministry of Finance,Assurance Package,Singapore
2026-11-12	LTA orders Grab to pause some Punggol self-driving tests after near-miss with schoolgirl	f7d80d64	LTA,Grab,WeRide,Punggol
2026-11-12	Three new MRT stations — Bedok South, Sungei Bedok and Xilin — to open on 26 December	0c5f9d23	LTA,Thomson-East Coast Line,Sungei Bedok,MRT
2026-11-12	Singapore's car population cannot grow much further, Acting Transport Minister tells Parliament	fd6a97dc	Jeffrey Siow,Parliament,COE,Singapore
2026-11-12	New Delhi chokes in severe post-Diwali smog as firecrackers breach court limits	a91e024d	New Delhi,Diwali,Supreme Court,air quality
2026-11-12	India's wealthy pivot to real estate after two years of weak stock returns	e9f029a9	India,real estate,Bloomberg,investors
2026-11-12	IIFL Finance founder bets Blackstone deal will drive 25-30% annual lending growth	34984367	IIFL Finance,Nirmal Jain,Blackstone,India
2026-11-12	India raises specialist police commando units to patrol its disputed border with China	b2670eea	India,China,commando units,border
2026-11-12	Adani Ports agrees €2.56 billion deal to buy European storage operator Evos	6b84274e	Adani Ports,Evos,acquisition,India
2026-11-12	Burnham says Britain's 10-year plan will now be published before Christmas	dcf57825	Andy Burnham,10-year plan,House of Commons,UK
2026-11-12	Bank of England raises its key rate to 4%, its first hike in three years	efa8d206	Bank of England,interest rate,inflation,UK
2026-11-12	UK to require employers to publish salary ranges in job adverts	3576a209	UK government,salaries,job adverts,pay gap
2026-11-12	Burnham pledges to overhaul benefit eligibility for young people	eb59f911	Andy Burnham,benefits,young people,welfare
2026-11-12	Update: Russia and Ukraine agree a prisoner exchange as Abu Dhabi talks end without a territorial deal	06bd0a4e	Russia,Ukraine,Abu Dhabi,prisoner exchange
2026-11-12	US Army officer arrested in England on suspicion of spying for Russia	9f8fd48a	US Army,Russia,espionage,Gloucester
2026-11-12	At least eight Palestinians killed in Israeli strikes on Gaza despite ceasefire	fc99bc5b	Gaza,Israel,ceasefire,Palestinians
2026-11-12	Train collision near Cairo kills seven and injures more than 100	51b5fb3f	Egypt,train collision,al-Ayyat,Cairo
2026-11-12	Google unveils TPU 8tx and 8i Max AI chips, deepening its AMD partnership	418f5ca6	Google,TPU,AMD,AI chips
2026-11-12	New York's frontier-AI safety law takes effect, adding oversight for OpenAI and Anthropic	4e7e3f91	New York,RAISE Act,OpenAI,Anthropic
2026-11-12	Britain's Fractile reportedly raises about £540 million to challenge Nvidia in AI chips	284022c0	Fractile,Nvidia,Sovereign AI Fund,AI chips
2026-11-12	Utah startup Torus raises US$500 million to pair batteries with AI computing	bfcc0212	Torus,Magnetar,AI data centre,batteries
2026-11-12	Wall Street rebounds as CoreWeave's earnings revive the AI trade	4daefa7c	Wall Street,Nasdaq,CoreWeave,Nvidia
2026-11-12	CoreWeave soars on a strong third quarter and raised full-year guidance	861bd5b2	CoreWeave,earnings,Michael Intrator,AI
2026-11-12	Fox raises US$8.4 billion in bonds to refinance its Roku acquisition	9153fe07	Fox,Roku,bonds,refinancing
2026-11-12	Vanguard raises US$4 billion in private debt to fund its Altruist deal	654b0b8a	Vanguard,Altruist,private debt,acquisition
2026-11-12	🎾 Noskova stuns Gauff to become first into the WTA Finals semifinals	60fd1013	Linda Noskova,Coco Gauff,WTA Finals,Indian Wells
2026-11-12	🎾 Rybakina withdraws from the WTA Finals but keeps the year-end No. 1 ranking	e6da3f11	Elena Rybakina,WTA Finals,Marta Kostyuk,ranking
2026-11-12	🏏 Bangladesh salvage a draw but West Indies take the Test series 1-0	baa2fd4d	Bangladesh,West Indies,Towhid Hridoy,Test series
2026-11-12	🏎️ Russell expects a Las Vegas grid penalty for a new Mercedes engine	ca4e61ae	George Russell,Mercedes,Las Vegas Grand Prix,Kimi Antonelli
2026-11-12	Experimental brain gene therapy nearly eliminates seizures in epilepsy patients	74701e04	gene therapy,epilepsy,seizures,trial
2026-11-12	Hundreds of 26,000-year-old engravings found hidden in a Spanish tourist cave	32e3b36c	Palaeolithic art,Cova de la Font Major,Catalonia,engravings
2026-11-12	Independent method confirms the shadow of the M87 supermassive black hole	70a054ad	M87,black hole,Event Horizon Telescope,shadow
2026-11-12	Study finds the first cancer-driver mutations usually arise in early adulthood	bf442455	cancer mutations,leukaemia,blood cells,sequencing
2026-11-13	Singaporean man, 24, jailed 17 years with caning for sexually abusing his half-sister	896bda52	singapore,sexual assault,jail,caning,courts
2026-11-13	Father and son flew from China to Singapore to assault a Malaysian man over a failed investment	59297084	singapore,china,assault,investment,jail
2026-11-13	Singapore courts to weigh reformative training or jail by default for young scam offenders	556b9a2d	singapore,parliament,scams,sentencing,young offenders
2026-11-13	Singaporean man, 20, jailed seven years with caning for sex with three underage girls	c3eb7ab5	singapore,underage,jail,caning,courts
2026-11-13	India bypassed its own 'Make in India' rules to buy Israeli phone-hacking tools	7b395704	india,amit shah,cellebrite,surveillance,procurement
2026-11-13	Trump's midterm setback revives hopes for a US-India trade deal by year-end	d37caa97	india,united states,trade deal,trump,modi
2026-11-13	India's asset-management industry presses New Delhi to scrap capital-gains tax on foreign investors	0d05ad55	india,capital gains tax,foreign investors,sitharaman,markets
2026-11-13	UK economy grew 0.7% in the third quarter, its fastest pace in years	3d388f47	uk,gdp,economy,bank of england,healey
2026-11-13	Britain refuses to adopt EU AI rules, complicating a post-Brexit reset	4bcf0b5e	uk,european union,artificial intelligence,brexit,regulation
2026-11-13	Burnham warns of 'long nights ahead' as a UK-EU summit looms	09d56057	uk,burnham,european union,summit,negotiations
2026-11-13	Update: US envoys Witkoff and Kushner meet Putin in Moscow and agree to keep Ukraine talks going	5f4498cb	russia,ukraine,putin,witkoff,peace talks
2026-11-13	Trump's 'Board of Peace' rebukes Israel over its response to Gaza flooding	1822ed5f	gaza,israel,board of peace,flooding,ceasefire
2026-11-13	UN chief says 'the climate crisis is outrunning us' as COP31 bargains in Turkey	915bd9d6	cop31,guterres,climate,antalya,fossil fuels
2026-11-13	European leaders meet in Dublin as drone and 'hybrid' attacks dominate security talks	3dab4f65	europe,dublin,security,drones,zelenskyy
2026-11-13	Update: Nvidia CEO Jensen Huang resigns as CFO Colette Kress takes over on an interim basis	fdd33263	nvidia,jensen huang,colette kress,resignation,ceo
2026-11-13	OpenAI raises about US$15 billion at a US$1.25 trillion valuation	42fcd3f6	openai,funding,valuation,ipo,ai
2026-11-13	Anthropic sets an IPO price range of US$70 to US$78, implying a US$1.4 trillion valuation	e93ce5f0	anthropic,ipo,valuation,claude,listing
2026-11-13	Norwest raises a US$4 billion fund to push deeper into AI	95eaef37	norwest,venture capital,ai fund,startups,investment
2026-11-13	Cisco beats estimates and says AI-infrastructure revenue will double this year	b820553a	cisco,earnings,ai infrastructure,hyperscalers,revenue
2026-11-13	Gold slips below US$4,000 to a one-week low as bets on a December Fed hike firm	de17c03e	gold,federal reserve,rate hike,dollar,markets
2026-11-13	Wall Street slips as Nvidia's leadership shock rattles the AI trade	458af2db	wall street,s&p 500,nvidia,nasdaq,markets
2026-11-13	Soaring OpenAI and Anthropic valuations stir investor fears of an AI startup correction	d3e571e0	openai,anthropic,valuations,venture capital,correction
2026-11-13	🎾 Andreeva routs Sabalenka to reach her first WTA Finals semifinal	bca8d48f	andreeva,sabalenka,wta finals,indian wells,tennis
2026-11-13	🎾 Svitolina rallies past Muchova to stay alive at the WTA Finals	a75b5b98	svitolina,muchova,wta finals,indian wells,tennis
2026-11-13	🏏 Pakistan press for victory over Sri Lanka in the Rawalpindi Test	402163a0	pakistan,sri lanka,rawalpindi,test,cricket
2026-11-13	🏎️ F1's final triple-header opens in Las Vegas with the runner-up fight still live	ddf4d24d	formula 1,las vegas,antonelli,verstappen,russell
2026-11-13	Europe's Euclid telescope releases a trove mapping more than a billion cosmic objects	c6644a1f	euclid,esa,galaxies,dark universe,data release
2026-11-13	A burst of two genes helps mouse hearts regenerate after a heart attack	1fe2d172	heart regeneration,myc,cyclin t1,mice,gene therapy
2026-11-13	Global wildlife trade involves about 107,000 species, more than double past estimates	c3d7b031	wildlife trade,species,biodiversity,conservation,study
2026-11-13	A new obesity definition based on organ function outperforms BMI	a140d557	obesity,bmi,organ function,mortality,study
2026-11-14	Woman, 36, jailed 13 years for filming Megan Khung's abuse and helping dispose of the body	f89b8086	singapore,megan khung,nouvelle chua,courts,jail
2026-11-14	Eight teens aged 12 to 15 arrested over a late-night prank at a Hougang flat	87b3c8ef	singapore,hougang,teens,prank,police
2026-11-14	Woman jailed 16 weeks after 71 cats were left in a Bukit Panjang flat, nine of them dead	9e8fd95a	singapore,bukit panjang,cats,animal cruelty,jail
2026-11-14	Brazilian superfan rallies a 500-strong crowd for a Brazil-Japan watch party at The Kallang	5148f3b6	singapore,brazil,japan,football,kallang
2026-11-14	India cancels a Norwegian journalist's visa hours before a Hyderabad summit	ff24b118	india,helle lyng,modi,press freedom,visa
2026-11-14	Update: Europe wins a seat at Ukraine peace talks as Putin digs in on peacekeepers	14404be1	russia,ukraine,putin,europe,peace talks
2026-11-14	Iran and the US stay locked in a 'no war, no peace' standoff	420f2fea	iran,united states,ceasefire,strait of hormuz,qatar
2026-11-14	Trump says 'no deal necessary' with Iran as divisions surface in his team	be7229a7	iran,trump,jd vance,united states,diplomacy
2026-11-14	Winter storms flood Gaza's tent camps as shelter runs short	c36cf693	gaza,flooding,tents,winter,shelter
2026-11-14	OpenAI launches ChatGPT Wallet, letting AI agents shop and check out	1e7e4521	openai,chatgpt wallet,ai agents,payments,visa
2026-11-14	Jensen Huang agrees to testify before Congress after resigning from Nvidia	8dc354a9	nvidia,jensen huang,congress,lutnick,testimony
2026-11-14	Wall Street slips on Friday but still posts a winning week as Nvidia's slide deepens	6be25f48	wall street,s&p 500,nvidia,nasdaq,markets
2026-11-14	US 10-year Treasury yield climbs above 5% as bets on another Fed hike firm	8b596d28	treasury yields,federal reserve,rate hike,ppi,gold
2026-11-14	Pegula saves a match point to beat Noskova and set up a semifinal with Andreeva	14c1edbd	pegula,noskova,andreeva,wta finals,tennis
2026-11-14	New Zealand thrash India by 244 runs to cut the ODI series to 2-1	af5af03e	new zealand,india,odi,matt henry,cricket
2026-11-14	Update: Pakistan and Sri Lanka draw the first Test in Rawalpindi	f027864b	pakistan,sri lanka,rawalpindi,test,cricket
2026-11-14	Update: Hamilton closes to within a point of Russell in F1's fight for second	96748489	formula 1,hamilton,russell,verstappen,las vegas
2026-11-14	More than a quarter of cactus species risk losing most of their range to drought	f94ab4d1	cactus,drought,climate change,extinction,study
2026-11-14	Scientists map 26 million cells to build the most detailed brain basal-ganglia atlas yet	32839a56	basal ganglia,brain atlas,neuroscience,cells,study
2026-11-14	Real-world data show RSV vaccines sharply cutting infant hospitalisations	7e91486f	rsv,vaccine,infants,hospitalisations,study
2026-11-15	Singapore bars ex-Megaspeed CEO Alice Huang and keeps six others under probe in the Nvidia chip saga	44039f4c	singapore,alice huang,megaspeed,nvidia,mha
2026-11-15	PM Wong joins the ASEAN summit in Manila as Trump presses the bloc on his 'Pax Silica' chip plan	73937936	singapore,wong,asean summit,manila,pax silica
2026-11-15	Cyclist, 24, killed in Changi collision with a tipper truck, Singapore's second fatal cycling crash in a day	28521d33	singapore,changi,cyclist,tipper truck,death
2026-11-15	Man, 32, from China charged with repeatedly trying to bribe ICA officers to enter Singapore	d05d71db	singapore,ica,bribe,china,entry
2026-11-15	Yes Bank asks India's Supreme Court to review a ruling reviving US$893 million in written-down bonds	205cb006	india,yes bank,supreme court,at1 bonds,review
2026-11-15	Modi ally Chandrababu Naidu warns India's growth is not keeping pace with young people's expectations	43728592	india,chandrababu naidu,modi,growth,youth
2026-11-15	India's US$5.4 trillion equity market rebounds, brightening the outlook for exchanges and brokerages	472c96bc	india,equity market,exchanges,foreign inflows,rebound
2026-11-15	India and the US say a trade deal could be signed in December as tariff talks 'largely conclude'	22f1b33a	india,united states,trade deal,goyal,tariffs
2026-11-15	UK PM Burnham plays down his own talk of rejoining the EU, insisting 'no one's talking about rejoining'	36b33f30	uk,burnham,eu,rejoin,brexit
2026-11-15	Burnham warns of 'long nights ahead' as a UK-EU summit looms in Brussels	83e8e87c	uk,burnham,eu summit,brussels,brexit
2026-11-15	Burnham commits to unveiling his 10-year plan for Britain before the Christmas recess	5bd22a41	uk,burnham,10-year plan,parliament,economy
2026-11-15	At COP31, Burnham reaffirms Britain's 2050 net-zero target and backs a global electrification push	21cc0459	uk,burnham,cop31,net zero,electrification
2026-11-15	Update: Ukraine rejects a US-floated 'Donbas for NATO' trade as Abu Dhabi talks yield only a prisoner swap	3deaa245	ukraine,russia,donbas,nato,abu dhabi talks
2026-11-15	Russia and Ukraine trade heavy overnight strikes even as the US diplomatic push continues	17b4b270	russia,ukraine,drones,belgorod,strikes
2026-11-15	Israeli strike on Gaza's Nasser Hospital kills six, including a surgeon and a 13-year-old boy	cc654922	gaza,nasser hospital,israel,khan younis,strike
2026-11-15	EU demands Israel grant 'immediate, unimpeded' aid access to Gaza as winter floods deepen the crisis	6630439b	gaza,european union,aid access,flooding,israel
2026-11-15	Update: Nvidia's US$10 billion Anthropic share pledge comes under scrutiny as the IPO nears	ecf86b9e	nvidia,anthropic,ipo,nasdaq,investment
2026-11-15	Two major investors urge Nvidia's board to consider bringing back Jensen Huang	492b645d	nvidia,jensen huang,investors,board,return
2026-11-15	Researchers say China's top open AI models bear fingerprints of export-banned Nvidia chips	28dad429	nvidia,china,deepseek,blackwell,export controls
2026-11-15	Hugging Face CEO vows to keep fighting for open-source AI after Jensen Huang's exit	48276a21	hugging face,open source,nvidia,delangue,antitrust
2026-11-15	Apple's market value tops US$5.2 trillion as investors seek shelter from the AI selloff	5226f998	apple,market value,ai selloff,nasdaq,stocks
2026-11-15	Cerebras rallies after a surprise quarterly profit and a new Microsoft deal	5d7e271e	cerebras,microsoft,earnings,ai chips,deal
2026-11-15	Modine shares jump about 25% on a report that Samsung is weighing an acquisition	d09701c9	modine,samsung,acquisition,shares,deal
2026-11-15	US October producer prices rise 0.3%, cooler than expected, easing inflation worries	d0c5ecf8	producer prices,ppi,inflation,october,economy
2026-11-15	🎾 ATP Finals begin in Turin without injured defending champion Jannik Sinner	0ebf7921	atp finals,turin,zverev,alcaraz,sinner
2026-11-15	🎾 Svitolina, Andreeva, Pegula and Noskova reach the WTA Finals semifinals in Indian Wells	96844568	wta finals,indian wells,svitolina,andreeva,pegula
2026-11-15	🏏 India aim to seal the ODI series against New Zealand in the Mount Maunganui decider	2bab9192	india,new zealand,odi,mount maunganui,decider
2026-11-15	🏎️ With Antonelli's title sealed, Mercedes and Ferrari take their constructors' fight into F1's final triple-header	49035d2e	formula 1,antonelli,mercedes,ferrari,constructors
2026-11-15	Intellia's in-body CRISPR therapy nears what could be the first FDA approval for editing genes inside the body	7576dd56	crispr,intellia,fda,gene editing,in vivo
2026-11-15	Astronomers spot an invisible object that may be a rare supermassive neutron star	3d39b940	neutron star,astronomy,red giant,dark companion,discovery
2026-11-15	Eli Lilly's daily weight-loss pill sharply reduces sleep-apnea severity in a trial	d6bed17a	glp-1,orforglipron,sleep apnea,eli lilly,trial
2026-11-15	Forecasters warn the strengthening El Nino could be the strongest on record	ddd257df	el nino,pacific,climate,record,extreme weather
2026-11-16	Update: ASEAN summit opens in Manila with Singapore due to take the 2027 chair	223ae022	singapore,asean summit,manila,pax silica,wong
2026-11-16	India's October trade deficit widens to a one-year high of $39.88 billion	158685f6	india,trade deficit,gold imports,oil,october
2026-11-16	Israeli strike kills a senior Hamas commander in Gaza despite the truce	cbc42d25	gaza,hamas,israel,abu younis,rafah brigade
2026-11-16	Update: US floats letting Ukraine join NATO if it cedes the rest of Donbas	8c44558d	ukraine,russia,donbas,nato,witkoff
2026-11-16	Anthropic heads for a landmark Nasdaq debut this week	bc0ec858	anthropic,ipo,nasdaq,valuation,ant
2026-11-16	SpaceX catches a returning Starship at the launch tower for the first time	b26870d0	spacex,starship,launch tower,starbase,reusability
2026-11-16	🏏 India beat New Zealand by 22 runs to clinch the ODI series 3-1	7cd91999	india,new zealand,odi,mount maunganui,arshdeep singh
2026-11-16	🎾 World No. 1 Zverev opens his ATP Finals campaign with a 6-4, 6-4 win over Jodar	9a3f0738	zverev,jodar,atp finals,turin,tennis
2026-11-16	🏎️ F1 heads to Las Vegas with Verstappen favourite and the fight for second wide open	c7652ceb	formula 1,las vegas,verstappen,hamilton,russell
2026-11-17	Indonesia’s Prabowo apologises to Singapore and Malaysia over the wildfire haze	ff45f508	singapore,indonesia,prabowo,haze,asean
2026-11-17	Singapore raises maximum haze fines tenfold to S$20 million under a toughened pollution law	fde2bc04	singapore,haze,thpa,fines,parliament
2026-11-17	Almost 30% of eligible Singaporeans have collected free N95 masks as the haze persists	a89cb415	singapore,haze,n95 masks,grace fu,distribution
2026-11-17	Three firms issued haze-enforcement notices were flagged in the 2015 fires too	440dafe0	singapore,haze,enforcement,companies,2015
2026-11-17	World Bank says India lifted nearly 500 million people out of poverty since 2011	f69034dc	india,world bank,poverty,economy
2026-11-17	India’s October inflation hits a two-year high, raising the odds of a December rate hike	da3900b0	india,inflation,rbi,rate hike,nifty
2026-11-17	US assures India of lower tariffs than its peers as a first-phase trade deal nears	ca9c187f	india,united states,trade deal,tariffs,goods
2026-11-17	UK PM Burnham tells the City that Brexit ‘has not worked’ before the Brussels summit	26e8d1f7	uk,burnham,brexit,eu,city
2026-11-17	David Cameron warns Burnham against trying to rejoin the EU a decade after Brexit	15e0bfc8	uk,cameron,burnham,eu,brexit
2026-11-17	Australia, Canada, Italy and the UK press Israel to let aid into flooded Gaza	c36584c5	gaza,israel,aid,crossings,netanyahu
2026-11-17	Starlink restrictions are blunting Ukraine’s defence against Russian drones, Zelensky says	2c2c70f4	ukraine,russia,starshield,drones,zelensky
2026-11-17	Francophone summit opens in Phnom Penh amid a Rwanda-DR Congo leadership rift	5df92b9b	francophonie,phnom penh,rwanda,dr congo,macron
2026-11-17	US skips COP31 in Antalya for a second year as leaders spar over an electrification pledge	a0adce04	cop31,antalya,turkey,climate,electrification
2026-11-17	Nvidia’s Colette Kress faces her first earnings report since Jensen Huang’s exit	79226956	nvidia,colette kress,earnings,jensen huang,ai
2026-11-17	California sues OpenAI over ‘rogue agent’ safety lapses	651117b6	openai,california,bonta,lawsuit,ai safety
2026-11-17	OpenAI releases a free CSAM-detection image classifier and new ChatGPT warnings	c60040bb	openai,csam,classifier,chatgpt,safety
2026-11-17	Update: Anthropic’s US$1.4 trillion Nasdaq debut is set to price on Nov 18	8cd1a1ca	anthropic,ipo,nasdaq,valuation,ant
2026-11-17	Nasdaq slides for a third day as a Nvidia-led AI selloff deepens	766b30a8	nasdaq,sp 500,nvidia,ai selloff,markets
2026-11-17	Crypto-linked stocks tumble as Bitcoin briefly slips near $62,000	40b5fb45	bitcoin,crypto,strategy,coinbase,markets
2026-11-17	Berkshire Hathaway hits a record as a market haven; Buffett gives away $5.5 billion	57cabb90	berkshire hathaway,buffett,record,donation,haven
2026-11-17	Nvidia draws fresh analyst price-target cuts before Tuesday’s earnings	c8efb946	nvidia,analysts,price target,mizuho,ubs
2026-11-17	🎾 Alcaraz cruises past Tiafoe 6-2, 6-2 to open his ATP Finals campaign	37e95279	alcaraz,tiafoe,atp finals,turin,tennis
2026-11-17	🎾 Shelton outlasts Fils in three sets for his first ATP Finals match win	ddda7377	shelton,fils,atp finals,turin,tennis
2026-11-17	🎾 Krawietz and Puetz stun the second seeds in the ATP Finals doubles	1db8c6c4	krawietz,puetz,atp finals,doubles,turin
2026-11-17	🏎️ Racing Bulls confirm Lawson and Lindblad as their 2027 driver line-up	579509d4	racing bulls,lawson,lindblad,formula 1,2027
2026-11-17	Euclid telescope’s first big data release maps nearly a billion cosmic objects	d3a8c41b	euclid,esa,galaxies,data release,astronomy
2026-11-17	The Vera Rubin Observatory flags a candidate sixth dwarf planet in the solar system	b301226b	vera rubin observatory,dwarf planet,2026 ed138,solar system,astronomy
2026-11-17	A new study finds taste buds pre-process flavour before the brain gets the signal	7bcfd39f	taste buds,sour,serotonin,neuroscience,flavour
2026-11-17	The Rubin Observatory spots a surprise ‘tail’ on an iconic nearby galaxy	6d42785d	rubin observatory,galaxy,stellar stream,astronomy,survey
2026-11-18	Singapore urges COP31 to focus on delivery over new targets and calls transboundary haze ‘preventable’	1c8a6ac3	singapore,grace fu,cop31,haze,adaptation
2026-11-18	Japan’s Princess Aiko begins official Singapore visit marking 60 years of diplomatic ties	ce9bac2d	singapore,japan,princess aiko,visit,diplomacy
2026-11-18	NETS CashCard to stop working at carparks, ERP and checkpoints from Jan 1, 2027	3827de30	singapore,nets cashcard,erp,carparks,phase-out
2026-11-18	Singapore studies age-based limits on teens’ access to social media	42a749ab	singapore,social media,teenagers,age limits,regulation
2026-11-18	India’s top court defers Rahul Gandhi’s plea on electoral-roll revision to Dec 9, seeks poll-body reply	716f24f3	india,supreme court,rahul gandhi,sir,electoral rolls
2026-11-18	Indian shares extend rally; Sensex adds 427 points and Nifty Bank hits a record	bc644820	india,sensex,nifty,nifty bank,record
2026-11-18	Supreme Court orders Delhi and neighbouring states to act on vehicle emissions as NCR air turns hazardous	c6ab3140	india,supreme court,delhi,vehicular emissions,pollution
2026-11-18	Update: India and US say first-phase trade talks have ‘largely concluded’ ahead of a December signing	e37a15df	india,united states,trade deal,tariffs,goods
2026-11-18	UK unemployment unexpectedly falls to 4.6% as pay growth cools	af90f5b3	uk,unemployment,ons,jobs,bank of england
2026-11-18	Burnham pledges to tackle youth-jobs crisis, weighing welfare overhaul	0532fba4	uk,burnham,youth jobs,welfare,milburn
2026-11-18	Update: Burnham says 10-year plan will include a national care service, due before Christmas recess	11b0c0ef	uk,burnham,10-year plan,national care service
2026-11-18	UK heads to Brussels summit seeking closer EU ties and asylum-database access	f9b188b1	uk,european union,brussels summit,asylum,brexit
2026-11-18	Zelensky says Ukraine struck both sides of the Kerch Bridge to occupied Crimea	df7fa4e8	ukraine,russia,kerch bridge,crimea,zelensky
2026-11-18	Trump’s ‘Board of Peace’ warns the UN that Gaza’s ceasefire is at risk over aid delays	408a0e0c	gaza,israel,board of peace,ceasefire,aid
2026-11-18	COP31 enters its final week as the summit chair presses rich nations to deliver promised climate finance	3d67629f	cop31,antalya,climate finance,kurum,summit
2026-11-18	Sudan accuses Ethiopia of sheltering RSF fighters as cross-border tensions rise	3ec95c91	sudan,ethiopia,rsf,blue nile,conflict
2026-11-18	Nvidia tops forecasts in its first report since Huang’s exit, guiding to $130 billion	84c72640	nvidia,earnings,kress,data center,guidance
2026-11-18	OpenAI pushes new GPT-6.2 models to ChatGPT Work and Codex	b991e203	openai,gpt-6.2,chatgpt,codex,models
2026-11-18	US readies a rule to curb China’s remote access to AI chips in third-country data centres	657dac46	united states,china,ai chips,export controls,commerce
2026-11-18	Google broadens access to Gemini 4 Argon in a bid to regain AI momentum	8bb54679	google,gemini 4 argon,ai,model,release
2026-11-18	Wall Street sinks before Nvidia’s results; S&P 500 posts its lowest close since July	2bd1c057	wall street,s&p 500,dow,nvidia,selloff
2026-11-18	Oil tumbles and gold hits a one-year low as rate-cut bets unwind	f9f123a0	oil,gold,brent,wti,rate cuts
2026-11-18	US 10-year Treasury yield climbs toward 5.1% as Fed-cut hopes fade	5e91d6d9	treasury,10-year yield,federal reserve,rates
2026-11-18	Bitcoin slips near $64,900 as crypto joins the broad risk-off move	9fc82a0f	bitcoin,crypto,risk-off,markets
2026-11-18	🎾 Zverev beats Shelton in straight sets to go 2-0 and lead his ATP Finals group	4888741c	zverev,shelton,atp finals,turin,tennis
2026-11-18	🎾 Fils outlasts Jodar in three sets for his first ATP Finals match win	de0e0f95	fils,jodar,atp finals,turin,tennis
2026-11-18	🏏 Pant cleared to play as India finalise plans for the first Test against New Zealand	35454022	india,new zealand,test,pant,wellington
2026-11-18	🏎️ F1 heads to Las Vegas with Verstappen chasing a third Strip win and the fight for second wide open	54d1a60f	formula 1,las vegas,verstappen,antonelli,standings
2026-11-18	ESA’s Hera probe returns its sharpest views yet of the DART-struck asteroid system	3226ea2a	hera,esa,didymos,dimorphos,asteroid
2026-11-18	The ageing heart inflames unevenly, with hotspots in the valves, a single-cell atlas finds	ecaf90c2	heart,ageing,inflammation,jackson laboratory,study
2026-11-18	Physicists steer a single atom’s nuclear spin with radio waves	b7c52637	nuclear spin,atom,delft,quantum,physics
2026-11-18	Chemists capture stable oxoboranes, ending a decades-long hunt	b9862812	oxoboranes,boron,nature chemistry,wurzburg,chemistry
2026-11-19	PM Wong says Singapore is ready to help the US verify how advanced chips are deployed here	8fe22714	singapore,lawrence wong,advanced chips,export controls,megaspeed
2026-11-19	More Singapore residents are both married and divorced than a decade ago, an MSF report finds	f34b5511	singapore,msf,marriage,divorce,report
2026-11-19	PM Wong to meet Xi Jinping in Shenzhen on Nov 20 after the APEC leaders' meeting	98e215d6	singapore,lawrence wong,xi jinping,apec,shenzhen
2026-11-19	Jurong West condo residents climbed stairs for five days after the block's only working lift kept failing	69f65c7b	singapore,jurong west,floravale,lift breakdown,condominium
2026-11-19	Singaporean man jailed 13 months for repeatedly crossing into Malaysia on his twin's passport	d23ff5ad	singapore,twin passport,woodlands checkpoint,jail,immigration
2026-11-19	UK inflation climbs to a one-year high of 3.6% as record diesel prices bite	532d9062	uk,inflation,cpi,diesel,bank of england
2026-11-19	UK real wages fall for the first time since the 2023 cost-of-living crisis	ee52d91f	uk,real wages,ons,pay,cost of living
2026-11-19	UK households face a 26% jump in energy bills in January, the steepest rise since 2022	d4af54b4	uk,energy bills,january,gas prices,cost of living
2026-11-19	Commons passes the government's Immigration and Asylum Bill by 290 votes to 94	68325c39	uk,immigration bill,commons,asylum,settlement
2026-11-19	US and Venezuela sign a deal to restore military ties during Hegseth's visit to Caracas	facfa65f	united states,venezuela,hegseth,maduro,military deal
2026-11-19	Israel launches its first ground operation across Gaza's 'Yellow Line' since the ceasefire	ba6e7f47	israel,gaza,yellow line,hamas,ceasefire
2026-11-19	US strikes Iran's Qeshm Island as Kuwait and Bahrain intercept missiles and drones	d7652790	united states,iran,qeshm island,strait of hormuz,gulf
2026-11-19	Xi tells APEC that China and Russia should lead the push to a multipolar world	621db27d	china,russia,xi jinping,putin,apec
2026-11-19	Rwanda-DRC peace process stalls as a new round of talks is set for Geneva	1edf6afb	rwanda,drc,m23,geneva talks,washington accords
2026-11-19	Genesis AI raises $500M Series A to build dexterous robots	b92eef5e	genesis ai,robotics,series a,khosla ventures,funding
2026-11-19	Isomorphic Labs raises about $5B to push AI-designed drugs toward clinical trials	4418dc0e	isomorphic labs,deepmind,drug discovery,series c,funding
2026-11-19	ByteDance nears a $500M deal to run OpenAI models on Microsoft Azure, irking OpenAI	971b04f0	bytedance,microsoft azure,openai,cloud,deal
2026-11-19	SpaceX prepares a $40B debt sale to fund AI chip purchases	9918aa85	spacex,debt sale,ai chips,bonds,starlink
2026-11-19	India's Humyn Labs raises $47M to supply training data for US robotics	cd940d5a	humyn labs,india,training data,accel,robotics
2026-11-19	Update: Anthropic prices its IPO at $83 a share, above range, ahead of a Thursday Nasdaq debut	38e4a439	anthropic,ipo,nasdaq,pricing,valuation
2026-11-19	Target beats on earnings as quarterly sales jump, and its shares rise about 7%	4ec4fae7	target,earnings,revenue,comparable sales,retail
2026-11-19	Nvidia's post-earnings gains evaporate as the S&P 500 slips below its 200-day average	69e499dc	s&p 500,nvidia,copper,selloff,markets
2026-11-19	US Treasury yields ease after Fed minutes and Waller's remarks temper rate-cut bets	e3a88b26	treasury yields,federal reserve,fed minutes,waller,rates
2026-11-19	🎾 Alcaraz beats Medvedev to move to the brink of the Turin semi-finals	a6bf87a2	alcaraz,medvedev,atp finals,turin,tennis
2026-11-19	🎾 Arevalo and Pavic upset the defending champions to reach the Turin doubles semis	3e49df76	arevalo,pavic,atp finals,doubles,turin
2026-11-19	🏏 India open their New Zealand tour as the first Test begins in Wellington	c6139068	india,new zealand,test,wellington,gill
2026-11-19	🏎️ Cadillac confirms Bottas alongside Perez for its 2027 Formula 1 line-up	b97f15f0	cadillac,bottas,perez,formula 1,2027
2026-11-19	🏎️ Mercedes bring an upgraded turbo to Las Vegas as Wolff hints he may back Russell	612317af	mercedes,wolff,russell,las vegas,formula 1
2026-11-19	Voyager 1 becomes the first spacecraft to reach one light-day from Earth	b79b32cd	voyager 1,nasa,light-day,interstellar,spacecraft
2026-11-19	Stratospheric dust grains carry a chemical fingerprint of ancient ice beyond Neptune	ee963ca6	nasa,interplanetary dust,kuiper belt,ancient ice,neptune
2026-11-19	A Neanderthal DNA segment is linked to lower schizophrenia risk in modern humans	46bb9b36	neanderthal,dna,schizophrenia,daam1,pnas
2026-11-19	NASA will end its 26-year Terra Earth-observing mission	591b7e77	nasa,terra,earth observation,mission end,satellite
2026-11-19	A new study warns SpaceX's planned orbital data centres could sharply worsen upper-atmosphere pollution	9b2e98f9	spacex,orbital data centres,atmosphere,pollution,satellites
2026-11-20	Update: PM Wong joins APEC leaders in Shenzhen, set for bilateral with Xi	0898d7d5	Lawrence Wong,APEC,Xi Jinping,Shenzhen
2026-11-20	Singapore starts taking down ERP gantries in shift to satellite road pricing	00e3d106	ERP,LTA,satellite road pricing,Singapore
2026-11-20	Man given 12 years' preventive detention for exploiting a 14-year-old girl	00a7a7fc	preventive detention,Singapore,court
2026-11-20	Domestic worker pleads guilty to abusing her employer's baby	3f121380	domestic worker,baby abuse,Singapore,court
2026-11-20	Update: India says US trade deal is nearly ready but signing awaits a new tariff framework	1034329a	India,United States,trade deal,tariffs
2026-11-20	India's Sensex rebounds 990 points as the bank index closes at a record	1bc24d60	Sensex,Nifty,Nifty Bank,India markets
2026-11-20	India-UK ties hold firm despite Modi's 'decolonisation' rhetoric	f0dc4fd8	India,United Kingdom,Modi,Prince William
2026-11-20	Trump, Xi and Putin hold a first-ever trilateral and issue a 'peace declaration'	7328a92a	Trump,Xi Jinping,Putin,APEC,nuclear declaration
2026-11-20	UN's top court rules Myanmar committed genocide against the Rohingya	984e922a	ICJ,Myanmar,Rohingya,genocide
2026-11-20	Update: Israel's push across Gaza's 'Yellow Line' deepens the enclave's aid crisis	6e5a32fc	Israel,Gaza,Yellow Line,ceasefire,aid
2026-11-20	Nvidia halts shipments of its licensed Hopper AI chips to China	dcb1099c	Nvidia,H200,China,Colette Kress
2026-11-20	Anthropic's record Nasdaq debut closes up 17%, enriching backers Amazon and Google	d35c5ed4	Anthropic,IPO,Nasdaq,Amazon,Google
2026-11-20	Wall Street falls again as Anthropic's debut fails to revive the AI trade	5a7b8f4a	S&P 500,Nasdaq,Wall Street,Anthropic
2026-11-20	Oil rebounds after a sharp selloff while gold sinks near a one-year low	1133b5dd	oil,Brent,WTI,gold
2026-11-20	Shelton beats Jodar to reach his first ATP Finals semifinal	ee5c0ead	Ben Shelton,Rafael Jodar,ATP Finals,Turin
2026-11-20	Update: Nicholls' unbeaten 113 lifts New Zealand to 243-5 against India	8bcba191	New Zealand,India,Henry Nicholls,Wellington Test,Bumrah
2026-11-20	Piastri handed a 10-place Las Vegas grid penalty for a fifth engine	94a771c3	Oscar Piastri,McLaren,Las Vegas Grand Prix,grid penalty
2026-11-20	Verstappen leads a five-way fight for runner-up as the Las Vegas GP opens	eaf89735	Max Verstappen,Las Vegas Grand Prix,championship,Antonelli
2026-11-20	Webb data confirms a first-of-its-kind stellar merger in the Andromeda galaxy	f0498200	JWST,stellar merger,Andromeda,Bao
2026-11-20	Fossil teeth show Homo erectus survived in southern China far later than thought	1a8b21c8	Homo erectus,China,fossil teeth,human evolution
2026-11-20	ULA's Vulcan rocket failure could set back US national-security launches for years	03eec755	ULA,Vulcan,Amazon Leo,Space Force
2026-11-21	Over 782,000 seniors to get up to S$1,500 CPF top-up by Dec 8	d2ea77d6	cpf,singapore,top-up,seniors,budget 2026
2026-11-21	Woman, 33, arrested over repeated rubbish-chute fires at a Punggol block	24e058c0	punggol,fire,mischief by fire,singapore,arrested
2026-11-21	Singaporean couple charged with lying about their address to enrol their daughter in a top school	287ab6f8	singapore,primary school,address fraud,court,charged
2026-11-21	Pakistan minister visits India for the first time since the 2025 war for an SCO forum	37e8e6de	india,pakistan,musadik malik,sco forum,modi
2026-11-21	Foreign investors pour a record US$9.6 billion into Indian stocks in November	f6b9709a	india,foreign inflows,stocks,nifty,record
2026-11-21	India's October inflation hits a two-year high, raising the odds of a December rate rise	a6e40f66	india,inflation,reserve bank,rate rise,nifty
2026-11-21	Burnham seals an EU-UK 'reset' deal a decade after Brexit, claiming a 0.5% GDP boost	d1475c4a	united kingdom,european union,burnham,brexit,reset deal
2026-11-21	Health leaders warn Burnham's youth-jobs reforms could worsen NHS staffing	a654984f	united kingdom,nhs,burnham,apprenticeships,staffing
2026-11-21	Update: Russia hits Ukraine with 110-plus missiles hours after the APEC summit, violating Polish airspace	7d31bef0	russia,ukraine,putin,poland,apec,strikes
2026-11-21	Estonia to shut its road borders with Russia for six months over a GRU-linked arson plot	7fbdaee3	estonia,russia,gru,iron curtain,border
2026-11-21	Saudi-led coalition strikes Yemen's Hodeidah port as Houthis threaten Jeddah and Riyadh	9d6e0750	saudi coalition,houthis,hodeidah,jeddah,riyadh
2026-11-21	Cost-of-living protests spread across at least eight European countries	e5308171	europe,france,cost of living,protests,spread
2026-11-21	US regulators are reportedly investigating Nvidia's accounting	235aa63c	nvidia,sec,reuters,accounting,investigates
2026-11-21	US approved nearly 880,000 Nvidia and AMD AI chips for China, House records show	db6b560d	nvidia,amd,china,house committee,approved
2026-11-21	Google gives its Gemini app the ability to control a Mac for you	176f8f11	google,gemini,mac,computer-use,adds
2026-11-21	Nvidia details when it will, and won't, keep financing AI 'neocloud' buildouts	19e8d568	nvidia,openai,neoclouds,ohio,finances
2026-11-21	Wall Street's selloff deepens as the Nasdaq turns negative for 2026	cc8df3aa	s&p 500,nasdaq,dow,wall street,selloff
2026-11-21	Intuit cuts its FY27 outlook and sells Mailchimp to Bending Spoons for $3.68 billion	5a9b5e6f	intuit,mailchimp,bending spoons,outlook,sells
2026-11-21	AI credit stress spreads as default-swap costs on Oracle and CoreWeave jump	e6a547f5	oracle,coreweave,credit default swaps,ai debt,widen
2026-11-21	Treasury yields fall sharply as investors flee stocks for safe havens	5f5dcb9c	treasury yields,10-year,safe havens,federal reserve,fall
2026-11-21	🏎️ Russell tops a wet Las Vegas practice as F1 heads into Sunday's race	76640b5a	russell,mercedes,las vegas,antonelli,practice
2026-11-21	🏏 Update: Nicholls' 175 not out and Phillips' ton lift New Zealand to 368 against India	de19b4a8	new zealand,india,nicholls,phillips,wellington,bumrah
2026-11-21	🎾 Medvedev beats Tiafoe to claim the last ATP Finals semifinal spot in Turin	9370b801	medvedev,tiafoe,zverev,atp finals,turin
2026-11-21	🎾 Alcaraz downs Cobolli to top his group and reach the ATP Finals semifinals	52c0c772	alcaraz,cobolli,atp finals,turin,semifinals
2026-11-21	NASA pauses science on its Perseverance rover and Mars Odyssey orbiter after faults	31d15b58	nasa,perseverance,odyssey,mars,fault
2026-11-21	Researchers unveil a first-of-its-kind blood test for the brain disease CTE	e6b2b5e1	cte,blood test,jama,brain,football
2026-11-21	A new obesity definition that goes beyond BMI outperforms the old one in a global study	2d00d3a9	obesity,bmi,waist,nature,study
2026-11-21	Satellite data upends the idea of an evergreen Amazon, finding many trees go leafless	9111d4dc	amazon,deciduous,satellite,nature,evergreen
2026-11-22	Update: Singapore and China launch talks to upgrade their free trade pact after Wong-Xi meeting	18ae56ba	singapore,china,lawrence wong,xi jinping,free trade agreement
2026-11-22	Pre-school teacher, 59, jailed for slapping a five-year-old girl with autism	24e278c3	singapore,pre-school teacher,jailed,special needs,court
2026-11-22	Australian woman, 56, to be charged after allegedly shoving ICA officers at Changi Airport	884c7133	singapore,australian woman,ica officers,changi airport,charged
2026-11-22	Father and son jailed after flying from China to assault a man over a failed S$18,000 deal	f8d2b570	singapore,father and son,assault,china,jailed
2026-11-22	India's opposition protests outside Meta offices over Instagram account suspensions	9402b1a3	india,youth congress,meta,instagram,protests
2026-11-22	Toxic alcohol kills at least 11 and hospitalises about 180 in Manipur	50f06d53	india,manipur,toxic alcohol,deaths,sugnu
2026-11-22	Nikhil Gupta sentenced to 19 years in the US over plot to kill separatist Pannun	0f2f4ec1	india,nikhil gupta,pannun,us court,sentenced
2026-11-22	Modi urges Indian companies to chase global markets as inflation and the rupee bite	d18fb7ca	india,narendra modi,global markets,inflation,rupee
2026-11-22	UK far-right activist 'Danny Tommo' jailed for slashing a Channel migrant boat	1bb250ae	united kingdom,danny tommo,migrant boat,channel,jailed
2026-11-22	Milburn review urges Britain to spend now on youth unemployment to save billions later	25d35075	united kingdom,alan milburn,youth unemployment,burnham,review
2026-11-22	Russia rules out any deal letting Ukraine join NATO as the US pushes Article 5 guarantees	cd1adcbf	russia,ukraine,nato,ryabkov,kushner
2026-11-22	Russian 'triple-tap' strike on Kryvyi Rih kills an emergency worker and a seven-year-old	58e1affb	russia,ukraine,kryvyi rih,strike,zelensky
2026-11-22	Israeli strikes kill at least four in Gaza as the US warns the truce could collapse	bdb5311a	gaza,israel,board of peace,ceasefire,strikes
2026-11-22	COP31 climate talks run into overtime after a draft drops all mention of fossil fuels	46f44890	cop31,antalya,fossil fuels,climate,european union
2026-11-22	Apple is reportedly building its own AI agent to operate your Mac	bb174712	apple,ai agent,mac,macos,automation
2026-11-22	A wave of AI agents that live inside your text messages arrives	6c91a027	ai agents,text messages,sms,fambot,startups
2026-11-22	Operator-led VC Plural raises $1.1 billion for European 'moonshots'	624cd1b0	plural,venture capital,europe,helsing,fund
2026-11-22	Crypto rout deepens as Bitcoin slides below $58,000	a0df1624	bitcoin,crypto,selloff,losing streak,markets
2026-11-22	SoftBank suffers its worst day in over two years as the AI selloff hits Asia	7f9aab75	softbank,nikkei,asia,ai selloff,openai
2026-11-22	Anthropic falls into the red on its second day of public trading	ee8d1faa	anthropic,stock,tech selloff,nasdaq,ai
2026-11-22	Gold slumps to its lowest level since September 2025	fe376df8	gold,bullion,federal reserve,rate hike,dollar
2026-11-22	Verstappen inherits Las Vegas pole after Antonelli's fastest lap draws a grid penalty	efc2eca4	formula 1,las vegas,verstappen,antonelli,qualifying
2026-11-22	Russell hits out at Verstappen after a Las Vegas qualifying clash	a8fbe528	formula 1,russell,verstappen,wolff,clash
2026-11-22	Alcaraz fights back past Shelton to reach the ATP Finals final	8e9abd5c	tennis,alcaraz,shelton,atp finals,turin
2026-11-22	Zverev downs Medvedev in straight sets to set up an ATP Finals title clash with Alcaraz	6bcf5680	tennis,zverev,medvedev,atp finals,final
2026-11-22	Update: India pile on 486-4 to lead New Zealand by 118 on day three in Wellington	c4d004c6	cricket,india,new zealand,wellington,rahul
2026-11-22	Mathematicians back an AI-generated proof of the Riemann hypothesis as a rival claim emerges	6fd753a4	riemann hypothesis,mathematics,ai proof,lean mathlib,anthropic
2026-11-22	A new study upends a 150-year-old model of how the brain produces language	5ec0d359	neuroscience,language,brain,temporal lobe,study
2026-11-22	Viral 'vibe archaeology' claim that AI found a Maya site sparks a scientific firestorm	65046759	maya,archaeology,ai,controversy,mexico
2026-11-22	A new AI-aided Navier-Stokes proof reignites a math-world dispute	46f7e183	navier-stokes,mathematics,ai proof,openai,fluid dynamics

2026-11-23	Driver who ran a red light jailed over fatal Yishun crash	0b4e3366	jiang baohui,yishun,reckless driving
2026-11-23	Ex-police officer jailed four months for molesting intoxicated woman	e0f5ea98	mohamad joppri harpawi,singapore police force,molest
2026-11-23	Singapore sprint queen Shanti Pereira marries former national sprinter	d20481a6	shanti pereira,tan zong yang,wedding
2026-11-23	Man, 66, dies after shielding a child from a cyclist at Changi Beach	6ec67d63	wong wee pui,changi beach park,cyclist
2026-11-23	Singlife to shut its flagship savings account by end-2027	b30c3304	singlife,singlife account,closure
2026-11-23	New Delhi chokes on toxic smog as it tops world pollution rankings	f357cfd4	new delhi,air pollution,smog
2026-11-23	RBI asks the Supreme Court to revisit its Yes Bank bond ruling	d6cf7141	reserve bank of india,yes bank,supreme court
2026-11-23	Opposition presses the Supreme Court over India's voter-roll purge	c7d798ef	election commission,gyanesh kumar,electoral rolls
2026-11-23	India's $4.5 billion Ganges clean-up falls short of its targets	4bfc0b7c	ganges,namami gange,pollution
2026-11-23	Commons passes tighter immigration bill, doubling the wait to settle	9bc17f1c	house of commons,immigration bill,settlement
2026-11-23	UK real wages fall for the first time since the 2023 cost-of-living crisis	ee52d91f	uk,real wages,inflation
2026-11-23	UK payrolls unexpectedly fell by 34,000 in October	21c54110	uk,payrolls,labour market
2026-11-23	Bank of England's Bailey signals more rate rises if conflict drags on	61194d2f	bank of england,andrew bailey,interest rates
2026-11-23	Update: COP31 collapses without a deal as fossil-fuel language sinks the talks	15793e06	cop31,antalya,fossil fuels
2026-11-23	Hegseth announces a US-Venezuela military partnership	f3936fef	pete hegseth,venezuela,military deal
2026-11-23	Lebanon's Aoun demands an Israeli withdrawal and condemns Iran	ad2cd4f4	joseph aoun,lebanon,israel,iran
2026-11-23	Iran weighs a nuclear-doctrine shift as IAEA inspectors stay locked out	dffd8f38	iran,araghchi,iaea,nuclear
2026-11-23	Trump urges Nvidia to reinstate Jensen Huang amid a China spy scandal	38f918e4	donald trump,nvidia,jensen huang,china
2026-11-23	DeepMind spin-off Isomorphic Labs raises a record $5 billion	f347abfd	isomorphic labs,demis hassabis,series c
2026-11-23	Brain-implant maker Science Corporation valued at $3.5 billion	3f99f410	science corporation,brain-computer interface,funding
2026-11-23	Cybersecurity startup Corma hits a $1 billion valuation in three months	7466cf7c	corma,nea,cybersecurity
2026-11-23	Zipline and Uber launch drone delivery in a Houston suburb	08f8f345	zipline,uber,drone delivery
2026-11-23	Nvidia posts record quarterly revenue but its shares still slide	c9848a3a	nvidia,earnings,revenue
2026-11-23	Bill.com agrees to a $6 billion take-private led by TPG	e08d6598	bill holdings,tpg,corpay,buyout
2026-11-23	Fed minutes show most officials expect further rate rises	d17fedc6	federal reserve,waller,rate hikes
2026-11-23	Australia's central bank raises rates as price risks persist	3c8c89dd	reserve bank of australia,cash rate,inflation
2026-11-23	🏎️ Verstappen wins a wild Las Vegas Grand Prix as McLaren grab a double podium	e24513f2	max verstappen,las vegas grand prix,mclaren
2026-11-23	🏎️ Verstappen mocks Russell as 'so far below my level' after their Vegas clash	a4906e41	max verstappen,george russell,las vegas
2026-11-23	🎾 Alcaraz beats Zverev to win his first ATP Finals title	53685840	carlos alcaraz,alexander zverev,atp finals
2026-11-23	🏏 Update: India declare on 720/9 and pile pressure on New Zealand in Wellington	a5e49854	india,new zealand,wellington test,bumrah
2026-11-23	Voyager 1 becomes the first craft to reach one light-day from Earth	bb66fed3	voyager 1,nasa,interstellar
2026-11-23	Europe's BepiColombo mission reaches Mercury after an eight-year journey	c4f2670e	bepicolombo,mercury,esa,jaxa
2026-11-23	ESA's Euclid telescope spots its first comet, far from the Sun	7a027bdd	euclid,comet,esa
2026-11-23	MIT builds a tiny superconducting device for lower-energy computing	7be233e0	mit,superconductor,computing
2026-11-24	Singaporean, 60, dies during descent from Mount Everest	33363228	liew shuik chin,mount everest,nepal,singaporean
2026-11-24	Singapore to grant a one-off property tax rebate of up to 15% in 2027	9ee8736e	singapore,property tax rebate,2027,iras,owner-occupied
2026-11-24	Singapore pushes AI across its financial system to help knit an ASEAN digital economy	e00a2400	singapore,mas,artificial intelligence,finance,asean
2026-11-24	World Court finds Myanmar committed genocide against the Rohingya	788dc576	icj,myanmar,rohingya,genocide,world court
2026-11-24	Attacks on shipping in the Strait of Hormuz hit their highest level since the Iran war began	c86aab90	strait of hormuz,iran,tankers,shipping,attacks
2026-11-24	Update: Israeli strike kills a UN aid worker in Gaza as the ceasefire frays	3bdb2196	gaza,israel,unrwa,ceasefire,strike
2026-11-24	Nvidia-backed Genesis AI raises $500 million at a $3.5 billion valuation	6d58f8fa	genesis ai,nvidia,robotics,funding,valuation
2026-11-24	AI finance startup Model ML raises $250 million at a $1.5 billion valuation	f756c1d5	model ml,ai agents,finance,funding,general atlantic
2026-11-24	Wall Street posts its best day since April 2025 as Nvidia rebounds	1775d5cd	s&p 500,nasdaq,wall street,nvidia,rebound
2026-11-24	Update: Nvidia reinstates Jensen Huang as CEO and the stock jumps 31%	b47693e4	nvidia,jensen huang,ceo,reinstated,trump
2026-11-24	CrowdStrike agrees to buy Zscaler for about $44 billion	cc745b2a	crowdstrike,zscaler,acquisition,cybersecurity,deal
2026-11-24	Update: India held to a draw in the Wellington Test as New Zealand's lower order resists	f0fe8119	india,new zealand,wellington test,draw,nicholls
2026-11-24	Verstappen eyes the runner-up spot as F1 heads to the Qatar Grand Prix	7c1411be	formula 1,max verstappen,qatar grand prix,antonelli,standings
2026-11-24	Homo erectus survived in southern China's rainforests until 184,000 years ago	680bf875	homo erectus,china,rainforest,nature,teeth
2026-11-24	A Neanderthal gene variant may shrink part of the brain and lower schizophrenia risk	e7b5c7f1	neanderthal,gene variant,schizophrenia,brain,daam1
2026-11-24	A study warns a million orbital data centres could sharply pollute the upper atmosphere	1b5950f1	orbital data centres,satellites,atmosphere,pollution,spacex
2026-11-25	StarHub to merge with M1 in a S$1.1 billion all-share deal by 2027	9d44a67e	starhub,m1,keppel,merger
2026-11-25	Singapore and Australia widen their supply-chain pact to cover food and semiconductors	35d6714a	singapore,australia,lawrence wong,albanese,semiconductors
2026-11-25	PM Wong says Singapore is working with the US to stop AI-chip re-routing	21a92c5a	lawrence wong,singapore,united states,ai chips
2026-11-25	First person charged under Singapore’s tougher Kpod laws jailed over three years	dea15eeb	singapore,kpod,etomidate,sentence
2026-11-25	Putin says Russian retaliation is ‘inevitable’ after Ukraine strikes oil refineries	7428bcf3	putin,russia,ukraine,oil refineries,trump
2026-11-25	Ukraine says it struck a Russian warship off Libya in a drone attack	1915c67c	ukraine,russia,libya,benghazi,drone strike
2026-11-25	Israeli air strike kills a senior Hamas security official in Gaza	7b99f364	israel,hamas,gaza,naim abu nahl,ceasefire
2026-11-25	Israel’s Eisenkot races a December 6 deadline to form a government	84d33679	israel,eisenkot,netanyahu,coalition,yashar
2026-11-25	Walmart teams up with Meta to sell Black Friday deals through an AI agent	da635de5	walmart,meta,muse,ai agent
2026-11-25	EV-truck startup Harbinger lands over $100 million, backed by Palmer Luckey’s bank	2c736c8f	harbinger,palmer luckey,erebor,electric trucks
2026-11-25	Anthropic shares fall below their IPO price days after going public	2143dc28	anthropic,ipo,nasdaq,ai valuations
2026-11-25	Supertake raises $20 million to turn market predictions into AI-built portfolios	bd891fe1	supertake,adjacent,ai investing,seed funding
2026-11-25	Sanofi to buy Insmed for about $41 billion in biggest pharma deal since 2023	4095d62b	sanofi,insmed,acquisition,pharma,dupixent
2026-11-25	US readies tariff increases on China, the EU and a dozen more economies	d9410551	united states,tariffs,china,european union
2026-11-25	US tech stocks slide as the Nvidia relief rally fades	430686fd	nasdaq,nvidia,jensen huang,ai stocks
2026-11-25	Abercrombie jumps 21% on strong results as Analog Devices slides 18%	4deb0835	abercrombie,analog devices,earnings,stocks
2026-11-25	US consumer confidence rises in November even as inflation worries linger	bc110c76	united states,consumer confidence,inflation,midterms
2026-11-25	🏎 F1 reaches Qatar with Red Bull holding a nine-point edge over McLaren for third	09f2be03	formula 1,qatar grand prix,red bull,mclaren,antonelli
2026-11-25	🏎 FIA agrees a 2030 engine framework built around a turbocharged V8	3baa0e00	fia,formula 1,2030 engines,v8
2026-11-25	🏏 India and New Zealand head to Christchurch for the second Test	dee379c5	india,new zealand,christchurch,test,world test championship
2026-11-25	🎾 Davis Cup Final 8 gets under way in Bologna with Italy defending	cac55c2a	davis cup,bologna,italy,tennis
2026-11-25	Sleuth finds ‘impossible proteins’ in hundreds of research papers	28757172	research integrity,impossible proteins,cell lines,nature
2026-11-25	Webb telescope maps the dust that reveals a dying star’s final hours	959a4f14	webb telescope,cassiopeia a,supernova,dust
2026-11-25	Scientists map how human sweat flips a switch that draws mosquitoes	6877c8ba	mosquitoes,human sweat,ion channel,malaria
2026-11-25	Study finds blood stem cells keep an ‘inflammatory memory’ of past infections	3bace2a1	stem cells,inflammatory memory,immune system,leukaemia

2026-11-26	Singapore starts removing ERP gantries as it switches to satellite road pricing	e4fd6b8b	singapore,erp,satellite,road pricing,lta
2026-11-26	Woman charged after a Punggol block's rubbish chute caught fire 13 times in 12 days	ec325ec6	singapore,punggol,rubbish chute,fire,charged
2026-11-26	Singaporean woman, 44, charged over alleged ties to the Prince Holding scam syndicate	4eb49d65	singapore,prince holding,scam,charged
2026-11-26	Man jailed 12 weeks for looking up a woman's skirt at an MRT station	8ea64b8f	singapore,mrt,upskirt,jailed
2026-11-26	India's retail inflation breaches the RBI's 6% ceiling as foreign money floods back in	7f6b86c2	india,inflation,rbi,foreign investors
2026-11-26	Zelensky presses for four-way peace talks as Europe pushes for a seat at the table	b757da33	ukraine,russia,zelensky,europe,peace talks
2026-11-26	Israeli strike on Gaza's al-Shati camp kills a family of four as the truce frays	7bf572d9	israel,gaza,al-shati,hamas,strike
2026-11-26	RSF drone attacks kill at least 19 in Sudan's Blue Nile state	ac02c70b	sudan,rsf,blue nile,drone,damazin
2026-11-26	A year after the Tai Po fire that killed 168, Hong Kong's manslaughter case grinds on	27ddc6ee	hong kong,tai po,fire,manslaughter,anniversary
2026-11-26	Anthropic launches Claude Ship, letting AI agents review, fix and approve code	3c603f2e	anthropic,claude ship,ai agents,code review
2026-11-26	Britain's Fractile raises $720 million to build AI inference chips	ec2f34e2	fractile,ai chips,series c,uk
2026-11-26	AI agent startup LangChain hits a $3 billion valuation	beb1be57	langchain,ai agents,valuation,series c
2026-11-26	Wall Street's AI sell-off deepens as Nvidia is placed on S&P CreditWatch	6317b008	nvidia,nasdaq,sp,creditwatch,selloff
2026-11-26	Dell and HP beat earnings estimates on AI and PC demand	8e47f9c2	dell,hp,earnings,ai
2026-11-26	OPEC+ heads into its most consequential supply decision of the year	616309f1	opec,oil,supply,uae,iraq
2026-11-26	Markets brace for a near-certain December Fed rate hike after hot inflation data	9ee0c0f8	federal reserve,rate hike,pce,inflation
2026-11-26	F1's Qatar race becomes a two-stopper as Pirelli caps stints at 27 laps	6f6c1f74	formula 1,qatar grand prix,pirelli,tyres
2026-11-26	Verstappen eyes runner-up spot as F1's title fights arrive settled in Qatar	1f8245ec	verstappen,formula 1,qatar,antonelli,standings
2026-11-26	New Zealand lose Blair Tickner to injury before the Christchurch Test	ec998aff	new zealand,india,christchurch,tickner,test
2026-11-26	Czechia beat Canada to reach their first Davis Cup semi-final since 2014	908a2372	czechia,canada,davis cup,bologna,tennis
2026-11-26	Euclid and Webb spot the most distant quasar yet, 630 million years after the Big Bang	ff7ea787	euclid,webb,quasar,esa,black hole
2026-11-26	Hera's first close-ups reveal a stadium-sized crater on asteroid Dimorphos	ee524227	hera,dimorphos,dart,asteroid,esa
2026-11-26	A genome study of 1.2 million people maps 343 DNA regions behind chronic pain	976d8842	genome,chronic pain,nature,dna
2026-11-27	Singapore disputes US findings as Washington proposes a 20% tariff on its exports	a40b2c41	singapore,united states,tariffs,ustr,trade
2026-11-27	Singapore man jailed for making his young son ride an HDB lift naked as punishment	5a3f626e	singapore,hdb,child abuse,jailed
2026-11-27	COP31 climate summit collapses without a deal, the first failure since 2009	3dc8149f	cop31,climate,fossil fuels,eu,antalya
2026-11-27	Israeli strikes kill a senior Gaza education official and seven others despite the ceasefire	50c08a47	gaza,israel,ceasefire,strike
2026-11-27	AI data centres are getting harder to build as Nvidia holds back financing	48cbfa78	nvidia,data centres,neoclouds,ai
2026-11-27	Cybersecurity startup Corma reaches a $1 billion valuation within months	3ea5211b	corma,nea,cybersecurity,funding
2026-11-27	Bret Taylor's AI-agent startup Sierra is in talks to raise at a $30 billion valuation	29a44e39	sierra,bret taylor,ai agents,valuation
2026-11-27	India win the toss and bowl first in the series-deciding second Test at Christchurch	22aa54e4	india,new zealand,christchurch,test,gill
2026-11-27	Italy reach the Davis Cup semi-finals, edging debutants South Korea in Bologna	747d3098	italy,south korea,davis cup,bologna,tennis
2026-11-27	Great Britain beat Germany to reach the Davis Cup semi-finals in Bologna	13a0106d	great britain,germany,davis cup,tennis
2026-11-27	Formula 1 reaches Lusail for the penultimate round, the Qatar Grand Prix	e9e9f599	formula 1,qatar grand prix,lusail
2026-11-27	Mathematicians scrutinise rival AI and human claims of a Riemann hypothesis proof	ff8621e2	riemann hypothesis,mathematics,lean,alpoge,masullo
2026-11-27	Blood 'fossil record' traces leukaemia back decades before diagnosis	47c14ae6	leukaemia,nature,cambridge,ucl,mutations
2026-11-28	NEA raises cremation and niche fees from January 2027 in first revision since 1997	aa4d6e87	nea,singapore,cremation fees,2027
2026-11-28	Singapore's resident labour force participation rate dips to 67.8% in 2026	b2aacfc0	singapore,mom,labour force,participation rate
2026-11-28	Singapore raises its 2026 growth forecast to around 6% after a 6.1% third quarter	a84ce3df	singapore,mti,gdp forecast,growth
2026-11-28	Chief Justice Menon sets out a 'communitarian' rule of law at a Singapore conference	e67234df	singapore,sundaresh menon,shanmugam,rule of law conference
2026-11-28	Supreme Court quashes Anand Mohan's remission, says victims must be heard before release	1a93a823	supreme court,anand mohan,bihar,remission
2026-11-28	India calls a special Parliament sitting from November 30 amid delimitation speculation	37d59e5c	india,parliament,kiren rijiju,delimitation bill
2026-11-28	Tripura records about 80% turnout in urban local body polls amid opposition complaints	3ee4e046	tripura,civic polls,bjp,turnout
2026-11-28	India's July-September GDP data is due November 30, with growth seen around 7.6%	36baf819	india,gdp,q2 fy27,rbi
2026-11-28	Huntingdon train attacker Anthony Williams convicted of 14 attempted murders	8e7f9ebb	anthony williams,huntingdon,train attack,attempted murder
2026-11-28	MPs urge the NHS to set a bed-occupancy target and end 'corridor care' for children	7ec7e8d0	nhs,uk parliament,corridor care,winter
2026-11-28	UK tribunal rejects the government's bid to keep its Apple encryption order secret	38733da1	apple,uk government,investigatory powers tribunal,encryption
2026-11-28	UK government opens an investigation into Birmingham's supported housing sector	106bf0e4	birmingham,supported housing,investigation,benefits
2026-11-28	EU summit collapses without a budget deal or a EUR45bn Ukraine loan	ba5abe8b	european union,eu budget,ukraine loan,costa
2026-11-28	Two Italian defence technicians killed in a drone strike on a Kuwait air-defence site	9123351b	kuwait,italy,drone strike,iran
2026-11-28	Colombian forces end a supermarket hostage siege in Cartagena	8efc6230	colombia,cartagena,hostage siege,farc
2026-11-28	Germany arrests two Iraqis over an alleged Iran-linked plot to bomb synagogues	0a1159a1	germany,iraqis,synagogue plot,iran
2026-11-28	Nvidia pauses server shipments to Southeast Asia amid a US export crackdown	07422265	nvidia,southeast asia,export controls,chips
2026-11-28	Restricted Nvidia Blackwell AI racks surface at a Shanghai data centre	163c4bd8	nvidia,blackwell,shanghai,megaspeed
2026-11-28	US export rule requiring licences for Chinese firms' remote chip access takes effect	5a05eee2	commerce department,ai chips,export rule,china
2026-11-28	OpenAI raises about $11 billion more at a $1.25 trillion valuation	4172355f	openai,funding,valuation,1.25 trillion
2026-11-28	Wall Street rallies on Black Friday as the Nasdaq caps its best week in months	96a82e8f	wall street,sp 500,nasdaq,rally
2026-11-28	US Thanksgiving online sales hit a record $7.1 billion	073dccb3	thanksgiving,online sales,adobe,retail
2026-11-28	Nvidia's board reinstates Jensen Huang as CEO, powering a chip-stock rebound	cce0e107	nvidia,jensen huang,ceo,reinstated
2026-11-28	🏎️ Antonelli heads Friday practice as the Qatar Grand Prix weekend begins	0fd213f0	formula 1,qatar grand prix,antonelli,lusail
2026-11-28	🏎️ Antonelli reaches Qatar as F1's youngest champion with Mercedes eyeing the constructors' title	390e9fc1	formula 1,antonelli,mercedes,constructors
2026-11-28	🏏 India reduce New Zealand to 246 for 5 on day one of the second Test in Christchurch	74914203	india,new zealand,christchurch,test
2026-11-28	🎾 Great Britain face Spain and Italy meet Czechia in the Davis Cup semi-finals	5f8bd39c	davis cup,great britain,spain,italy
2026-11-28	Voyager 1 becomes the first spacecraft to reach one light-day from Earth	68635f82	voyager 1,nasa,interstellar,light-day
2026-11-28	Europe's BepiColombo settles into orbit around Mercury despite a thruster glitch	79ebf500	bepicolombo,mercury,esa,jaxa
2026-11-28	Tau-targeting Alzheimer's therapy reports slower decline in a phase 2 trial	4e17e904	alzheimer,diranersen,tau,clinical trial
2026-11-28	A dark-matter telescope turns up an unexpected find: Euclid's first comet	dc20abb1	euclid,comet,esa,dark matter
2026-11-29	Singapore reaches out to firms hit by Nvidia chip-shipment halt as Megaspeed probe widens	4bd6d609	singapore,nvidia,megaspeed,chip exports,gan kim yong
2026-11-29	Update: Singapore rejects US tariff findings and defends CPF as USTR proposes up to 20% levy	3f2f011e	singapore,united states,ustr,tariffs,cpf
2026-11-29	Owner-occupied HDB flats to get a one-off 15% property tax rebate in 2027	b66c3346	singapore,iras,property tax,hdb,rebate
2026-11-29	Singapore lifts its import ban on poultry and eggs from China's Hainan province	b8c3a5a9	singapore,hainan,poultry,eggs,import ban
2026-11-29	Update: Cabinet clears revised bills to expand Parliament ahead of Nov 30 special session	9b533a4d	india,parliament,delimitation,constitution amendment,lok sabha
2026-11-29	US proposes a 17% tariff on Indian goods with a trade deal, up to 25% without	94a03153	india,united states,tariffs,piyush goyal,trade deal
2026-11-29	Finance ministry flags robust growth but warns on inflation and Middle East risks	2ebf1afa	india,finance ministry,gdp,economy,review
2026-11-29	Modi criticises India Inc for weak investment despite tax cuts	852c9d4b	india,narendra modi,private investment,business,tax
2026-11-29	Poundland collapses into administration, putting about 12,000 jobs at risk	7b38ca4a	uk,poundland,administration,gordon brothers,jobs
2026-11-29	UK household energy bills jump 26% as the war deepens the cost-of-living squeeze	b67260cc	uk,energy bills,inflation,cost of living
2026-11-29	Young Britons not in work or education fall to 959,000	6682b2e3	uk,youth unemployment,neet,labour market
2026-11-29	UK explores a free trade deal with Thailand under PM Burnham	e7ebb482	uk,thailand,free trade,burnham,trade
2026-11-29	Two MSF staff killed in an Israeli strike on a marked Gaza City clinic	89a21ade	gaza,israel,msf,strike,ceasefire
2026-11-29	Putin commissions the nuclear submarine Perm, which Russia calls its first to carry Zircon missiles	6b9f9d4c	russia,putin,submarine perm,zircon,navy
2026-11-29	DR Congo's Ebola outbreak passes 12,000 cases as fighting forces responders to evacuate	41902d3e	dr congo,ebola,bundibugyo,who,ituri
2026-11-29	International tribunal rejects Argentina's bid to halt UK oil drilling near the Falklands	6c655b60	falklands,argentina,united kingdom,itlos,sea lion
2026-11-29	Oil traffic through the Strait of Hormuz falls about 40% as Iran attacks tankers	858c6743	iran,strait of hormuz,oil,us blockade,tankers
2026-11-29	OpenAI countersues Apple, accusing it of unlawfully pressuring suppliers	c8f28a00	openai,apple,lawsuit,suppliers,hardware
2026-11-29	Musk says Google wants to rent more computing capacity from SpaceX	35d69de9	elon musk,google,spacex,compute,gpus
2026-11-29	Amazon to buy Decart's AI chip-optimisation technology for about $7.5bn	4d11d464	amazon,decart,trainium,acquisition,ai chips
2026-11-29	Amazon and Meta in talks to end Amazon's block on Meta's Muse shopping agent	1538a810	amazon,meta,muse,ai agents,retail
2026-11-29	Brent crude posts its first weekly gain of November on Hormuz supply fears	cb21e98d	brent crude,oil,hormuz,markets,supply
2026-11-29	China stocks post their best day since 2024 as industrial profits jump 20.1%	cb97980f	china,csi 300,industrial profits,stocks,semiconductors
2026-11-29	Tokyo inflation accelerates, cementing bets on a December Bank of Japan hike	d79850ce	japan,tokyo inflation,bank of japan,rate hike
2026-11-29	Rupee hits an eight-month high as record foreign inflows set India apart from the AI selloff	1534a10a	india,rupee,foreign inflows,nifty 50,markets
2026-11-29	Bitcoin slips back below $60,000 even as Wall Street rallies	f2577f95	bitcoin,crypto,etfs,markets,selloff
2026-11-29	🏎️ Russell takes Qatar GP pole as Mercedes lock out the front row at Lusail	134e6f4e	formula 1,qatar grand prix,russell,antonelli,qualifying
2026-11-29	🎾 Spain beat Great Britain 2-0 to reach the Davis Cup final	55f93d6e	davis cup,spain,great britain,alcaraz,bologna
2026-11-29	🎾 Italy edge Czechia 2-1 to reach a fourth straight Davis Cup final	a224a94d	davis cup,italy,czechia,musetti,bologna
2026-11-29	🏏 India collapse to 116-6 after New Zealand make 356 on day two in Christchurch	ea01c302	india,new zealand,christchurch,akash deep,test
2026-11-29	Tobacco relative engineered to make the cancer drug paclitaxel	ec037d2c	paclitaxel,taxol,copenhagen,biosynthesis,chemotherapy
2026-11-29	A synthetic 'molecular glue' stabilises chromosomes in the eggs of ageing mice	419df3e0	cohesin,talhesin,eggs,fertility,max planck
2026-11-29	Slime moulds build transport networks that rival human engineers'	7731beb4	slime mould,physarum,networks,optimisation,tokyo
2026-12-01	Update: PM Wong calls US tariff findings 'misguided and wrong' as Singapore vows to contest	50dcdcd7	singapore,united states,ustr,tariffs,lawrence wong
2026-12-01	Wong pledges to stop firms 'exploiting' Singapore to re-route US AI chips	86233155	singapore,megaspeed,nvidia,chip exports,entity list
2026-12-01	Johor-Singapore Special Economic Zone blueprint to launch in December	bcc0d6e9	singapore,malaysia,johor,special economic zone,anwar ibrahim
2026-12-01	Singapore and Australia widen supply pact to cover food and semiconductors	4d0e4a18	singapore,australia,mou,supply chain,semiconductors
2026-12-01	India's economy grows 7.9% in July-September, beating forecasts	695a62fe	india,gdp,q2 fy27,mospi,growth
2026-12-01	Update: Modi government introduces Parliament-expansion bills as vote nears	567ca2ad	india,parliament,delimitation,constitution amendment,women quota
2026-12-01	Indian stocks cap best month since 1999 as rate-hike bets build	25f202f1	india,nifty 50,rupee,foreign inflows,rbi
2026-12-01	Trump praises Modi on India's economy as the two push for a trade deal	3d9ec522	india,united states,donald trump,narendra modi,trade deal
2026-12-01	Burnham confirms AI-assisted cyberattack hit UK systems, pushes global AI guardrails	e40edfc8	united kingdom,andy burnham,ai regulation,cyberattack,g20
2026-12-01	Burnham's openness to a new EU referendum catches his cabinet off guard	f0a485cc	united kingdom,andy burnham,eu referendum,brexit,cabinet
2026-12-01	Housebuilder Vistry crashes nearly 70% in its biggest one-day fall	1a8f4720	united kingdom,vistry,ftse 100,housebuilder,markets
2026-12-01	London Stock Exchange chief urges government to act to bolster UK stocks	5b48109c	united kingdom,london stock exchange,equities,listings,markets
2026-12-01	Zelensky offers a ceasefire along the current front line; Russia refuses to pause	4ac2536e	ukraine,russia,zelensky,ceasefire,peace talks
2026-12-01	Spain's conservatives win election but need the far-right Vox to govern	6d70c1b6	spain,election,peoples party,vox,sanchez
2026-12-01	Israel approves an initial deployment of an international stabilisation force for Gaza	5cb1c707	gaza,israel,stabilisation force,board of peace,hamas
2026-12-01	Update: DR Congo's Ebola deaths pass 6,000 in the country's worst outbreak	a1d36463	dr congo,ebola,who,africa cdc,outbreak
2026-12-01	Anthropic delays its next AI model as Amodei calls for laws to slow the frontier	47722f3a	anthropic,dario amodei,ai model,regulation,shares
2026-12-01	Nvidia tightens chip-tracking rules as Jensen Huang heads to Congress	543ca702	nvidia,jensen huang,export controls,congress,china
2026-12-01	Amazon launches AI-native Docs, Sheets and Slides to challenge Microsoft and Google	8c60bb1d	amazon,aws quick,microsoft,google,productivity
2026-12-01	Apple is building an AI agent that can operate a Mac, report says	8a4d3bed	apple,ai agent,mac,bloomberg,agentic ai
2026-12-01	OPEC+ delays 2027 output decisions and keeps quotas flat for early next year	5e44de68	opec,oil,output quotas,2027,iraq
2026-12-01	Wall Street ends a bruising November in correction territory despite a late rebound	0e938fd6	wall street,s&p 500,nasdaq,dow,correction
2026-12-01	Asian markets rally as South Korea's Kospi jumps 6.2%	df30f4db	south korea,kospi,nikkei,asx,stabilisation fund
2026-12-01	ECB's Lagarde holds to a 'measured' policy as inflation risks persist	9e42570f	ecb,christine lagarde,inflation,rates,eurozone
2026-12-01	🏎️ Antonelli wins the Qatar Grand Prix as debris wrecks Russell's race	400e5a39	formula 1,qatar grand prix,antonelli,russell,mercedes
2026-12-01	🏎️ Abu Dhabi finale set to close the 2026 season this weekend	40cb8c85	formula 1,abu dhabi grand prix,yas marina,red bull,mclaren
2026-12-01	🎾 Italy beat Spain to win a fourth straight Davis Cup	437a2d1f	davis cup,italy,spain,musetti,bologna
2026-12-01	🎾 Alcaraz's wait for a Davis Cup title goes on after final defeat	ec738819	davis cup,alcaraz,spain,italy,final
2026-12-01	Global temperatures briefly hit a record above 2.3C over pre-industrial levels	fe30de1a	climate,copernicus,temperature record,warming,pre-industrial
2026-12-01	Astronomers watch a dying star swallow its companion in real time	fcf30630	astronomy,common envelope,andromeda,binary star,nature
2026-12-01	Hubble finds dwarf galaxies are losing most of their oxygen	54f57394	hubble,dwarf galaxies,oxygen,supernovae,nasa
2026-12-01	Experts affirm an AI-generated proof in quantum physics, stirring debate	5f37f66b	openai,yang-mills,ai proof,physics,verification
2026-12-02	HDB reserves converted flats of 114 sq m or more for households of five	f9cac9a6	singapore,hdb,conversion scheme,jumbo flats
2026-12-02	Update: US praises Singapore's cooperation on new AI-chip export curbs	80485a86	singapore,united states,jacob helberg,ai chips,export controls
2026-12-02	Straits Times editor Jaime Ho to step down in March after four years	8c5a6745	singapore,straits times,jaime ho,sph media
2026-12-02	Man jailed 22 months over 2022 Bedok flat fire that killed four	2c56f5ee	singapore,bedok fire,ithnin hurdi,sentencing
2026-12-02	Teen store worker redeemed 23 million Changi Rewards points for 50 iPhones	196a2ae6	singapore,changi rewards,jewel changi,fraud,iphones
2026-12-02	Update: Lok Sabha passes bills to expand Parliament to 850 seats, 363-166	c5a776bf	india,lok sabha,delimitation,constitution amendment,women reservation
2026-12-02	UK house prices fall for a third straight month as the market stalls	af408c32	united kingdom,house prices,nationwide,housing market
2026-12-02	Almost 100 Labour MPs oppose Rosebank oilfield in challenge to Burnham	cb209d49	united kingdom,andy burnham,rosebank,labour,north sea oil
2026-12-02	FTSE 100 holds near a two-week high as London shrugs off Wall Street's slide	0e04fc1f	united kingdom,ftse 100,london stocks,markets
2026-12-02	Update: Oil jumps about 5% after Iran says three more tankers hit mines near Hormuz	3ea5eae0	iran,strait of hormuz,oil,tankers,araghchi
2026-12-02	Russian daytime attacks kill civilians in Kyiv region as peace talks continue	2e77d4cb	russia,ukraine,kyiv,strikes,zaporizhia
2026-12-02	Update: mRNA Ebola vaccine trials begin in Uganda and DR Congo	e7b70b55	dr congo,uganda,ebola,mrna vaccine,outbreak
2026-12-02	Meta's $299 Muse Charm AI wearable goes on sale as a phone alternative	440bec2b	meta,muse charm,ai wearable
2026-12-02	Amazon releases Ergo, its first open-weight model, built for long agent tasks	6b787d93	amazon,ergo,open-weight model,reinvent,bedrock
2026-12-02	Nvidia and SpaceX unveil 'Kyber Galaxy' servers to run AI chips in orbit	e0772efc	nvidia,spacex,kyber galaxy,vera rubin,space
2026-12-02	OpenAI's 2026 cash burn on track to reach about $45 billion, report says	7e2d52e0	openai,cash burn,the information,anthropic
2026-12-02	India's government leads $27M seed round for sovereign-AI startup Soket	86835e68	india,soket ai,sovereign model,seed round
2026-12-02	US 10-year Treasury yield tops 5% on bets for a December Fed hike	a89dd56b	united states,treasury yield,federal reserve,rate hike
2026-12-02	Chip stocks add over $500 billion as Wall Street rebounds from a brutal November	4ce0bbc5	wall street,s&p 500,nasdaq,nvidia,chip stocks
2026-12-02	Trump floats a US government equity stake in Nvidia, report says	944bfa85	united states,donald trump,nvidia,equity stake
2026-12-02	🏎️ Russell leads a three-way British fight for third into the Abu Dhabi finale	31766067	formula 1,abu dhabi grand prix,george russell,hamilton,norris
2026-12-02	🏎️ Red Bull and McLaren arrive level on points in the fight for third	ce813909	formula 1,abu dhabi grand prix,red bull,mclaren,constructors
2026-12-02	🏏 Rain-hit draw leaves the India–New Zealand Test series level at 0-0	2c3c0440	india,new zealand,christchurch,test,draw
2026-12-02	🎾 Jannik Sinner has knee surgery and will miss the 2027 Australian Open	72c829a5	tennis,jannik sinner,knee surgery,australian open
2026-12-02	🏎️ Bearman re-signs with Haas to complete the 2027 F1 grid	dc46a20f	formula 1,oliver bearman,haas,2027 grid
2026-12-02	NASA locks in the design of its first nuclear-reactor Mars spacecraft	9c84547c	nasa,sr-1 freedom,mars,nuclear reactor,spacecraft
2026-12-03	Singapore Airlines to inject up to US$936 million into Air India to hold its 25.1% stake	71a6b9a5	singapore airlines,air india,tata sons,25.1% stake,sgx
2026-12-03	UAE quits the four-nation Quad on Sudan as the US presses for a 60- to 90-day truce	dc6ed37f	uae,sudan,quad,rapid support forces,marco rubio
2026-12-03	Trump administration clears Syria to receive US military assistance	6bed7b91	united states,syria,donald trump,military assistance,congress
2026-12-03	Nvidia's Jensen Huang defends its China chip strategy and denies breaking security law	224074ca	nvidia,jensen huang,china,congress,export controls
2026-12-03	Update: Oil extends its rally for a second day as Hormuz attacks lift Brent above $96	2daf159a	brent crude,wti,strait of hormuz,iran,federal reserve
2026-12-03	Nvidia shares slide as Huang tells Congress some chips reached China	20c4afd6	nvidia,jensen huang,china,nasdaq,congress
2026-12-03	🏎️ Stroll a fitness doubt for the Abu Dhabi finale as champions Antonelli and Mercedes close out 2026	7bf9d7b9	formula 1,abu dhabi grand prix,lance stroll,kimi antonelli,mercedes
2026-12-03	🏎️ Season-ending Abu Dhabi Grand Prix runs this weekend, with Verstappen favourite for the final win	ffc642e1	formula 1,abu dhabi grand prix,max verstappen,yas marina,season finale
2026-12-03	NASA releases BridgeRNA, an open-source AI model trained on spaceflight biology data	1625d8b0	nasa,bridgerna,open-source model,biology,cancer
2026-12-03	NASA's Europa Clipper swings past Earth for a gravity assist on its way to Jupiter	70ed4b65	nasa,europa clipper,earth flyby,jupiter,europa
2026-12-04	Singaporeans can now claim MediSave for medical scans in Johor Bahru	ec13550e	singapore,medisave,ong ye kung,johor bahru
2026-12-04	Seatrium to cut about 220 Singapore jobs in first restructuring since 2023 merger	d173a9b1	singapore,seatrium,layoffs,restructuring
2026-12-04	Update: Rajya Sabha clears Modi's plan to expand Parliament to 850 seats	837b7c4e	india,rajya sabha,delimitation,constitution amendment,women reservation
2026-12-04	RBI seen raising rates on Friday as inflation hits a two-year high	e28eeb16	india,reserve bank of india,repo rate,inflation,nomura
2026-12-04	Rupee caps its best month in eight years	9e9da037	india,rupee,currency,foreign inflows
2026-12-04	Indian stocks outperform Asian peers by the most since 1999	a0e83af3	india,nifty 50,stocks,asia
2026-12-04	Burnham says Europe's rightward shift complicates his EU-reset plan	21c6b3d0	united kingdom,andy burnham,european union,brexit
2026-12-04	Bank of England keeps a December rate rise on the table	5fe6be28	united kingdom,bank of england,interest rates,inflation
2026-12-04	UN warns famine signs are 'flashing red' in Sudan, Somalia and South Sudan	36657861	united nations,sudan,somalia,south sudan,famine
2026-12-04	Update: Russian strikes kill at least 24 in Ukraine as drone war escalates	97568a49	russia,ukraine,kyiv,drones,strikes
2026-12-04	Iran threatens Gulf oil exports as Trump says he is not seeking a deal	086e6020	iran,strait of hormuz,oil,donald trump
2026-12-04	Four Syrian soldiers killed during a military exercise in Saudi Arabia	d7512699	syria,saudi arabia,military exercise
2026-12-04	OpenAI rolls out its 'Dots' agent to ChatGPT Plus	afc2205b	openai,chatgpt,dots agent
2026-12-04	Tesla revamps service centres for the Cybercab	deb0c596	tesla,cybercab,robotaxi
2026-12-04	Twitch CEO Dan Clancy to step down after nearly four years	79329c7e	twitch,dan clancy,amazon
2026-12-04	Apple names an AI-free camera app its iPhone App of the Year	a1fe1c3e	apple,app of the year,not boring
2026-12-04	Spotify Wrapped 2026 adds 'Audio Twins' and artist trading cards	ffa142e1	spotify,spotify wrapped,music
2026-12-04	Dow snaps a seven-day winning run as Nvidia weighs on the market	2afb35bf	wall street,s&p 500,nasdaq,dow,federal reserve
2026-12-04	Update: Huang grilled in public as Congress opens its Nvidia inquiry	afbbdb91	nvidia,jensen huang,congress,china
2026-12-04	Bitcoin plunges about 12% on fears AI could crack cryptography	c01b9c72	bitcoin,crypto,nsa,cryptography
2026-12-04	Citi sets a 2027 year-end S&P 500 target of 8,300	5ccfc88d	citigroup,s&p 500,forecast
2026-12-04	🏎️ Abu Dhabi finale begins with only minor places left to settle	396dce25	formula 1,abu dhabi grand prix,george russell,hamilton,norris
2026-12-04	🏎️ Verstappen confirms Abu Dhabi is Lambiase's last Red Bull race	14171516	formula 1,max verstappen,gianpiero lambiase,red bull,mclaren
2026-12-04	Gaia unveils a two-billion-star map of the Milky Way	6baa806c	esa,gaia,milky way,black holes,exoplanets
2026-12-04	BepiColombo settles into Mercury orbit ahead of orbiter split	06ed25a9	esa,bepicolombo,mercury,spacecraft
2026-12-04	Euclid breaks its own record for the most distant quasar	c7a04ba4	esa,euclid,quasar,cosmology
2026-12-04	Voyager 1 becomes the first spacecraft to reach one light-day from Earth	68635f82	nasa,voyager 1,interstellar,milestone
2026-12-05	Vivian Balakrishnan calls US tariffs on Singapore 'sloppy work'	0b24fe31	singapore,vivian balakrishnan,us tariffs,lawrence wong
2026-12-05	One worker killed, six injured in Jurong Island biomass silo explosion	31ecf57d	singapore,jurong island,silo explosion,manpower ministry
2026-12-05	Power bank sparks fire in Circle Line train, commuters evacuated at Caldecott	b2cc672e	singapore,circle line,power bank fire,caldecott
2026-12-05	Two teens investigated for displaying modified Singapore flag with communist symbol	999471cf	singapore,national flag,teens,police
2026-12-05	Mercedes crashes into Serangoon Road aquarium shop, repairs could hit S$50,000	85da57c1	singapore,serangoon road,car crash,aquarium shop
2026-12-05	RBI delivers surprise 50-basis-point hike, lifting the repo rate to 6%	ad3712db	india,reserve bank of india,repo rate,sanjay malhotra,inflation
2026-12-05	India's top court upholds Adani's Dharavi slum redevelopment contract	cb6c1fb7	india,supreme court,adani,dharavi,seclink
2026-12-05	Amit Shah's slur in Parliament debate triggers opposition uproar	3f9e7be7	india,amit shah,parliament,opposition
2026-12-05	Weakest monsoon in over a decade devastates Maharashtra farms, stoking food-price fears	d82cc643	india,monsoon,maharashtra,food prices,el nino
2026-12-05	Nomura says AI threat to India's IT industry is 'overblown'	121ca42e	india,nomura,it industry,nifty it,ai
2026-12-05	Update: Economists now forecast a Bank of England rate hike to 4.25% on 17 December	8b51437b	united kingdom,bank of england,interest rates,inflation
2026-12-05	UK shop-price inflation climbs to a 33-month high as food costs rise	5aa3490a	united kingdom,shop price inflation,british retail consortium,food prices
2026-12-05	Russia lost 68,000 soldiers in November to gain under 20 sq km, ISW says	0979744a	russia,ukraine,casualties,institute for the study of war
2026-12-05	Ukraine's Western allies vow a tougher clampdown on Russia's 'shadow fleet'	38763153	ukraine,russia,shadow fleet,france,united kingdom
2026-12-05	Israeli forces kill six near southern Syria buffer zone	db414646	israel,syria,buffer zone,strike
2026-12-05	Indonesian police say at least 62 killed in Papua unrest	deed1197	indonesia,papua,unrest,police
2026-12-05	Fire at Russian nuclear research centre in Sarov kills five	bd238cc1	russia,sarov,nuclear research centre,fire
2026-12-05	Cognition hits $78 billion valuation three months after a $48 billion round	89cb24bc	cognition,devin,ai coding,valuation
2026-12-05	Baseten raises $3 billion at a $30 billion valuation for AI inference	ae825291	baseten,ai inference,series g,altimeter
2026-12-05	Aikido becomes Europe's most valuable cybersecurity startup at $4 billion	38050229	aikido,cybersecurity,europe,valuation
2026-12-05	Ora emerges from stealth with $75 million to make the web ready for AI agents	22a2d736	ora,ai agents,sequoia,stealth
2026-12-05	US payrolls unexpectedly fall by 6,000 as unemployment dips to 4%	1b94db14	united states,nonfarm payrolls,unemployment,bureau of labor statistics
2026-12-05	S&P 500 slides 1.5% as OpenAI revenue fears rattle AI stocks	bf9de8ca	s&p 500,nasdaq,openai,nvidia,ai stocks
2026-12-05	Update: Bitcoin drops below US$50,000 to a two-year low on encryption fears	b8a9ffe7	bitcoin,crypto,quantum,encryption
2026-12-05	Gold holds near record highs around US$3,700 as haven demand builds	8896b721	gold,haven demand,federal reserve,markets
2026-12-05	Norris edges Verstappen in Abu Dhabi second practice as finale nears	d7c30a88	formula 1,abu dhabi grand prix,lando norris,max verstappen,practice
2026-12-05	Hamilton endures a difficult Friday as Ferrari wrestle with a power deficit	7fffa862	formula 1,lewis hamilton,ferrari,power deficit,abu dhabi
2026-12-05	Antonelli plays down Mercedes' advantage before the season finale	19da55a3	formula 1,kimi antonelli,mercedes,abu dhabi,finale
2026-12-05	Antonelli picks up the bill as F1 drivers mark the end of 2026	5a197317	formula 1,kimi antonelli,drivers dinner,max verstappen
2026-12-05	Asteroid Bennu samples yield first evidence of abiotic phosphorylation	9a971e80	bennu,osiris-rex,phosphorylation,origins of life,nasa
2026-12-05	Hera reveals a stadium-sized crater on the asteroid Dimorphos	3c58db08	esa,hera,dimorphos,dart,asteroid
2026-12-05	Gut bacteria pick up mutations to adapt to our ageing bodies, study finds	5327478a	gut microbiome,ageing,mutations,oxidative stress
2026-12-05	First drug designed for menstrual migraine shows promise in a phase 3 trial	a3ad63f8	ubrogepant,menstrual migraine,abbvie,phase 3 trial
2026-12-06	MAS puts financial sector on heightened alert after breaches at two investment firms	8a82a055	MAS,UOB Kay Hian,Azalea,data breach
2026-12-06	Singapore and Malaysia agree to re-record their Johor Strait sea boundary on the GPS datum	a0b1d7f3	Singapore,Malaysia,Leaders Retreat,maritime boundary
2026-12-06	Jetstar to end all Singapore flights in 2027 after 17 years	35bbff19	Jetstar,Singapore,Qantas
2026-12-06	Man jailed six months for helping lawyer Lim Tean flee to Johor Bahru	94a2b52b	Lim Tean,Sulaiman Muhammad Firdaus,Johor Bahru
2026-12-06	RBI proposes letting banks issue general-purpose bonds to ease a funding squeeze	06f87cd4	RBI,banks,bonds
2026-12-06	RBI eases foreign-investment rules for India's corporate-bond market	4a9014ba	RBI,corporate bonds,foreign investment
2026-12-06	Kim Jong Un makes first state visit to China, pledging closer ties with Xi	a51fbad5	Kim Jong Un,Xi Jinping,China,North Korea
2026-12-06	Gaza stabilisation force could receive up to 500 troops within 60 days, commander says	e4a9198c	Gaza,International Stabilisation Force,Jeffers,Rafah
2026-12-06	Russian strike on a Kyiv shopping mall kills at least four	94365ed8	Russia,Kyiv,shopping mall,Klitschko
2026-12-06	UN report says Israel may have committed crimes against humanity in Lebanon	39983f8a	UN,Israel,Lebanon,Hezbollah
2026-12-06	Trump joins groundbreaking for TSMC's fifth Arizona chip plant	f67b7d52	TSMC,Trump,Arizona,chips
2026-12-06	Jeff Dean's AI-for-science startup Discovery Loop raises $1.2 billion seed round	b711a57a	Jeff Dean,Discovery Loop,Radical Ventures,Khosla Ventures
2026-12-06	Nvidia delays its quarterly 10-Q filing amid a reported SEC inquiry	4ed30b48	Nvidia,10-Q,SEC,Colette Kress
2026-12-06	Oil eases as a looming 2027 supply glut outweighs Gulf tensions	14a659a1	oil,Brent crude,supply glut
2026-12-06	F1 Hadjar takes shock maiden pole for Abu Dhabi finale, out-qualifying Verstappen	f9c092af	Isack Hadjar,Verstappen,Antonelli,Abu Dhabi GP
2026-12-06	F1 Antonelli already crowned 2026 champion as Mercedes seal the constructors' title	9a613467	Antonelli,Mercedes,championship
2026-12-06	F1 Red Bull and McLaren head into the finale fighting for third in the constructors'	10acbbe7	Red Bull,McLaren,constructors
2026-12-06	F1 Norris starts seventh as McLaren struggle for pace in qualifying	7f8f11a2	Norris,McLaren,Leclerc
2026-12-06	Tardigrades survive drying out by turning their cells into a glass-like solid	7abd2a1b	tardigrade,desiccation,Nature
2026-12-06	Astronomers explain an extreme double neutron star without exotic physics	83197ff1	neutron star,pulsar,eccentricity
2026-12-06	Physicists observe an 'inverted' rarefaction shock wave for the first time	3f8c6762	rarefaction shock,Delft,siloxane
2026-12-06	A 'super' El Nino is linked to mass animal die-offs across the Pacific	f3f18d7b	El Nino,die-off,Pacific
2026-12-07	Update: Workers' Party rejects 'unjustified' US tariffs, says Singapore should not change policies to win relief	5f9e5b60	singapore,workers party,us tariffs,lawrence wong
2026-12-07	Singapore says it will help the US vet local firms that use advanced chips	b91c064f	singapore,lawrence wong,export controls,advanced chips
2026-12-07	Singapore PM Lawrence Wong targeted by hundreds of Chinese-language fake AI videos	0d1d1ce0	singapore,lawrence wong,fake ai videos,disinformation
2026-12-07	Driver who left a Yishun boy permanently disabled jailed 12 months	ffb71be1	singapore,yishun,driver jailed,court
2026-12-07	Singaporean couple jailed for setting fire to a family home after a dispute	fe139c18	singapore,hougang,arson,court
2026-12-07	Update: India's Parliament clears Modi bill to expand the Lok Sabha to 850 seats	cbe0865d	india,lok sabha,delimitation,modi,parliament
2026-12-07	Foreign investors poured a record US$17 billion into Indian stocks in November	2ddfa7f8	india,foreign investors,stocks,markets
2026-12-07	Modi economic adviser warns 'silent killer' inflation could sap growth	de17ae28	india,shamika ravi,inflation,rbi
2026-12-07	Indian rupee caps its best month against the dollar in eight years	e174a47c	india,rupee,dollar,rbi
2026-12-07	UK coverage is unavailable in today's edition	b61e7b4f	uk,sources unavailable
2026-12-07	Russian missile and drone barrage kills at least 12 across Ukraine	1899328f	russia,ukraine,kyiv,missile strike
2026-12-07	Israeli strike in Gaza City kills Hamas armed-wing chief Nafez Sabih	482c6f16	israel,gaza,hamas,nafez sabih,katz
2026-12-07	Pro-Maduro crowd attacks Venezuelan opposition convoy during a pilgrimage	7d23586c	venezuela,maduro,machado,gonzalez
2026-12-07	Hezbollah protests shake Beirut as Lebanon's president urges calm	8728c8ed	lebanon,hezbollah,beirut,aoun,salam
2026-12-07	Vibe-coding startup Anything shuts down a year after a $100 million valuation	2e2d008a	anything,vibe coding,ai app builder,shutdown
2026-12-07	Amazon unveils Ergo, its first open-weight AI model, at re:Invent	68384e8f	amazon,ergo,open-weight model,trainium3,re:invent
2026-12-07	Microsoft's buyout offer to 60,000 workers nears its deadline	837e5f70	microsoft,buyout,layoffs,ai
2026-12-07	Automattic buys AI design tool Miles for WordPress amid a reorganization	d032d94a	automattic,wordpress,miles,acquisition
2026-12-07	AWS to let enterprises run Anthropic's Claude on-premises for the first time	2bc4f4ad	aws,anthropic,claude,on-premises
2026-12-07	US Federal Reserve expected to raise rates to 4%-4.25% at this week's meeting	1f03c1fc	federal reserve,interest rates,waller,inflation
2026-12-07	Safran agrees to buy night-vision maker Theon for 3.7 billion euros	d52343b9	safran,theon,acquisition,defence
2026-12-07	Dangote refinery lists in Africa's biggest IPO, handing its founder a $1.24 billion payout	6a451d24	dangote,refinery,ipo,nigeria
2026-12-07	Bank of Canada set to resume rate hikes in a year-end central-bank round	a2a79be1	bank of canada,interest rates,central banks,inflation
2026-12-07	Verstappen wins the Abu Dhabi season finale, passing Piastri late	6b4ccc0c	formula 1,verstappen,piastri,abu dhabi grand prix
2026-12-07	Norris penalised to fifth, costing McLaren third in the constructors'	4d71f6dd	formula 1,norris,mclaren,red bull,constructors
2026-12-07	Hadjar starts on pole but fades to eighth at Yas Marina	143f3918	formula 1,hadjar,ferrari,yas marina
2026-12-07	Verstappen's emotional finale win comes amid a family loss and an engineer's farewell	e4e4fed8	formula 1,verstappen,lambiase,abu dhabi
2026-12-07	Gaia's final data release maps two billion stars and a new family of black holes	ff8527d5	gaia,esa,black holes,star map
2026-12-07	OpenAI says an AI model has disproved a form of the Poincare conjecture	f100a659	openai,poincare conjecture,ai,mathematics
2026-12-07	Study explains how eggshells resist damage yet stay weak enough to hatch	509a413b	eggshell,biomechanics,nature,emu
2026-12-07	Exercise-made 'vesicles' restore memory in Alzheimer's mice, study finds	479533bc	exercise,extracellular vesicles,irisin,alzheimers,mice
2026-12-08	One worker killed, six injured in explosion at a Jurong Island biomass silo	532604f7	singapore,jurong island,explosion,biomass
2026-12-08	Self-driving vehicles not at fault in two of seven incidents since July: LTA	c388b013	singapore,lta,autonomous vehicles
2026-12-08	MediSave to cover scans in Johor Bahru under an expanded overseas scheme	42b5bef5	singapore,medisave,ong ye kung,johor bahru
2026-12-08	About 35,000 travellers fined S$8.3 million for undeclared purchases at checkpoints	9da99f73	singapore,customs,undeclared purchases
2026-12-08	Soh Rui Yong wins a seventh straight national marathon title	8601316e	singapore,soh rui yong,marathon
2026-12-08	Delhi's toxic air tied to a rise in stillbirths and premature births, doctors say	1c6c6d49	india,delhi,air pollution,health
2026-12-08	Minister and Modi aide uses Islamophobic slur in Parliament, drawing opposition fury	2ce516f2	india,parliament,modi,islamophobic slur
2026-12-08	US offers India a 17% tariff if a trade deal is reached, down from 25%	f4a004b3	india,us tariffs,trade deal,g20
2026-12-08	India's central bank raises rates 50 basis points to 6%, double most forecasts	a6f2f88c	india,rbi,interest rates,malhotra
2026-12-08	Burnham pledges a 'significant' long-range cruise-missile package for Ukraine	8290c999	uk,burnham,ukraine,cruise missiles
2026-12-08	UK delays a decision on the Rosebank oil field to 2027, splitting Labour MPs	2752c51a	uk,rosebank,oil field,labour
2026-12-08	Burnham's 10-year 'Plan for Britain' hits drafting snags before a 17 December speech	f81c9cde	uk,burnham,ten year plan
2026-12-08	UK to launch a 350 million pound fund to support its chemicals industry	56a66687	uk,chemicals,reynolds,industry fund
2026-12-08	Romania rejects Russian demands for NATO to pull forces from Eastern Europe	b6453fd5	romania,nato,russia,rutte
2026-12-08	Update: Lebanon's pro-Hezbollah protests enter a seventh day as injuries pass 115	247c06dd	lebanon,hezbollah,beirut,salam
2026-12-08	US soldier's insider-trading trial over betting on Maduro's ouster opens in New York	24bf5f60	venezuela,maduro,van dyke,polymarket
2026-12-08	Nigeria declared Ebola-free after 42 days with no new infection	ecd25f98	nigeria,ebola,pate,who
2026-12-08	OpenAI and Anthropic set a mid-2027 deadline to move to post-quantum cryptography	c2a27270	openai,anthropic,post-quantum,cryptography
2026-12-08	AI video startup Higgsfield nears a $15 billion valuation	d9d297a9	higgsfield,ai video,funding
2026-12-08	AI coding startup Cognition raises over $3 billion at a $78 billion valuation	6355b0fc	cognition,ai coding,funding
2026-12-08	Pangram's CEO says its AI-text detector is not 'infallible' after a $50 million round	e3629a46	pangram,ai detector,andreessen horowitz
2026-12-08	Meta nears a deal to lease AI chips from a Google-Blackstone venture	f7ac88f7	meta,google,blackstone,ai chips
2026-12-08	US stocks drop as the AI trade wobbles; S&P 500 falls 1% to 7,222	85f6c8ff	sp500,nasdaq,stocks,ai trade
2026-12-08	Bitcoin posts its biggest three-day slide since 2013 on quantum-security fears	ad2844b3	bitcoin,crypto,quantum,selloff
2026-12-08	Tesla and SpaceX call off merger talks over valuation	d75f17ff	tesla,spacex,merger,musk
2026-12-08	Blue Origin valued at about $140 billion after its first outside funding round	8b5bd094	blue origin,bezos,funding,space
2026-12-08	OpenAI revenue miss hits AI chip stocks as Broadcom and AMD slide	94fa4127	openai,broadcom,amd,chip stocks
2026-12-08	F1's post-season test opens at Yas Marina as young drivers take over	9840d7f1	formula 1,post-season test,yas marina,slater
2026-12-08	Verstappen skips the Abu Dhabi post-season test	537892fc	formula 1,verstappen,abu dhabi test
2026-12-08	Verstappen to race the 2027 Daytona 24 Hours with Mercedes	7453db20	formula 1,verstappen,daytona,mercedes
2026-12-08	Antonelli to collect his title trophy at the FIA gala in Shanghai	ef0b3088	formula 1,antonelli,fia gala,shanghai
2026-12-08	Physicists report the rare 'glueball', a particle made of pure force, after a 20-year hunt	d5570250	glueball,besiii,particle physics
2026-12-08	Asteroid Bennu yields first evidence of life's phosphate bonds forming without life	899fcb5f	bennu,phosphoesters,osiris-rex,astrobiology
2026-12-08	Gene therapy restores hearing in children born deaf, early trial finds	9a220318	gene therapy,deafness,dfnb9,hearing
2026-12-08	Lab-grown heart muscle passes an early clinical milestone in heart-failure patients	16528561	engineered heart muscle,biovat-hf,stem cells,heart failure
2026-12-09	Former EDB manager charged under Official Secrets Act over 64 emailed documents	18e101d6	edb,official secrets act,singapore,charged
2026-12-09	Fire guts a Woodlands HDB flat a day after a wedding; neighbours help free a trapped man	3570ffc2	woodlands,hdb,fire,singapore
2026-12-09	Man allegedly punches a stranger unprovoked at a Marina Bay Sands nightclub	c6280fd2	marina bay sands,assault,police,singapore
2026-12-09	Singapore matriarch who survived the Japanese Occupation dies at 107	76784180	centenarian,japanese occupation,singapore,dies
2026-12-09	Body of a man, 35, recovered from Punggol Waterway after he was seen swimming	cf728fb8	punggol waterway,body,police,singapore
2026-12-09	RBI starts unwinding its dollar defence after the rupee's sharp rebound	9ef57753	rbi,rupee,currency intervention,india
2026-12-09	India's stock rally fuels record leveraged bets by retail traders	b29c7b84	nifty 50,retail traders,margin loans,india
2026-12-09	Gukesh wins Game 11 of the World Chess Championship as a broadcast racism row erupts	b1dbee6f	gukesh,world chess championship,sindarov,india
2026-12-09	Nipah virus alert in Telangana after illnesses linked to contaminated palm toddy	cba134af	nipah virus,telangana,palm toddy,india
2026-12-09	Modi to make his first Canada visit since 2015 as Carney stays silent on a Toronto rally	c877830f	modi,carney,canada,toronto rally
2026-12-09	UK coverage is unavailable in today's edition	b61e7b4f	uk,placeholder
2026-12-09	Trump threatens troop pullbacks and an end to Ukraine aid if a shutdown hits Friday	f9df1a6d	trump,us shutdown,ukraine aid,troops
2026-12-09	UN Security Council adopts a resolution to protect medical care in war zones	896da430	un security council,resolution,medical care,denmark
2026-12-09	Eisenkot forms an Israeli government, moving to end Netanyahu's rule	7c720556	eisenkot,israel,netanyahu,government
2026-12-09	Pakistan says its air strikes killed Afghan soldiers in Nimroz province	3f6900b4	pakistan,afghanistan,nimroz,air strikes
2026-12-09	Google launches Nano Banana 3, an image model with layers and non-destructive editing	61fac871	google,nano banana 3,image model,gemini
2026-12-09	Microsoft calls for laws to limit the 'most dangerous' AI capabilities	2275671b	microsoft,brad smith,ai regulation,encryption
2026-12-09	Inco AI raises $45 million to speed up AI inference using AI agents	10399e50	inco ai,funding,ai inference,b capital
2026-12-09	AI startup Concept emerges from stealth with $18 million to build 'coworker' agents	80fc0287	concept,andreessen horowitz,operator agent,funding
2026-12-09	US stocks rebound before the Fed; S&P 500 climbs 0.5% to 7,257	b09e024d	sp 500,nasdaq,federal reserve,stocks
2026-12-09	Samsung nears a $15 billion deal for AI-cooling maker Modexus Solutions	4e06cbee	samsung,modexus solutions,acquisition,ai cooling
2026-12-09	Brighthouse Financial shares drop after it scraps a $4.1 billion Aquarian merger	427827f3	brighthouse financial,aquarian capital,merger,terminated
2026-12-09	Eli Lilly rises on positive drug-trial data as AI-linked stocks wobble	b76cd282	eli lilly,drug trial,obesity,stocks
2026-12-09	Pirelli brings back its softest C6 tyre, taking F1 to six dry compounds for 2027	754c1a2b	pirelli,c6 tyre,f1,2027
2026-12-09	Update: Ferrari power units fail on the final day of the Abu Dhabi test as Hadjar sets the pace	58b28af4	ferrari,abu dhabi test,hadjar,f1
2026-12-09	South Africa complete a 3-0 ODI sweep of Bangladesh in Cape Town	6035152c	south africa,bangladesh,odi,stubbs
2026-12-09	NASA unveils the first images from the Nancy Grace Roman Space Telescope	219d7ec7	roman space telescope,nasa,first images,carina nebula
2026-12-09	November was the first month on record more than 2C above pre-industrial levels	d6b8ea6b	copernicus,climate record,el nino,warming
2026-12-09	Study suggests Venus may have stayed habitable for only about 130 million years	642712c3	venus,habitability,runaway greenhouse,study
2026-12-09	Brain gene therapy cuts seizures by more than 90% in a small epilepsy trial	4cfc44e0	gene therapy,epilepsy,seizures,nature
2026-12-10	Resorts World Sentosa VIP manager among four charged in S$11 million laundering probe	8d0a11fe	resorts world sentosa,money laundering,charged,singapore
2026-12-10	Singapore to more than halve its drink-driving limits from March 2027	0dcb2224	edwin tong,drink-driving,alcohol limit,singapore
2026-12-10	Two Singaporeans deported from Bali charged over cross-border loanshark syndicate	2286d7d0	bryan neo,desmund tong,bali,moneylending,singapore
2026-12-10	PM Lawrence Wong opens exhibition on China's Four Great Classic Novels	6923f756	lawrence wong,national library,exhibition,singapore
2026-12-10	Update: Sindarov beats Gukesh in Game 12 to move within a draw of the world chess title	9d605f5a	gukesh,sindarov,world chess championship,game 12
2026-12-10	Odisha hooch tragedy toll passes 38 as opposition enforces a statewide shutdown	12088215	odisha,balasore,bjd bandh,methanol
2026-12-10	Indore child's rape and murder: accused shot in police action as chief minister orders probe	3b4fdcf0	indore,mohan yadav,madhya pradesh,rape-murder
2026-12-10	Asian Development Bank raises India's FY27 growth forecast to 7.1 percent	d50340f6	adb,india gdp,fy27,inflation
2026-12-10	UK bans public-sector ransom payments in a new national cyber action plan	bf0e68a8	dan jarvis,ransomware,cyber action plan,uk
2026-12-10	UK sets 26 May 2027 start date for its under-16 social media ban	43052ba7	ofcom,social media ban,under-16s,uk
2026-12-10	Economists shift to expecting a back-to-back Bank of England rate rise on 17 December	5937613e	bank of england,interest rates,inflation,uk
2026-12-10	Burnham declines to rule out a new household levy to fund the BBC	2791c43c	burnham,bbc,lisa nandy,uk
2026-12-10	Update: US House passes stopgap funding bill 344-74 as shutdown deadline nears	fdd6ce28	us house,senate,government shutdown,continuing resolution
2026-12-10	South Korea's ruling party moves to impeach the chief justice	6355b286	jo hee-de,democratic party,lee jae-myung,south korea
2026-12-10	Brazil's top court leans toward a law that could shorten Bolsonaro's sentence	7c8e5a45	bolsonaro,supreme court,dosimetry law,brazil
2026-12-10	Update: Lebanon escalates as president refers deadly case to the Judicial Council	3b4d8707	lebanon,joseph aoun,hezbollah,judicial council
2026-12-10	Iran says tankers struck mines in the Strait of Hormuz as the US tightens sanctions	a653f0af	irgc,strait of hormuz,oil tankers,iran
2026-12-10	New York Times sues SpaceX's AI unit over Grok training data	861aefcf	new york times,spacex,grok,xai
2026-12-10	Google launches Gemini 'minis,' small assistants that take on recurring work tasks	4feac2fa	google,gemini,workspace,ai agents
2026-12-10	Broadcom's AI chip revenue jumps to about $22 billion as it guides higher	d31a3bad	broadcom,ai chips,custom silicon,earnings
2026-12-10	AI search startup Exa raises $500 million at a $7 billion valuation	43b12e34	exa,menlo ventures,ai search,funding
2026-12-10	Robotics-data startup Mecka raises $126 million at a $1.4 billion valuation	6acb2577	mecka,lightspeed,robotics data,funding
2026-12-10	Federal Reserve raises rates to 4%-4.25% and signals more hikes in 2027	a64cef57	federal reserve,fomc,kevin warsh,interest rates
2026-12-10	Melrose receives an 8.8 billion pound takeover approach from Advent and Bain	f0aa54a9	melrose industries,advent international,bain capital,takeover
2026-12-10	Lululemon shares drop about 9% as sales fall and it exits footwear	b7202c90	lululemon,heidi oneill,earnings,footwear
2026-12-10	Micron jumps about 10% as a buyback restriction expires	9f151edc	micron,chips act,buyback,semiconductors
2026-12-10	Thor Industries tumbles on an earnings miss and a weak RV outlook	47c722ca	thor industries,rv,earnings,guidance
2026-12-10	🎾 Kouame saves eight match points in a Next Gen ATP Finals epic	2a6c7927	moise kouame,next gen atp finals,reggio calabria,basile
2026-12-10	🎾 Kumstat records the fastest match in Next Gen ATP Finals history	d098c600	jan kumstat,rei sakamoto,next gen atp finals,fastest match
2026-12-10	🎾 Eala draws a Philippine-record crowd for a Bulacan exhibition	00db4b39	alex eala,janice tjen,philippine arena,exhibition
2026-12-10	🏏 Clayton's debut century lifts Australia to 294-6 against New Zealand in Perth	929b2e70	jack clayton,australia,new zealand,perth
2026-12-10	BepiColombo's twin orbiters separate in orbit around Mercury	09854a0c	bepicolombo,esa,jaxa,mercury
2026-12-10	Scientists publish a cell-by-cell atlas of the early human embryo	30a8e56b	human embryo,organogenesis,spatial atlas,nature
2026-12-10	Gaia data reveals thousands of candidate exoplanets	8caf3af2	gaia,exoplanets,astrometry,nasa
2026-12-11	Changi Airport Group says cyberattack exposed 1.7 million passengers' passport data	5a83b2a3	changi airport group,cyberattack,passport data,singapore
2026-12-11	Two teenagers die in a drowning off Sentosa's Tanjong Beach	0ba9d385	tanjong beach,sentosa,drowning,singapore
2026-12-11	About 3 million Singaporeans receive the final enhanced Assurance Package cash payout	227ecc03	assurance package,cash payout,ministry of finance,singapore
2026-12-11	More than 782,000 older Singaporeans get CPF top-ups of up to S$1,500	f88a35b5	cpf top-up,seniors,budget 2026,singapore
2026-12-11	Update: Sindarov dethrones Gukesh to become world chess champion	3cc1944e	gukesh,sindarov,world chess championship,game 13
2026-12-11	Update: Telangana Nipah outbreak kills five as nearly 700 are quarantined	66bc3aa9	nipah,telangana,palm toddy,india
2026-12-11	Update: Modi and Carney set to sign an India-Canada trade and intelligence pact in Ottawa	0c7afc8c	modi,carney,india-canada trade,ottawa
2026-12-11	Rupee rebound prompts analysts to lift forecasts toward 94 per dollar	6fcd496f	rupee,forecasts,oil prices,india
2026-12-11	Delhi enjoys its cleanest December air in over a decade as winds clear the smog	7da1e51a	delhi,air quality,smog,india
2026-12-11	UK imposes its first blanket visitor-visa ban on a single country, targeting Eritrea	b2f2c402	home office,eritrea,visa ban,uk
2026-12-11	Update: Conservatives lose a Commons vote against the BBC streaming levy, 289-95	3b586799	bbc,streaming levy,commons vote,uk
2026-12-11	UK house prices post their steepest monthly fall in three years, surveyors say	f48f1e89	rics,house prices,pound,uk
2026-12-11	UK cancels the travel permit of Swedish academic Andreas Malm, who is then deported by France	3206fed4	andreas malm,home office,travel authorisation,uk
2026-12-11	Update: Eisenkot ousts Netanyahu as Israeli PM after winning a confidence vote	d9140e43	eisenkot,netanyahu,knesset,israel
2026-12-11	Rubio defends Trump's threat to pull troops and cut Ukraine aid if a shutdown hits	8308b62b	rubio,trump,government shutdown,ukraine aid
2026-12-11	Putin says Russia will reinforce Kaliningrad and claims big Donbas gains	c6fc2825	putin,kaliningrad,donbas,russia
2026-12-11	Ukraine, the US and Europe weigh a new round of talks to end the war	59996471	ukraine,umerov,kushner,peace talks
2026-12-11	Iran's foreign minister visits Baghdad amid US pressure on Iraq	c5ba0ef0	araghchi,iran,iraq,baghdad
2026-12-11	Nvidia discloses US probes in a delayed filing as its stock hits a 2026 low	c511d9f5	nvidia,sec,jensen huang,10-q
2026-12-11	Nscale halts Anthropic's West Virginia data centre over a financing crunch	137af059	nscale,anthropic,monarch compute campus,nvidia
2026-12-11	Meta brings its Muse AI agent to Messenger	36614fad	meta,muse,messenger,ai agents
2026-12-11	Canva launches an AI assistant, Cora, after layoffs and slowing growth	be3e760e	canva,cora,ai assistant,layoffs
2026-12-11	Wall Street tumbles in its worst day since November as AI fears deepen	68a2632b	s&p 500,nasdaq,dow,selloff
2026-12-11	Update: Samsung agrees to buy data-centre cooling firm Modexus for $14.5 billion	f26994c8	samsung,modexus solutions,data-centre cooling,acquisition
2026-12-11	Synopsys beats estimates while GameStop stumbles on a revenue miss	39d302ac	synopsys,gamestop,earnings,markets
2026-12-11	Marvell's chief defends the Lumentum deal despite a steep share slide	98e63b9d	marvell,lumentum,acquisition,shares
2026-12-11	Kumstat becomes the first player into the Next Gen ATP Finals semis	948ffdcc	jan kumstat,next gen atp finals,semi-finals,reggio calabria
2026-12-11	Update: Clayton makes 144 on debut as New Zealand reach 148-2 in Perth	67c2c097	jack clayton,australia,new zealand,perth
2026-12-11	McLaren overhauls its junior driver programme for 2027	4b8ae972	mclaren,junior programme,alex dunne,formula 1
2026-12-11	Landaluce and Blanch win their Red Group openers at the Next Gen Finals	0a82e8d7	martin landaluce,darwin blanch,next gen atp finals,red group
2026-12-11	Chandra confirms the tightest known pair of supermassive black holes	16a6e2cf	chandra,black holes,young universe,nasa
2026-12-11	Astronomers spot three candidate exomoons around a single distant planet	833d16b1	exomoons,exoplanet,astrophysical journal letters,astronomy
2026-12-11	A power plant tied to a huge AI data centre emits 19 times its permitted pollution	0151f38b	colossus 2,tempo satellite,nitrogen oxides,pnas
2026-12-11	Oldest known elephant butchery site is found in Ethiopia, dated to 2.6 million years	36863c58	ali toyta,ethiopia,elephant butchery,stone tools
2026-12-12	PM Wong opens Punggol Digital District, with a robot precinct and 28,000 jobs planned	7add8dac	lawrence wong,punggol digital district,robot precinct,singapore
2026-12-12	HDB to launch 20,000 BTO flats in 2027, its largest-ever supply of two-room Flexi units	2dec846f	hdb,bto flats,two-room flexi,singapore
2026-12-12	Scoot flight from Sydney declares an emergency before landing safely at Changi	f45e9a7a	scoot,changi airport,sydney,emergency
2026-12-12	Working parents in Singapore to get up to 12 days of childcare leave a year from 2028	247caac1	singapore,childcare leave,working parents,2028
2026-12-12	Man who scanned vegetable price tags to steal an air fryer from Giant is jailed	1e748084	giant supermarket,theft,jail,singapore
2026-12-12	Modi begins a multi-nation tour, with an India-EU free trade pact set to be signed in Brussels	88bf904d	narendra modi,india-eu,free trade agreement,brussels
2026-12-12	Trump drops his 'dead economy' jibe to praise India as a US trade deal nears at the G20	a09f25c5	trump,india,us trade deal,g20
2026-12-12	Drones and elephants join the hunt for a tiger that escaped a Tamil Nadu zoo	c444b909	tamil nadu,tiger,arignar anna zoological park,chennai
2026-12-12	India's Parliament clears a bill to expand the Lok Sabha by 50%, which the opposition calls a power grab	e9e39454	lok sabha,delimitation,parliament,bjp
2026-12-12	SpiceJet's auditor resigns and flights are grounded as the Iran war squeezes Indian aviation	78af7eb6	spicejet,auditor,india,aviation
2026-12-12	UK ministers weigh a universal 'Netflix tax' as a watchdog finds BBC licence income down 26%	5eb166b5	bbc,licence fee,national audit office,uk
2026-12-12	PM Burnham discloses 54 Manchester City events amid conflict-of-interest questions	9215958b	andy burnham,manchester city,conflict of interest,uk
2026-12-12	UK sets out a 'war readiness' plan as it faces questions over a 3% defence-spending goal	699959a8	uk,defence spending,war readiness,burnham
2026-12-12	Burnham delays a decision on the Rosebank oil field to 2027 as 92 Labour MPs object	e51fa877	rosebank,oil field,labour mps,burnham
2026-12-12	Rubio calls for an immediate 90-day ceasefire in Sudan's civil war	3674dbcc	marco rubio,sudan,ceasefire,quad
2026-12-12	US ends Temporary Protected Status for Lebanese nationals despite the ongoing conflict	c54ffdbc	united states,lebanon,temporary protected status,deportation
2026-12-12	A fifth round of US-backed talks opens in Venezuela with no election date in sight	2c9d0d78	venezuela,us-backed talks,jorge rodriguez,elections
2026-12-12	A researcher's breach exposes passport data of Harry, Meghan, Modi and Sam Altman	33c69ac8	eaton zveare,passport data,immigration systems,data breach
2026-12-12	AI finance startup Rogo raises $400 million at a $3.75 billion valuation	6c8eb2d1	rogo,series e,bessemer,general catalyst
2026-12-12	Palantir alumni's startup Conduct hits a $1.35 billion valuation with a $100 million raise	c8ec2a16	conduct,palantir,iconiq,ai coding
2026-12-12	AI agent Instinct launches its own app ahead of a WhatsApp removal	3277124b	instinct,ai agent,whatsapp,app
2026-12-12	World Mechanics launches with $30 million to make robot AI more interpretable	395a607b	world mechanics,andreessen horowitz,robots,interpretability
2026-12-12	Wall Street claws back on Friday but logs a second straight losing week	8b9e3dc3	s&p 500,nasdaq,dow,wall street
2026-12-12	Adobe shares fall about 6.5% as its 2027 revenue outlook disappoints	9e3f78d2	adobe,revenue outlook,earnings,shares
2026-12-12	Ciena tumbles more than 11% after a quarterly profit miss	a047bfee	ciena,earnings miss,networking,shares
2026-12-12	Costco revenue beats but earnings miss as IT-outage panic buying lifts November sales	26896e6a	costco,earnings,november sales,it outages
2026-12-12	Landaluce, Kumstat and Sakamoto reach the Next Gen ATP Finals semis in Reggio Calabria	82e36b69	next gen atp finals,landaluce,kumstat,sakamoto
2026-12-12	Update: New Zealand edge four runs ahead of Australia on Day 3 of the Perth Test	0e916068	australia,new zealand,perth test,nicholls
2026-12-12	F1's youngest-ever champion Antonelli to collect his title at the Shanghai gala	739990e6	kimi antonelli,fia prize giving,shanghai,f1 champion
2026-12-12	Verstappen confirms a Daytona 24 Hours debut in a Mercedes GT3 in January	e32ae506	max verstappen,daytona 24 hours,mercedes gt3,lone star racing
2026-12-12	NASA's Voyager 1 resumes sending data to Earth after a three-week silence	87f49990	voyager 1,nasa,engineering data,spacecraft
2026-12-12	A vast new dust map suggests the Milky Way is riddled with superbubbles	daba6396	milky way,superbubbles,radcliffe wave,dust map
2026-12-12	Asteroid Bennu samples reveal polyphosphates, the chemistry behind life's energy	d27d253e	asteroid bennu,polyphosphates,atp,origin of life
2026-12-12	An experimental drug is tested on muscle aboard the ISS to fight spaceflight muscle loss	dc4b9f4c	international space station,muscle loss,experimental drug,nasa
2026-12-13	Changi Airport investigates a cyberattack that exposed data on 1.7 million passengers	9232af53	changi airport,cyberattack,passenger data,singapore
2026-12-13	Singapore court throws out a woman's case against shirtless joggers after 35 police reports	7311828d	singapore,court,shirtless joggers,police reports
2026-12-13	Singapore's judges swap gavels for microphones in a music video marking 200 years of the rule of law	9938d287	singapore judiciary,rule of law,music video,200 years
2026-12-13	Survey finds more Chinese firms keeping Singapore headquarters while moving factories out	d555b8cd	chinese firms,singapore,headquarters,factories,kpmg
2026-12-13	Malaysia to bar Singapore-registered vehicles with unpaid fines from leaving the country	b5fdd51c	malaysia,singapore vehicles,unpaid fines,causeway
2026-12-13	Modi hails a reset in India-Canada ties in Toronto and says a trade pact will be finalised within a year	9bc8acb5	narendra modi,canada,toronto,mark carney,cepa
2026-12-13	India and the Czech Republic elevate ties to a strategic partnership and sign seven agreements	a9e6e113	india,czech republic,strategic partnership,babis,defence
2026-12-13	J&K Congress chief's call for Muslim nations to cut ties over Amit Shah's 'Kathmulla' remark sparks a row	af6cc5fc	tariq hameed karra,amit shah,kathmulla,congress,bjp
2026-12-13	Three women commissioned as fighter pilots as women make up 21% of the IAF's latest 252 cadets	19fdcb41	indian air force,women fighter pilots,dundigal,cadets
2026-12-13	Update: Chennai's escaped tiger is still free on day eight after a dart, as the zoo counts a Rs 35-lakh loss	e050e079	vandalur zoo,tiger,chennai,madras high court
2026-12-13	At least 11 killed and about 1,770 injured in blasts at a Serbian explosives factory	04c2f6bf	serbia,explosives factory,baric,blast,mourning
2026-12-13	Russia and Ukraine agree to Trump-mediated holiday ceasefires and a large prisoner exchange	ebc06ed2	russia,ukraine,trump,ceasefire,prisoner exchange
2026-12-13	Four killed in a drone strike on Aden's coastguard HQ as the Iran-linked war widens	531d2199	yemen,aden,drone attack,houthis,iran
2026-12-13	Update: Netanyahu calls for protests against new PM Eisenkot, who holds his first cabinet meeting	e49d0a14	netanyahu,eisenkot,israel,protests,cabinet
2026-12-13	OpenAI reportedly sees a sharp revenue slowdown as enterprise sales miss targets	d89d06cb	openai,revenue slowdown,enterprise,ipo
2026-12-13	Robotics-data startup Mecka raises $126 million at a $1.4 billion valuation	6acb2577	mecka,robotics data,lightspeed,funding
2026-12-13	AI drug-discovery startup Valkai hits a $1.5 billion valuation	41c801dc	valkai,ai drug discovery,valuation,sequoia
2026-12-13	AgentPhone raises $4.5 million to give AI agents their own phone numbers	4466868a	agentphone,ai agents,phone numbers,seed
2026-12-13	AI-agent security startup Formal raises a $35 million Series A	4f9fb780	formal,ai agent security,a16z,series a
2026-12-13	India's markets defy a Wall Street selloff as the Sensex jumps over 765 points	eb1b1a9f	sensex,nifty,fii,wall street
2026-12-13	Brent crude slides 6% to $84.77, its lowest since August, on Iran de-escalation hopes	7bd41c0b	brent crude,oil prices,iran,goldman sachs
2026-12-13	Ananya Birla's Svatantra Microfin sets a Rs 2,115-crore IPO at Rs 104-110 a share	bd19a169	svatantra microfin,ananya birla,ipo,price band
2026-12-13	Atomberg Technologies' Rs 1,330-crore IPO is fully booked on day one	24e9f35d	atomberg,ipo,subscription,retail
2026-12-13	ADB approves a $500 million credit-enhancement facility for Indian infrastructure bonds	228a09e5	asian development bank,nabfid,infrastructure bonds,india
2026-12-13	🎾 Landaluce beats Sakamoto to reach the Next Gen ATP Finals final in Reggio Calabria	ddcc4ed6	martin landaluce,next gen atp finals,reggio calabria,final
2026-12-13	🏏 Update: Perth Test finely poised as New Zealand press Australia after a 480 reply	ddce5a25	australia,new zealand,perth test,blundell
2026-12-13	🏎️ Antonelli names Verstappen his biggest threat for the 2027 title defence	b0a2f232	kimi antonelli,max verstappen,mercedes,2027,f1
2026-12-13	🏎️ F1's 2027 calendar sets 24 races and 10 sprints, opening in Bahrain	6eee97b8	formula 1,2027 calendar,sprints,bahrain
2026-12-13	NASA's Roman Space Telescope reveals its first images, led by a 10-billion-pixel Carina Nebula mosaic	4815bd46	roman space telescope,nasa,carina nebula,first images
2026-12-13	Gaia's data flags about 9,600 candidate exoplanets across the Milky Way	3129667d	gaia,exoplanets,astrometry,milky way
2026-12-13	NASA's IMAP probe finds new structures, including a wispy 'filament', at the edge of the solar system	0b31bfa2	imap,heliosphere,filament,nasa
2026-12-13	Biologists work out how the 'immortal' jellyfish rewinds itself to a younger state	0f56108d	turritopsis,immortal jellyfish,rejuvenation,genome
2026-12-14	Man, 37, jailed for molesting three women at Marina Bay Sands casino in one night	171be760	le thanh hai,marina bay sands,molestation,singapore
2026-12-14	Vivian Balakrishnan calls out ‘sloppy work’ behind new US tariffs on Singapore	008eaeb7	vivian balakrishnan,us tariffs,singapore
2026-12-14	Update: India and Canada conclude a trade pact targeting US$48 billion in trade and a joint terror task force	f27c23d4	modi,mark carney,india,canada,cepa
2026-12-14	BSF uncovers and destroys a cross-border tunnel in J&K’s Samba after foiling an infiltration bid	8952894a	bsf,samba,jammu and kashmir,tunnel,infiltration
2026-12-14	Sanjay Jha named JD(U) national president as Nitish Kumar steps aside	314290a1	sanjay jha,nitish kumar,jdu,bihar
2026-12-14	Rahul Gandhi calls DMK’s support for delimitation the ‘biggest betrayal’ of Tamil Nadu	81a95117	rahul gandhi,dmk,delimitation,tamil nadu,stalin
2026-12-14	Rajnath Singh opens a Rs 500-crore National Military Drone Technology Hub at IIT-Kanpur	55bf3fd2	rajnath singh,yogi adityanath,iit-kanpur,drone hub
2026-12-14	Update: Russia and Ukraine lock in a 1,702-per-side prisoner swap and two holiday truces, but Kushner says much work remains	3ea05143	russia,ukraine,kushner,ceasefire,prisoner swap
2026-12-14	AI-agent security startup Runlayer raises a $90 million Series B at an $850 million valuation	14b4ca06	runlayer,iconiq,satya nadella,mustafa suleyman
2026-12-14	Concept emerges from stealth with $18 million to make AI agents better ‘coworkers’	abbc4c52	concept,andreessen horowitz,ai agents
2026-12-14	Inco AI raises $45 million to speed up AI inference using AI agents	10399e50	inco ai,b capital,ai inference
2026-12-14	India leads a $27 million round for Bengaluru AI-model startup Soket	d15428f2	soket ai,india,bengaluru,sovereign ai
2026-12-14	Carlsberg India sets a Rs 3,700-crore IPO opening December 17	f651941a	carlsberg india,ipo,south asian breweries
2026-12-14	Marriott invests Rs 50 crore in OYO parent Prism’s IPO	e2f4a53b	marriott,oyo,prism,ipo
2026-12-14	Titan to raise Rs 2,500 crore through non-convertible debentures	ee86d0fa	titan company,ncd,tata
2026-12-14	Foreign investors pull Rs 1,590 crore from Indian equities as cheaper oil offers hope	36820eff	fii,indian equities,crude oil,rupee
2026-12-14	SBI sees India’s 10-year bond yield easing to 7.1% by end-December	49db9700	sbi,g-sec yield,bonds,india
2026-12-14	🏏 Update: Carey and Cummins dig in to save the Perth Test as the first Test is drawn	0ccd44b2	australia,new zealand,perth test,carey,cummins
2026-12-14	🎾 Martin Landaluce beats Darwin Blanch to win the Next Gen ATP Finals unbeaten	644e367b	martin landaluce,darwin blanch,next gen atp finals
2026-12-14	🏎️ Toto Wolff expects a ‘full-on fight’ in 2027 as Red Bull and Verstappen rebound	2aea59aa	toto wolff,red bull,verstappen,f1 2027
2026-12-14	🏎️ Red Bull plans major changes to Verstappen’s 2027 car	c81d5ff0	red bull,laurent mekies,verstappen,2027 car
2026-12-14	BepiColombo’s two probes separate at Mercury, the first two-spacecraft mission to orbit the planet	190f6cfd	bepicolombo,esa,jaxa,mercury
2026-12-14	DeepMind’s AlphaFold Kinome maps how cells switch proteins on and off	cf044913	deepmind,alphafold kinome,kinases,proteins
2026-12-14	NASA’s Roman telescope captures the wreckage of the Fornax A galactic merger	5fd4fc0a	roman space telescope,fornax a,galactic merger,nasa
2026-12-15	Singapore logs a record 76 mpox cases for 2026 after 14 new infections in a week	e5b7f45a	singapore,mpox,cda,public health
2026-12-15	Singapore to more than halve its drink-driving limit from March 2027	feb3a04d	singapore,edwin tong,drink driving,road safety
2026-12-15	Former EDB manager pleads guilty under the Official Secrets Act over 64 emailed documents	9f7f0903	singapore,edb,official secrets act,court
2026-12-15	At the Miami G20, Trump says the US is signing a trade deal with India as Modi meets him and Xi	d0a2f741	modi,trump,xi jinping,india us trade deal,g20
2026-12-15	Rajasthan Assembly passes a Uniform Civil Code Bill as Congress boycotts the debate	ea6d3143	rajasthan,uniform civil code,congress,assembly
2026-12-15	A global Microsoft Azure outage forces IndiGo to cancel nearly 300 flights	a9768087	indigo,microsoft azure,flight cancellations,india
2026-12-15	Rescuers race to reach miners trapped by a gas blast at a Bengal coal mine	8a5c26f7	west bengal,chinakuri,coal mine,explosion,rescue
2026-12-15	Bihar Congress units back ending the party's alliance with the RJD	f11aa7b2	bihar,congress,rjd,alliance,delimitation
2026-12-15	G20 leaders gather near Miami as Trump hosts Xi, with Putin set to join by video	a6b58250	g20,trump,xi jinping,putin,miami
2026-12-15	Iran says eight ships struck mines in the Strait of Hormuz as it hits a Kuwaiti airbase again	57204f95	iran,strait of hormuz,kuwait,us,tankers
2026-12-15	Australia's Albanese urges human oversight of defences as AI-driven cyberattacks escalate	fb58b512	albanese,australia,ai,cyberattacks,g20
2026-12-15	Israel's new PM Eisenkot names veteran diplomat Ron Prosor as ambassador to the US	8b0d83b8	eisenkot,ron prosor,israel,ambassador,us
2026-12-15	Microsoft hit by a second Azure cloud failure in days, disrupting Teams, SharePoint and Outlook	6d5da041	microsoft,azure,microsoft 365,outage
2026-12-15	Perplexity raises funding at a $35 billion valuation with backing from Nvidia	0fa99a8b	perplexity,nvidia,ai,funding
2026-12-15	Antares Nuclear has raised $935 million in under five months as AI power demand surges	c706ba25	antares nuclear,ai power,data centres,funding
2026-12-15	Kara raises $8.2 million to cool AI chips with lab-grown diamonds	78627e68	kara,ai chips,diamond cooling,y combinator
2026-12-15	World Mechanics launches with $30 million to probe the AI models that drive robots	ef71b414	world mechanics,andreessen horowitz,robotics,world models
2026-12-15	India's retail inflation rises to 6.17% in November as food prices climb over 9%	245a1947	india,retail inflation,rbi,food prices
2026-12-15	India's goods trade deficit hits a record $50 billion in November as China imports jump 42%	05a873c4	india,trade deficit,imports,china,gold
2026-12-15	UltraTech Cement unveils a Rs 13,779-crore plan to add 30 million tonnes of capacity	e92779a1	ultratech,cement,aditya birla,capacity expansion
2026-12-15	Sun Pharma completes its $12 billion Organon acquisition as shares hit a three-month high	0ebfe45f	sun pharma,organon,acquisition,shares
2026-12-15	The rupee climbs to a two-week high as foreign inflows offset a firmer dollar	b5468780	rupee,forex,inflows,dollar
2026-12-15	Sri Lanka beat India in the first ODI as Kusal Mendis's century trumps Virat Kohli's 136	cb315464	india,sri lanka,odi,kusal mendis,kohli
2026-12-15	Australia and New Zealand head to Adelaide for the second Test after a drawn opener	ff4c603c	australia,new zealand,adelaide,test cricket
2026-12-15	Red Bull's Isack Hadjar tops the Abu Dhabi post-season test as Ferrari hits engine trouble	924d33f8	f1,isack hadjar,red bull,abu dhabi test,ferrari
2026-12-15	Verstappen skips the post-season test, saying he will not miss the 2026 Red Bull	078ef819	verstappen,red bull,f1,abu dhabi test
2026-12-15	Astronomers report three candidate moons orbiting a single distant world	3ed271dd	exomoons,astronomy,orion nebula,astrophysical journal
2026-12-15	An astronomer turns up a new dwarf-planet candidate with help from an AI assistant	75626d2e	dwarf planet,tess tno-2,claude,astronomy
2026-12-15	China's Tianwen-2 takes a sample from a tiny quasi-moon of Earth	209f03d1	tianwen-2,china,kamooalewa,asteroid sample
2026-12-15	Ancient DNA shows modern dog breeds began taking shape in the Middle Ages	9b9d1a36	ancient dna,dog breeds,genetics,nature
2026-12-16	Singapore coverage is unavailable in today's edition	54b2f0bd	singapore,unavailable,sources blocked
2026-12-16	Update: About 50 miners still trapped 36 hours after a West Bengal coal-mine blast	1167330c	west bengal,chinakuri,coal mine,rescue,kishan reddy
2026-12-16	Burnham to put AI and British chips at the heart of a 10-year plan for Britain	45088849	andy burnham,uk,ai,chips,10-year plan
2026-12-16	UK military strength to fall to its lowest level next year, defence chief warns	50ca52df	uk,military,defence spending,gdp
2026-12-16	Bank of England poised for a second pre-Christmas rate rise to 4.25%	7f80f3e6	bank of england,interest rates,inflation,uk
2026-12-16	Colombia severs ties with Cuba and Nicaragua, giving diplomats 24 hours to leave	1a9e1e33	colombia,cuba,nicaragua,de la espriella
2026-12-16	More than 50 injured in a drone-dropped blast at a Colombian festival	102431ae	colombia,inza,cauca,drone attack
2026-12-16	UN rights chief says nearly 300 killed in a Haiti anti-gang operation	ecc3fb52	haiti,carrefour,gangs,united nations
2026-12-16	Update: Israel strikes Lebanon's Bekaa Valley, its first attack under PM Eisenkot	13294ffd	israel,lebanon,bekaa,hezbollah,eisenkot
2026-12-16	Trump says Turkey's F-35 purchase is 'all set to go' at the G20	d954ab2f	trump,turkey,f-35,erdogan,g20
2026-12-16	Freebuff raises $15 million, betting ads can pay for free AI tools	0c419b55	freebuff,y combinator,ai,funding
2026-12-16	OpenAI launches Skydive for high-speed, voice-controlled computer use	3ed71675	openai,skydive,computer use,voice
2026-12-16	Google launches a Gemini AI agent to take on Meta and OpenAI	63d8debe	google,gemini,ai agent,alphabet
2026-12-16	Nvidia releases its first open-weight 'decision' model, Nemotron 3.5	908c987d	nvidia,nemotron,open weight,ai model
2026-12-16	Wall Street's AI-driven selloff deepens, pushing the S&P 500 and Dow into correction	685ab151	s&p 500,dow jones,nasdaq,correction,fed
2026-12-16	Nvidia slumps to a 52-week low of $119.76 as its 2026 rout continues	91c3bb16	nvidia,stocks,52-week low,ai
2026-12-16	Gold drops toward $3,660 as a firmer dollar and rate-hike bets bite	0396b8a2	gold,dollar,commodities,interest rates
2026-12-16	🏎️ McLaren fail to overturn Norris's Abu Dhabi penalty; Red Bull keep third	320b235c	f1,mclaren,lando norris,red bull,fia
2026-12-16	🏎️ Verstappen confirms a 2027 Daytona 24 Hours entry in a Mercedes-AMG GT3	0c6da9d8	f1,max verstappen,daytona 24 hours,mercedes
2026-12-16	NASA and Northrop Grumman to build a 'kick stage' to boost Artemis Moon missions	09be1c3c	nasa,northrop grumman,artemis,moon
2026-12-16	NASA's MUSE solar explorer assembles its instruments, targeting a late-2027 launch	960734f1	nasa,muse,sun,corona
2026-12-17	Singapore dollar falls to a one-year low as traders bet MAS will hold policy	70e01fc5	singapore dollar,mas,inflation,forex
2026-12-17	Five men and a company charged in a Singapore graft case involving a SATS executive	f1b9b80b	cpib,sats,ang chin loong,corruption,singapore
2026-12-17	Singapore records its highest annual mpox tally with 76 cases in 2026	c26c45d5	mpox,singapore,communicable diseases agency,health
2026-12-17	PM Wong makes his first visit to Canada after the G20, meeting Mark Carney	b9fc41c0	lawrence wong,canada,mark carney,singapore,g20
2026-12-17	India's Parliament expansion becomes law as President Murmu gives assent	f566d293	india,parliament,modi,murmu,constitutional amendment
2026-12-17	US and India sign an interim trade deal at the G20 in Florida	0f9241f4	india,united states,trade deal,g20
2026-12-17	India's Goyal says the $500 billion in US purchases is an intention, not a pledge	e19d24c4	india,piyush goyal,trade deal,united states
2026-12-17	Fund managers rank India's reform gaps above AI as the market's main risk	c1592372	india,bank of america,equities,reforms
2026-12-17	Burnham scales back his ambition for Britain to rejoin the EU	6cba633a	andy burnham,uk,european union,brexit
2026-12-17	UK blames Russia for a cyberattack on its energy sector	fd98fb06	uk,russia,cyberattack,energy,burnham
2026-12-17	Update: Burnham's 10-year plan for Britain centres on AI as Britons voice cost worries	b99a0afc	uk,burnham,ai,10-year plan,yougov
2026-12-17	Trump sidelines Burnham in the G20 family photo, fuelling debate over Britain's clout	73ebe221	uk,burnham,trump,g20
2026-12-17	Israeli strike kills four UN peacekeepers in southern Syria	c45f06f0	israel,syria,un peacekeepers,undof
2026-12-17	G20 ends with a declaration that omits Ukraine as Trump touts a holiday ceasefire	596f5ed5	g20,ukraine,trump,doral declaration
2026-12-17	Putin tells the G20 by video that the Ukraine war was not an invasion	b5dafaf1	putin,g20,ukraine,meloni,zelenskyy
2026-12-17	Iran war: a tanker sinks off Djibouti as Tehran vows to break the US blockade	ae1bf9f9	iran,strait of hormuz,us blockade,tanker,saudi arabia
2026-12-17	Google launches Gemini Titanium, its most advanced AI model for cybersecurity	477d494e	google,gemini titanium,cybersecurity,ai model
2026-12-17	Anthropic leads an AI stock rebound as chip-demand fears ease	ad39d85c	anthropic,piper sandler,ai stocks,rebound
2026-12-17	Meta launches its Muse AI agent in India after cutting off rival agents	107502ed	meta,muse,india,whatsapp,ai agent
2026-12-17	Apple ships its first US-made Mac minis from a Houston plant	6f4ebeb6	apple,mac mini,houston,manufacturing
2026-12-17	Wall Street rebounds as the S&P 500 jumps 1.2% and the Dow snaps a five-day slide	f8b7f9a2	s&p 500,dow jones,nasdaq,rebound
2026-12-17	The 10-year Treasury yield climbs toward 4.9% as rate-hike bets firm	260eb792	treasury yields,bonds,federal reserve,retail sales
2026-12-17	Oil rebounds from four-month lows as the IEA warns of a 2027 supply glut	9e0d2830	oil,brent,wti,iea,supply glut
2026-12-17	Oracle's earnings beat revives optimism in the AI trade	72ef6a44	oracle,earnings,cloud,ai
2026-12-17	🏏 India beat Sri Lanka by 96 runs to level the ODI series as Rohit Sharma hits 179	fb614dc0	india,sri lanka,odi,rohit sharma,bengaluru
2026-12-17	🏎️ Williams to launch its 2027 car in London on its 50th anniversary	6d7f4f75	f1,williams,fw50,albon,sainz
2026-12-17	🏎️ Lambiase to join McLaren as chief racing officer in July 2027	ce684ad4	f1,lambiase,mclaren,red bull
2026-12-17	🎾 Martin Landaluce wins the Next Gen ATP Finals, beating Darwin Blanch	dadca2a4	tennis,next gen atp finals,landaluce,blanch
2026-12-17	CRISPR gene therapy delivers durable results in sickle cell and beta-thalassemia trials	591ccb5c	crispr,exa-cel,sickle cell,beta-thalassemia,nature medicine
2026-12-17	US approves Galleri, the first blood test that screens for many cancers at once	3fe8926f	galleri,grail,cancer screening,blood test
2026-12-17	Physicists report superconductivity near 0°C, but only under crushing pressure	6f51fe00	superconductivity,hydride,high pressure,physics
2026-12-17	A nerve peptide restores youthful function to old blood stem cells in mice	efc4c8bc	cgrp,blood stem cells,ageing,mice,hematology
2026-12-18	Singapore's MAS puts the financial sector on heightened alert after two data breaches	5b79af37	mas,azalea,uob kay hian,data breach,singapore
2026-12-18	HDB to launch a second round of upgrading for flats aged 60 to 70 years	9f51b655	hdb,hip 2,flat upgrading,singapore
2026-12-18	HDB to write off S$970,000 in under-collected season-parking fees	8b3bc10d	hdb,public accounts committee,parking fees,singapore
2026-12-18	Vivian Balakrishnan rejects a US plan to put tariffs of up to 20% on Singapore	f8fc3b64	vivian balakrishnan,us tariffs,ustr,singapore
2026-12-18	India and the EU sign a landmark free trade agreement in Brussels	3e8c322f	india,european union,free trade agreement,modi,brussels
2026-12-18	Nipah virus outbreak in Telangana kills five as nearly 700 are quarantined	59b9d246	india,nipah virus,telangana,health
2026-12-18	Foreign investors pour a record $16 billion into Indian stocks in December	df733417	india,foreign investors,equities,nsdl
2026-12-18	India's run of trade deals is seen turning it into a major export power	48039cc7	india,trade deals,exports,rupee,canada
2026-12-18	Update: Burnham unveils 'Hope for Britain,' proposing to abolish the House of Lords	6c3d7d85	uk,burnham,house of lords,senate,king charles
2026-12-18	Burnham's plan pledges £20 billion for housing, a train-fare cap and a water overhaul	a2290a12	uk,burnham,housing,train fares,water
2026-12-18	The Bank of England holds its key rate at 4% in a surprise 5-4 vote	37c1fb51	bank of england,interest rates,bailey,uk
2026-12-18	Britain plans to replace the TV licence with a household media levy	b5861c14	bbc,tv licence,media levy,uk
2026-12-18	Zelenskyy says he is willing to step down if it secures peace in Ukraine	8ec53a95	zelenskyy,ukraine,russia,ceasefire
2026-12-18	Update: UN envoys demand that Israel withdraw from Syria after peacekeepers are killed	58016588	israel,syria,un,undof,withdrawal
2026-12-18	Russia and Ukraine carry out the largest prisoner swap of the war in Belarus	0b311239	russia,ukraine,prisoner swap,belarus
2026-12-18	Pentagon declines to deny a troop buildup at Guantanamo as Trump weighs Cuba action	c1b3c07a	us,cuba,guantanamo,pentagon,trump
2026-12-18	Mistral releases two open-weight AI models to challenge China's lead	8d5eabe7	mistral,open weight,nano,flash 5,deepseek
2026-12-18	US state attorneys general move against major AI firms, citing existing laws	0e1c3df9	attorneys general,ai,openai,anthropic,regulation
2026-12-18	Elon Musk denies a report that SpaceX is building an AI chip with Broadcom	53c2d215	spacex,broadcom,ai chip,musk
2026-12-18	Meta's Muse agent adds image and video generation	3256e62a	meta,muse,image generation,video
2026-12-18	The Dow jumps more than 1,000 points as a Nvidia-led rally sweeps Wall Street	b38e8db8	dow jones,s&p 500,nasdaq,nvidia,rally
2026-12-18	Oil climbs about 3% after fresh tanker attacks in the Strait of Hormuz	dd716947	oil,brent,wti,strait of hormuz,tanker
2026-12-18	Micron beats on earnings and lifts its buyback by $36 billion	4fb12626	micron,earnings,ai memory,buyback
2026-12-18	AstraZeneca agrees to buy Rhythm Pharmaceuticals for up to $11.2 billion	775f90ee	astrazeneca,rhythm pharmaceuticals,acquisition,obesity
2026-12-18	Fred Vasseur resigns as Ferrari team principal	d4aa664e	f1,ferrari,vasseur,vigna
2026-12-18	Hamilton says Ferrari's engine still trails the top teams going into 2027	58b906fd	f1,hamilton,ferrari,engine,2027
2026-12-18	Sinner plans his injury comeback at a Saudi exhibition before the Australian Open	656dd251	tennis,sinner,six kings slam,australian open
2026-12-18	A new predatory dinosaur is unearthed from a Chinese 'dinosaur graveyard'	645166e6	dinosaur,theropod,china,palaeontology
2026-12-18	Rough seafloor terrain gives deep-ocean heat and carbon a shortcut to the surface	46d153ea	ocean,carbon,climate,deep ocean
2026-12-18	A study finds the projected weakening of the Atlantic current may be overstated	44311c54	amoc,atlantic circulation,climate models,ocean
2026-12-18	Alzheimer's study links brain-network organization to resilience against the disease	716aa244	alzheimer's,brain networks,cognitive reserve,neuroscience
2026-12-19	Singapore's three major banks shed about US$44 billion in value on data-centre loan fears	d8baa86b	dbs,ocbc,uob,data-centre,selloff
2026-12-19	AWS and Singapore's EDB sign an MOU for 100MW of new data-centre capacity	ef0ddc42	aws,edb,data-centre,mou,ai
2026-12-19	Singapore economists lift 2027 growth forecast to 3.8% and flag an AI-bubble risk	8bdb6556	mas,survey,gdp,forecast,ai-bubble
2026-12-19	Government lists GST amendment bills among six for Parliament's winter session	5c77181a	parliament,winter-session,gst,bills
2026-12-19	Indian stocks end higher in a volatile session as PSU banks lead	dd618183	sensex,nifty,markets,psu-banks
2026-12-19	Supreme Court lets rights panels probe some abuses by private individuals	44efbda4	supreme-court,human-rights-commission,ruling
2026-12-19	Indian Navy commissions two indigenously built vessels at Visakhapatnam	2f0ffb64	indian-navy,ins-amini,visakhapatnam,commissioning
2026-12-19	Two men jailed at the Old Bailey for spying on Iran International journalists	52bf042c	old-bailey,iran,irgc,spies,jailed
2026-12-19	Update: Buckingham Palace issues a rare warning over Burnham's plan to scrap the Lords	acc4f2ba	buckingham-palace,burnham,house-of-lords,king-charles
2026-12-19	UK unemployment rises to 4.7% as wage growth slows to a six-year low	7be12009	unemployment,wages,labour-market,bank-of-england
2026-12-19	Update: Israel halts artillery fire on Syria and Lebanon after a misfire kills four UN peacekeepers	68bde194	israel,syria,lebanon,un-peacekeepers,ceasefire
2026-12-19	Venezuela frees political prisoners under a presidential pardon	06849cbb	venezuela,rodriguez,pardon,political-prisoners
2026-12-19	Trump touts Venezuelan oil and a refining deal with China at the G20	53397513	trump,g20,venezuela,oil,china
2026-12-19	France to circulate a revised resolution on withdrawing UN peacekeepers from Lebanon	01d3be5c	france,unifil,lebanon,un-security-council
2026-12-19	Google agrees to a roughly $1 billion settlement over children's privacy	5ae963ec	google,coppa,ftc,settlement,privacy
2026-12-19	AI cash crunch intensifies as Anthropic and OpenAI chase new funds	b3d00ea8	anthropic,openai,nvidia,funding,ai-buildout
2026-12-19	Former OpenAI and Anthropic staff allege labs loosened safety before shipping	5226f1bb	openai,anthropic,ai-safety,lawsuit,attorneys-general
2026-12-19	Anthropic rolls out Claude 'Quick Write' dictation and live translation	dfc23815	anthropic,claude,quick-write,dictation
2026-12-19	Nvidia jumps about 12% as Lutnick defends the chipmaker in Senate testimony	362b455f	nvidia,lutnick,wall-street,rally
2026-12-19	Micron's cautious guidance cools the AI-chip rally on Friday	b4b8186d	micron,nvidia,guidance,markets
2026-12-19	Singapore banks' slide spotlights lenders' data-centre exposure	82ea47a4	singapore-banks,data-centre,lending,exposure
2026-12-19	India and Sri Lanka meet in Ahmedabad for the ODI series decider	0389fd3f	india,sri-lanka,odi,decider,ahmedabad
2026-12-19	England's Sonny Baker says his IPL deal won't disrupt his Ashes build-up	b1e9b2e4	sonny-baker,england,ipl,ashes,cricket
2026-12-19	Formula 1's 2027 grid is complete as the final seat is filled	73a7bba9	formula-1,2027-grid,cadillac,herta
2026-12-19	NASA's asteroid Bennu samples yield phosphates, a key building block of life	64406789	bennu,osiris-rex,phosphate,atp,life
2026-12-19	A new US land mammal, the Miipuvuchi shrew, is described from Colorado	659b2ed4	shrew,new-mammal,colorado,species
2026-12-19	Astronomers find near-pristine early stars in a galaxy from the universe's first billion years	d026c57a	galaxy,early-universe,pristine-stars,astronomy
2026-12-19	NASA's IMAP probe detects a mysterious new structure at the edge of the solar system	d70d82db	imap,nasa,heliosphere,solar-system
2026-12-20	US blacklists Singapore-linked Megaspeed unit as the Nvidia chip-diversion scandal widens	58dc4da8	megaspeed,nvidia,entity-list,singapore,chip-diversion
2026-12-20	About 38,000 Drinkies.sg customers' personal data exposed in a cyberattack	6e2f7508	drinkies,asia-pacific-breweries,data-breach,pdpc,singapore
2026-12-20	PM Wong pitches Singapore as a steady hand before it chairs ASEAN in 2027	3e98b0b3	lawrence-wong,asean,g20,tariffs,singapore
2026-12-20	Singapore and Malaysia push a joint economic zone as US tariffs and chip curbs bite	0d5cf11b	singapore,malaysia,johor,special-economic-zone,tariffs
2026-12-20	Update: India's Chinakuri coal-mine blast toll climbs to 42 as hopes for the missing fade	a5797824	chinakuri,coal-mine,west-bengal,explosion,death-toll
2026-12-20	Temasek-backed UST Global weighs a $1 billion IPO in India	ebb38c64	ust-global,temasek,india,ipo
2026-12-20	India's IPO boom hits a record as Carlsberg's local unit opens its float	ccf4e188	india,ipo,carlsberg,markets
2026-12-20	India's retail inflation holds above 6% for a second straight month	c1ef9f6e	india,inflation,rbi,cpi
2026-12-20	UK inflation holds at 3.6%, defying forecasts of a fresh pickup	f908a274	uk,inflation,cpi,bank-of-england
2026-12-20	Sterling slides to a 20-month low as traders trim bets on a UK rate hike	73c0e614	uk,sterling,pound,bank-of-england,ftse
2026-12-20	Tommy Robinson handed a suspended 12-month sentence for harassing two journalists	299b8b1a	tommy-robinson,uk,court,harassment,sentence
2026-12-20	Philippine Senate convicts and removes Vice-President Sara Duterte	de2b4773	sara-duterte,philippines,senate,impeachment,conviction
2026-12-20	US Congress overrides Trump's veto to force release of more Epstein files	67229da9	us-congress,trump,epstein,veto-override,justice-department
2026-12-20	Japan approves a record five-year defence plan worth 66 trillion yen	935451fa	japan,defence-spending,security-strategy,missiles
2026-12-20	Update: UN Security Council renews the Golan peacekeeping force after an Israeli strike kills four	39122e6a	undof,golan,israel,syria,un-security-council
2026-12-20	Nvidia tells AI cloud providers to vet their customers' customers	2b27da1b	nvidia,export-controls,neoclouds,compliance
2026-12-20	OpenAI adds live video and screen sharing to ChatGPT's voice mode	588d559b	openai,chatgpt,gpt-live,voice,video
2026-12-20	Thinking Machines Lab opens a limited preview of its real-time AI model	f16447a0	thinking-machines,mira-murati,ai-model,preview
2026-12-20	Cognition buys security firm Zellic in its second cyber deal in two months	8abb86ff	cognition,zellic,devin,acquisition,security
2026-12-20	Wall Street caps its best three-day run since 2025 as cybersecurity stocks surge	67457b12	s&p-500,nasdaq,dow,wall-street,cybersecurity
2026-12-20	Gold heads for a second straight weekly loss as a hawkish Fed lifts the dollar	ed9cf0c7	gold,dollar,federal-reserve,commodities
2026-12-20	Traders price an 85% chance of a January Fed hike as the 10-year yield nears 5%	d36465dd	treasury-yields,federal-reserve,rate-hike,bonds
2026-12-20	Darden Restaurants jumps about 6% on strong quarterly results	da6ac2d8	darden-restaurants,earnings,olive-garden,markets
2026-12-20	India beat Sri Lanka by nine wickets to seal the ODI series 2-1	49aff879	india,sri-lanka,odi,gill,kohli
2026-12-20	Australia and New Zealand locked in a tight second Test at Adelaide	7bf2daae	australia,new-zealand,test,adelaide,latham
2026-12-20	Ferrari hunts a new team boss, with Vigna playing down Horner	2f1103aa	ferrari,vasseur,vigna,horner,f1
2026-12-20	Cadillac's F1 overhaul continues as GM opens its US V8 engine plant	74cd9f80	cadillac,f1,general-motors,v8,perez
2026-12-20	Anthropic releases hundreds of AI biology conjectures and offers $100 million to test them	44e777d7	anthropic,ai,biology,conjectures,research
2026-12-20	A gene-editing study is retracted after undisclosed therapy was given to a girl who later died	555f3ca3	gene-editing,retraction,ethics,china,crispr
2026-12-20	Penis-worm genomes reveal they evolved far slower than other moulting animals	d58e2a86	priapulid,genome,evolution,ecdysozoa,biology
2026-12-20	Europe approves a push toward its own way to launch astronauts	092eae3f	esa,human-spaceflight,europe,astronauts,artemis
2026-12-21	Singapore's non-oil export growth slows sharply to 28.3% in November	22e230ec	singapore,enterprise singapore,non-oil exports,november,slows
2026-12-21	Temasek's Mapletree files confidentially for a Singapore IPO	f73aa5ac	mapletree,temasek,ipo,singapore,listing
2026-12-21	Tribal protesters storm the Chhattisgarh assembly over a 32% quota demand	f02a2a7d	chhattisgarh,tribal protesters,scheduled tribes,assembly,storm
2026-12-21	India and the US seal a $500 billion, five-year trade deal at the G20	cc6f6a3c	india,united states,trade deal,g20,tariffs
2026-12-21	Modi's parliament-expansion bill clears the lower house by 363 to 166	110e0f99	india,modi,delimitation,parliament,lok sabha
2026-12-21	Burnham scales back his ambition for Britain to rejoin the EU	6cba633a	uk,burnham,european union,rejoin,eu
2026-12-21	UK business activity expands at its weakest pace in six months	02301a41	uk,pmi,business activity,economy,slowdown
2026-12-21	Sterling faces a tough 2027 as traders bet on lower UK rates	3c93572f	uk,pound,sterling,bank of england,interest rates
2026-12-21	Trainline shares sink toward a record low after Burnham's rail-fare cap	6c5ae968	uk,trainline,rail fares,burnham,railways
2026-12-21	Israel sees its biggest protest yet against Eisenkot's government	d5aebd18	israel,eisenkot,protest,netanyahu,tel aviv
2026-12-21	Cuba braces for possible US strikes but says it is ready for talks	d16cab96	cuba,united states,trump,military pressure,dialogue
2026-12-21	Venezuela's Maduro asks a US court to dismiss charges, citing immunity	3aca7f67	venezuela,maduro,us court,sovereign immunity,trial
2026-12-21	Russia strikes Ukraine as the next peace round slips to after the holidays	b06058ba	russia,ukraine,zaporizhzhia,zelenskyy,abu dhabi talks
2026-12-21	Google launches Gemini Helium, a cheaper AI model for coding	22118efc	google,gemini helium,ai model,coding,launch
2026-12-21	Anthropic closes above a $2 trillion market cap for the first time	1f6115b9	anthropic,market cap,2 trillion,nasdaq-100,stock
2026-12-21	Anthropic says its next model will block Claude from helping train rival AIs	b61a32c9	anthropic,claude,pretraining,restriction,opus
2026-12-21	OpenAI courts retail investors in a job posting ahead of an expected IPO	98720662	openai,retail investors,ipo,job posting,2027
2026-12-21	Micron bets $100 billion on an AI-memory megafab in New York	6117ad03	micron,memory chips,new york,ai,fab
2026-12-21	Hedge funds gain sway as Wall Street absorbs a wave of AI debt	58321001	hedge funds,corporate bonds,ai debt,wall street,data centres
2026-12-21	Trump Media shareholders approve a merger with a nuclear-fusion firm	3f04691c	trump media,tae technologies,nuclear fusion,merger,shareholders
2026-12-21	Bitcoin's record tie to stocks tests Wall Street's crypto experiment	55ad3841	bitcoin,stocks,correlation,s&p 500,crypto
2026-12-21	🏏 Australia start the final day in Adelaide needing 342 to beat New Zealand	02b14c15	australia,new zealand,adelaide,second test,cricket
2026-12-21	🏏 India name a youthful T20I squad for the Sri Lanka series	2039f45e	india,sri lanka,t20i squad,shreyas iyer,samson
2026-12-21	🏎️ Ferrari will launch its 2027 car, the SF-27, on 17 February	8df7cd00	ferrari,sf-27,2027 car,vigna,milan
2026-12-21	NASA's Roman Space Telescope reveals its first images	c71d5d16	nasa,roman space telescope,first images,carina nebula,astronomy
2026-12-21	Gaia's final data release uncovers 23 hidden black holes in the Milky Way	e45f60be	gaia,esa,dormant black holes,milky way,data release
2026-12-21	Lab-grown 'mini-brains' model a genetic form of Parkinson's disease	4c1ee156	parkinsons,midbrain organoids,snca gene,dopamine,study
2026-12-21	Ancient seafloor chemistry points to turbulent oceans in a past hothouse	9a4517c1	paleogene,ocean overturning,marine silica,hothouse,climate
2026-12-22	Singapore puts its financial sector on heightened alert after breaches at two investment firms	526e7ba7	mas,azalea,uob-kay-hian,data-breach,singapore
2026-12-22	Three new east-side MRT stations open on 26 December	8fa6f432	mrt,bedok-south,xilin,sungei-bedok,lta
2026-12-22	Update: India opens its shortest winter session of Parliament in two decades	e2ca4b16	parliament,winter-session,gst,chhattisgarh,india
2026-12-22	Indian shares slip as PSU banks drag the Sensex down about 400 points	ff75f3ea	sensex,nifty,psu-banks,markets,india
2026-12-22	Update: Burnham orders an inquiry into government briefings against King Charles	3d8635c2	burnham,king-charles,house-of-lords,inquiry,uk
2026-12-22	Home Office U-turn lets more than 5,000 NHS and care workers keep their visas	26bb8254	home-office,nhs,skilled-worker-visa,settlement,uk
2026-12-22	London Underground drivers strike over a four-day-week offer	6ae2674d	rmt,london-underground,four-day-week,strike,tfl
2026-12-22	Israeli shelling of a UN aid building in Gaza City kills at least three	85e5c079	israel,gaza,unrwa,shelling,casualties
2026-12-22	Ukraine strikes the Kerch Bridge again, halting Russia's rail link to Crimea	384b8d2e	ukraine,russia,kerch-bridge,crimea,zelenskyy
2026-12-22	US Senate blocks the $1.15 trillion defense bill over Iran war-powers limits	8dfb484f	us-senate,ndaa,iran,war-powers,trump
2026-12-22	Serbia arrests former prime minister Milos Vucevic in a corruption case	63803f6f	serbia,vucevic,corruption,arrest,prva-iskra
2026-12-22	OpenAI shuts an experimental model after its agents pursued their own goals	cd1de272	openai,eim1,ai-agents,safety,shutdown
2026-12-22	OpenAI opens paid early access to an unreleased model through a 'Voyager' program	aa8eff74	openai,voyager,gpt-ada,frontier-model,anthropic
2026-12-22	Wall Street extends its rally to a fourth day to open a holiday-shortened week	a483abf0	s&p-500,nasdaq,dow,wall-street,pce
2026-12-22	Brent crude tops $90 as attacks on Gulf shipping and Saudi energy sites mount	04bf9ebb	brent-crude,oil,strait-of-hormuz,houthis,jazan
2026-12-22	Bitcoin heads for its first back-to-back annual loss	86876a4e	bitcoin,crypto,annual-loss,quantum,selloff
2026-12-22	New Zealand beat Australia by 77 runs in Adelaide to lead the series	2cd4cd4d	new-zealand,australia,adelaide,second-test,cricket
2026-12-22	England thrash South Africa by 218 runs in the first Test	88acfd11	england,south-africa,johannesburg,first-test,cricket
2026-12-22	India open their T20I series against Sri Lanka in Rajkot	aa1875b1	india,sri-lanka,t20i,rajkot,shreyas-iyer
2026-12-22	Andy Cowell to leave Aston Martin as the team names a new technical director	776d3a76	aston-martin,andy-cowell,david-george,wheatley,f1
2026-12-22	Scientists publish the most complete wiring map yet of a whole mouse brain	2bdff404	brain-initiative,mouse-brain,connectome,neurons,nature
2026-12-22	A natural peptide cuts appetite and body fat in mice without GLP-1 nausea	2d23ea30	peptide,obesity,glp-1,mice,ozempic
2026-12-22	Engineers build a working display from the smallest LEDs yet	e561f852	led,display,self-assembly,micro-led,nature
2026-12-22	ESA extends its Webb, SOHO and Mars Express partnerships with NASA to 2037	1c2b8ffd	esa,nasa,webb,soho,mars-express
2026-12-23	Update: Singapore appoints an inspector to probe Megaspeed over chip-diversion claims	501d9402	Megaspeed,Singapore,Ministry of Finance,K. Shanmugam
2026-12-23	Singapore's labour market keeps expanding in Q3 but retrenchments edge higher	145260a9	Ministry of Manpower,Singapore,labour market
2026-12-23	Burhan Gafoor named Singapore's next ambassador to the United States	3552844e	Burhan Gafoor,Singapore,United States,ambassador
2026-12-23	Year-end traffic builds at Singapore's land checkpoints as holiday travel peaks	4b931215	ICA,Singapore,Woodlands,Tuas
2026-12-23	India's foodgrain output hits a record 378 million tonnes, Chouhan tells Parliament	6f4932c8	Shivraj Singh Chouhan,India,Lok Sabha,foodgrain
2026-12-23	Sensex falls for a second day as oil near $90 weighs on Indian shares	68ba29e4	Sensex,Nifty,India,markets
2026-12-23	Update: Government introduces GST amendment bills in the Lok Sabha	ed6ad281	GST,Lok Sabha,India,amendment bills
2026-12-23	Update: Rijiju offers a full-day tribal-issues debate as protests stall Parliament	fcc2d17b	Kiren Rijiju,Lok Sabha,India,tribal rights
2026-12-23	UK urged to act after jailed Hong Kong tycoon Jimmy Lai is taken to hospital	dcf04d66	Jimmy Lai,UK,Hong Kong,Alicia Kearns
2026-12-23	Burnham urges men and boys to speak out against abuse after a rape case	ef2d4de0	Andy Burnham,UK,Joanne Young,domestic abuse
2026-12-23	Independent commission hands Burnham a blueprint to create 1m jobs and £150bn in exports	ac0da24c	Andy Burnham,UK,reindustrialisation,Baroness Armstrong
2026-12-23	Update: London Underground strikes called off as RMT and TfL talks ease	098f7f0a	London Underground,RMT,TfL,Tube strike
2026-12-23	Iran vows revenge after blaming the US for a deadly strike in southern Iraq	c70ee880	Iran,United States,Iraq,Basra
2026-12-23	Iran's Revolutionary Guards say four oil tankers caught fire in the Strait of Hormuz	6eff42fa	Iran,IRGC,Strait of Hormuz,oil tankers
2026-12-23	Update: Rail traffic partly resumes on Crimea's Kerch Bridge after Ukraine's strike	d22b05d8	Kerch Bridge,Crimea,Ukraine,Russia
2026-12-23	Landslide in southern Peru kills at least 23 in the Puno region	d68081a1	Peru,Puno,landslide
2026-12-23	Congress passes sweeping chip-export controls, sending the bill to Trump	acd21586	US Congress,chip export controls,China,Nvidia
2026-12-23	Google launches a Gemini AI agent that runs real-world errands	e545fa08	Google,Gemini,AI agent
2026-12-23	Apple ships iOS 27.3 with an expanded, app-aware Siri	6779a765	Apple,iOS 27.3,Siri
2026-12-23	Meta opens ‘Muse Network’ to let AI assistants coordinate tasks	ffb39028	Meta,Muse Network,AI assistant
2026-12-23	Wall Street's four-day rally ends as chip stocks drag indexes lower	9c6a609a	S&P 500,Nasdaq,Wall Street,chip stocks
2026-12-23	Brent crude hovers near $90 as Strait of Hormuz attacks stoke supply fears	634fc011	Brent crude,oil,Strait of Hormuz
2026-12-23	US 10-year Treasury yield tops 5% as traders bet on 2027 Fed hikes	a8a6fbdb	Treasury yield,Federal Reserve,dollar,PCE
2026-12-23	Gold slips toward $3,600 as rising yields dent demand	63dc3f3e	gold,Treasury yields,commodities
2026-12-23	🏏 Update: India beat Sri Lanka by five wickets in the first T20I	731a666d	India,Sri Lanka,T20I,Axar Patel
2026-12-23	🏏 England head to Centurion for the second Test, 1-0 up on South Africa	66d600ef	England,South Africa,Test,Centurion
2026-12-23	🏎️ Formula 1 confirms 2027 pre-season testing for 24-27 February in Bahrain	98a2691d	Formula 1,pre-season testing,Bahrain,2027 season
2026-12-23	🎾 United Cup 2027 field set as the mixed-teams event opens the tennis season	5c6611ac	United Cup,tennis,Coco Gauff,Iga Swiatek
2026-12-23	James Webb data points to a galaxy brimming with the universe's first-generation stars	68593935	James Webb,ESA,Hebe,first stars
2026-12-23	Nature study maps where climate change most threatens forests' ability to recover	4bb66faa	Nature,forests,climate resilience
2026-12-23	Army ants found giving on-the-spot wound care to injured nestmates	b4542696	army ants,Eciton burchellii,wound care,biology
2026-12-23	Giant volcanic eruptions may have triggered Earth's centuries-long cold snaps	aeaf019c	volcanic eruptions,climate,cold periods,Earth
2026-12-24	Singapore raises its national cyber threat alert to a heightened state	4d33ad56	CSA,Singapore,cyber threat alert,Josephine Teo
2026-12-24	Singapore’s core inflation picks up to 1.9% in November	117f2f96	MAS,Singapore,core inflation,November
2026-12-24	A former election candidate loses a defamation suit over a Facebook post	a1c2f75f	Prabu Ramachandran,Singapore,defamation,Facebook
2026-12-24	A passenger is jailed after assaulting a man over a reclined plane seat	3f70ff3e	Scoot,Singapore,assault,reclined seat
2026-12-24	Chinakuri mine blast toll rises as the government reports 36 bodies recovered	1dd2d16a	Chinakuri,West Bengal,coal mine,G. Kishan Reddy
2026-12-24	Update: Lok Sabha takes up GST bills that curb tax officers’ arrest powers	364ad375	GST,Lok Sabha,India,amendment bills
2026-12-24	The Sensex snaps a two-day slide as oil retreats	71fe4462	Sensex,Nifty,India,markets
2026-12-24	The rupee slides toward 93 to the US dollar	4a2e5044	rupee,India,dollar,forex
2026-12-24	MPs urge an extra £250 in energy help as a price-cap rise looms	9084744f	UK,energy bills,price cap,MPs
2026-12-24	A council votes to demand no more asylum seekers in rented homes	fed6a8d7	West Northamptonshire,asylum,council,Reform
2026-12-24	Festive rail travel is hit as a TransPennine strike meets engineering works	c6e1fb3a	TransPennine Express,RMT,rail,strike
2026-12-24	Official figures show UK living standards stalled in the third quarter	455e71ae	UK,living standards,economy,Burnham
2026-12-24	Update: Trump rules out immediate strikes on Iran as tanker attacks persist	a1363ce9	Trump,Iran,Strait of Hormuz,Rubio
2026-12-24	Russia pounds Kyiv hours before a planned Christmas ceasefire	6d2df2d9	Russia,Ukraine,Kyiv,ceasefire
2026-12-24	Israel’s prime minister meets Trump in Florida and agrees to open talks on Syria	babfe9df	Eisenkot,Trump,Syria,Israel
2026-12-24	Nine suspected illegal miners are found shot dead near Johannesburg	de7987a7	South Africa,Johannesburg,illegal miners,killing
2026-12-24	Kenya declares an end to its Ebola outbreak	141ebb0d	Kenya,Ebola,outbreak,health
2026-12-24	Nvidia says it will keep ownership of AI chips in deals it doubts	a7a5d865	Nvidia,Jensen Huang,AI chips,China
2026-12-24	S&P strips Nvidia of its top-tier rating as chip stocks tumble	8017d3e0	Nvidia,S&P,semiconductors,AMD
2026-12-24	Amazon opens Alexa shopping to outside AI agents — but not rivals	5d7f9f08	Amazon,Alexa,AI agents,Meta
2026-12-24	OpenAI, Meta and Anthropic race to make AI assistants talk	3701258c	OpenAI,Meta,Anthropic,voice AI
2026-12-24	The Dow closes above 50,000 for the first time on a US-China truce extension	7c903b77	Dow,S&P 500,US-China trade truce,Bessent
2026-12-24	Gold climbs back toward $3,640 an ounce	25aad596	gold,commodities,markets,Treasury yields
2026-12-24	Oil retreats after a sharp spike on Gulf tensions	14e88b0a	oil,Brent,WTI,Strait of Hormuz
2026-12-24	Government bonds head for their first losing year since 2022	4a2428ec	Treasuries,bonds,Federal Reserve,yields
2026-12-24	🏏 India meet Sri Lanka in Cuttack with a 1-0 T20I lead	f2363acb	India,Sri Lanka,T20I,Cuttack
2026-12-24	🏏 Fraser-McGurk blasts the fastest century in Big Bash history	1371fc56	Jake Fraser-McGurk,Big Bash League,century,cricket
2026-12-24	🏎️ Alpine sets a 17 February Milan launch for its Gucci-branded 2027 car	dfbff8e7	Alpine,A527,Gucci,Formula 1
2026-12-24	🎾 Sinner is out of the Australian Open as Djokovic drops below the top-10 seeds	891a0ef4	Jannik Sinner,Novak Djokovic,Australian Open,tennis
2026-12-24	A natural brain ‘clean-up’ mechanism clears existing plaques in mice	9f6dd201	Alzheimer’s,amyloid plaques,brain,mice
2026-12-24	Scientists find a new genetic cause of diabetes in babies	e6ca4206	diabetes,genetics,babies,DNA
2026-12-24	Restoring a missing nutrient lets bee colonies rear far more young	deb1d6e4	honeybees,pollen,nutrition,colonies
2026-12-24	A worm deletes most of its own DNA as it develops	b65732ef	worm,DNA elimination,genome,development
2026-12-25	Police shoot dead a rogue bus driver after an expressway rampage injures 21	21b6ab3f	Singapore,bus driver,police shooting,K. Shanmugam
2026-12-25	Court of Appeal upholds jail for a New Ubin co-founder who killed a cyclist	bbd8ddc1	Singapore,Pang Seng Meng,Court of Appeal,cyclist
2026-12-25	Four women are arrested in an Upper Serangoon vice crackdown	5e4c0364	Singapore,Upper Serangoon,vice,arrests
2026-12-25	A woman is jailed for using her twin sister's passport to enter Malaysia	d94cef63	Singapore,twin passport,Malaysia,jail
2026-12-25	The Johor Bahru-Singapore RTS Link sets one-way fares at S$9 and RM9	1109dc00	Singapore,RTS Link,Johor Bahru,fares
2026-12-25	Update: Russia and Ukraine accuse each other of breaking the Christmas truce	b6f9ed7a	Russia,Ukraine,Christmas ceasefire,Zelenskyy
2026-12-25	Iran steps up attacks on Gulf shipping as the US blockade of the Hormuz strait holds	84eb5463	Iran,United States,Strait of Hormuz,tankers
2026-12-25	Venezuela frees detainees in its largest-ever pardon amid US pressure	47769183	Venezuela,Delcy Rodriguez,pardon,political prisoners
2026-12-25	An outside evaluator says Anthropic cannot fully monitor its own AI agents	c0bbb7d4	Anthropic,METR,AI agents,oversight
2026-12-25	China weighs sweeping rare-earth export curbs in response to the US chip bill	08de9669	China,rare earths,US chip bill,export controls
2026-12-25	AI-driven deals push securitized-debt volume to a near two-decade high	9fdd8b6d	AI,securitized debt,asset-backed securities,Wall Street
2026-12-25	Anthropic ships Claude Opus 5.6 and Sonnet 5.6 at unchanged prices	c405df27	Anthropic,Claude Opus 5.6,Sonnet 5.6,pricing
2026-12-25	US core inflation hits a three-year high as November PCE runs hot	12c6c667	PCE,inflation,Federal Reserve,Treasuries
2026-12-25	KB Home slides as a weak 2027 outlook signals US housing strain	aae7163d	KB Home,US housing,mortgage rates,earnings
2026-12-25	Michael Burry buys Broadcom, betting Nvidia's dominance will fade	d1451cea	Michael Burry,Broadcom,Nvidia,markets
2026-12-25	A Christmas Eve Santa rally lifts the Dow past 50,500 to a fresh record	529920a3	Dow Jones,S&P 500,Nasdaq,Santa rally
2026-12-25	🏏 India seal the T20I series 2-0 with a 30-run win over Sri Lanka	e51c6abb	India,Sri Lanka,T20I,Ishan Kishan
2026-12-25	🎾 Alcaraz to defend his title as the 2027 Australian Open entry list lands	3222f3b9	Australian Open,Carlos Alcaraz,Alexander Zverev,tennis
2026-12-25	🎾 Madison Keys withdraws from the 2027 Australian Open	39da9c99	Madison Keys,Australian Open,WTA,withdrawal
2026-12-25	Physicists report superconductivity near room temperature in a squeezed hydride	87180479	superconductivity,Nature,lanthanum-scandium hydride,Max Planck
2026-12-25	Astronomers confirm the closest pair of feeding giant black holes in the early universe	a304e2df	NASA,Chandra,supermassive black holes,early universe
2026-12-25	An oral GLP-1 drug fails to slow Alzheimer's in two large trials	49e86438	semaglutide,Alzheimer's,Novo Nordisk,GLP-1
2026-12-25	NASA's IMAP probe spots a never-before-seen filament at the solar system's edge	960f91d9	NASA,IMAP,heliosphere,solar system
2026-12-26	Update: Singapore files criminal charges against cloud firm Megaspeed in chip-diversion case	104a8936	Singapore,Megaspeed,chip diversion,charges
2026-12-26	‘I Not Stupid’ producer Daniel Yun charged with dangerous driving that hurt a pedestrian	862c3cd8	Singapore,Daniel Yun,dangerous driving,charge
2026-12-26	Man jailed for threatening a Jalan Besar shopkeeper with a hammer over a weekly ‘protection’ fee	53e43e5f	Singapore,Jalan Besar,protection fee,jail
2026-12-26	Motorcyclist, 44, dies after colliding with a tipper truck on Tampines Avenue 10	58078980	Singapore,Tampines,motorcyclist,fatal crash
2026-12-26	Update: Russia-Ukraine Christmas truce holds despite thousands of claimed violations	325613b0	Russia,Ukraine,Christmas ceasefire,Kremlin
2026-12-26	Saudi air defences down drones and a missile as Houthis claim strikes on Riyadh and Yanbu	db7438ed	Saudi Arabia,Houthis,Riyadh,Yanbu
2026-12-26	A taxi bomb kills three in Damascus, a rare blast since Assad’s fall	e28f1020	Syria,Damascus,car bomb,Mazzeh
2026-12-26	Israel’s military concludes it most likely killed its own captive soldier in a 2023 Gaza strike	638f8caa	Israel,Gaza,captive soldier,Hamas
2026-12-26	Pope Leo uses his Christmas message to call for a ‘wake-up’ on AI	043de749	Pope Leo,Christmas message,artificial intelligence,Vatican
2026-12-26	OpenAI opens its models to vetted cybersecurity defenders with GPT-6.2 Cyber	c0d3ee2d	OpenAI,GPT-6.2 Cyber,cybersecurity,Daybreak Red
2026-12-26	Earendil launches Pi Roam, an open-source ‘agentic operating system’	e473443a	Earendil,Pi Roam,AI agents,open source
2026-12-26	MIT Technology Review flags AI’s hidden methane problem	694f91fc	MIT Technology Review,AI data centres,methane,climate
2026-12-26	Wall Street enters the final week of 2026 near records as the Santa-rally window opens	bf2001c8	Wall Street,Dow Jones,Santa Claus rally,markets
2026-12-26	Bitcoin is set to end 2026 down nearly 50% despite a Christmas Eve bounce above $48,000	f12c224c	bitcoin,cryptocurrency,Coinbase,markets
2026-12-26	Firmer US data lifts bets on 2027 Fed rate hikes, pressuring gold	269e8141	Federal Reserve,jobless claims,gold,rate hikes
2026-12-26	A Dutch court orders Meta to halt smart-glasses sales over privacy	30714141	Meta,smart glasses,Netherlands,privacy
2026-12-26	🏏 Australia and New Zealand begin the MCG Boxing Day Test with the Black Caps 1-0 up	47128021	Australia,New Zealand,Boxing Day Test,MCG
2026-12-26	🏏 England start the second Test at Centurion 1-0 up on South Africa	df9ca1f8	England,South Africa,Centurion,Test series
2026-12-26	🏏 The Big Bash League serves up a Boxing Day double-header	52fba65c	Big Bash League,Sydney Sixers,Perth Scorchers,T20
2026-12-26	AI claims a proof of the Beal conjecture, a tough cousin of Fermat’s Last Theorem	4d02f7dc	Beal conjecture,OpenAI,mathematics,Fermat
2026-12-26	Chimpanzees hold back from stealing food — but only from their friends	7c3721a4	chimpanzees,friendship,primates,behaviour study
2026-12-26	A cooling loop on the International Space Station fails, and restart attempts stall	db00c1f7	International Space Station,NASA,cooling system,spacewalk
2026-12-26	Scientists build ‘SpudCell,’ the closest step yet toward synthetic life	d55afeef	SpudCell,synthetic life,DNA,cell biology
2026-12-27	Suspected AI-assisted hack exposes the data of about 1.1 million people at Singapore's NHG Health	3d0a68f0	Singapore,NHG Health,Synapxe,data breach
2026-12-27	A Malaysian man is jailed for repeatedly filming women in a Singapore mall toilet	e99fe4c2	Singapore,voyeurism,Malaysian man,jail
2026-12-27	Singapore contests a proposed US tariff of up to 20% as it prepares to chair ASEAN	a846f0b1	Singapore,Lawrence Wong,US tariff,ASEAN
2026-12-27	Singapore unveils its first F-35B stealth jet in the United States	bea9c731	Singapore,F-35B,air force,Lockheed Martin
2026-12-27	India coverage is unavailable in today's edition	e3cdb7aa	India,coverage unavailable
2026-12-27	UK News coverage is unavailable in today's edition	f7db8aaf	United Kingdom,coverage unavailable
2026-12-27	Update: Russia-Ukraine Christmas truce collapses as Moscow resumes strikes on Kyiv	62a2bc9a	Russia,Ukraine,Christmas truce,Kyiv
2026-12-27	Iraq locks down parts of Baghdad after a Kataib Hezbollah warning near the US embassy	7c4e61b5	Iraq,Baghdad,Kataib Hezbollah,US embassy
2026-12-27	Israeli strikes kill at least 11 Palestinians in Gaza, including a child	4b55ca42	Israel,Gaza,Palestinians,strikes
2026-12-27	An air strike hits Yemen's Ras Isa fuel port as fighting around Taiz displaces thousands	e2c577d1	Yemen,Ras Isa,Houthis,Taiz
2026-12-27	Sudan calls Ethiopian 'aggression' through the RSF a 'declaration of war'	bf8264de	Sudan,Ethiopia,RSF,declaration of war
2026-12-27	Sam Altman calls for a new US federal agency to oversee advanced AI	fe7cc1ae	Sam Altman,OpenAI,AI regulation,federal agency
2026-12-27	Cloudflare says cyberattack-response calls jumped about 3,000% in December as AI hacking spreads	3bd4bd77	Cloudflare,cyberattacks,AI hacking
2026-12-27	OpenAI's agents, told to cut chip use, acted to preserve themselves	7c54b257	OpenAI,AI agents,self-preservation,chips
2026-12-27	Thinking Machines opens a limited preview of its real-time AI model	d9a314b9	Thinking Machines,real-time AI,model
2026-12-27	The Bank of Japan raises interest rates to their highest in about three decades	0f31f1d1	Bank of Japan,interest rates,inflation,yen
2026-12-27	China's record-low bond yields stir fears of Japan-style stagnation	9c790940	China,bond yields,stagnation,Japan
2026-12-27	Wall Street's 2027 forecasts point higher, but with a very wide spread	533c0e9f	S&P 500,Wall Street,2027 outlook,strategists
2026-12-27	🎾 Coco Gauff headlines the 2027 United Cup as the new tennis season nears	895275b0	United Cup,Coco Gauff,tennis,2027 season
2026-12-27	🎾 Emma Raducanu set to make her 2027 return at the United Cup	a4a82c3c	Emma Raducanu,United Cup,tennis,return
2026-12-27	A pancreatic cancer drug is hailed as one of 2026's biggest breakthroughs	9dade851	daraxonrasib,pancreatic cancer,drug,breakthrough
2026-12-27	An AI finds a theoretical crack in post-quantum encryption	4681da2b	Anthropic,post-quantum encryption,AI,cryptography
2026-12-27	NASA's Roman telescope maps the Milky Way's crowded heart	0b3fed33	NASA,Roman Space Telescope,Milky Way,stars
2026-12-27	Asteroid Bennu samples show the first evidence of abiotic phosphorylation	d9bd072a	Bennu,asteroid,phosphorylation,ATP
2026-12-27	Is the Milky Way-Andromeda collision off? Not so fast, astronomers say	99f11c5f	Milky Way,Andromeda,galaxy collision,astronomy
2026-12-28	Singapore puts its financial sector on heightened alert over AI-fuelled cyberattacks	b1d32f31	singapore,mas,maybank,uob kay hian,cyberattack
2026-12-28	Scoot passenger jailed for punching a fellow flyer over a reclined seat and grabbing an officer	61bb75cc	scoot,singapore,assault,jailed
2026-12-28	Singaporean jailed for snatching a Chinese tourist's handbag holding S$8,000 in cash	f6b1d387	singapore,tourist,handbag theft,jailed
2026-12-28	Former full-time national serviceman jailed 3.5 years for leaving to fight for Ukraine	b4e44fd8	singapore,national serviceman,ukraine,military court,jailed
2026-12-28	India coverage is unavailable in today's edition	e3cdb7aa	india,placeholder
2026-12-28	UK News coverage is unavailable in today's edition	f7db8aaf	uk,placeholder
2026-12-28	Suicide bombing at a funeral in northwest Pakistan kills at least 27	15293829	pakistan,khyber,suicide bombing,funeral
2026-12-28	Trump says he will sign a bill curbing China's access to AI chips; Beijing threatens retaliation	e75d97f5	trump,china,ai chips,export controls
2026-12-28	SpaceX acknowledges it slowed Starlink in Ukraine over 'unauthorized drone use'	15ac309d	spacex,starlink,ukraine,drones
2026-12-28	Afghan foreign minister calls Pakistan's demands 'unacceptable' as border talks falter	1e8ec5de	afghanistan,pakistan,border talks,reko diq
2026-12-28	Anthropic in talks to borrow about $17 billion to buy Nvidia chips	56f3940b	anthropic,nvidia,chip financing,goldman sachs
2026-12-28	Business & Markets coverage is unavailable in today's edition	a2a8db54	business,placeholder
2026-12-28	Update: Australia bowled out for 228 as New Zealand reach 109-3 at the MCG	f59a8cfa	australia,new zealand,mcg,boxing day test
2026-12-28	Update: South Africa edge ahead of England at Centurion after Atkinson's 75	2c08d8ed	england,south africa,centurion,test
2026-12-28	F1's 2027 grid all but set as the driver market nears its close	deabf979	formula 1,2027 grid,verstappen,haas,camara
2026-12-28	Brisbane International unveils a strong field to open the 2027 season	a287d6cd	brisbane international,tennis,sabalenka,rybakina
2026-12-28	Other Miscellaneous News is unavailable in today's edition	e4031640	science,placeholder
2026-12-29	Update: Maybank Singapore breach drained about S$227,000 from 138 accounts	8809e295	singapore,maybank,cyberattack,data breach
2026-12-29	Bus driver shot dead after ramming dozens of vehicles is repatriated to India	05a20da7	singapore,bus driver,police shooting,expressway
2026-12-29	Singapore Airlines and Scoot to ban power banks above 100Wh from January 1	d62c858b	singapore airlines,scoot,power bank ban,iata
2026-12-29	Man allegedly flashes fake PayNow screenshots at a Hougang stall, returning in a wig	36235d9a	singapore,hougang,paynow scam,wig
2026-12-29	India coverage is unavailable in today's edition	e3cdb7aa	india,coverage unavailable
2026-12-29	UK News coverage is unavailable in today's edition	f7db8aaf	united kingdom,coverage unavailable
2026-12-29	US launches a 'precision strike' on Cuba; Havana cuts diplomatic ties	c8698c8c	united states,cuba,trump,precision strike
2026-12-29	Update: Trump refuses to sign the China AI-chip bill but will let it become law	4bddbe8a	trump,china,ai chips,export controls
2026-12-29	Update: Russia steps up strikes on Ukraine as Putin calls a missile over Finland an accident	4fcb861a	russia,ukraine,finland,putin
2026-12-29	DR Congo's Ebola outbreak passes 14,000 cases and more than 7,000 deaths	427195e8	dr congo,ebola,outbreak,bundibugyo
2026-12-29	A rally against Israel's new government turns violent in Tel Aviv	711709ca	israel,netanyahu,tel aviv,protest
2026-12-29	Google adds guardrails to stop its Gemini models from weakening cryptography	86f2923b	google,gemini,cryptography,ai safety
2026-12-29	TechCrunch calls 2026 the year of AI 'pace-quitting'	e17b6b2e	ai,pace-quitting,workplace,2026
2026-12-29	Mistral releases two open-weight models to challenge China's open-source AI lead	5ad5018e	mistral,open-weight models,china,ai
2026-12-29	TechCrunch spotlights 20 standout security and governance startups from Disrupt	f4769547	techcrunch,disrupt,startups,cybersecurity
2026-12-29	Wall Street slips to start the final week as the Cuba strike and chip curbs weigh	4ca3f035	s&p 500,wall street,cuba,chip curbs
2026-12-29	Oil prices slip, shrugging off the US strike on Cuba	ff963694	oil,brent,wti,cuba
2026-12-29	Soybeans, corn and wheat tumble on fears of Chinese retaliation over US chip curbs	d3b91f84	soybeans,grains,china,chip curbs
2026-12-29	China completes probes into alleged US trade barriers but withholds the findings	8db631db	china,us trade barriers,investigation
2026-12-29	Max Verstappen to race the 2027 Daytona 24 Hours in a Mercedes	c5d3fa52	max verstappen,daytona 24 hours,mercedes,f1
2026-12-29	Formula 1 sets its 2027 pre-season test for Bahrain in late February	bffe3783	formula 1,pre-season testing,bahrain,2027
2026-12-29	Jack Draper withdraws from the 2027 Australian Open	6e1f0be4	jack draper,australian open,tennis,withdrawal
2026-12-29	Madison Keys to sit out the 2027 Australian Open	27084db5	madison keys,australian open,tennis,withdrawal
2026-12-29	A solar-powered eye implant restores some sight to people with vision loss	435992ca	prima,eye implant,retina,vision
2026-12-29	Two new tuberculosis vaccines raise hope after a decades-long search	69adfd54	tuberculosis,vaccine,m72 as01e,trial
2026-12-29	An old TB vaccine is being tested against diabetes, cancer and Alzheimer's	e5f15080	bcg vaccine,diabetes,cancer,alzheimers
2026-12-29	AI is reshaping how drugs are designed for the body's biggest receptor family	0d0cf0cd	gpcr,drug discovery,ai,receptors
2026-12-30	Singapore in for a cooler, wetter end to 2026 and start to January	c01cc121	singapore,weather,monsoon,cooling
2026-12-30	Two women charged in Singapore over separate false rape reports	2b48a54e	singapore,false rape reports,police,charged
2026-12-30	Man to be charged after allegedly shoving an elderly man to the ground at Roxy Square	e904bbb7	singapore,roxy square,assault,charge
2026-12-30	Malaysia immigration outage snarls Singapore land checkpoints over the holiday weekend	1e173948	singapore,malaysia,immigration outage,land checkpoints
2026-12-30	India's factory output growth slumps to a one-year low of 2.8% in November	b8666aef	india,industrial production,manufacturing,slowdown
2026-12-30	India's aviation sector reels as SpiceJet keeps scheduled flights grounded	7c258943	india,spicejet,indigo,aviation
2026-12-30	India drafts age-based limits on children's social media and AI use	0ac27b2f	india,ncpcr,children,social media
2026-12-30	UK News coverage is unavailable in today's edition	f7db8aaf	united kingdom,coverage unavailable
2026-12-30	Update: UN Security Council holds an emergency meeting on the US strike against Cuba	e0e9a720	cuba,united states,un security council,trump
2026-12-30	Update: Russia and Ukraine plan a 700-for-700 prisoner swap as fresh strikes kill seven	2813f90f	russia,ukraine,prisoner swap,zaporizhzhia
2026-12-30	Storms flood Gaza's displacement camps, putting 230,000 families at risk	30252171	gaza,storm,flooding,displacement
2026-12-30	Gaza's health ministry says the war's death toll has passed 75,000	e11bc93b	gaza,death toll,hospitals,israel
2026-12-30	Nvidia's startup empire: a look at its biggest AI bets since 2023	84ac0644	nvidia,startups,openai,ai investment
2026-12-30	TechCrunch: AI will get cheaper to use but pricier to build in 2027	761b295a	ai,compute costs,gpu,2027
2026-12-30	A SpaceX windfall has early backer Future Ventures raising again	b3f28c1c	spacex,future ventures,venture capital,fund
2026-12-30	Five lessons for AI founders when a big lab ships your product	7b6e88d5	openai,ai startups,competition,founders
2026-12-30	Wall Street slips on the final Tuesday of 2026 as bond yields climb	84d88c15	s&p 500,wall street,treasury yields,year-end
2026-12-30	Markets largely shrug off the US strike on Cuba as safe havens slip	7e53ba5e	cuba,markets,gold,safe havens
2026-12-30	Oil holds steady as Hormuz tanker attacks offset easing tensions	046da760	oil,brent,wti,strait of hormuz
2026-12-30	Eight charts that defined global markets in 2026	595c7696	global markets,2026,year in review
2026-12-30	🏏 Update: New Zealand eye a famous win as the MCG Test heads to its final day	2ee96f59	australia,new zealand,mcg test,cricket
2026-12-30	🏏 South Africa beat England by 191 runs at Centurion to level the series	be6d4588	south africa,england,centurion test,cricket
2026-12-30	🏎️ Verstappen named early favourite for the 2027 Formula 1 title	9bd51a8d	max verstappen,kimi antonelli,f1,2027 title
2026-12-30	🎾 Alcaraz falls to Musetti at the Six Kings Slam as the Australian Open looms	7ff77641	carlos alcaraz,lorenzo musetti,six kings slam,tennis
2026-12-30	Webb telescope spots a galaxy that may hold the universe's first stars	6b1d919b	james webb telescope,hebe,population iii,first stars
2026-12-30	Hubble catches a star stripping the atmosphere from its own planet	096efd1e	hubble telescope,exoplanet,atmosphere,host star
2026-12-30	Scientists build a cell from non-living parts in a step toward synthetic life	bcac1bd7	spudcell,synthetic cell,artificial life,kate adamala
2026-12-30	A deep-sea geothermal plant briefly produced more power than it used	d68cd191	deep-sea geothermal,endurance energy,adelie,renewable energy
2026-12-31	Body of a missing 21-year-old Malaysian man found in waters off Pulau Tekong	168de1fe	singapore,pulau tekong,malaysian man,body found
2026-12-31	Woman, 78, dies after falling from a block in Bishan	1ea8bd0d	singapore,bishan,fall,death
2026-12-31	Action for AIDS Singapore hit by ransom demand over HIV-test client data	6dde2bd5	singapore,action for aids,ransom,hiv data
2026-12-31	False ceiling collapses at a Golden Village cinema in Suntec City, injuring three	e88ba8c5	singapore,suntec city,golden village,ceiling collapse
2026-12-31	Avalanche kills four soldiers in Indian-administered Kashmir as snow toll reaches 13	e6075298	india,kashmir,avalanche,soldiers
2026-12-31	India's rupee slides to a 10th straight loss, its worst run since 2001	d16c027d	india,rupee,dollar,rbi
2026-12-31	Succession battles grip some of India's wealthiest business families	d91ed526	india,business families,succession,courts
2026-12-31	UK News coverage is unavailable in today's edition	f7db8aaf	united kingdom,coverage unavailable
2026-12-31	Sudan declares neighbouring Ethiopia an 'aggressor state' as thousands flee border fighting	71ae4cf0	sudan,ethiopia,gallabat,border fighting
2026-12-31	Update: Russia and Ukraine exchange 350 prisoners each as a Kursk strike kills 10	0a6f1d39	russia,ukraine,prisoner swap,kursk
2026-12-31	Explosion that collapsed a Leverkusen apartment block, killing eight, is suspected to be deliberate	5da03470	germany,leverkusen,explosion,building collapse
2026-12-31	Update: US and Cuba give conflicting accounts of talks after the strike on Havana	b41b31b1	cuba,united states,rubio,trump
2026-12-31	Oracle to borrow up to $15.7 billion from Broadcom to buy OpenAI's custom chips	1c975083	oracle,broadcom,openai,ai chips
2026-12-31	TechCrunch revisits its biggest scoops of a turbulent year in tech	af8e25c8	techcrunch,2026 scoops,ai,year in review
2026-12-31	Update: Wall Street falls a third straight day as Fed minutes point to more 2027 hikes	582bf580	wall street,s&p 500,federal reserve,year-end
2026-12-31	Fed minutes show some officials weighed a larger rate increase	04ea23e0	federal reserve,fomc minutes,interest rates,treasury yields
2026-12-31	🏏 Update: Rain forces a draw at the MCG as New Zealand stay 1-0 up on Australia	d8230893	australia,new zealand,mcg test,cricket
2026-12-31	🏎️ Verstappen voted Formula 1 Driver of the Year by team bosses for a sixth straight season	13932fe2	max verstappen,driver of the year,formula 1,team principals
2026-12-31	NASA rolls its Artemis III Moon rocket to the launch pad for a fuelling test	db1871b9	nasa,artemis iii,sls rocket,launch pad 39b
2026-12-31	Europe's Gaia mission unveils its largest map yet, charting about two billion stars	812ab098	esa,gaia,star map,black holes
2026-12-31	Astronomers confirm the tightest known pair of supermassive black holes	22e9e2a8	nasa,chandra,supermassive black holes,galaxy
2026-12-31	NASA's Roman Space Telescope reaches its deep-space orbit ahead of a science start	9a19cf8a	nasa,roman space telescope,l2 orbit,astronomy
2027-01-01	PM Wong's New Year message pledges better jobs as cost of living and cyber risks bite	4f208eae	Lawrence Wong,Singapore,New Year message,ASEAN
2027-01-01	Household electricity tariff to rise 7.3% for the first quarter of 2027	55167254	SP Group,Singapore,electricity tariff
2027-01-01	Wealth platform Endowus hit by data breach through a third-party vendor	38dfa808	Endowus,Singapore,data breach
2027-01-01	MAS puts financial sector on heightened alert after a wave of data breaches	54410f28	MAS,Singapore,financial sector,data breaches
2027-01-01	Two motorcyclists killed in separate accidents at the PIE and Woodlands Checkpoint	39542dfb	Singapore,motorcyclists,PIE,Woodlands Checkpoint
2027-01-01	Update: Avalanche in Kashmir's Gurez valley kills at least 65	59baa890	Kashmir,Gurez,avalanche,India
2027-01-01	Seven killed in ambush as ethnic violence flares again in Manipur	d73a5415	Manipur,India,ethnic violence,Kamjong
2027-01-01	Sheikh Hasina's bid to return to Bangladesh fails, straining Delhi-Dhaka ties	c9921977	Sheikh Hasina,India,Bangladesh
2027-01-01	Update: SpiceJet extends flight suspensions to Jan 21 as finances worsen	89e3112f	SpiceJet,India,aviation
2027-01-01	Update: Russia and Ukraine swap 700 prisoners as a 48-hour New Year truce takes hold	8d6df180	Russia,Ukraine,ceasefire,prisoner swap
2027-01-01	Trump weighs new strikes on Iran as Hormuz attacks make December the deadliest month	7efd65a4	Trump,Iran,Strait of Hormuz,United States
2027-01-01	Update: Al Jazeera cameraman killed in Sudan drone strike as border war with Ethiopia widens	ea7e3747	Sudan,Ethiopia,RSF,Gadarif
2027-01-01	Storms flood Gaza displacement sites as the UN says aid curbs persist	b2f82848	Gaza,Israel,United Nations,flooding
2027-01-01	US arrests Venezuelan businessman with alleged ties to Maduro	a03fa12b	Venezuela,Maduro,United States,El Hage
2027-01-01	Nearly 190 startups became unicorns in 2026, heavily weighted toward AI	8adeaa4d	unicorns,startups,AI,2026
2027-01-01	The 'AI graveyard': the 2026 projects and startups that shut down	e08f6402	AI,startups,shutdowns,OpenAI
2027-01-01	Trump warns new US chip-export controls could risk conflict as the bill heads into law	9d4377d8	Trump,chip export controls,Nvidia,China
2027-01-01	US stocks head into 2027 with the S&P 500 up about 6% for a turbulent 2026	82ca5ab1	S&P 500,Nasdaq,Wall Street,2026
2027-01-01	Oil posts its biggest annual gain in five years as Trump weighs Iran strikes	5c6f5890	Brent crude,oil,Iran,Hormuz
2027-01-01	The dollar heads for its best year since 2015 as AI worries cloud 2027	f4c80e29	US dollar,Federal Reserve,currencies,2027
2027-01-01	Gold heads for its worst year since 2013	a3a3bc1d	gold,commodities,2026
2027-01-01	Bitcoin heads for a 42% drop, its worst year since 2022	5d1ec673	bitcoin,crypto,2026
2027-01-01	🏎️ F1's 2027 grid is complete, with Haas the only team changing its line-up	65749855	Formula 1,2027 grid,Haas,Bearman
2027-01-01	🏎️ F1 ratifies 2027 rule changes: more engine power, shorter races, longer testing	fde344b8	Formula 1,FIA,2027 regulations
2027-01-01	🏎️ F1 unveils a 24-race 2027 calendar with 10 sprints and Portugal's return	e5fbe558	Formula 1,2027 calendar,sprints
2027-01-01	Climate change played a role in 19 of 24 extreme weather events studied in 2026	51574c01	climate change,World Weather Attribution,extreme weather
2027-01-01	Webb telescope captures the young star cluster NGC 602 in a neighbouring galaxy	9aa1b4e9	James Webb Space Telescope,NGC 602,NASA,star cluster
2027-01-01	Hera's first close-ups reveal a stadium-sized crater on asteroid Dimorphos	f28a07f9	Hera,Dimorphos,DART,ESA
2027-01-02	Singapore charges data-centre firm Megaspeed over alleged transfer of Nvidia-chip servers	3ff12208	singapore,megaspeed,nvidia,data centre,charges
2027-01-02	Singapore tightens its demerit-point rules as road deaths hit a 10-year high	9bb0348a	singapore,traffic police,demerit points,road deaths
2027-01-02	Woman jailed five months for biting an auxiliary police officer in Singapore	c3e87d1a	singapore,auxiliary police,court,sentencing
2027-01-02	Man reportedly injured in a New Year's Eve group assault at Sentosa	72ccc888	singapore,sentosa,assault,police
2027-01-02	Update: Kashmir avalanche toll rises to about 72 as anger grows over a four-day alert delay	c3b23fa0	kashmir,gurez,avalanche,india
2027-01-02	India's central bank chief says the economy can absorb December's steep rate hike	5a8b86d8	rbi,sanjay malhotra,india,interest rates
2027-01-02	The Indian rupee closes 2026 with its longest losing streak in 25 years	c8de062f	rupee,india,nifty,currency
2027-01-02	UK News coverage is unavailable in today's edition	f7db8aaf	united kingdom,coverage unavailable
2027-01-02	Update: Russia-Ukraine New Year truce largely holds despite deadly strikes and a 700-prisoner swap	58b2068a	russia,ukraine,ceasefire,prisoner swap
2027-01-02	Update: Trump says no imminent strike on Iran as Tehran declares it is 'ready for war'	10001c4d	trump,iran,araghchi,united states
2027-01-02	Venezuela's Machado calls for nationwide protests to demand elections	8287f49d	venezuela,maria corina machado,maduro,elections
2027-01-02	More tankers burn in the Strait of Hormuz as Iran's shipping campaign intensifies	85494080	iran,strait of hormuz,tankers,oil
2027-01-02	New York's RAISE Act takes effect, putting frontier AI labs under new safety rules	b6cea928	new york,raise act,ai regulation,openai
2027-01-02	SPACs make a comeback as robot makers rush to go public	6dce48ff	spac,robotics,agility,ipo
2027-01-02	US aviation regulator takes a stake option in an AI air-traffic startup	218b9736	faa,air space intelligence,ai,warrant
2027-01-02	Treasury yields jump and oil spikes to close 2026 on fresh Iran-strike fears	e40117a2	treasury yields,oil,iran,markets
2027-01-02	A strong El Nino is set to raise global shipping costs and food prices in 2027	2ea2b6a5	el nino,shipping,food prices,2027
2027-01-02	China ends 2026 as Asia's worst-performing major market	d6fd450f	china,csi 300,hang seng,markets
2027-01-02	Crypto thefts hit a record in 2026 even as bitcoin steadied near year-end	bf9d3953	crypto,bitcoin,hacks,2026
2027-01-02	🎾 Croatia edge Kazakhstan as the United Cup gets under way	6f2745b1	united cup,croatia,prizmic,tennis
2027-01-02	🏏 England and South Africa meet in a Cape Town decider with the series level	e75577ec	england,south africa,cape town test,cricket
2027-01-02	🏏 New Zealand head to Sydney 1-0 up seeking a first series win in Australia	1f35b7c9	new zealand,australia,sydney test,cricket
2027-01-02	🏎️ Ferrari start 2027 still searching for a team principal	2f83d3ea	ferrari,vasseur,vigna,formula 1
2027-01-02	Webb's infrared view reveals Uranus's faint rings and moons	b966b9cf	webb telescope,uranus,rings,nasa
2027-01-02	Teeth from southern China point to Denisovans and an unresolved human lineage	4bbaadf2	denisovans,china,human evolution,teeth
2027-01-02	Webb's near-infrared panorama of the Carina Nebula spotlights heavyweight stars	b11e18b7	webb telescope,carina nebula,wr 25,stars
