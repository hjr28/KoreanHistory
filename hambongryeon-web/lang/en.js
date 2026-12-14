/*
 * lang/en.js — English (release language)
 * Translated from lang/ko.js (the approved Korean original). Sentence IDs match ko.js 1:1.
 *
 * Joseon-era words use a term token: {{t:key}}
 * The first token in a context (one card / one section / one panel) renders the full
 * form from `terms` below; later tokens in the same context render the short form.
 * Full forms follow case/glossary_en.md exactly. Add a gloss there first, then here.
 */
window.LANG = window.LANG || {};
window.LANG.en = {
  meta: { lang: "en" },

  terms: {
    /* 표기: 처음엔 English (Romanization, 한국어), 다음부터 English (Romanization). 인명·지명은 Name (한국어) → Name */
    ham:           { full: "Ham Bong-ryeon (함봉련)", short: "Ham Bong-ryeon" },
    kim:           { full: "Kim Tae-myeong (김태명)", short: "Kim Tae-myeong" },
    mogap:         { full: "Mogap (모갑)", short: "Mogap" },
    wife:          { full: "Mogap's wife (모갑의 처)", short: "Mogap's wife" },
    jeong:         { full: "Jeong Yak-yong (정약용)", short: "Jeong Yak-yong" },
    jeongjo:       { full: "King Jeongjo (정조)", short: "King Jeongjo" },
    iim:           { full: "village headman (Iim, 이임)", short: "village headman (Iim)" },
    gyeorin:       { full: "neighbors (Gyeorin, 겨린)", short: "neighbors (Gyeorin)" },
    ajeon:         { full: "local clerks (Ajeon, 아전)", short: "local clerks (Ajeon)" },
    sadaebu:       { full: "scholar-officials (Sadaebu, 사대부)", short: "scholar-officials (Sadaebu)" },
    zhuxi:         { full: "Zhu Xi (주자)", short: "Zhu Xi" },
    yangju:        { full: "Yangju (양주)", short: "Yangju" },
    uijeong:       { full: "Uijeong-ri (의정리)", short: "Uijeong-ri" },
    pyeongchang:   { full: "Pyeongchang (평창)", short: "Pyeongchang" },
    hanseongbu:    { full: "Hanseong Magistracy (Hanseongbu, 한성부)", short: "Hanseong Magistracy (Hanseongbu)" },
    bukbu:         { full: "Northern District (Bukbu, 북부)", short: "Northern District (Bukbu)" },
    nambu:         { full: "Southern District (Nambu, 남부)", short: "Southern District (Nambu)" },
    hyeongjo:      { full: "Ministry of Punishments (Hyeongjo, 형조)", short: "Ministry of Punishments (Hyeongjo)" },
    chamui:        { full: "Third Minister of Punishments (Hyeongjo Chamui, 형조참의)", short: "Third Minister of Punishments (Hyeongjo Chamui)" },
    seungjeongwon: { full: "Royal Secretariat (Seungjeongwon, 승정원)", short: "Royal Secretariat (Seungjeongwon)" },
    gamyeong:      { full: "Gyeonggi governor's headquarters (Gyeonggi Gamyeong, 경기 감영)", short: "Gyeonggi governor's headquarters (Gyeonggi Gamyeong)" },
    anhaek:        { full: "Special Royal Inspector (Anhaek Eosa, 안핵어사)", short: "Special Royal Inspector (Anhaek Eosa)" },
    oksa:          { full: "criminal case (Oksa, 옥사)", short: "criminal case (Oksa)" },
    munan:         { full: "the case files (Munan, 문안)", short: "the case files (Munan)" },
    cheoran:       { full: "closed case (Cheoran, 철안)", short: "closed case (Cheoran)" },
    seongok:       { full: "establishment of the case (Seongok, 성옥)", short: "establishment of the case (Seongok)" },
    chogeom:       { full: "first inspection (Chogeom, 초검)", short: "first inspection (Chogeom)" },
    bokgeom:       { full: "second inspection (Bokgeom, 복검)", short: "second inspection (Bokgeom)" },
    samgeom:       { full: "third inspection (Samgeom, 삼검)", short: "third inspection (Samgeom)" },
    geomheom:      { full: "corpse inspection (Geomheom, 검험)", short: "corpse inspection (Geomheom)" },
    geomsi:        { full: "corpse inspection (Geomsi, 검시)", short: "corpse inspection (Geomsi)" },
    sijang:        { full: "inspection report (Sijang, 시장)", short: "inspection report (Sijang)" },
    heunson:       { full: "wound mark (Heunson, 흔손)", short: "wound mark (Heunson)" },
    sirin:         { full: "cause of death (Sirin, 실인)", short: "cause of death (Sirin)" },
    jeongbeom:     { full: "principal offender (Jeongbeom, 정범)", short: "principal offender (Jeongbeom)" },
    wonbeom:       { full: "original offender (Wonbeom, 원범)", short: "original offender (Wonbeom)" },
    ganjeung:      { full: "witness testimony (Ganjeung, 간증)", short: "witness testimony (Ganjeung)" },
    gongjeung:     { full: "impartial testimony (Gongjeung, 공증)", short: "impartial testimony (Gongjeung)" },
    goju:          { full: "complainant (Goju, 고주)", short: "complainant (Goju)" },
    balgo:         { full: "filing of a complaint (Balgo, 발고)", short: "filing of a complaint (Balgo)" },
    chosa:         { full: "deposition (Chosa, 초사)", short: "deposition (Chosa)" },
    gongcho:       { full: "statement (Gongcho, 공초)", short: "statement (Gongcho)" },
    sajeung:       { full: "testimony and evidence (Sajeung, 사증)", short: "testimony and evidence (Sajeung)" },
    danok:         { full: "judging of cases (Danok, 단옥)", short: "judging of cases (Danok)" },
    hyeongsin:     { full: "interrogation under torture (Hyeongsin, 형신)", short: "interrogation under torture (Hyeongsin)" },
    panbu:         { full: "ruling (Panbu, 판부)", short: "ruling (Panbu)" },
    gyesa:         { full: "report to the king (Gyesa, 계사)", short: "report to the king (Gyesa)" },
    sangmyeong:    { full: "paying with one's life (Sangmyeong, 상명)", short: "paying with one's life (Sangmyeong)" },
    hoegye:        { full: "memorial (Hoegye, 회계)", short: "memorial (Hoegye)" },
    chugo:         { full: "interrogation (Chugo, 추고)", short: "interrogation (Chugo)" },
    heonui:        { full: "opinion (Heonui, 헌의)", short: "opinion (Heonui)" },
    igye:          { full: "transfer of the case (Igye, 이계)", short: "transfer of the case (Igye)" },
    gyeokjaeng:    { full: "direct appeal to the king (Gyeokjaeng, 격쟁)", short: "direct appeal to the king (Gyeokjaeng)" },
    hwangok:       { full: "grain loan (Hwangok, 환곡)", short: "grain loan (Hwangok)" },
    meoseum:       { full: "farmhand (Meoseum, 머슴)", short: "farmhand (Meoseum)" },
    changjol:      { full: "tax collector (Changjol, 창졸)", short: "tax collector (Changjol)" },
    uiok:          { full: "doubtful case (Ui-ok, 의옥)", short: "doubtful case (Ui-ok)" },
    cheok:         { full: "prolonged detention (Che-ok, 체옥)", short: "prolonged detention (Che-ok)" },
    tugusal:       { full: "death in a fight (Tugusal, 투구살)", short: "death in a fight (Tugusal)" },
    gouisal:       { full: "intentional killing (Gouisal, 고의살)", short: "intentional killing (Gouisal)" },
    gwaosal:       { full: "killing by mistake (Gwaosal, 과오살)", short: "killing by mistake (Gwaosal)" },
    gwasilsal:     { full: "negligent killing (Gwasilsal, 과실살)", short: "negligent killing (Gwasilsal)" },
    joeui:         { full: "\"in case of doubt, apply the lighter punishment\" (Joeui-yugyeong, 죄의유경)", short: "\"in case of doubt, apply the lighter punishment\" (Joeui-yugyeong)" },
    sambok:        { full: "three-stage review (Sambok, 삼복)", short: "three-stage review (Sambok)" },
    sogyeol:       { full: "summary judgment (Sogyeol, 소결)", short: "summary judgment (Sogyeol)" },
    simni:         { full: "trial (Simni, 심리)", short: "trial (Simni)" },
    jeongbae:      { full: "banishment (Jeongbae, 정배)", short: "banishment (Jeongbae)" },
    yulgwa:        { full: "penal code examination (Yulgwa, 율과)", short: "penal code examination (Yulgwa)" },
    heumhyul:      { full: "lenient and careful justice (Heumhyul, 흠휼)", short: "lenient and careful justice (Heumhyul)" },
    hosaeng:       { full: "virtue of loving life (Hosaengjideok, 호생지덕)", short: "virtue of loving life (Hosaengjideok)" },
    gwonhyeong:    { full: "weighing of circumstances (Gwonhyeong, 권형)", short: "weighing of circumstances (Gwonhyeong)" },
    heumheum:      { full: "Heumheum Sinseo (흠흠신서)", short: "Heumheum Sinseo" },
    simnirok:      { full: "Record of Trials (Simnirok, 심리록)", short: "Record of Trials (Simnirok)" },
    muwonrok:      { full: "Muwonrok (무원록)", short: "Muwonrok" },
    sinju:         { full: "annotated Muwonrok (Sinju Muwonrok, 신주무원록)", short: "annotated Muwonrok (Sinju Muwonrok)" },
    daemyeong:     { full: "Great Ming Code (Daemyeongnyul, 대명률)", short: "Great Ming Code (Daemyeongnyul)" },
    seogyeong:     { full: "Book of Documents (Seogyeong, 서경)", short: "Book of Documents (Seogyeong)" },
    gyeongsa:      { full: "Essentials from the Classics and Histories (Gyeongsa Yoeui, 경사요의)", short: "Essentials from the Classics and Histories (Gyeongsa Yoeui)" },
    hogang:        { full: "powerful local (Hogang, 호강)", short: "powerful local (Hogang)" },
    gimi:          { full: "1799 (Gimi year, 기미년)", short: "1799 (Gimi year)" },
    grounds:       { full: "the three grounds (세 가지 근거)", short: "the three grounds" },
    chi:           { full: "chi (치)", short: "chi" },
    pun:           { full: "pun (푼)", short: "pun" },
    doe:           { full: "doe (되, 1 doe was then about 0.6 L)", short: "doe" },
    ri:            { full: "ri (리)", short: "ri" }
  },

  ui: {
    caseTitle: "The Case of Ham Bong\u2011ryeon",
    caseSub: "From the {{t:heumheum}}",
    start: "Begin the investigation",
    nameLabel: "Your name",
    namePlaceholder: "Investigator",
    nameDefault: "Investigator",
    addrNamed: "Investigator {name}",
    addrPlain: "Investigator",
    startNote: "",
    about: [
      { h: "What this game is", p: "A murder mystery game. You are an investigator at the {{t:hyeongjo}} in 1799. {{t:jeong}} has been ordered to look again at a closed case: a man named {{t:ham}} has been in prison for years for a death he may not have caused." },
      { h: "Where it comes from", p: "The story follows {{t:jeong}}'s own report on this case in the {{t:heumheum}}, his book on criminal cases. The prison record draws on the {{t:simnirok}}. Anything the game invented is marked \"Reconstructed\" and listed at the end." },
      { h: "How to play", p: "You will read the case files, collect evidence from the paperwork you have, find flaws in the previous decision, and prove Ham's innocence (or not!)." }
    ],
    howTo: "How to Play",
    howToShort: "?",
    lbl: { context: "Context:", note: "Investigator's note:", investigator: "Investigator's note:", observations: "Observations:", note2: "Note:" },
    ticksLabel: "Time limit (Sundial ticks)",
    ticksNote: "Each wrong answer moves the shadow one tick. Fewer ticks is harder.",
    guide: {
      prev: "Previous",
      next: "Next",
      done: "Close",
      page: "{n} / {max}",
      pages: [
        { id: "task", title: "Your Task", body: [
          "The old verdict says {{t:ham}} killed a man. Your job is not to name a new culprit. It is to show where the past trial's reasoning does not hold.",
          "When every flaw is found, {{t:jeong}} submits his report to the King."
        ] },
        { id: "files", title: "Fetch the Files", body: [
          "In the Archive, choose up to five of the seven documents. Some are needed to solve the case.",
          "Choose with care: coming back to exchange documents costs time."
        ] },
        { id: "collect", title: "Collect Clues", body: [
          "Read the files and tap any sentence that seems important. It turns into a clue card in your investigation notes. Collecting the wrong sentence costs nothing.",
          "Some statements carry an Inspection Seal. Stamp it once you have read the statement through, to record what the statement leaves out."
        ] },
        { id: "cross", title: "Cross-check", body: [
          "In your investigation notes, tap the titles of two clue cards, then press Cross-check. Decide how they relate: Consistent (they support each other), Contradictory (they conflict), or Unrelated.",
          "A correct call is sealed in red and saved in your Cross-check Records. The stamps are in Chinese characters, as Joseon records were: 符合 means Consistent, and 相反 means Contradictory.",
          "Saying \"Unrelated\" never costs time. Claiming a link that is not there, or mixing up Consistent and Contradictory, moves the Sundial."
        ] },
        { id: "flaws", title: "Find the Flaws", body: [
          "When you read the record of the past trial, the claims the verdict rested on appear in the Flaws tab as \"?\".",
          "Each one is confirmed when the right cross-checks are in your records, and stamped 確定, meaning Confirmed. Confirm all the required flaws, and the memorial is ready to submit."
        ] },
        { id: "example", title: "Example: The First Flaw", body: [
          "The past trial claimed: \"{{t:ham}} pushed him to death.\" Here is how to test it."
        ], steps: [
          "The Case Summary says {{t:ham}} pushed {{t:mogap}}'s back with his hand. Collect it (clue: \"A hand to the back\").",
          "The first-inspection files say there was a dark red mark on the chest (clue: \"Dark red mark on the chest\").",
          "Cross-check the two: Contradictory. A push to the back does not explain a mark on the chest.",
          "The Case Summary also says {{t:kim}} pounded {{t:mogap}}'s chest with his knee (clue: \"Knee to the chest\"). Cross-check it with the chest mark: Consistent."
        ], after: [
          "With both records in place, the claim is sealed as a flaw.",
          "Every other flaw works the same way. Take a claim the verdict rested on, find the clues that test it, and cross-check them. Now find the rest yourself."
        ] },
        { id: "sundial", title: "The Sundial and Hints", body: [
          "The memorial must go up before noon. The Sundial has {max} ticks. The shadow moves one step for a wrong answer to the official, a wrong cross-check, or a trip back to the Archive. At noon, the case is closed for good.",
          "Stuck? Ask {{t:jeong}} for a Hint. You have two: the first points a direction, the second is more specific."
        ] }
      ],
      fig: {
        memorial: "Memorial to the King",
        required: "Required",
        optional: "Optional",
        taken: "Taken",
        doc1: "First-inspection files",
        doc2: "Complaint",
        doc3: "Prison record",
        sentence: "...pushed his back with his hand...",
        card: "Clue card",
        claim: "Ham Bong-ryeon pushed him to death",
        unknown: "A claim of the past verdict"
      }
    },
    tip: {
      ok: "Got it",
      archive: "Choose up to five documents. Take what the verdict rested on, as well as the inspection files.",
      files: "Tap any sentence that matters. It will be copied into your investigation notes as a clue.",
      cross: "Open your investigation notes, choose two clues and cross-check them.",
      flaws: "The claims the past verdict rested on are now in the Flaws tab of your investigation notes. Cross-check the right clues and each will be sealed as a flaw.",
      sundial: "The shadow has moved. At noon the case is closed for good."
    },
    learnMore: "Learn More",
    toTitle: "Back to title",
    close: "Close",
    hint: "Hint",
    archive: "Archive",
    ledger: "Investigation Notes",
    ledgerTitle: "Investigation Notes",
    backToFiles: "Back to the files",
    index: "Contents",
    locked: "Fetch this document from the Archive",
    collected: "Copied into your investigation notes.",
    alreadyCollected: "Already in your investigation notes.",
    sundial: "Sundial",
    sundialState: "Shadow {n} / {max}",
    sundialCite: "Paraphrased from the {{t:heumheum}}",
    hintsLeft: "{n} hints left",
    archiveTitle: "Archive",
    archiveTaken: "Documents taken",
    archiveNotTaken: "Still in the Archive",
    archivePending: "Choosing documents in the Archive is built in the Round 1 stage.",
    required: "Required",
    optional: "Optional",
    sealHere: "Inspection Seal",
    sealPrompt: "Once you have read this statement through, stamp the Inspection Seal to note in your investigation notes what it leaves out.",
    sealDo: "Stamp the Inspection Seal",
    sealDone: "Checked. The word \"struck\" never appears in this statement.",
    sealAsk: "What is missing from this statement?",
    sealChoice: {
      nameKim: "Kim Tae-myeong's name never appears.",
      struck: "The word \"struck\" never appears.",
      who: "It does not say who caused the death."
    },
    sealWrong: "Not so. Read the statement again.",
    sealHalf: "Half",
    sealHalfNote: "The other statement must be checked too.",
    sealHalfToast: "Half a clue is in your investigation notes. The other statement must be checked too.",
    sealComplete: "Both statements are checked. The clue in your investigation notes is now complete.",
    expand: "Expand",
    fold: "Fold",
    star: "Mark as important",
    source: "Source",
    records: "Cross-check Records",
    noRecordsForClue: "No cross-check with this clue yet.",
    flawUnknown: "?",
    flawOptional: "Optional",
    noon: "Noon",
    devTitle: "Dev tools",
    devSundial: "Sundial +1",
    devAllDocs: "Take all documents",
    devAllClues: "Collect all clues",
    devReset: "Restart",
    devSkip: "Skip to the files",
    flaw: {
      confirmedToast: "Flaw confirmed: {claim}",
      readyToast: "Every flaw in the past verdict has come to light.",
      progress: "{n} of {max} conditions met",
      confirmed: "Confirmed",
      legend: "These are the claims the past verdict rested on. Each dot is a cross-check the claim needs, and a filled dot means you have made it. When every dot is filled, the claim is stamped 確定 (Confirmed): you have shown it does not hold.",
      stamp: "確定"
    },
    devAllRecords: "Meet all flaw conditions",
    cmp: {
      bar: "Tap card titles to choose two clues to cross-check.",
      count: "{n} / 2",
      go: "Cross-check",
      clear: "Clear selection",
      max: "You can choose only two.",
      selectLabel: "Choose for cross-check",
      title: "Cross-check",
      ask: "How are these two clues related?",
      pick: {
        agree: "Consistent: they support each other or point to the same fact",
        contra: "Contradictory: they conflict",
        none: "Unrelated"
      },
      rel: { agree: "Consistent", contra: "Contradictory" },
      seal: { agree: "符合", contra: "相反" },
      saved: "{rel}. Entered in the Cross-check Records.",
      lookAgain: "Look again.",
      wrong: "Not so. The shadow on the Sundial has moved one step.",
      nothing: "There is nothing to record between these two clues.",
      hold: "These two alone are not enough to decide. Look at them with other clues.",
      dup: "This pair is already in the Cross-check Records.",
      half: "This clue is still only half complete. The other statement must be checked too."
    },
    tab: {
      principles: "Principles of Judgment",
      clues: "Clues",
      records: "Cross-check Records",
      flaws: "Flaws",
      timeline: "Sequence of Events"
    },
    empty: {
      clues: "Nothing copied into your investigation notes yet. Tap a sentence in the files.",
      records: "No clues have been cross-checked yet.",
      flaws: "Read the record of the past trial, and the claims to test will appear here.",
      timeline: "No events to arrange yet. Collect sentences from the case summary."
    }
  },

  group: {
    overview: "Case Summary",
    persons: "People",
    testimony: "Testimony",
    inspection: "Inspection",
    trial: "The Past Trial",
    prison: "Prison Record"
  },

  doc: {
    D_CHOGEOM: "Northern District first-inspection files",
    D_BALGO: "The complainant's complaint",
    D_CHOSA: "Depositions of the headman and three neighbors",
    D_CHUGO: "Ministry of Punishments interrogation and memorial records",
    D_BOKGEOM: "Hanseong Magistracy second-inspection files",
    D_HEONUI: "Ministers' opinions and the Secretariat's transfer",
    D_PRISON: "Prison record"
  },

  sec: {
    overview: "Case Summary",
    persons: "People",
    t_wife: "Mogap's Wife",
    t_neighbors: "The Headman and Three Neighbors",
    t_kim: "Kim Tae-myeong",
    t_ham: "Ham Bong-ryeon",
    insp1: "First Inspection",
    insp2: "Second Inspection",
    trial: "Verdict and Grounds",
    trial_heonui: "Ministers' Opinions and the Secretariat's Transfer",
    prison: "Prison Record"
  },

  head: {
    balgo: "Complaint of the {{t:goju}}",
    chosa: "{{t:chosa}} of the {{t:iim}} and the three {{t:gyeorin}}",
    kim: "{{t:bukbu}} {{t:chogeom}} files · Statement of {{t:kim}}",
    ham: "{{t:bukbu}} {{t:chogeom}} files · Statement of {{t:ham}}",
    sijang: "{{t:sijang}} of the {{t:bukbu}} {{t:chogeom}}",
    bokgeom: "{{t:hanseongbu}} {{t:bokgeom}} files",
    chugo: "{{t:hyeongjo}} records of {{t:chugo}} and {{t:hoegye}}",
    heonui: "{{t:heonui}} of the senior ministers · {{t:igye}} of the {{t:seungjeongwon}}",
    prison: "A record collecting, in order, the {{t:gyesa}} submitted by the {{t:hyeongjo}} and the King's {{t:panbu}}"
  },

  sent: {
    overview: {
      o1: "This {{t:oksa}} took place in {{t:uijeong}}, a village in {{t:yangju}}.",
      o2: "Mogap (\u201cEquivalent of John Doe\u201d){{seen:mogap}}, a {{t:changjol}} from {{t:pyeongchang}}, came to {{t:kim}}'s house in {{t:uijeong}} to ask for {{t:hwangok}} repayment.",
      o3: "On his way back with Kim's calf, {{t:mogap}} met {{t:kim}} on the road.",
      o4: "{{t:kim}} took the calf back and left.",
      o5: "This criminal case was already a closed case, and within the Ministry of Punishments it was thought there was nothing more to discuss.",
      o6: "But the King singled out this criminal case and ordered that it be examined in detail."
    },
    t_wife: {
      w0: "The {{t:goju}} is the wife of {{t:mogap}}, a {{t:changjol}} from {{t:pyeongchang}}.",
      w3: "My husband died after saying this."
    },
    t_neighbors: {
      n0: "Those giving this {{t:chosa}} are the village headman of {{t:uijeong}} and three neighbors from the town.",
      n4: "We report as above."
    },
    t_kim: { k0: "The person giving this statement is {{t:kim}} of {{t:uijeong}}." },
    t_ham: { f0: "The person giving this statement is {{t:ham}} of {{t:uijeong}}." },
    insp1: {
      c0: "The {{t:geomheom}} was carried out by examining the body.",
      c9: "We report the {{t:geomheom}} as above."
    },
    insp2: { b0: "The {{t:bokgeom}} was carried out by the {{t:hanseongbu}}." },
    /* 이 섹션은 괄호를 줄여 보여 준다 (화면 문장만 바꾸고, 장부의 단서 카드는 clue.*.text 그대로) */
    trial: {
      t0: "This record sets down how the Ministry of Punishments held interrogation on this criminal case and ruled on it.",
      s1: "The principal offender (Jeongbeom, 정범) is Ham Bong\u2011ryeon.",
      s2: "The witness testimony comes from Kim Tae\u2011myeong.",
      s3: "The Ministry of Punishments met three times a month to hold interrogation and submit a memorial (Hoegye), and every time ruled that Ham Bong\u2011ryeon should pay for the murder with his life.",
      s4: "Twelve years have already passed since the establishment of the case."
    },
    trial_heonui: {
      t5: "After the Ministry of Punishments' ruling, the senior ministers and the Royal Secretariat also examined this criminal case.",
      s1: "The opinions of the senior ministers and the Royal Secretariat were all the same."
    },
    prison: {
      p1: "At first {{t:ham}} denied the charge and would not confess.",
      p2: "The King said he denied it so firmly because the {{t:hyeongjo}} had not questioned him strictly, and ordered that he be questioned with special care.",
      p3: "Later {{t:ham}} confessed, but the King said the confession was not clear enough to rule on at once.",
      p4: "Soon {{t:ham}} changed his earlier {{t:gongcho}}, and harsh {{t:hyeongsin}} followed again.",
      p5: "The King said he could not leave the man in prison, neither spared nor executed, to fall ill and die there in the heat of summer.",
      p6: "The {{t:hyeongjo}} held that, as the {{t:oksa}} dragged on, he had grown cunning and would not tell the truth.",
      p7: "The {{t:hyeongsin}} went on year after year, and all the while {{t:ham}} kept confessing and retracting."
    },
    persons: {
      mogap: "{{t:mogap}} is not a real name. The record hides the victim's name, much like \"John Doe\". He was a {{t:changjol}} from {{t:pyeongchang}} who came to {{t:uijeong}} to press for {{t:hwangok}} repayment.",
      wife: "The {{t:goju}}, who heard her husband's last words and filed a complaint with the {{t:bukbu}}.",
      neighbors: "The {{t:iim}} is the head of the village, and the three {{t:gyeorin}} are people who live near the accused."
    }
  },

  person: {
    kim: "{{t:kim}}",
    ham: "{{t:ham}}",
    mogap: "{{t:mogap}}",
    wife: "{{t:wife}}",
    neighbors: "{{t:iim}} and three {{t:gyeorin}}",
    record: "The case files as a whole",
    other: "Other sentences"
  },

  clue: {
    E1: { title: "Knee to the chest", text: "{{t:kim}} sat on {{t:mogap}}'s belly and pounded {{t:mogap}}'s chest with his kneecap." },
    E2: { title: "A hand to the back", text: "{{t:ham}}, standing with a load of firewood on his back, pushed {{t:mogap}}'s back with his hand." },
    E3: { title: "Kim's grain and calf", text: "{{t:mogap}} came to collect grain and a calf from {{t:kim}}." },
    E4: { title: "A powerful local", text: "{{t:kim}} was a {{t:hogang}} firmly entrenched in the village, and the neighbors followed his orders." },
    E5: { title: "\"He's a thief, beat him\"", text: "Leading the calf away, {{t:kim}} called out from a distance to {{t:ham}}, who was coming along with firewood on his back, and told Ham the man was a thief who had stolen a calf and should be given a beating." },
    E6: { title: "Farmhand of a clansman", text: "{{t:ham}} was a {{t:meoseum}} of one of {{t:kim}}'s clansmen." },
    E7: { title: "Vomited blood and died", text: "{{t:mogap}} went back to {{t:pyeongchang}}, vomited about two {{t:doe}} of blood, and died." },
    E8: { title: "Got up and went back", text: "{{t:mogap}} fell into a field, but soon got up and went back." },
    E9: { title: "Struggle over the calf", text: "{{t:kim}} tried to take the calf back, but {{t:mogap}} would not give it up." },
    C1: { title: "Dark red mark on the chest", text: "We noticed a spot on the chest that is dark red and hard, 3 chi 7 pun (about 11.2 cm) around." },
    C2: { title: "Nose and mouth blocked with blood", text: "The victim's nose and mouth are blocked with blood." },
    C3: { title: "No other wound marks", text: "There is no other {{t:heunson}} anywhere else." },
    C4: { title: "Cause of death: struck", text: "The {{t:sirin}} is death from being struck." },
    C5a: { title: "Principal offender: Ham", text: "The {{t:jeongbeom}} is {{t:ham}}." },
    C5b: { title: "Witness: Kim", text: "The {{t:ganjeung}} comes from {{t:kim}}." },
    C6: { title: "Second inspection matches the first", text: "The {{t:bokgeom}} matches the {{t:chogeom}} in every respect." },
    W1: { title: "Mogap's last words", text: "Vomiting blood, my husband said that the one who tried to kill him was {{t:kim}}, and asked that he be avenged." },
    W2: { title: "Complaint to the Northern District", text: "Mogap's wife hurried to the local government office in Bukbu and filed a complaint." },
    N1: { title: "\"Pushed him to death\"", text: "The {{t:chosa}} of the {{t:iim}} and the three {{t:gyeorin}} all say that \"{{t:ham}} pushed him to death.\"" },
    N2: { title: "Neighbors are Kim's in-laws", text: "The neighbors who gave statements are all relatives of {{t:kim}} by marriage." },
    N3: { title: "Headman backed Kim", text: "The {{t:iim}} backed {{t:kim}}." },
    K1: { title: "Kim: Ham killed him", text: "{{t:ham}} pushed {{t:mogap}} to death." },
    K2: { title: "Kim: only a light shove", text: "I only gave {{t:mogap}} a light shove, and that was not the direct cause of his death. Ham killed {{t:mogap}}." },
    F1: { title: "Ham: I pushed his back", text: "I pushed {{t:mogap}}'s back with my hand." },
    F2: { title: "Ham: I was told to", text: "I pushed him because {{t:kim}} told me to hit him, saying he was a thief." },
    F3: { title: "Ham: not hard", text: "I did not push hard." },
    A1: { title: "No word \"struck\"", text: "Neither the {{t:goju}}'s {{t:chosa}} nor the neighbors' {{t:chosa}} ever uses the word \"struck.\"" },
    J1: { title: "Interrogated three times a month, always sentenced to die", text: "The {{t:hyeongjo}} met three times a month to hold {{t:chugo}} and submit a {{t:hoegye}}, and every time ruled that {{t:ham}} should pay for the death with his own life." },
    J2: { title: "Ministers and Secretariat agreed", text: "The {{t:heonui}} of the senior ministers and the {{t:igye}} of the {{t:seungjeongwon}} were all the same." },
    J3: { title: "Twelve years since the case was established", text: "Twelve years have already passed since the {{t:seongok}}." }
  },

  rec: {
    same: {
      G_PUSH: "The two clues point to the same fact: {{t:ham}} pushed {{t:mogap}}'s back with his hand.",
      G_KILLSAY: "The two clues say the same thing: that {{t:ham}} pushed {{t:mogap}} to death.",
      G_VERDICT: "The two clues point to the same conclusion: that the {{t:jeongbeom}} is {{t:ham}}.",
      G_ORDER: "The two clues point to the same fact: {{t:kim}} said the man was a thief and should be given a beating."
    },
    p01: "{{t:ham}} pushed his back, yet the {{t:sijang}} records no {{t:heunson}} anywhere but the chest. There is none on the back either.",
    p02: "{{t:kim}}'s knee struck the chest, and the dark red {{t:heunson}} is on the chest too.",
    p03: "There is no other {{t:heunson}} at all, yet the {{t:sirin}} was given as \"death from being struck.\"",
    p04: "Neither the {{t:goju}}'s {{t:chosa}} nor the neighbors' {{t:chosa}} says anyone struck him, yet the {{t:sirin}} was given as \"death from being struck.\"",
    p05: "The man {{t:mogap}} named as his enemy is the very man who pounded {{t:mogap}}'s chest.",
    p06: "{{t:mogap}} named {{t:kim}} as his enemy, yet the conclusion was that {{t:ham}} was the {{t:jeongbeom}}.",
    p07: "The man {{t:mogap}} named as his enemy became the source of the {{t:ganjeung}} in this {{t:oksa}}.",
    p08: "The man who stood to lose the grain and the calf became the source of the {{t:ganjeung}}. He cannot be called an unbiased witness.",
    p09: "The neighbors and the {{t:iim}} were all on {{t:kim}}'s side.",
    p10: "Neighbors related to {{t:kim}} by marriage cannot give testimony that favors neither side.",
    p11: "The claim that {{t:ham}} pushed him to death does not fit the {{t:sijang}}. There is no {{t:heunson}} on the back.",
    p12: "Neighbors who follow {{t:kim}}'s orders can hardly stand apart and testify on their own.",
    p13: "The {{t:bokgeom}} simply repeated the vague {{t:sirin}} of the {{t:chogeom}}.",
    p14: "The grain pressed for, the calf seized, and the man named as the enemy all point to {{t:kim}}.",
    p15: "The man fighting to get the calf back is the one who pounded {{t:mogap}}'s chest.",
    p16: "The owner of the grain and the calf was also the village's {{t:hogang}}.",
    p17: "Vomiting blood fits with a nose and mouth blocked with blood.",
    p18: "A light shove could hardly leave a dark red {{t:heunson}} 3 chi 7 pun across on the chest.",
    p19: "The claim of a light shove conflicts with the account of pounding the chest with a kneecap.",
    p20: "Had he been pushed hard, {{t:mogap}} could hardly have got up at once and gone back.",
    p21: "Someone gave the order to beat him, yet the blame fell on {{t:ham}} alone.",
    p22: "{{t:mogap}} said that {{t:kim}} tried to kill him, and the {{t:heunson}} in the {{t:sijang}} is on the very chest {{t:kim}} pounded. The {{t:goju}}'s account and the {{t:sijang}} agree.",
    p23: "The palm touched the back, but the {{t:heunson}} is on the chest.",
    p24: "They say he pushed the man's back and killed him, but the {{t:heunson}} is on the chest.",
    p25: "If the offender is sought from the {{t:heunson}} on the chest, {{t:ham}}, who pushed the back, does not fit.",
    p26: "The man who pounded {{t:mogap}}'s chest became the source of the {{t:ganjeung}} in this {{t:oksa}}.",
    p27: "The word of a {{t:iim}} who backed {{t:kim}} cannot be impartial.",
    p28: "The neighbors take orders from {{t:kim}}, and they are also his relatives by marriage.",
    p29: "The {{t:iim}} too backed {{t:kim}}, the village's {{t:hogang}}.",
    p30: "{{t:kim}} pounded the chest, yet the {{t:sirin}} was not given as \"pounded.\"",
    p31: "{{t:ham}} pushed, yet the {{t:sirin}} was not given as \"pushed\" either.",
    p32: "The {{t:goju}} names {{t:kim}}, but this statement names {{t:ham}}.",
    p33: "The grain pressed for and the calf fought over both belonged to {{t:kim}}.",
    p34: "The {{t:bokgeom}} simply followed the {{t:chogeom}}'s record of the {{t:heunson}}."
  },

  kind: {
    inspection: "Inspection",
    testimony: "Testimony",
    circumstance: "Circumstance",
    trial: "Trial",
    absence: "Absence"
  },
  basis: { record: "From the record", reconstructed: "Reconstructed" },

  /* 단서 카드에 덧붙이는 출처 (게임 자료 밖에서 가져온 수치 등) */
  clueCite: {
    E7: "1 doe: 596.4 cm\u00b3 under the 1446 standard. [Source: Doe(되) - Encyclopedia of Korean Culture(한국민족문화대백과사전)]"
  },

  flaw: {
    H1: { claim: "Ham Bong-ryeon pushed him to death", why: "{{t:ham}} pushed the back, but the {{t:heunson}} is on the chest, and the chest is where {{t:kim}}'s knee struck." },
    H2: { claim: "Kim Tae-myeong only gave a light shove and did not directly cause the death", why: "A light shove fits neither the {{t:heunson}} on the chest nor the account of pounding with a kneecap." },
    H3: { claim: "The cause of death is death from being struck", why: "There is no {{t:heunson}} but the one on the chest, and neither the {{t:goju}}'s nor the neighbors' {{t:chosa}} says anyone struck him, yet the death was given as \"death from being struck.\"" },
    H4: { claim: "The principal offender is Ham Bong-ryeon", why: "{{t:mogap}} named {{t:kim}} as his enemy, and the {{t:heunson}} on the chest is where {{t:kim}}'s knee struck, yet the verdict made {{t:ham}} the {{t:jeongbeom}}." },
    H5: { claim: "The witness testimony comes from Kim Tae-myeong", why: "{{t:kim}}, named as the enemy and the man who stood to lose the grain and the calf, became the witness." },
    H6: { claim: "No one looked at motive", why: "The grain, the calf and the naming of the enemy all point to {{t:kim}}, yet the investigation never centered on him." },
    H7: { claim: "The testimony of the neighbors and the headman is reliable and fair", why: "The neighbors' {{t:chosa}} does not fit the {{t:sijang}}, and the neighbors and the {{t:iim}} were all on {{t:kim}}'s side." },
    H8: { claim: "The first and second inspections agree, so the finding is certain", why: "The {{t:bokgeom}} simply repeated the vague {{t:sirin}} of the {{t:chogeom}}. Two inspections agreeing does not make them right." }
  },

  hint: {
    H1: { dir: "They say {{t:ham}} pushed him to death. Then set where his hand touched against the {{t:heunson}} in the {{t:sijang}}.",
          spec: "{{t:ham}} pushed {{t:mogap}}'s back. Where was the {{t:heunson}} in the {{t:sijang}}? And where did {{t:kim}}'s knee land?" },
    H2: { dir: "{{t:kim}} said he only gave a light shove. See whether that fits the {{t:sijang}} or the sequence of events.",
          spec: "Put the words \"a light shove\" side by side with the 3 chi 7 pun {{t:heunson}} on the chest." },
    H3: { dir: "The {{t:sirin}} was written as \"death from being struck.\" Ask what that was based on.",
          spec: "The {{t:sijang}} says \"there is no other {{t:heunson}} anywhere else.\" Set that sentence against the {{t:sirin}}. And have you stamped the Inspection Seal on the depositions?" },
    H4: { dir: "The {{t:jeongbeom}} was set as {{t:ham}}. Whom did the {{t:goju}} name?",
          spec: "Set {{t:mogap}}'s last words against the {{t:heunson}} in the {{t:sijang}} or against {{t:kim}}'s knee. Then compare those last words with the verdict." },
    H5: { dir: "See who the witness in this {{t:oksa}} was. Was he fit to be a witness at all?",
          spec: "Set the sentence \"the {{t:ganjeung}} comes from {{t:kim}}\" against {{t:mogap}}'s last words. And look at whose grain and calf they were." },
    H6: { dir: "Start again from why {{t:mogap}} went to that village, and with whom he fought.",
          spec: "Set whose grain was pressed for and whose calf was seized against {{t:mogap}}'s last words. Then the struggle over the calf against the knee to the chest." },
    H7: { dir: "Ask whether the {{t:chosa}} of the neighbors and the {{t:iim}} is truly unbiased testimony. The Principles of Judgment say who may give {{t:gongjeung}}.",
          spec: "Set the neighbors' {{t:chosa}} against the {{t:heunson}} in the {{t:sijang}}. And look at how the neighbors are related to {{t:kim}}." }
  },

  outline: {
    title: "The Shape of the Truth",
    body: "The owner of the grain and the calf, the man {{t:mogap}} named as his enemy, the knee that pounded the chest, the village {{t:hogang}} who commands the neighbors. All four threads lead to one man: {{t:kim}}.",
    doubt: "Why the {{t:oksa}} fell on {{t:ham}} cannot be stated as fact. But a reasonable doubt remains that the power of a {{t:hogang}} reached into the investigation."
  },

  report: {
    call: "Every flaw has come to light. Now let us submit the {{t:hoegye}}.",
    go: "Write the memorial",
    intro: "I have copied out, in order, what you set down in your investigation notes. It must go up before noon.",
    title: "Memorial Clarifying in Detail the Case of Ham Bong-ryeon of the Northern District",
    open: "To judge a criminal case, the complainant's statement, the corpse inspection in the inspection report, and impartial testimony (공증, testimony from people with no stake in the case) must agree. In this case, the inspection report and the complainant's deposition agree with each other, yet they were set aside, and the verdict rested on testimony from a potential perpetrator.",
    /* 회계에서만 쓰는 헛점 풀이 (괄호를 줄임). 장부의 헛점 탭은 flaw.*.why 그대로 */
    why: {
      H1: "Ham Bong\u2011ryeon pushed the back, but the wound mark is on the chest, and the chest is where Kim Tae\u2011myeong's knee struck.",
      H2: "A light shove fits neither the wound mark on the chest nor the account of pounding with a kneecap.",
      H3: "There is no wound mark other than the one on the chest, and neither the complainant's nor the neighbors' deposition says anyone struck him, yet the death was given as \"death from being struck.\" Something's wrong.",
      H4: "Mogap named Kim Tae\u2011myeong as his enemy, and the wound mark on the chest is where Kim Tae\u2011myeong's knee struck, yet the verdict made Ham Bong\u2011ryeon the principal offender (Jeongbeom, 정범).",
      H5: "Kim Tae\u2011myeong, named as the enemy and the man who stood to lose the grain and the calf, became the witness.",
      H6: "The grain, the calf and the naming of the enemy all point to Kim Tae\u2011myeong, yet the investigation never centered on him.",
      H7: "The neighbors' deposition does not fit the inspection report, and the neighbors and the village headman were all on Kim Tae\u2011myeong's side.",
      H8: "The second inspection simply repeated the vague cause of death of the first inspection. Two inspections agreeing does not make them right."
    },
    claim: "Past verdict: {claim}",
    missed: "Overlooked: {claim}",
    close: "More than ten years have already passed, and whether those who should be questioned are alive, or where they are, is unknown. Might the {{t:gamyeong}} be ordered to investigate and report back?",
    stamp: "Stamp the seal and submit the memorial"
  },

  sundial: {
    0: "Morning. The memorial on the case of {{t:ham}} went up to the King.",
    1: "The King said there seemed to be grounds for doubt in this case and ordered it examined in detail.",
    2: "Before reading even half of {{t:munan}}, {{t:jeong}} knew this was a case of the gravest injustice.",
    3: "Before noon, the {{t:seungjeongwon}} delivered the King's ruling."
  },

  principle: {
    pageNote: "A reference page from {{t:jeong}}. For reading only.",
    threeGrounds: {
      title: "The Three Grounds for Judging a Case",
      body: "To judge a {{t:oksa}}, there must be three grounds: the {{t:goju}}'s statement, the {{t:geomheom}} in the {{t:sijang}}, and {{t:gongjeung}}. If the three agree, the case holds no doubt. If they conflict, the case has not yet been made clear."
    },
    impartial: {
      title: "Who May Give Impartial Testimony",
      body: "The {{t:goju}} is eager for revenge and the offender is eager to save himself, so neither can be a witness. {{t:gyeorin}}, whose feelings lean to neither side, and bystanders, who are not bound up in matters of life and death, can be witnesses."
    },
    changeOffender: {
      title: "How the Offender May Be Changed",
      body: "The grounds for changing the offender lie only in the {{t:heunson}}. Only when the {{t:heunson}} plainly comes from that person's hand can the offender be changed."
    },
    samgeom: {
      title: "The Three-Inspection System",
      body: "If the {{t:chogeom}} and the {{t:bokgeom}} agree, the case is closed. If they differ, a {{t:samgeom}} is held. The officer of the first inspection must not tell the officer of the second what he found.",
      cite: "[Source: Samgeom(삼검) - Encyclopedia of Korean Culture(한국민족문화대백과사전)]"
    }
  },

  npc: {
    jeong: "{{t:jeong}}",
    official: "Ministry of Punishments official",
    clerk: "Archive clerk",
    narration: "",
    hintPending: "(Not yet connected) Investigation hints come from Jeong Yak-yong once cross-checks and flaws are connected.",
    hintNeedTrial: "To know what to question, you must know what the verdict rested on. Fetch the {{t:hyeongjo}}'s records of {{t:chugo}} and {{t:hoegye}} from the Archive.",
    hintReadTrial: "Read the verdict and grounds of the past trial first. What needs questioning will show itself there.",
    hintReadKim: "Have you read {{t:kim}}'s statement? It is attached to the {{t:chogeom}} files.",
    hintNoneNeeded: "There is nothing more I can tell you. Let us submit the {{t:hoegye}}.",
    hintNone: "There is nothing more I can tell you. Look into it yourself.",
    hintSeal: "The {{t:chogeom}} wrote the {{t:sirin}} as \"death from being struck.\" Then somewhere in the {{t:goju}}'s or the neighbors' {{t:chosa}}, shouldn't someone say he was struck? Read the depositions again, line by line.",
    hintArchive: "Look at what the verdict rested on. Didn't we note in the first entry of your investigation notes that judging a case requires three grounds?"
  },

  scene: {
    next: "Next",
    prologue: {
      l1: "In the fourth month of 1799, {{t:jeong}} was appointed {{t:chamui}}. With the appointment came an order to review and report again on every case as usual, even those already closed.",
      l2: "{{t:jeongjo}} singled out the case of {{t:ham}}. There seemed to be grounds for doubt in it, he said, and it should be examined in detail.",
      l3: "{name}, I want you to take this on with me. I have written down the principles for judging a case and the outline of events. I have placed them as the first entry in your investigation notes.",
      l4: "The {{t:hoegye}}, an official report or reply submitted to the king by the Ministry of Punishments after reviewing a case, must go up before noon. Do not forget the shadow on the Sundial. The Sundial has {max} ticks until noon."
    },
    principlesAdded: "A \"Principles of Judgment\" page has been added to your investigation notes.",
    r1: {
      go: "Go to the Archive",
      l1: "Go to the Archive and bring the files on this case. We should start with the files of the {{t:chogeom}} of the body, and of the {{t:bokgeom}} done by another office.",
      l2: "{addr}, this case is already closed. The {{t:hyeongjo}} met three times a month to hold {{t:chugo}} and submit a {{t:hoegye}}, and the {{t:heonui}} of the senior ministers and the {{t:igye}} of the {{t:seungjeongwon}} all reached the same conclusion. Why look at it again?",
      ask: "How will you persuade the official?",
      choice: {
        years: "Twelve years have passed. It is time to look again.",
        king: "King Jeongjo singled out this case and ordered it examined in detail.",
        rank: "This is an order from Jeong Yak\u2011yong. Obey it."
      },
      reply: {
        years: "The passing of years does not change a conclusion. That is no reason to reopen a case.",
        king: "If it is His Majesty's command, we must obey. I will take you to the Archive.",
        rank: "Jeong Yak\u2011yong's wish alone cannot overturn a conclusion reached together by the Ministry of Punishments, the senior ministers and the Royal Secretariat."
      },
      wrong: "While you argued, the shadow on the Sundial moved one step.",
      done: "You have them? Now let us open the files."
    }
  },

  archive: {
    title: "Archive",
    clerkFirst: "There are seven documents for this case. You may take at most five at a time.",
    clerkAgain: "Back again? Return the documents you took, and I will give you others.",
    count: "{n} / {max}",
    take: "Take these documents",
    swap: "Exchange documents (Sundial +1)",
    swapFree: "Exchange documents",
    leave: "Leave without changes",
    taken: "Taken",
    full: "You can carry at most five documents.",
    moved: "While you went to the Archive and back, the shadow on the Sundial moved one step."
  },

  docDesc: {
    D_CHOGEOM: "The first inspection of the body, done by the office where the case occurred. In this case, the {{t:bukbu}} did it. The {{t:sijang}} and the statements of those involved are attached.",
    D_BOKGEOM: "The second inspection of the body, done by another office that takes over the case. The officer of the first inspection must not tell the officer of the second what he found. In this case, the {{t:hanseongbu}} did it.",
    D_BALGO: "The complaint {{t:wife}} filed with the {{t:bukbu}}.",
    D_CHOSA: "The depositions of the {{t:iim}} and three {{t:gyeorin}} who live near the accused.",
    D_CHUGO: "The record of the {{t:hyeongjo}} meeting three times a month to question those involved in this case and rule on it.",
    D_HEONUI: "The opinions submitted by the senior ministers and the report of the {{t:seungjeongwon}}.",
    D_PRISON: "Records from after {{t:ham}} was imprisoned."
  },

  learn: {
    ui: {
      back: "Back",
      intro: "An archive of cards on the ideas and background you met while solving the case. You can read every card, even the ones you did not discover.",
      found: "Discovered",
      notFound: "Not yet discovered",
      context: "Context (not from this case)",
      connection: "Connection to your case",
      source: "Source",
      sourcesTitle: "Sources for this archive"
    },
    ref: {
      A: "Seo Se-yeong (서세영), \"Jeongjo-ui Heumhyul Insik-gwa Hyeongbeop Sihaeng-ui Teukjing Yeongu\" (「정조의 흠휼 인식과 형법 시행의 특징 연구」), Yuhak Yeongu (『유학연구』) no. 75, 2026.",
      B: "Bak Hong-gyu (박홍규), \"<Heumheum Sinseo> Dasi Ilgi: Jeong Yak-yong-ui Beommunhwaronjeok Beobinsik-gwa Geu Hangye\" (「<흠흠신서> 다시 읽기: 정약용의 법문화론적 법인식과 그 한계」), Minju Beophak (『민주법학』) no. 51, 2013.",
      C: "Ju Myeong-jun (주명준), \"Samgeom\" (「삼검」), Encyclopedia of Korean Culture (한국민족문화대백과사전).",
      D: "Jeong Yak-yong (정약용), Heumheum Sinseo: Jeonbal Musa-pyeon (『흠흠신서: 전발무사편』), trans. Heumheum Sinseo Research Group, Dasan Academic and Cultural Foundation (다산학술문화재단 흠흠신서연구회), Dasan Translation Series (다산번역총서), Saam (사암), 2017.",
      E: "Gugyeok Jeongjo Simnirok (『국역 정조 심리록』), 5 vols., Minjok Munhwa Chujinhoe (민족문화추진회), 1999."
    },
    shelf: {
      A: "A. Lenient Justice and the King",
      B: "B. How Deaths Were Investigated",
      C: "C. Jeong Yak-yong and the Heumheum Sinseo",
      D: "D. Other Cases",
      E: "E. What Was Real, What Was Dramatized"
    },

    A1: {
      title: "What Is Heumhyul?",
      body: [
        "{{t:heumhyul}} meant applying punishment with care and leniency, and it was at the heart of the legal spirit of a Confucian state. The word comes from the {{t:seogyeong}} and carries two strands of meaning.",
        "One is leniency, tied to the {{t:hosaeng}}. The other is caution: {{t:gwonhyeong}} before applying a punishment, and holding back.",
        "In Joseon, only the king could hand down the final judgment in a capital case. So the way {{t:heumhyul}} was applied showed what kind of rule the king was aiming for."
      ],
      link: "In his {{t:hoegye}}, {{t:jeong}} wrote that he sought to clarify this case in detail by following the King's virtue of {{t:heumhyul}}.",
      src: "[A] pp. 2–3; [D]"
    },
    A2: {
      title: "\"When in Doubt, the Lighter Penalty\"",
      body: [
        "The \"Counsels of Great Yu\" chapter of the {{t:seogyeong}} sets out the principle of {{t:joeui}}. It holds that it is better to err by not following the law than to put an innocent person to death.",
        "A case in which the true offender could not be established became a {{t:uiok}}: the investigation was poor, the evidence was lacking, or there was no confession. A {{t:uiok}} was investigated again until the true offender came to light, and if that never happened, the sentence was reduced.",
        "There were side effects. According to one study, suspects were held in prison for long periods, a problem called {{t:cheok}}, and many cases were deliberately turned into a {{t:uiok}} in the hope of a reduced sentence."
      ],
      link: "{{t:ham}} was still in prison twelve years after his case was established.",
      src: "[A] pp. 2–3, p. 7"
    },
    A3: {
      title: "How King Jeongjo Doubted",
      body: [
        "{{t:jeongjo}} said that one should raise doubts even where there seemed to be none, and judge only once no doubt remained. He placed special weight on two things: whether the inspection reports and the {{t:sajeung}} were complete, and whether the analysis and reasoning were rigorous.",
        "Before settling on the {{t:wonbeom}}, {{t:jeongjo}} called for comparing circumstances and traces, weighing who was strong and who was weak, working out the order of events, and testing testimony and statements against each other. If any one of these raised a doubt, he did not settle on the {{t:wonbeom}}.",
        "According to one study, the first aim of this search for the truth was to prevent wrongful judgments."
      ],
      link: "You set the location of the {{t:heunson}} against the statements and found that where {{t:ham}} pushed (the back) and the {{t:heunson}} (the chest) do not match. (H1)",
      src: "[A] pp. 8–9"
    },
    A4: {
      title: "The Numbers in the Simnirok",
      body: [
        "The {{t:simnirok}} is a collection of criminal cases summarizing 1,112 capital cases that {{t:jeongjo}} reviewed in person, from the twelfth month of 1775 to the sixth month of 1800.",
        "According to statistics cited in one study, only 36 of these (3.2%) ended in an actual death sentence. 489 (44%) ended in a reduced sentence, and 343 (30.8%) in release.",
        "By comparison, in the reigns from King Taejo to King Seongjong, 1,917 of 2,045 people accused of capital crimes (93.7%) were sentenced to death."
      ],
      link: "{{t:ham}}'s case is also recorded in the {{t:simnirok}}. The game's Prison Record is based on part of it.",
      src: "[A] p. 4 (citing a study by Sim Jae-u (심재우))"
    },
    A5: {
      title: "Three Reviews and the Amnesty",
      body: [
        "To settle the sentences of those condemned to death with care, Joseon ran systems such as {{t:sambok}}, {{t:sogyeol}} and {{t:simni}}. One study sees these as leading examples of the spirit of {{t:heumhyul}} turned into institutions.",
        "Royal amnesties were another leading institution of {{t:heumhyul}}. An amnesty could also serve as grounds for ending the review of a long-unresolved case and reducing the sentence.",
        "For example, {{t:jeongjo}} had the case of Sim Sa-baek (심사백), established in 1780, investigated again several times and kept putting off judgment. Then, on the occasion of the great amnesty of 1784, he set the man free."
      ],
      link: "{{t:ham}}'s case was settled not by an amnesty but by {{t:jeong}}'s {{t:hoegye}} and the King's {{t:panbu}}.",
      src: "[A] p. 3, pp. 25–27"
    },

    B1: {
      title: "Corpse Inspection and the Muwonrok",
      body: [
        "{{t:geomheom}} was the procedure for examining a body in Joseon cases of homicide or injury. When the {{t:muwonrok}} arrived from China, King Sejong had inspection files written following its examples. With the publication in 1438 (the 20th year of Sejong) of the {{t:sinju}}, annotated to suit local conditions, the inspection forms came into wide use.",
        "Before that, many trials relied only on questioning offenders and witnesses. From then on, every judgment had to follow an inspection of the body. The {{t:muwonrok}} was also a required subject in the {{t:yulgwa}}, which selected officials for the penal law.",
        "According to one study, most of the 27 inspection cases in the {{t:heumheum}} also draw on forensic works such as the {{t:muwonrok}}."
      ],
      link: "The {{t:sijang}} from the {{t:bukbu}} that you read is a document recording the results of such a {{t:geomheom}}.",
      src: "[C], [B] p. 24 — [Source: Samgeom(삼검) - Encyclopedia of Korean Culture(한국민족문화대백과사전)]"
    },
    B2: {
      title: "The Three Inspections",
      body: [
        "The three-inspection system was an inspection procedure that began under King Sejong. First, the local official where the case occurred held the {{t:chogeom}} and submitted an inspection report. Then an official from another nearby district took over the case and held the {{t:bokgeom}}.",
        "The officer of the first inspection was not allowed to tell the officer of the second what he had found. This rule was meant to keep the two inspections independent of each other.",
        "If the two inspection reports agreed, the case was closed. If they did not, a {{t:samgeom}} was held. If doubts still remained, further inspections were sometimes held, or an appeal was made directly to the king."
      ],
      link: "In this case, the {{t:bukbu}} held the {{t:chogeom}} and the {{t:hanseongbu}} held the {{t:bokgeom}}.",
      src: "[C] — [Source: Samgeom(삼검) - Encyclopedia of Korean Culture(한국민족문화대백과사전)]"
    },
    B3: {
      title: "When Two Inspections Agree",
      body: [
        "Under the three-inspection system, a case was closed if the {{t:chogeom}} and the {{t:bokgeom}} agreed. Barring the officer of the first inspection from telling the officer of the second what he found was meant to keep the two inspections independent.",
        "But two matching reports do not by themselves mean an accurate one. In {{t:ham}}'s case, the {{t:hanseongbu}}'s {{t:bokgeom}} matched the {{t:bukbu}}'s {{t:chogeom}} in every respect, down to the vague {{t:sirin}} of \"death from being struck.\"",
        "Because the two inspections agreed, this case hardened without a {{t:samgeom}}."
      ],
      link: "You found that the {{t:bokgeom}} simply repeated the vague {{t:sirin}} of the {{t:chogeom}}. (H8)",
      src: "[C]; [D] — [Source: Samgeom(삼검) - Encyclopedia of Korean Culture(한국민족문화대백과사전)]"
    },
    B4: {
      title: "Reading an Inspection Report",
      body: [
        "The {{t:sijang}} is the document recording the results of an inspection. It notes the location, color and size of each {{t:heunson}} and sets down the {{t:sirin}}.",
        "In one {{t:panbu}} recorded in the {{t:simnirok}}, {{t:jeongjo}} pointed out that the legal texts use different words for a wound from striking against an object and a wound from being kicked, and require checking whether the offending foot wore a shoe. Even so, he rebuked an inspection report that failed to pin down the {{t:sirin}} and wrote only that the victim \"was beaten.\"",
        "According to one study, an unclear {{t:sirin}} was the most common reason a case became a {{t:uiok}}."
      ],
      link: "{{t:ham}}'s {{t:sijang}} likewise said \"there is no other {{t:heunson}} anywhere\" and yet gave the {{t:sirin}} as \"death from being struck.\" (H3)",
      src: "[D]; [E]; [A] pp. 9–11"
    },
    B5: {
      title: "The Three Grounds and Impartial Testimony",
      body: [
        "In his {{t:hoegye}}, {{t:jeong}} wrote that judging a {{t:oksa}} requires {{t:grounds}}: the {{t:goju}}'s statement, the inspection in the {{t:sijang}}, and {{t:gongjeung}}. If the three agree, the case holds no doubt. If they conflict, the case has not yet been made clear.",
        "He also weighed who was fit to be a witness. The {{t:goju}} is eager for revenge and the offender is eager to save himself, so neither can be a witness. {{t:gyeorin}}, whose feelings lean to neither side, and bystanders, who are not bound up in matters of life and death, can be witnesses."
      ],
      link: "In this case, {{t:kim}}, who had been accused as the {{t:jeongbeom}}, became the source of the {{t:ganjeung}}. (H5)",
      src: "[D]"
    },

    C1: {
      title: "Why He Wrote It",
      body: [
        "In the preface to the {{t:heumheum}}, {{t:jeong}} observed that {{t:sadaebu}} spend their whole lives on poetry and literary skill, and when they rise to govern a district they do not know what to do and hand the work over to crafty {{t:ajeon}}. Could such clerks be trusted to handle punishments according to the law, he asked.",
        "One study dates the writing of the book to 1822 and sees it as a book meant to teach {{t:sadaebu}} to apply the law accurately."
      ],
      link: "The {{t:hoegye}} on {{t:ham}}'s case that you followed is included in this book.",
      src: "[B] pp. 2–3, p. 6"
    },
    C2: {
      title: "What Is in the Book",
      body: [
        "One study regards the {{t:heumheum}} as Korea's first collection of case commentaries and its first work of legal scholarship.",
        "Its first part, the {{t:gyeongsa}}, examines thirteen basic principles, quoting the {{t:seogyeong}}, the Book of Changes, the Rites of Zhou, the Book of Rites and other texts. Of the cases it covers, crimes within family relationships number 112, more than half; there are 27 inspection cases and 17 crimes committed by trading on power.",
        "It draws not only on court records but also on the classics, histories and even fiction, and it examines Chinese cases as well."
      ],
      link: "{{t:ham}}'s case appears in this book as one in which {{t:jeong}} himself submitted the {{t:hoegye}}.",
      src: "[B] p. 6, p. 16, pp. 21–22, p. 24, p. 26"
    },
    C3: {
      title: "Precision, Not Leniency",
      body: [
        "In the {{t:gyeongsa}}, {{t:jeong}} quotes {{t:zhuxi}}: the sages feared punishment because the dead cannot be brought back and a severed body cannot be rejoined, and so they worried that an investigation might miss something or a punishment might be unjust.",
        "In the same passage, he also quotes {{t:zhuxi}}'s view criticizing judges who, hoping for the ruler's favor, pardon crimes leniently, as making a mockery of the law.",
        "One study holds that {{t:jeong}} stressed the accurate application of the law over lenient practice."
      ],
      link: "{{t:jeong}}'s {{t:hoegye}} did not ask for {{t:ham}} to be pardoned. It argued that the {{t:goju}}'s statement, the {{t:sijang}} and the verdict did not agree. (H4)",
      src: "[B] p. 17, pp. 19–21"
    },
    C4: {
      title: "Three Kinds of Killing",
      body: [
        "{{t:jeong}} divided killing into {{t:gouisal}}, {{t:tugusal}} and {{t:gwaosal}}. {{t:tugusal}} is when someone uses force in anger, thinking only of injuring and not of killing, and the other person dies.",
        "{{t:jeong}} held that {{t:tugusal}} can reach up toward {{t:gouisal}} and down toward {{t:gwaosal}}, so that a hair's breadth of difference decides between life and death. That, he said, is where an investigating official must take the greatest care."
      ],
      link: "In this case too, the problem was that the {{t:sirin}} did not record who \"pounded\" and who \"pushed.\"",
      src: "[A] p. 16; [B] pp. 19–20"
    },
    C5: {
      title: "Against the Powerful",
      body: [
        "According to one study, the {{t:heumheum}} contains 17 crimes committed by trading on power. Most were committed by royal relatives, the families of queens, officials, or wealthy and powerful local families.",
        "{{t:jeong}} was critical of the tendency to shield such crimes. The study reads this as the stance of someone who wanted strong royal rule, and suggests that the real number of such cases was probably far higher."
      ],
      link: "In this case, the neighbors were all {{t:kim}}'s relatives by marriage, and the {{t:iim}} backed him. {{t:kim}} was a {{t:hogang}} firmly entrenched in the village. (H7)",
      src: "[B] p. 22"
    },
    C6: {
      title: "A Man of His Time",
      body: [
        "One study, while holding {{t:jeong}} in high regard, argues that his limits as an intellectual of late Joseon's status-based society must be clearly acknowledged.",
        "According to the study, {{t:jeong}} was conservative about crimes between masters and servants and about hierarchy within the family, and he criticized the 1801 emancipation of government slaves more strongly than anyone.",
        "From today's point of view, the study also points to problems in his belief that a very perceptive judge could tell truth from falsehood after hearing only one side, and in his talk of \"cleverness\" close to entrapment and of \"sincerity\" to which spirits respond, as methods of investigation."
      ],
      link: "The {{t:jeong}} of this game is drawn as a figure who gives hints, but the real {{t:jeong}} was also a man with the limits of his time.",
      src: "[B] pp. 22–26"
    },
    C7: {
      title: "Two Books, Two Voices",
      body: [
        "{{t:ham}}'s case survives in two books. The {{t:simnirok}} is a collection of criminal cases summarizing the outline, handling and judgment of 1,112 capital cases (1775–1800) that {{t:jeongjo}} reviewed in person. In each case, a {{t:gyesa}} from the {{t:hyeongjo}} is followed by the King's {{t:panbu}}.",
        "The {{t:heumheum}} is {{t:jeong}}'s own work. In this case he writes in the first person about reexamining {{t:munan}} and submitting a {{t:hoegye}}. One study regards the book as the first collection of case commentaries and work of legal scholarship, and also as a teaching book meant to train legal thinking.",
        "One is a year-by-year record of the king's reviews; the other is an argument written by an official. When reading a record, start by asking who wrote it, and for what purpose."
      ],
      link: "The game's main story is based on the {{t:heumheum}}, and the Prison Record on the {{t:simnirok}}.",
      src: "[A] p. 4; [B] pp. 2–3, p. 6, p. 26; [D]; [E]"
    },
    C8: {
      title: "One Case, Two Records",
      body: [
        "The two records seem to deal with the same case, but their details differ. The table below sets those differences side by side.",
        "Why they differ, and whether people with different names are the same people, cannot be known from the records alone. For example, the {{t:simnirok}} names a victim called Seo Jae-heung (서재흥), but it cannot be established whether he is the same man as the {{t:heumheum}}'s {{t:mogap}}.",
        "When records disagree, the place to start is not choosing one side, but writing down side by side what is the same and what is different."
      ],
      table: [
        ["Item", "Heumheum Sinseo", "Simnirok"],
        ["Victim", "{{t:mogap}} (anonymized), a {{t:changjol}} from {{t:pyeongchang}}", "Seo Jae-heung, apparently a collector of {{t:hwangok}} grain"],
        ["Offending side", "{{t:kim}} (a {{t:hogang}})", "Kim Sang-pil (김상필), the owner of the ox, and several men named Kim"],
        ["Ham Bong-ryeon's act", "Pushed the back with his hand while carrying firewood", "Joined in the beating (including kicking)"],
        ["Wound", "One spot on the chest, dark red and hard", "Pit of the stomach and left ribs, hardened"],
        ["Until death", "Went back to Pyeongchang, vomited blood and died", "Walked 30 {{t:ri}} and died 12 days later"],
        ["Length of the case", "12 years after the {{t:seongok}}", "About 5 years"],
        ["Outcome", "Released in the Ministry of Punishments courtyard; case files burned", "Case files burned; after reinvestigation, death sentence reduced to {{t:jeongbae}}"]
      ],
      link: "If you took the Prison Record, you have already read part of the second record.",
      src: "[E]; [D]"
    },

    D1: {
      title: "Pyeongsan, 1785: Thirty Doubts",
      body: [
        "This was a case of a woman said to have killed her daughter-in-law, and it was complicated by a tangle of adultery and murder. The victim's younger brother and the wife of the man named as the adulterer each made a {{t:gyeokjaeng}}, and the judgment was delayed.",
        "{{t:jeongjo}} sent the {{t:anhaek}} Yi Gon-su (이곤수) to investigate the scene again, and the whole story came out when he learned that the adulterer was Jo Gwang-sin (조광신) and obtained a confession. The officers of the first and second inspections, who had botched the inspection from the start, were punished by having their names struck from the official register.",
        "Even so, {{t:jeongjo}} raised thirty points of doubt. Because the key witness, Jo Gwang-sin, had died of illness and the truth could not be fully reconstructed, he did not lay all the blame on the one who remained, Choe A-gi (최아기)."
      ],
      link: "In this case too, the first and second inspections could both be wrong, and with the passing of years the limit remained that the whole truth could not be brought to light.",
      src: "[A] pp. 12–14"
    },
    D2: {
      title: "Sim Sa-baek: A Report That Favored the Offender",
      body: [
        "This case was established in 1780. {{t:jeongjo}} judged that the investigation report had been written to shield the {{t:jeongbeom}}, Sim Sa-baek (심사백), and he had the case investigated again several times, putting off judgment for about five years. His aim was to treat human life as weighty and to keep strict standards in handling cases.",
        "When a great amnesty was proclaimed in 1784 to mark the naming of the royal heir as crown prince, {{t:jeongjo}} released him, on the grounds that there was something forgivable in his defense and that the other evidence was not certain either."
      ],
      link: "In {{t:ham}}'s case too, the records gathered in favor of the powerful side: {{t:kim}}.",
      src: "[A] pp. 26–27"
    },
    D3: {
      title: "Gang Gwi-dong: Six Re-investigations",
      body: [
        "In 1784 in Pyeongyang (평양), Gang Gwi-dong (강귀동) was fighting with Yi Dae-seong (이대성) when he struck and killed Yi Gi-dong (이기동), who was trying to stop them, with a sickle. Gang Gwi-dong claimed he had killed him by accident, but this was not accepted.",
        "So much time had passed that the evidence was gone and the testimony and evidence were incomplete, and {{t:jeongjo}} ordered more than six re-investigations. His judgment moved from doubt that anyone with human nature could do such a thing, through the guess that the man had been senselessly drunk, to the conclusion that it was a chance event without intent. The death sentence was reduced.",
        "One study sees this as a case where a lack of evidence was filled in by reasoning about human nature."
      ],
      link: "In {{t:ham}}'s case too, so much time had passed that those involved could not be found. {{t:jeong}} started from questioning the contradictions in the records that remained.",
      src: "[A] pp. 20–22"
    },
    D4: {
      title: "Bak Tae-se: \"Where Thought Could Not Reach\"",
      body: [
        "In 1797 in Haeju (해주), Bak Tae-se (박태세) and Han Bong-jin (한봉진) were scuffling when Han Bong-jin struck a mortar and died. The quarrel began when Bak Tae-se scolded Han Bong-jin for his faults, and opinions split over whether it could be treated as an accident.",
        "{{t:jeongjo}} held that it had begun as horseplay, as usual, so there was no intent to kill, and that while falling there was no chance to watch where the mortar was.",
        "Even if it did not exactly fit the phrase \"where the ears or eyes could not reach\" in the {{t:gwasilsal}} article of the {{t:daemyeong}}, he said, it could be seen as a case \"where thought could not reach.\" He treated it as an accident and reduced the death sentence. It is a case that recognized the scope of accident broadly."
      ],
      link: "In the game, {{t:kim}} states that he only gave a light shove (Reconstructed). This is how the line between intent and accident was weighed.",
      src: "[A] pp. 23–24"
    },
    D5: {
      title: "Kim Chan-i: The Man Mistaken for a Tiger",
      body: [
        "In 1784 in Seongcheon (성천), Kim Chan-i (김찬이), while drunk, mistook Gang Yu-hyeon (강유현) for a tiger and stabbed him to death with a knife.",
        "The Governor of Pyeongan Province and the {{t:hyeongjo}} found the claim of mistaking a man for a tiger unreasonable. But {{t:jeongjo}} accepted it. Drunk, the man could not have told a person from a beast, he judged, and otherwise there was no reason to stab someone suddenly with no grudge and no quarrel. The death sentence was reduced.",
        "One study cites this as a case showing {{t:jeongjo}}'s tendency to accept broadly an offender's claim of mistake."
      ],
      link: "Whether to believe a statement depended on whether it fit the circumstances. You too set the statements against the {{t:sijang}} and the sequence of events.",
      src: "[A] pp. 18–19"
    },
    D6: {
      title: "Officers Sent Back to School",
      body: [
        "In the 1792 case of Bibyeoni (비변이), a servant in the {{t:nambu}}, {{t:jeongjo}} did not stop at the {{t:chugo}} of the inspecting officers. He made them memorize the {{t:daemyeong}} and sit an examination, and handed them the {{t:daemyeong}} and the {{t:muwonrok}} so that they would learn the penal law.",
        "It is a case in which a botched inspection and procedure were treated as the personal responsibility of the officials in charge. In the case of Choe A-gi (최아기) of Pyeongsan (평산) too, the officers of the first and second inspections, who had botched the inspection from the start, were punished."
      ],
      link: "In {{t:ham}}'s case, the {{t:chogeom}} and the {{t:bokgeom}} recorded the same vague {{t:sirin}}, and the {{t:hyeongjo}}, the senior ministers and even the {{t:seungjeongwon}} followed the same conclusion.",
      src: "[A] pp. 11–14"
    },
    D7: {
      title: "Hong Jong-yeon: The Law Was Not Equal",
      body: [
        "In 1784 in Sakju (삭주), when Hong Jong-yeon (홍종연)'s wife ran off after committing adultery with a farmhand, he went after them and shot them both dead. He had used a brutal weapon and intent to kill was acknowledged, but because he had caught them in the act and the other man was a farmhand, his rage was not considered strange, and his sentence was reduced on the basis of the adultery law.",
        "The study points out that this law carried a structural inequality that justified a husband's rage but did not recognize a wife's. At the same time, it explains that when a woman who had committed adultery also killed someone, {{t:jeongjo}} did not punish her more harshly on grounds of patriarchal ethics."
      ],
      link: "This case is not directly related to {{t:ham}}'s. It is included to show that {{t:heumhyul}} was applied within the legal framework of its time.",
      src: "[A] pp. 32–33"
    },
    D8: {
      title: "Jeongjo's Checklist",
      body: [
        "In a {{t:panbu}} on the 1787 case of Cheon Eop-bong (천업봉) of Yeongam (영암), {{t:jeongjo}} set out the standard for pardoning a homicide. Unless the {{t:sirin}} had not been established, the wound confirmed in the {{t:sijang}} was not serious, or there was no one who had witnessed the killing and could testify, no one could propose a lighter punishment.",
        "And even when these were met, he said, there were two things to look at beyond legal reasoning. One concerned the bonds of family; the other was weighing the person's true intent."
      ],
      link: "{{t:jeongjo}}'s first standard, whether the {{t:sirin}} had been established, was also at the heart of {{t:ham}}'s case.",
      src: "[A] p. 35"
    },

    E1: {
      title: "What the Records Say",
      body: [
        "This game's story follows the \"Memorial Clarifying in Detail the Case of Ham Bong-ryeon of the Northern District\" in {{t:jeong}}'s {{t:heumheum}}. The course of events, the contents of the {{t:sijang}}, the past verdict, the contradictions {{t:jeong}} pointed out, the King's {{t:panbu}} and {{t:ham}}'s release all appear in this record.",
        "In the record, the victim's name is written as \"모갑(某甲),\" an anonymized name meaning \"so-and-so.\" The English edition keeps the name as \"Mogap,\" which works much like \"John Doe\" in the United States.",
        "The Prison Record is based on the {{t:simnirok}}, but leaves out details that conflict with the {{t:heumheum}}, as well as personal names and years."
      ],
      link: "Clues in your investigation notes marked \"From the record\" are based on this record.",
      src: "[D]; [E]"
    },
    E2: {
      title: "What the Game Invented",
      body: [
        "In turning the case into a game, some things not in the original were added or changed. The player's role as a {{t:hyeongjo}} investigator, the Archive scene, the Sundial, {{t:jeong}}'s hints and lines, and the bad ending are invented.",
        "The statements of {{t:kim}} and {{t:ham}} are reconstructions drawn from the course of events in the original. In particular, {{t:kim}}'s \"only a light shove\" is the creator's own supposition with no basis in the original, and Flaw H2 is built on that supposition. That the neighbors' personal details are written in {{t:munan}} is also an assumption.",
        "Rather than merging the two records into one story, the game uses the {{t:heumheum}} as the main story and the {{t:simnirok}} as supporting material."
      ],
      link: "Clues in your investigation notes marked \"Reconstructed\" belong to this card.",
      src: "This game's production notes; [D]; [E]"
    },
    E3: {
      title: "Where to Read More",
      body: [
        "Kim Ho (김호), Jeongjo-ui Beopchi (『정조의 법치』), Humanist, 2020. — Introduced as a comprehensive study of {{t:jeongjo}}'s criminal administration.",
        "Sim Jae-u (심재우), Joseon Hugi Gukga Gwollyeok-gwa Beomjoe Tongje: Simnirok Yeongu (『조선후기 국가권력과 범죄통제: 심리록 연구』), Taehaksa, 2009. — The source of the {{t:simnirok}} statistics.",
        "Seo Se-yeong (서세영), \"Joseon Hugi Boksuron Yeongu: Jeongjo Sigi Boksu Sageon-gwa Pangyeol-eul Jungsimeuro\" (「조선후기 復讎論 연구: 正祖 시기 복수사건과 판결을 중심으로」), Dongyang Cheolhak (『동양철학』) 62, 2024.",
        "Jo Yun-seon (조윤선), \"Joseon Sidae Samyeon·Sogyeol-ui Unyeong-gwa Beopjejeok·Jeongchijeok Uiui\" (「조선시대 사면·소결의 운영과 법제적·정치적 의의」), Joseon Sidae Sahakbo (『조선시대사학보』) 38, 2006."
      ],
      link: "",
      src: "References cited in [A]"
    }
  },

  ending: {
    good: {
      title: "Ham Bong-ryeon Goes Free",
      lines: [
        "The {{t:hoegye}} went up in the morning, and before noon the {{t:seungjeongwon}} delivered the King's {{t:panbu}}. The whole {{t:hyeongjo}} was in an uproar.",
        "The {{t:panbu}} ordered that {{t:ham}} be brought at once to the courtyard of the {{t:hyeongjo}}, freed from the cangue and handcuffs, given clothes and a hat, and sent home.",
        "All the original files of this case were to be burned.",
        "{{t:kim}} was to be investigated and dealt with by the {{t:gamyeong}}.",
        "npc.jeong|No one knows whether those involved are alive or where they are, so there is no way to bring that day fully to light. But we have shown that the verdict in this case went against reason."
      ],
      facts: [
        "This ending follows the actual record. According to the {{t:heumheum}}, {{t:ham}} was released in the courtyard of the {{t:hyeongjo}} on the very day {{t:jeong}}'s memorial went up.",
        "What happened to {{t:kim}} afterward does not appear in this record."
      ]
    },
    bad: {
      title: "Noon",
      lines: [
        "The shadow on the Sundial reached noon. The {{t:hoegye}} never went up.",
        "The case remained closed, as it was.",
        "|brush",
        "{{t:ham}} was put to {{t:hyeongsin}} again.",
        "The prison gate slammed shut.",
        "We don't know if {{t:ham}} survived or not."
      ],
      facts: [
        "This ending is fiction. In reality, {{t:jeong}}'s memorial won {{t:ham}}'s release.",
        "Still, the actual records do show repeated {{t:hyeongsin}}, confessions and retractions over his twelve years in prison, and the King worried that he must not be left to fall ill and die there."
      ]
    },
    adapt: {
      title: "What This Game Invented",
      note: "These are the parts added or changed in turning the case into a game. Sentences marked \"Reconstructed\" also belong here.",
      items: [
        "The player's role as a {{t:hyeongjo}} investigator, the Archive scene, and the objections from the clerk and the official",
        "{{t:jeong}}'s hints and briefing lines",
        "The Sundial as a way of keeping time, and the passage chosen for each step",
        "The assumption that the statements of those involved are attached to the first-inspection files",
        "The statements of {{t:kim}} and {{t:ham}}. In particular, {{t:kim}}'s \"only a light shove\" is the creator's own supposition with no basis in the original, and Flaw H2 is built on that supposition.",
        "The assumption that the case files record the neighbors as {{t:kim}}'s relatives by marriage and the {{t:iim}} as backing him. In the original, this appears in {{t:jeong}}'s commentary",
        "The wording of the cross-check notes, the list of flaws, and the Shape of the Truth",
        "The whole bad ending",
        "The phrase \"reasonable doubt\" about outside pressure. Intent is never asserted",
        "Calling {{t:kim}} a \"powerful local\", a paraphrase of the original word Hogang",
        "The Prison Record is taken not from the {{t:heumheum}} but from the {{t:simnirok}}, leaving out the points where the two records conflict, as well as personal names and years."
      ]
    }
  }
};
