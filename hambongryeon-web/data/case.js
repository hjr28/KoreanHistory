/*
 * data/case.js — 언어와 무관한 사건 구조
 * 문장은 여기에 쓰지 않는다.
 * 블록의 label(ui.lbl.<label>: "Context:" 등)과 quote(open|mid|close|both: 따옴표로 묶은 말. mid는 따옴표 없이 가운데 줄)는 보여 주는 방식만 바꾼다. 모든 문장은 lang/ko.js, lang/en.js에서 ID로 찾는다.
 * 설계 기준: case/notes.md v7.5 (4장 문서, 5장 섹션, 9장 헛점, 13장 단서)
 */
window.CASE = {
  limits: { sundial: 3, hints: 2, docsToTake: 5 },

  /* 서고 문서 (notes 4장) — opens: 이 문서를 가져오면 열리는 섹션 */
  docs: [
    { id: "D_CHOGEOM", required: true,  opens: ["insp1", "t_kim", "t_ham"] },
    { id: "D_BALGO",   required: true,  opens: ["t_wife"] },
    { id: "D_CHOSA",   required: true,  opens: ["t_neighbors"] },
    { id: "D_CHUGO",   required: true,  opens: ["trial"] },
    { id: "D_BOKGEOM", required: false, opens: ["insp2"] },
    { id: "D_HEONUI",  required: false, opens: ["trial_heonui"] },
    { id: "D_PRISON",  required: false, opens: ["prison"] }
  ],

  /* 목차 묶음 */
  groups: ["overview", "persons", "testimony", "inspection", "trial", "prison"],

  /*
   * 섹션 (notes 5장)
   * always: 처음부터 열림 / doc: 이 문서가 있어야 열림
   * blocks: 본문 구성. { s: 문장 ID, clue: 단서 ID 또는 null } / { head: 양식 제목 키 } / { person: 인물 ID, s, clue }
   * seal: 검(檢) 도장을 찍을 수 있는 섹션 (수집 단계에서 연결)
   * 채우기 문장(clue: null)은 case/draft_fillers.md에서 제작자 승인을 받은 것만 넣는다 (notes 5-2)
   */
  sections: [
    { id: "overview", group: "overview", always: true, blocks: [
      { s: "overview.o1", clue: null },
      { s: "overview.o2", clue: null },
      { s: "overview.s1", clue: "E3" },
      { s: "overview.o3", clue: null },
      { s: "overview.s2", clue: "E9" },
      { s: "overview.s3", clue: "E1" },
      { s: "overview.o4", clue: null },
      { s: "overview.s4", clue: "E5" },
      { s: "overview.s5", clue: "E2" },
      { s: "overview.s6", clue: "E8" },
      { s: "overview.s7", clue: "E7" },
      { s: "overview.o5", clue: null },
      { s: "overview.o6", clue: null }
    ]},
    { id: "persons", group: "persons", always: true, layout: "people", blocks: [
      { person: "mogap",     s: "persons.mogap",     clue: null },
      { person: "kim",       s: "persons.kim",       clue: "E4" },
      { person: "ham",       s: "persons.ham",       clue: "E6" },
      { person: "wife",      s: "persons.wife",      clue: null },
      { person: "neighbors", s: "persons.neighbors", clue: null }
    ]},
    { id: "t_wife", group: "testimony", doc: "D_BALGO", seal: true, blocks: [
      { head: "head.balgo" },
      { s: "t_wife.w0", clue: null, label: "context" },
      { s: "t_wife.s1", clue: "W1", quote: "open" },
      { s: "t_wife.w3", clue: null, quote: "close" },
      { s: "t_wife.s2", clue: "W2", label: "note", quote: "both" }
    ]},
    { id: "t_neighbors", group: "testimony", doc: "D_CHOSA", seal: true, blocks: [
      { head: "head.chosa" },
      { s: "t_neighbors.n0", clue: null, label: "context" },
      { s: "t_neighbors.s1", clue: "N1", label: "investigator" },
      { s: "t_neighbors.s2", clue: "N2" },
      { s: "t_neighbors.s3", clue: "N3" },
      { s: "t_neighbors.n4", clue: null }
    ]},
    { id: "t_kim", group: "testimony", doc: "D_CHOGEOM", blocks: [
      { head: "head.kim" },
      { s: "t_kim.k0", clue: null },
      { s: "t_kim.s1", clue: "K1", quote: "both" },
      { s: "t_kim.s2", clue: "K2", quote: "both" }
    ]},
    { id: "t_ham", group: "testimony", doc: "D_CHOGEOM", blocks: [
      { head: "head.ham" },
      { s: "t_ham.f0", clue: null },
      { s: "t_ham.s1", clue: "F1", quote: "open" },
      { s: "t_ham.s2", clue: "F2", quote: "mid" },
      { s: "t_ham.s3", clue: "F3", quote: "close" }
    ]},
    { id: "insp1", group: "inspection", doc: "D_CHOGEOM", blocks: [
      { head: "head.sijang" },
      { s: "insp1.c0", clue: null },
      { s: "insp1.s1", clue: "C1", label: "observations" },
      { s: "insp1.s2", clue: "C2" },
      { s: "insp1.s3", clue: "C3" },
      { s: "insp1.s4", clue: "C4", label: "note2" },
      { s: "insp1.s5", clue: "C5a" },
      { s: "insp1.s6", clue: "C5b" },
      { s: "insp1.s7", clue: "N1" },
      { s: "insp1.c9", clue: null }
    ]},
    { id: "insp2", group: "inspection", doc: "D_BOKGEOM", blocks: [
      { head: "head.bokgeom" },
      { s: "insp2.b0", clue: null },
      { s: "insp2.s1", clue: "C6" }
    ]},
    { id: "trial", group: "trial", doc: "D_CHUGO", blocks: [
      { head: "head.chugo" },
      { s: "trial.t0", clue: null },
      { s: "trial.s1", clue: "C5a" },
      { s: "trial.s2", clue: "C5b" },
      { s: "trial.s3", clue: "J1" },
      { s: "trial.s4", clue: "J3" }
    ]},
    { id: "trial_heonui", group: "trial", doc: "D_HEONUI", blocks: [
      { head: "head.heonui" },
      { s: "trial_heonui.t5", clue: null },
      { s: "trial_heonui.s1", clue: "J2" }
    ]},
    { id: "prison", group: "prison", doc: "D_PRISON", blocks: [
      { head: "head.prison" },
      { s: "prison.p1", clue: null },
      { s: "prison.p2", clue: null },
      { s: "prison.p3", clue: null },
      { s: "prison.p4", clue: null },
      { s: "prison.p5", clue: null },
      { s: "prison.p6", clue: null },
      { s: "prison.p7", clue: null }
    ]}
  ],

  /* 인물 — 장부 단서 탭의 묶음 순서 */
  persons: ["kim", "ham", "mogap", "wife", "neighbors", "record", "other"],

  /*
   * 단서 (notes 13-1)
   * kind: inspection(검시) | testimony(증언) | circumstance(정황) | trial(재판) | absence(부재)
   * basis: record(원문) | reconstructed(재구성)
   * person: 장부에서 묶일 인물. 증언은 말한 사람, 그 밖의 단서는 그 단서가 가리키는 사람
   * seq: 사건 경위 탭의 시간 순서 (경위 단서만)
   */
  clues: {
    E1:  { kind: "circumstance", basis: "record", person: "kim",   seq: 3 },
    E2:  { kind: "circumstance", basis: "record", person: "ham",   seq: 5 },
    E3:  { kind: "circumstance", basis: "record", person: "kim",   seq: 1 },
    E4:  { kind: "circumstance", basis: "record", person: "kim" },
    E5:  { kind: "circumstance", basis: "record", person: "kim",   seq: 4 },
    E6:  { kind: "circumstance", basis: "record", person: "ham" },
    E7:  { kind: "circumstance", basis: "record", person: "mogap", seq: 7 },
    E8:  { kind: "circumstance", basis: "record", person: "mogap", seq: 6 },
    E9:  { kind: "circumstance", basis: "record", person: "kim",   seq: 2 },
    C1:  { kind: "inspection",   basis: "record", person: "mogap" },
    C2:  { kind: "inspection",   basis: "record", person: "mogap" },
    C3:  { kind: "inspection",   basis: "record", person: "mogap" },
    C4:  { kind: "inspection",   basis: "record", person: "mogap" },
    C5a: { kind: "trial",        basis: "record", person: "ham" },
    C5b: { kind: "trial",        basis: "record", person: "kim" },
    C6:  { kind: "inspection",   basis: "record", person: "mogap" },
    W1:  { kind: "testimony",    basis: "record", person: "wife" },
    W2:  { kind: "testimony",    basis: "record", person: "wife" },
    N1:  { kind: "testimony",    basis: "record", person: "neighbors" },
    N2:  { kind: "testimony",    basis: "reconstructed", person: "neighbors" },
    N3:  { kind: "testimony",    basis: "reconstructed", person: "neighbors" },
    K1:  { kind: "testimony",    basis: "reconstructed", person: "kim" },
    K2:  { kind: "testimony",    basis: "reconstructed", person: "kim" },
    F1:  { kind: "testimony",    basis: "reconstructed", person: "ham" },
    F2:  { kind: "testimony",    basis: "reconstructed", person: "ham" },
    F3:  { kind: "testimony",    basis: "reconstructed", person: "ham" },
    A1:  { kind: "absence",      basis: "record", person: "record" },
    J1:  { kind: "trial",        basis: "record", person: "ham" },
    J2:  { kind: "trial",        basis: "record", person: "record" },
    J3:  { kind: "trial",        basis: "record", person: "record" }
  },

  /*
   * 대조 (notes 8장, 13-2, 13-2b)
   * same: 같은 사실 묶음. 묶음 안의 어느 단서로 대조해도 같은 판정과 같은 해설을 쓴다. 묶음 안끼리는 부합.
   * pairs: 정답 쌍. a, b는 단서 ID 또는 묶음 ID. rel: agree(부합) | contra(상반). 해설은 lang의 rec.<id>
   * exact: true인 쌍은 묶음으로 넓히지 않고 적힌 단서끼리만 정답이다 (p10, p12, p27: 이웃의 초사 N1에만 해당, K1과는 관련 없음).
   * hold: 판정 보류 쌍. 어느 판정을 해도 해시계가 움직이지 않고, 대조 기록에도 남지 않는다.
   * 목록에 없는 쌍은 관련 없음.
   */
  same: {
    G_PUSH:    ["E2", "F1"],   // 함봉련이 손으로 모갑의 등을 밀었다
    G_KILLSAY: ["N1", "K1"],   // 함봉련이 (등을) 밀어 죽였다는 진술
    G_VERDICT: ["C5a", "J1"],  // 함봉련이 정범이라는 결론
    G_ORDER:   ["E5", "F2"]    // 김태명이 도적이라며 때려 주라고 했다
  },
  pairs: [
    /* 13-2 */
    { id: "p01", a: "G_PUSH",    b: "C3",        rel: "contra" },
    { id: "p02", a: "E1",        b: "C1",        rel: "agree"  },
    { id: "p03", a: "C3",        b: "C4",        rel: "contra" },
    { id: "p04", a: "A1",        b: "C4",        rel: "contra" },
    { id: "p05", a: "W1",        b: "E1",        rel: "agree"  },
    { id: "p06", a: "G_VERDICT", b: "W1",        rel: "contra" },
    { id: "p07", a: "C5b",       b: "W1",        rel: "contra" },
    { id: "p08", a: "E3",        b: "C5b",       rel: "contra" },
    { id: "p09", a: "N2",        b: "N3",        rel: "agree"  },
    { id: "p10", a: "N2",        b: "N1",        rel: "contra", exact: true },
    { id: "p11", a: "G_KILLSAY", b: "C3",        rel: "contra" },
    { id: "p12", a: "E4",        b: "N1",        rel: "contra", exact: true },
    { id: "p13", a: "C6",        b: "C4",        rel: "agree"  },
    { id: "p14", a: "E3",        b: "W1",        rel: "agree"  },
    { id: "p15", a: "E9",        b: "E1",        rel: "agree"  },
    { id: "p16", a: "E3",        b: "E4",        rel: "agree"  },
    { id: "p17", a: "E7",        b: "C2",        rel: "agree"  },
    { id: "p18", a: "K2",        b: "C1",        rel: "contra" },
    { id: "p19", a: "K2",        b: "E1",        rel: "contra" },
    { id: "p20", a: "F3",        b: "E8",        rel: "agree"  },
    { id: "p21", a: "G_ORDER",   b: "G_KILLSAY", rel: "contra" },
    /* 13-2b ② */
    { id: "p22", a: "W1",        b: "C1",        rel: "agree"  },
    { id: "p23", a: "G_PUSH",    b: "C1",        rel: "contra" },
    { id: "p24", a: "G_KILLSAY", b: "C1",        rel: "contra" },
    { id: "p25", a: "G_VERDICT", b: "C1",        rel: "contra" },
    { id: "p26", a: "C5b",       b: "E1",        rel: "contra" },
    { id: "p27", a: "N3",        b: "N1",        rel: "contra", exact: true },
    { id: "p28", a: "E4",        b: "N2",        rel: "agree"  },
    { id: "p29", a: "E4",        b: "N3",        rel: "agree"  },
    { id: "p30", a: "C4",        b: "E1",        rel: "contra" },
    { id: "p31", a: "C4",        b: "G_PUSH",    rel: "contra" },
    { id: "p32", a: "W1",        b: "G_KILLSAY", rel: "contra" },
    { id: "p33", a: "E3",        b: "E9",        rel: "agree"  },
    { id: "p34", a: "C6",        b: "C1",        rel: "agree"  }
  ],
  hold: [
    ["G_VERDICT", "E1"], ["A1", "G_ORDER"], ["A1", "G_KILLSAY"], ["F3", "C3"],
    ["E6", "G_ORDER"], ["E1", "C2"], ["E7", "W1"], ["G_PUSH", "E8"]
  ],

  /*
   * 헛점 (notes 9장)
   * revealOn: 이 섹션을 읽으면 "?" 칸이 나타남
   * need: 확정 조건. 바깥 배열의 조건을 모두 채워야 하고, 각 조건은 안쪽 쌍 가운데 하나가 대조 기록에 있으면 채워진다.
   *       쌍은 [단서 또는 묶음, 단서 또는 묶음]. 묶음 ID나 묶음에 든 단서는 묶음 기준으로, 나머지는 단서 그대로 비교한다.
   * missed: 지난 판결의 주장이 아니라 '놓친 점' (회계에 "놓친 점:"으로 적는다)
   * learn: 확정하면 "발견됨"이 붙는 배움 카드 (12장)
   */
  flaws: [
    { id: "H1", revealOn: "trial", need: [ [["G_PUSH","C1"], ["G_PUSH","C3"]], [["E1","C1"]] ] },
    { id: "H2", revealOn: "t_kim", need: [ [["K2","C1"]], [["K2","E1"]] ] },
    { id: "H3", revealOn: "trial", need: [ [["C3","C4"]], [["A1","C4"]] ] },
    { id: "H4", revealOn: "trial", need: [ [["W1","E1"], ["W1","C1"]], [["G_VERDICT","W1"]] ] },
    { id: "H5", revealOn: "trial", need: [ [["C5b","W1"], ["C5b","E1"]], [["E3","C5b"]] ] },
    { id: "H6", revealOn: "trial", missed: true, need: [ [["E3","W1"]], [["E9","E1"]] ] },
    { id: "H7", revealOn: "trial", need: [ [["G_KILLSAY","C1"], ["G_KILLSAY","C3"]], [["N2","N3"]], [["E4","N1"], ["N2","N1"], ["N3","N1"]] ] },
    { id: "H8", revealOn: "trial", optional: true, learn: "B3", need: [ [["C6","C4"]] ] }
  ],

  /*
   * 배움 자료 (notes 12장) — 선반 5개, 카드 29장. 문장은 lang의 learn.<ID>
   * find: "발견됨" 조건. flaw(그 헛점 확정) | anyFlaw(하나라도 확정) | doc(문서를 가져감) | read(섹션 하나라도 읽음)
   *       조건이 없는 카드는 엔딩 후 읽기만 한다. 못 찾은 카드도 읽을 수 있다.
   * context: 함봉련 사건에 직접 나오지 않는 내용 → "Context (not from this case)" 표식
   */
  learn: [
    { shelf: "A", cards: [
      { id: "A1", context: true },
      { id: "A2", context: true },
      { id: "A3", context: true, find: { flaw: "H1" } },
      { id: "A4", context: true },
      { id: "A5", context: true }
    ]},
    { shelf: "B", cards: [
      { id: "B1", context: true, find: { read: ["insp1", "insp2"] } },
      { id: "B2", context: true, find: { doc: "D_BOKGEOM" } },
      { id: "B3", find: { flaw: "H8" } },
      { id: "B4", find: { flaw: "H3" } },
      { id: "B5", find: { flaw: "H5" } }
    ]},
    { shelf: "C", cards: [
      { id: "C1", context: true },
      { id: "C2", context: true },
      { id: "C3", context: true, find: { flaw: "H4" } },
      { id: "C4", context: true },
      { id: "C5", context: true, find: { flaw: "H7" } },
      { id: "C6", context: true },
      { id: "C7" },
      { id: "C8", find: { doc: "D_PRISON" } }
    ]},
    { shelf: "D", cards: [
      { id: "D1", context: true, find: { anyFlaw: ["H3", "H8"] } },
      { id: "D2", context: true, find: { anyFlaw: ["H6", "H7"] } },
      { id: "D3", context: true, find: { anyFlaw: ["H3"] } },
      { id: "D4", context: true, find: { anyFlaw: ["H2"] } },
      { id: "D5", context: true, find: { anyFlaw: ["H2"] } },
      { id: "D6", context: true, find: { anyFlaw: ["H8"] } },
      { id: "D7", context: true },
      { id: "D8", context: true }
    ]},
    { shelf: "E", cards: [
      { id: "E1" },
      { id: "E2" },
      { id: "E3" }
    ]}
  ],

  /* 장부 탭 (v7.5: 5개) */
  ledgerTabs: ["principles", "clues", "records", "flaws", "timeline"],

  /* 단옥의 원칙 면 (읽기 전용) */
  principles: ["threeGrounds", "impartial", "changeOffender", "samgeom"]
};
