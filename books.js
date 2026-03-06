// IP NEWS CHALLENGE - Adaptation Database
// Each entry has 6 progressive clues. Players guess the TV show or film title.
// Fields: title, year, network, source, alternates, clues[]

// ── RECENT TV ────────────────────────────────────────────────────────────────
// Recent (2021+) popular TV series adapted from books
const RECENT_TV = [
  {
    title: "SHOGUN",
    year: 2024,
    network: "FX / Hulu",
    source: "Based on James Clavell's novel (1975)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Historical drama set in feudal Japan" },
      { label: "Premiered",       text: "2024" },
      { label: "Setting",         text: "16th-century Japan during a period of warring warlords and political treachery" },
      { label: "Plot",            text: "A shipwrecked European navigator becomes entangled in the deadly power struggles between Japanese lords and their samurai" },
      { label: "Source Material", text: "Adapted from a sweeping 1975 epic novel by an Australian-British author — the same story was first adapted for TV in 1980" },
      { label: "Giveaway",        text: "Hiroyuki Sanada stars as Lord Yoshii Toranaga alongside Cosmo Jarvis in this Emmy-sweeping FX series" }
    ]
  },
  {
    title: "DAISY JONES AND THE SIX",
    year: 2023,
    network: "Prime Video",
    source: "Based on Taylor Jenkins Reid's novel (2019)",
    alternates: ["Daisy Jones & the Six", "Daisy Jones & The Six"],
    clues: [
      { label: "Genre",           text: "Music drama told in a documentary interview style" },
      { label: "Premiered",       text: "2023" },
      { label: "Setting",         text: "The 1970s Los Angeles and touring rock music scene" },
      { label: "Plot",            text: "The rise and mysterious breakup of a fictional band at the height of their fame, reconstructed through interviews decades later" },
      { label: "Source Material", text: "Based on Taylor Jenkins Reid's 2019 novel, told entirely in oral history format" },
      { label: "Giveaway",        text: "Riley Keough and Sam Claflin lead this Prime Video miniseries whose title is the name of the band" }
    ]
  },
  {
    title: "LESSONS IN CHEMISTRY",
    year: 2023,
    network: "Apple TV+",
    source: "Based on Bonnie Garmus's novel (2022)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Period drama and dark comedy" },
      { label: "Premiered",       text: "2023" },
      { label: "Setting",         text: "Early 1960s suburban California" },
      { label: "Plot",            text: "A serious female chemist is sidelined from her research career and unexpectedly ends up hosting a cooking show — which she treats as a science class" },
      { label: "Source Material", text: "Based on Bonnie Garmus's debut novel, a #1 New York Times bestseller" },
      { label: "Giveaway",        text: "Brie Larson plays Elizabeth Zott, who tells her TV audience 'cooking is chemistry' in this Apple TV+ limited series" }
    ]
  },
  {
    title: "ALL THE LIGHT WE CANNOT SEE",
    year: 2023,
    network: "Netflix",
    source: "Based on Anthony Doerr's novel (2014)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "World War II historical drama" },
      { label: "Premiered",       text: "2023" },
      { label: "Setting",         text: "Occupied France during the final years of World War II, centered on the walled city of Saint-Malo" },
      { label: "Plot",            text: "A blind French girl and a young German soldier are connected across enemy lines by radio broadcasts" },
      { label: "Source Material", text: "Based on Anthony Doerr's Pulitzer Prize-winning novel" },
      { label: "Giveaway",        text: "Aria Mia Loberti stars as Marie-Laure in this four-episode Netflix miniseries" }
    ]
  },
  {
    title: "SLOW HORSES",
    year: 2022,
    network: "Apple TV+",
    source: "Based on Mick Herron's Slough House series (2010–)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "British spy thriller" },
      { label: "Premiered",       text: "2022" },
      { label: "Setting",         text: "London — primarily a rundown MI5 backwater office known as Slough House" },
      { label: "Plot",            text: "Disgraced MI5 agents who've made career-ending blunders are exiled to a dead-end department, but keep stumbling into real conspiracies" },
      { label: "Source Material", text: "Based on Mick Herron's Jackson Lamb espionage novel series" },
      { label: "Giveaway",        text: "Gary Oldman plays the slovenly, brilliant Jackson Lamb in this critically acclaimed Apple TV+ spy series" }
    ]
  },
  {
    title: "DISCLAIMER",
    year: 2024,
    network: "Apple TV+",
    source: "Based on Renée Knight's novel (2015)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Psychological thriller" },
      { label: "Premiered",       text: "2024" },
      { label: "Setting",         text: "London and the Italian coast, moving between past and present" },
      { label: "Plot",            text: "A successful documentary filmmaker discovers a novel in her home whose plot exposes a shocking secret from her past" },
      { label: "Source Material", text: "Based on Renée Knight's 2015 debut thriller novel" },
      { label: "Giveaway",        text: "Alfonso Cuarón wrote and directed this seven-episode Apple TV+ series starring Cate Blanchett and Kevin Kline" }
    ]
  },
  {
    title: "PACHINKO",
    year: 2022,
    network: "Apple TV+",
    source: "Based on Min Jin Lee's novel (2017)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Multigenerational family epic" },
      { label: "Premiered",       text: "2022" },
      { label: "Setting",         text: "Japanese-occupied Korea, Japan, and New York across several decades from the 1930s to 1989" },
      { label: "Plot",            text: "A Korean family's saga of love, sacrifice, and identity unfolds across four generations as they navigate discrimination and survival in Japan" },
      { label: "Source Material", text: "Based on Min Jin Lee's 2017 novel longlisted for the National Book Award" },
      { label: "Giveaway",        text: "The title refers to a Japanese pinball-style gambling game central to the family's livelihood in this Apple TV+ series" }
    ]
  },
  {
    title: "FLEISHMAN IS IN TROUBLE",
    year: 2022,
    network: "FX / Hulu",
    source: "Based on Taffy Brodesser-Akner's novel (2019)",
    alternates: ["Fleishman Is in Trouble"],
    clues: [
      { label: "Genre",           text: "Satirical comedy-drama" },
      { label: "Premiered",       text: "2022" },
      { label: "Setting",         text: "New York City — hospitals, dating apps, and Upper East Side apartments" },
      { label: "Plot",            text: "A recently divorced Manhattan doctor suddenly has full custody when his ex-wife vanishes, forcing him to confront the true story of his marriage" },
      { label: "Source Material", text: "Based on Taffy Brodesser-Akner's debut 2019 novel with a surprising narrative perspective" },
      { label: "Giveaway",        text: "Jesse Eisenberg plays Toby Fleishman and Claire Danes plays his ex-wife Rachel in this FX/Hulu limited series" }
    ]
  },
  {
    title: "STATION ELEVEN",
    year: 2021,
    network: "HBO Max",
    source: "Based on Emily St. John Mandel's novel (2014)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Post-apocalyptic drama" },
      { label: "Premiered",       text: "2021" },
      { label: "Setting",         text: "The Great Lakes region, twenty years after a flu pandemic wipes out most of civilization" },
      { label: "Plot",            text: "Survivors of a catastrophic pandemic are connected across time through a traveling theater troupe that performs Shakespeare" },
      { label: "Source Material", text: "Based on Emily St. John Mandel's 2014 novel set before and after a global pandemic" },
      { label: "Giveaway",        text: "A Shakespearean troupe performs under the motto 'survival is insufficient' in this visually stunning HBO Max miniseries" }
    ]
  },
  {
    title: "SILO",
    year: 2023,
    network: "Apple TV+",
    source: "Based on Hugh Howey's Wool trilogy (2012)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Dystopian sci-fi thriller" },
      { label: "Premiered",       text: "2023" },
      { label: "Setting",         text: "An underground silo in a post-apocalyptic future — 144 levels housing humanity's last survivors" },
      { label: "Plot",            text: "In a society where stepping outside means death, a sheriff uncovers dangerous truths about the world her people have been told about" },
      { label: "Source Material", text: "Adapted from Hugh Howey's self-published novel series, originally titled 'Wool'" },
      { label: "Giveaway",        text: "Rebecca Ferguson stars as Juliette, a mechanical engineer turned sheriff, in this Apple TV+ series" }
    ]
  },
  {
    title: "BRIDGERTON",
    year: 2020,
    network: "Netflix",
    source: "Based on Julia Quinn's Bridgerton novel series (2000–)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Regency-era romance drama" },
      { label: "Premiered",       text: "2020" },
      { label: "Setting",         text: "London's high society during the Regency period" },
      { label: "Plot",            text: "The eight siblings of a prominent aristocratic family navigate the competitive London marriage season, watched over by an anonymous gossip columnist" },
      { label: "Source Material", text: "Based on Julia Quinn's bestselling romance novel series featuring one sibling per book" },
      { label: "Giveaway",        text: "Lady Whistledown's Society Papers narrates each season of this Shonda Rhimes-produced Netflix period drama" }
    ]
  },
  {
    title: "MAID",
    year: 2021,
    network: "Netflix",
    source: "Based on Stephanie Land's memoir (2019)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Social realist drama" },
      { label: "Premiered",       text: "2021" },
      { label: "Setting",         text: "The Pacific Northwest — cleaning wealthy homes while navigating shelters and welfare offices" },
      { label: "Plot",            text: "A young mother flees an abusive relationship with nothing, and struggles to survive while working as a house cleaner" },
      { label: "Source Material", text: "Based on Stephanie Land's 2019 memoir about single motherhood and low-wage work in America" },
      { label: "Giveaway",        text: "Margaret Qualley plays Alex in this 10-episode Netflix limited series where real-life mother Andie MacDowell plays her unstable mom" }
    ]
  },
  {
    title: "THE TATTOOIST OF AUSCHWITZ",
    year: 2024,
    network: "Peacock / Sky",
    source: "Based on Heather Morris's novel (2018)",
    alternates: ["Tattooist of Auschwitz"],
    clues: [
      { label: "Genre",           text: "World War II historical drama" },
      { label: "Premiered",       text: "2024" },
      { label: "Setting",         text: "Auschwitz-Birkenau concentration camp during World War II" },
      { label: "Plot",            text: "A Slovakian Jewish prisoner assigned to tattoo ID numbers on incoming inmates falls in love with a woman prisoner" },
      { label: "Source Material", text: "Based on Heather Morris's 2018 bestselling novel inspired by the true story of Lale Sokolov" },
      { label: "Giveaway",        text: "Harvey Keitel plays the elderly Lale Sokolov recounting his story in this Peacock six-episode miniseries" }
    ]
  },
  {
    title: "THE SYMPATHIZER",
    year: 2024,
    network: "HBO / Max",
    source: "Based on Viet Thanh Nguyen's novel (2015)",
    alternates: ["Sympathizer"],
    clues: [
      { label: "Genre",           text: "Satirical spy drama" },
      { label: "Premiered",       text: "2024" },
      { label: "Setting",         text: "The fall of Saigon in 1975, then Los Angeles and back to Vietnam" },
      { label: "Plot",            text: "A communist spy embedded in the South Vietnamese army flees to America and continues his double life while writing a confession under duress" },
      { label: "Source Material", text: "Based on Viet Thanh Nguyen's Pulitzer Prize-winning debut novel (2015)" },
      { label: "Giveaway",        text: "Hoa Xuande plays The Captain in this HBO limited series directed by Park Chan-wook, with Robert Downey Jr. playing multiple characters" }
    ]
  },
  {
    title: "WE WERE THE LUCKY ONES",
    year: 2024,
    network: "Hulu",
    source: "Based on Georgia Hunter's novel (2017)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "World War II family drama" },
      { label: "Premiered",       text: "2024" },
      { label: "Setting",         text: "Poland, Siberia, Brazil, and the United States during World War II" },
      { label: "Plot",            text: "A Polish Jewish family is separated as war erupts and each member fights to survive across multiple continents" },
      { label: "Source Material", text: "Based on Georgia Hunter's 2017 novel inspired by her own family's true story of survival and reunion" },
      { label: "Giveaway",        text: "Joey King stars as Nechuma in this Hulu eight-episode limited series about the Kurc family scattered by the Holocaust" }
    ]
  }
];

// ── RECENT FILM ───────────────────────────────────────────────────────────────
// Popular films from approximately the last 5 years adapted from books
const RECENT_FILM = [
  {
    title: "DUNE: PART ONE",
    year: 2021,
    network: "Warner Bros.",
    source: "Based on Frank Herbert's novel (1965)",
    alternates: ["Dune", "Dune Part 1", "Dune Part One", "Dune: Part 1"],
    clues: [
      { label: "Genre",           text: "Epic science fiction" },
      { label: "Released",        text: "2021" },
      { label: "Setting",         text: "A distant future spanning multiple planets, centered on the desert world of Arrakis" },
      { label: "Plot",            text: "A noble family is thrust into a treacherous web of politics and war when they assume stewardship of a desert planet that produces the most valuable substance in the universe" },
      { label: "Source Material", text: "Based on the first half of Frank Herbert's landmark 1965 sci-fi novel, widely considered one of the greatest science fiction novels ever written" },
      { label: "Giveaway",        text: "Timothée Chalamet plays Paul Atreides, who is fated to lead the indigenous Fremen people of the spice planet, in Denis Villeneuve's epic" }
    ]
  },
  {
    title: "DUNE: PART TWO",
    year: 2024,
    network: "Warner Bros.",
    source: "Based on Frank Herbert's novel (1965)",
    alternates: ["Dune 2", "Dune Part 2", "Dune Part Two", "Dune: Part 2"],
    clues: [
      { label: "Genre",           text: "Epic science fiction" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "The desert planet Arrakis, among the Fremen people" },
      { label: "Plot",            text: "Having joined the desert-dwelling Fremen, a young nobleman embraces his destiny as a messianic leader and prepares to wage war on the empire" },
      { label: "Source Material", text: "The second part of Denis Villeneuve's adaptation of Frank Herbert's 1965 novel" },
      { label: "Giveaway",        text: "Timothée Chalamet and Zendaya lead, joined by Austin Butler as the menacing Feyd-Rautha Harkonnen" }
    ]
  },
  {
    title: "OPPENHEIMER",
    year: 2023,
    network: "Universal Pictures",
    source: "Based on 'American Prometheus' by Kai Bird & Martin Sherwin (2005)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Biographical historical drama" },
      { label: "Released",        text: "2023" },
      { label: "Setting",         text: "The Los Alamos desert laboratory in New Mexico and Washington D.C., 1930s–1950s" },
      { label: "Plot",            text: "The theoretical physicist who led the Manhattan Project to develop the atomic bomb later faces a government security hearing that destroys his career" },
      { label: "Source Material", text: "Based on 'American Prometheus,' the Pulitzer Prize-winning biography of J. Robert Oppenheimer" },
      { label: "Giveaway",        text: "Cillian Murphy won the Oscar for Best Actor playing the 'father of the atomic bomb' in Christopher Nolan's three-hour epic" }
    ]
  },
  {
    title: "KILLERS OF THE FLOWER MOON",
    year: 2023,
    network: "Apple Original Films / Paramount",
    source: "Based on David Grann's book (2017)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Historical crime drama" },
      { label: "Released",        text: "2023" },
      { label: "Setting",         text: "1920s Osage County, Oklahoma" },
      { label: "Plot",            text: "After oil is discovered beneath their land, members of the Osage Nation are systematically murdered in a campaign of greed that leads to one of the FBI's first major cases" },
      { label: "Source Material", text: "Based on David Grann's 2017 non-fiction bestseller about one of the most sinister crimes in American history" },
      { label: "Giveaway",        text: "Leonardo DiCaprio, Robert De Niro, and Lily Gladstone star in Martin Scorsese's 3.5-hour epic" }
    ]
  },
  {
    title: "POOR THINGS",
    year: 2023,
    network: "Searchlight Pictures",
    source: "Based on Alasdair Gray's novel (1992)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Gothic dark comedy and science fiction" },
      { label: "Released",        text: "2023" },
      { label: "Setting",         text: "A fantastical Victorian-era Europe with surrealist production design" },
      { label: "Plot",            text: "A young woman is brought back to life with her unborn child's brain and embarks on an increasingly adventurous journey of self-discovery, free from social convention" },
      { label: "Source Material", text: "Based on Alasdair Gray's 1992 Scottish novel — a feminist reimagining of the Frankenstein story" },
      { label: "Giveaway",        text: "Emma Stone won the Oscar for Best Actress playing Bella Baxter in Yorgos Lanthimos's wildly inventive film" }
    ]
  },
  {
    title: "CONCLAVE",
    year: 2024,
    network: "Focus Features",
    source: "Based on Robert Harris's novel (2016)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Ecclesiastical thriller" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "Vatican City — the Sistine Chapel and the sealed quarters of the papal election" },
      { label: "Plot",            text: "A Cardinal overseeing the secret election of a new Pope uncovers shocking secrets about the candidates that could shake the foundations of the Church" },
      { label: "Source Material", text: "Based on Robert Harris's 2016 thriller novel" },
      { label: "Giveaway",        text: "Ralph Fiennes stars as Cardinal Lawrence in this Edward Berger-directed film that received eight Academy Award nominations" }
    ]
  },
  {
    title: "WICKED",
    year: 2024,
    network: "Universal Pictures",
    source: "Based on Gregory Maguire's novel (1995) and the Broadway musical",
    alternates: ["Wicked Part 1", "Wicked Part One"],
    clues: [
      { label: "Genre",           text: "Musical fantasy" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "The magical land of Oz, before the events of The Wizard of Oz" },
      { label: "Plot",            text: "The unlikely friendship between a misunderstood young woman born with green skin and a popular blonde socialite unfolds at a school for magic" },
      { label: "Source Material", text: "Based on Gregory Maguire's 1995 revisionist novel and the long-running Broadway musical adaptation" },
      { label: "Giveaway",        text: "Cynthia Erivo plays Elphaba and Ariana Grande plays Glinda in Part One of this long-awaited adaptation" }
    ]
  },
  {
    title: "IT ENDS WITH US",
    year: 2024,
    network: "Sony Pictures",
    source: "Based on Colleen Hoover's novel (2016)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Romantic drama" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "Boston — a florist shop and the world of a successful neurosurgeon" },
      { label: "Plot",            text: "A young woman builds her dream business, falls for a charming doctor, and must confront a relationship pattern she swore she would never repeat" },
      { label: "Source Material", text: "Based on Colleen Hoover's 2016 novel that became a viral sensation on BookTok years after publication" },
      { label: "Giveaway",        text: "Blake Lively plays Lily Bloom and Justin Baldoni (who also directs) plays Ryle Kincaid in this adaptation of the bestselling novel" }
    ]
  },
  {
    title: "ALL QUIET ON THE WESTERN FRONT",
    year: 2022,
    network: "Netflix",
    source: "Based on Erich Maria Remarque's novel (1929)",
    alternates: ["Im Westen nichts Neues"],
    clues: [
      { label: "Genre",           text: "WWI anti-war drama" },
      { label: "Released",        text: "2022" },
      { label: "Setting",         text: "The Western Front trenches of World War I" },
      { label: "Plot",            text: "A young German soldier enlists with patriotic enthusiasm in World War I, only to be confronted with the brutal, dehumanizing horror of trench warfare" },
      { label: "Source Material", text: "Based on Erich Maria Remarque's landmark 1929 pacifist novel, one of the most translated books of the 20th century" },
      { label: "Giveaway",        text: "This German-language Netflix film won four Academy Awards including Best International Feature Film" }
    ]
  },
  {
    title: "WOMEN TALKING",
    year: 2022,
    network: "United Artists / MGM",
    source: "Based on Miriam Toews's novel (2018)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Drama" },
      { label: "Released",        text: "2022" },
      { label: "Setting",         text: "An isolated religious colony, filmed almost entirely in a hayloft" },
      { label: "Plot",            text: "Women in an isolated Mennonite colony who have been drugged and assaulted by the men gather secretly to vote on whether to stay, fight, or leave" },
      { label: "Source Material", text: "Based on Miriam Toews's 2018 novel inspired by real events in a Bolivian Mennonite community" },
      { label: "Giveaway",        text: "Sarah Polley wrote and directed this ensemble film featuring Rooney Mara, Claire Foy, and Frances McDormand, which won the Oscar for Best Adapted Screenplay" }
    ]
  },
  {
    title: "AMERICAN FICTION",
    year: 2023,
    network: "Amazon MGM Studios",
    source: "Based on Percival Everett's novel 'Erasure' (2001)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Satirical comedy-drama" },
      { label: "Released",        text: "2023" },
      { label: "Setting",         text: "Boston and Atlanta — the world of literary fiction, publishing, and Black middle-class life" },
      { label: "Plot",            text: "A frustrated Black novelist, told his literary work isn't 'Black enough,' anonymously writes a crude parody of the genre he despises — and it becomes a runaway bestseller" },
      { label: "Source Material", text: "Based on Percival Everett's 2001 novel 'Erasure'" },
      { label: "Giveaway",        text: "Jeffrey Wright earned an Oscar nomination for Best Actor playing Thelonious 'Monk' Ellison in this sharp satire of race and the publishing industry" }
    ]
  },
  {
    title: "THE ZONE OF INTEREST",
    year: 2023,
    network: "A24",
    source: "Based on Martin Amis's novel (2014)",
    alternates: ["Zone of Interest"],
    clues: [
      { label: "Genre",           text: "Historical drama" },
      { label: "Released",        text: "2023" },
      { label: "Setting",         text: "A picturesque family home adjacent to Auschwitz" },
      { label: "Plot",            text: "The commandant of Auschwitz and his wife pursue their dream domestic life next door to the death camp, the horror rendered entirely through sound" },
      { label: "Source Material", text: "Loosely based on Martin Amis's 2014 novel of the same name" },
      { label: "Giveaway",        text: "Jonathan Glazer directed this chilling Cannes Grand Prix winner, which also won the Oscar for Best International Feature Film" }
    ]
  },
  {
    title: "NICKEL BOYS",
    year: 2024,
    network: "Amazon MGM Studios",
    source: "Based on Colson Whitehead's novel (2019)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Coming-of-age drama" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "Jim Crow-era Florida and contemporary New York" },
      { label: "Plot",            text: "A Black teenager with a bright future is sent to a reform school in the segregated South where brutality is the norm and justice is absent" },
      { label: "Source Material", text: "Based on Colson Whitehead's Pulitzer Prize-winning 2019 novel, inspired by the real Dozier School for Boys" },
      { label: "Giveaway",        text: "RaMell Ross directed this film using an immersive first-person camera perspective, starring Ethan Herisse and Brandon Wilson" }
    ]
  },
  {
    title: "NOSFERATU",
    year: 2024,
    network: "Focus Features",
    source: "Based on Bram Stoker's 'Dracula' (1897)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Gothic horror" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "19th-century Germany and Transylvania" },
      { label: "Plot",            text: "A young woman is haunted by a monstrous obsession from her past as her husband travels to Transylvania to negotiate with an ancient supernatural count" },
      { label: "Source Material", text: "Based on Bram Stoker's 1897 novel 'Dracula' — and a reimagining of F.W. Murnau's 1922 unauthorized silent film" },
      { label: "Giveaway",        text: "Robert Eggers directed Bill Skarsgård as Count Orlok and Lily-Rose Depp as Ellen Hutter in this visually stunning horror film" }
    ]
  },
  {
    title: "A COMPLETE UNKNOWN",
    year: 2024,
    network: "Searchlight Pictures",
    source: "Based on Elijah Wald's 'Dylan Goes Electric!' (2015)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Biographical music drama" },
      { label: "Released",        text: "2024" },
      { label: "Setting",         text: "New York City's Greenwich Village folk music scene, 1961–1965" },
      { label: "Plot",            text: "A young musician arrives in New York as a folk singer, rises to iconic status, and controversially picks up an electric guitar — scandalizing the folk community" },
      { label: "Source Material", text: "Based on Elijah Wald's 2015 book about the 1965 Newport Folk Festival and a musician's transformation" },
      { label: "Giveaway",        text: "Timothée Chalamet plays Bob Dylan in this James Mangold-directed Oscar-nominated biographical film" }
    ]
  }
];

// ── CLASSIC TV ────────────────────────────────────────────────────────────────
// Beloved TV series (any era) adapted from books
const CLASSIC_TV = [
  {
    title: "GAME OF THRONES",
    year: 2011,
    network: "HBO",
    source: "Based on George R.R. Martin's 'A Song of Ice and Fire' series (1996–)",
    alternates: ["GOT"],
    clues: [
      { label: "Genre",           text: "Epic fantasy drama" },
      { label: "Premiered",       text: "2011" },
      { label: "Setting",         text: "The fictional continents of Westeros and Essos, a world of medieval warfare and dark magic" },
      { label: "Plot",            text: "Noble families battle for control of the Iron Throne while an ancient supernatural enemy stirs far to the north, and a exiled princess builds an army across the sea" },
      { label: "Source Material", text: "Based on George R.R. Martin's ongoing 'A Song of Ice and Fire' fantasy novel series" },
      { label: "Giveaway",        text: "Jon Snow, Daenerys Targaryen, and Tyrion Lannister are among the leads in this record-breaking 8-season HBO epic" }
    ]
  },
  {
    title: "THE HANDMAID'S TALE",
    year: 2017,
    network: "Hulu",
    source: "Based on Margaret Atwood's novel (1985)",
    alternates: ["Handmaid's Tale"],
    clues: [
      { label: "Genre",           text: "Dystopian drama" },
      { label: "Premiered",       text: "2017" },
      { label: "Setting",         text: "A near-future theocratic dictatorship called the Republic of Gilead, formerly New England" },
      { label: "Plot",            text: "In a society of declining birth rates, fertile women are enslaved as 'Handmaids' forced to bear children for the ruling class" },
      { label: "Source Material", text: "Based on Margaret Atwood's landmark 1985 dystopian novel" },
      { label: "Giveaway",        text: "Elisabeth Moss plays Offred, a Handmaid who resists her oppressors while wearing a distinctive red cloak and white bonnet, in this Hulu series" }
    ]
  },
  {
    title: "OUTLANDER",
    year: 2014,
    network: "Starz",
    source: "Based on Diana Gabaldon's novel series (1991–)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Historical romance and time-travel drama" },
      { label: "Premiered",       text: "2014" },
      { label: "Setting",         text: "18th-century Scotland and France, with sequences in 1940s Britain" },
      { label: "Plot",            text: "A British WWII combat nurse is mysteriously transported back to 1743 Scotland and falls in love with a Jacobite Highland warrior" },
      { label: "Source Material", text: "Based on Diana Gabaldon's long-running novel series beginning with the 1991 debut" },
      { label: "Giveaway",        text: "Caitriona Balfe and Sam Heughan play Claire and Jamie Fraser across multiple centuries in this seven-season Starz romance" }
    ]
  },
  {
    title: "BIG LITTLE LIES",
    year: 2017,
    network: "HBO",
    source: "Based on Liane Moriarty's novel (2014)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Mystery-drama and dark comedy" },
      { label: "Premiered",       text: "2017" },
      { label: "Setting",         text: "Monterey, California — a picturesque coastal community full of wealthy parents and competitive school politics" },
      { label: "Plot",            text: "Three women's seemingly perfect lives begin to unravel as a police investigation into a murder at a school fundraiser slowly reveals the truth" },
      { label: "Source Material", text: "Based on Liane Moriarty's 2014 bestselling Australian novel" },
      { label: "Giveaway",        text: "Reese Witherspoon, Nicole Kidman, and Shailene Woodley star in this Emmy-winning HBO limited series set on the Monterey Peninsula" }
    ]
  },
  {
    title: "SHARP OBJECTS",
    year: 2018,
    network: "HBO",
    source: "Based on Gillian Flynn's novel (2006)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Psychological thriller" },
      { label: "Premiered",       text: "2018" },
      { label: "Setting",         text: "Wind Gap, a small fictional town in rural Missouri" },
      { label: "Plot",            text: "A Chicago journalist with a troubled past returns to her hometown to cover the murders of two young girls, and discovers her own family's dark secrets" },
      { label: "Source Material", text: "Based on Gillian Flynn's debut 2006 novel, written by the author of Gone Girl" },
      { label: "Giveaway",        text: "Amy Adams plays reporter Camille Preaker in this 8-episode HBO miniseries directed by Jean-Marc Vallée" }
    ]
  },
  {
    title: "NORMAL PEOPLE",
    year: 2020,
    network: "Hulu / BBC Three",
    source: "Based on Sally Rooney's novel (2018)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Romance and coming-of-age drama" },
      { label: "Premiered",       text: "2020" },
      { label: "Setting",         text: "County Sligo and Dublin, Ireland — secondary school and then Trinity College" },
      { label: "Plot",            text: "Two Irish teenagers from different social backgrounds share an on-and-off romantic relationship from school through university, never quite managing to stay together" },
      { label: "Source Material", text: "Based on Sally Rooney's critically acclaimed 2018 novel" },
      { label: "Giveaway",        text: "Paul Mescal and Daisy Edgar-Jones star as Connell and Marianne in this Irish series that launched both actors to global stardom" }
    ]
  },
  {
    title: "THE WITCHER",
    year: 2019,
    network: "Netflix",
    source: "Based on Andrzej Sapkowski's Witcher series (1993–)",
    alternates: ["Witcher"],
    clues: [
      { label: "Genre",           text: "Dark fantasy drama" },
      { label: "Premiered",       text: "2019" },
      { label: "Setting",         text: "The Continent — a fictional medieval world populated by humans, elves, dwarves, and monsters" },
      { label: "Plot",            text: "A mutant monster hunter, a young sorceress, and a young princess are drawn together by fate across a war-torn world of magic and prejudice" },
      { label: "Source Material", text: "Based on Andrzej Sapkowski's Polish fantasy short story collections and novel series" },
      { label: "Giveaway",        text: "Henry Cavill (later Liam Hemsworth) stars as Geralt of Rivia, the silver-haired monster-slayer-for-hire, in this Netflix fantasy series" }
    ]
  },
  {
    title: "GOOD OMENS",
    year: 2019,
    network: "Prime Video",
    source: "Based on the novel by Terry Pratchett & Neil Gaiman (1990)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Fantasy dark comedy" },
      { label: "Premiered",       text: "2019" },
      { label: "Setting",         text: "England — and the fringes of Heaven and Hell — in the days leading up to the Apocalypse" },
      { label: "Plot",            text: "A fastidious angel and a devil-may-care demon who have been friends since the dawn of creation team up to prevent Armageddon, having grown rather fond of Earth" },
      { label: "Source Material", text: "Based on the beloved 1990 comedic novel co-written by Terry Pratchett and Neil Gaiman" },
      { label: "Giveaway",        text: "Michael Sheen plays the angel Aziraphale and David Tennant plays the demon Crowley in this Prime Video End Times comedy" }
    ]
  },
  {
    title: "MINDHUNTER",
    year: 2017,
    network: "Netflix",
    source: "Based on John Douglas & Mark Olshaker's memoir (1995)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Crime drama and psychological thriller" },
      { label: "Premiered",       text: "2017" },
      { label: "Setting",         text: "FBI Behavioral Science Unit, Quantico and various US cities, late 1970s" },
      { label: "Plot",            text: "Two FBI agents pioneer the science of criminal psychology by travelling the country to interview imprisoned serial killers" },
      { label: "Source Material", text: "Based on the 1995 memoir 'Mind Hunter' by FBI agent John Douglas, who invented the practice of criminal profiling" },
      { label: "Giveaway",        text: "Jonathan Groff and Holt McCallany play FBI agents Holden Ford and Bill Tench as they interview killers including Edmund Kemper and Charles Manson in this David Fincher-produced series" }
    ]
  },
  {
    title: "BAND OF BROTHERS",
    year: 2001,
    network: "HBO",
    source: "Based on Stephen Ambrose's book (1992)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "World War II historical drama" },
      { label: "Premiered",       text: "2001" },
      { label: "Setting",         text: "Europe from D-Day in Normandy to the fall of Nazi Germany, 1944–1945" },
      { label: "Plot",            text: "The story of Easy Company, 506th Parachute Infantry Regiment, told through their time training and fighting across Europe from D-Day to VE Day" },
      { label: "Source Material", text: "Based on Stephen Ambrose's 1992 oral history drawn from interviews with Easy Company veterans" },
      { label: "Giveaway",        text: "Produced by Steven Spielberg and Tom Hanks, this acclaimed 10-episode HBO miniseries follows paratroopers from Normandy to Hitler's Eagle's Nest" }
    ]
  },
  {
    title: "THE EXPANSE",
    year: 2015,
    network: "Syfy / Prime Video",
    source: "Based on James S.A. Corey's novel series (2011–)",
    alternates: ["Expanse"],
    clues: [
      { label: "Genre",           text: "Hard science fiction space opera" },
      { label: "Premiered",       text: "2015" },
      { label: "Setting",         text: "A colonized solar system 200 years in the future — Earth, Mars, and the asteroid belt" },
      { label: "Plot",            text: "A detective, a ship's crew, and a UN politician independently uncover a vast conspiracy that threatens interplanetary war" },
      { label: "Source Material", text: "Based on James S.A. Corey's novel series — the pen name of authors Daniel Abraham and Ty Franck" },
      { label: "Giveaway",        text: "Set in a future where Earth, Mars, and 'Belters' are in constant political tension, this 6-season sci-fi series was rescued by Amazon after cancellation on Syfy" }
    ]
  },
  {
    title: "HIS DARK MATERIALS",
    year: 2019,
    network: "HBO / BBC",
    source: "Based on Philip Pullman's trilogy (1995–2000)",
    alternates: ["His Dark Materials"],
    clues: [
      { label: "Genre",           text: "Fantasy adventure" },
      { label: "Premiered",       text: "2019" },
      { label: "Setting",         text: "A parallel world where every human has an animal companion called a daemon — and beyond, into multiple worlds" },
      { label: "Plot",            text: "A courageous young girl travels through parallel worlds to rescue kidnapped children and uncovers a cosmic conspiracy that threatens free will itself" },
      { label: "Source Material", text: "Based on Philip Pullman's beloved fantasy trilogy beginning with 'The Golden Compass'" },
      { label: "Giveaway",        text: "Dafne Keen plays Lyra Belacqua alongside James McAvoy and Ruth Wilson in this three-season HBO/BBC co-production featuring armored bears" }
    ]
  },
  {
    title: "DEXTER",
    year: 2006,
    network: "Showtime",
    source: "Based on Jeff Lindsay's 'Darkly Dreaming Dexter' (2004)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Crime thriller and dark comedy" },
      { label: "Premiered",       text: "2006" },
      { label: "Setting",         text: "Miami — the police department's forensics lab and the city's dark underbelly" },
      { label: "Plot",            text: "A blood-spatter analyst for the Miami police secretly moonlights as a vigilante serial killer who hunts other murderers, guided by a code instilled by his late father" },
      { label: "Source Material", text: "Based on Jeff Lindsay's 2004 debut novel and its sequels" },
      { label: "Giveaway",        text: "Michael C. Hall plays the title character, a forensics expert with a 'Dark Passenger,' in this 8-season Showtime series" }
    ]
  },
  {
    title: "TRUE BLOOD",
    year: 2008,
    network: "HBO",
    source: "Based on Charlaine Harris's Southern Vampire Mysteries series (2001–)",
    alternates: [],
    clues: [
      { label: "Genre",           text: "Supernatural drama" },
      { label: "Premiered",       text: "2008" },
      { label: "Setting",         text: "Bon Temps, a small fictional town in Louisiana" },
      { label: "Plot",            text: "After vampires go public following the invention of synthetic blood, a telepathic small-town waitress falls for one of them, pulling her into a dangerous supernatural world" },
      { label: "Source Material", text: "Based on Charlaine Harris's Southern Vampire Mysteries (also known as the Sookie Stackhouse novels)" },
      { label: "Giveaway",        text: "Anna Paquin plays Sookie Stackhouse and Stephen Moyer plays vampire Bill Compton in this 7-season HBO series" }
    ]
  },
  {
    title: "THE NIGHT MANAGER",
    year: 2016,
    network: "BBC One / AMC",
    source: "Based on John le Carré's novel (1993)",
    alternates: ["Night Manager"],
    clues: [
      { label: "Genre",           text: "Spy thriller" },
      { label: "Premiered",       text: "2016" },
      { label: "Setting",         text: "Cairo, London, Mallorca, and various luxury hotels across the globe" },
      { label: "Plot",            text: "A former soldier turned hotel manager is recruited by British intelligence to infiltrate the glamorous inner circle of an international arms dealer" },
      { label: "Source Material", text: "Based on John le Carré's 1993 espionage novel" },
      { label: "Giveaway",        text: "Tom Hiddleston plays Jonathan Pine and Hugh Laurie plays the villain Richard Roper in this 6-episode BBC/AMC miniseries" }
    ]
  }
];
