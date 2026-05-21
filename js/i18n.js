/* MASAFY i18n engine — 16 languages.
   Chrome strings translated for all 16; long-form body text in ja/en with en fallback. */

const LANGS = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "ko", label: "한국어" },
  { code: "th", label: "ไทย" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "nl", label: "Nederlands" },
  { code: "pl", label: "Polski" },
  { code: "sv", label: "Svenska" }
];

const T = {
  en: {
    "nav.home": "Home", "nav.about": "The City", "nav.map": "City Map",
    "nav.infra": "Infrastructure", "nav.residents": "Residents",
    "nav.civic": "Civic Life", "nav.news": "News", "nav.feed": "Feed",
    "nav.history": "History", "nav.apply": "Become a Resident",
    "btn.apply": "Apply for Residency", "btn.residents": "Meet the Residents",
    "btn.explore": "Explore the City", "btn.back": "Back to Home",
    "footer.tagline": "A self-governing city on the Moon of Earth.",
    "footer.charter": "Founded April 1, 2021 — Mare Humorum, Lot 193/228.",
    "footer.note": "MASAFY is a fictional city. The lunar deed it is built upon is a real novelty document.",
    "home.tagline": "A city on the Moon, where 24 people live their lives.",
    "title.intro": "What is MASAFY?",
    "title.pillars": "How the City Stands",
    "title.deed": "The Deed It Was Built Upon",
    "title.about": "The City",
    "title.map": "City Map",
    "title.infra": "Infrastructure",
    "title.residents": "Residents",
    "title.civic": "Civic Life",
    "title.history": "History",
    "title.news": "MASAFY Daily",
    "title.feed": "City Feed",
    "title.apply": "Become a Resident of MASAFY",
    "news.lead": "The daily news of MASAFY — written from the only city on the Moon, every day.",
    "feed.lead": "Voices from the city. Posts from MASAFY's residents — adults, children, and everyone in between.",
    "news.empty": "No articles yet — the first edition is on its way.",
    "feed.empty": "No posts yet — the feed is just waking up.",
    "stat.pop": "Residents", "stat.districts": "Districts",
    "stat.lang": "Home countries", "stat.year": "Founded",
    "res.filter_all": "All districts", "res.joined": "Joined", "res.diary": "Diary",
    "form.name": "Name", "form.email": "Email address", "form.age": "Age", "form.origin": "Home country on Earth",
    "form.skill": "What you would bring to the city",
    "form.district": "District you wish to live in",
    "form.reason": "Why do you want to live on the Moon?",
    "form.submit": "Submit Application",
    "permit.title": "PROVISIONAL RESIDENCY PERMIT",
    "permit.issued": "Issued", "permit.seal": "Recorded in the MASAFY Council Registry",
    "lang.label": "Language",
    "home.sub": "On April 1, 2021, a single one-acre lunar deed became the seed of a city. MASAFY now stands in Mare Humorum — the Sea of Moisture — home to thirty people: adults from sixteen countries, and the first children born on the Moon.",
    "home.coords": "Mare Humorum · Area J-5 · Lot 193/228 · 9 S, 17 E",
    "home.intro_lead": "MASAFY is not a colony and not an outpost. It is a city: it has a council, a school, a clinic, a library, fields, and people who call it home.",
    "pillar.gov.t": "A Council, Not a Government",
    "pillar.gov.d": "Decisions are made by an elected council. The Founding Charter forbids importing the laws of any Earth nation — but not its sense of justice.",
    "pillar.self.t": "It Feeds and Powers Itself",
    "pillar.self.d": "89% food self-sufficiency from the Agri-Ring, water recovered at 98.7%, and power that carries the city through the 14-day lunar night.",
    "pillar.people.t": "Sixteen Countries, One City",
    "pillar.people.d": "Residents come from sixteen nations of Earth. Their children, the Charter says, will belong to none of them — only to MASAFY.",
    "pillar.memory.t": "A City That Remembers",
    "pillar.memory.d": "Every resident keeps a public diary. A city, the storyteller says, is not its buildings — it is the people who remember it.",
    "deed.lead": "MASAFY stands on a real lunar deed, issued to Masato Suzuki on April 1, 2021. Every coordinate on this site is taken from that document.",
    "deed.issued": "Issued", "deed.area": "Area",
    "deed.location": "Location", "deed.owner": "Registered Owner",
    "deed.dated": "Dated", "deed.recorded": "Recorded at",
    "deed.issued.v": "1 (one) acre",
    "deed.area.v": "Area J-5, Quadrant Bravo Trot, Lot 193/228",
    "deed.location.v": "Mare Humorum — 9 squares south, 17 squares east of the NW corner",
    "deed.owner.v": "Masato Suzuki",
    "deed.dated.v": "April 1, 2021",
    "deed.recorded.v": "The Lunar Embassy",
    "about.lead": "How a one-acre plot became a city of thirty.",
    "about.story1": "In 2021, Masato Suzuki held a deed to one acre of the Moon and asked a simple question: what if the land were not a souvenir, but a place to actually live? He stood on the coordinates from the document — 9 squares south, 17 squares east, in Mare Humorum — and began to build.",
    "about.story2": "The first years were plumbing and pressure. Water, air, power, walls. By 2024 the council's agenda had shifted from 'how do we survive' to 'we should build a library.' That shift, the founder wrote, was the moment MASAFY became a city rather than a camp.",
    "about.story3": "Today thirty people live here — twenty-four adults from sixteen countries, and the first children of MASAFY. They mine ice, grow rice that does not lodge under low gravity, teach the children both the geography of Earth and the Moon, and keep a public record so the city does not forget itself.",
    "about.charter.t": "The Founding Charter",
    "charter1": "Article 1 — Those born in this city belong to no nation of Earth. They belong to MASAFY.",
    "charter2": "Article 2 — No law of any Earth nation is imported. Justice, however, is not optional.",
    "charter3": "Article 3 — Nothing is wasted: not water, not air, not a person's skill, not the city's memory.",
    "map.lead": "MASAFY grew outward from the original one-acre plot. Six districts, on a grid taken from the lunar chart of the deed.",
    "map.legend": "Hover a district to see its role.",
    "dist.habitat-a.n": "Habitat Dome A",
    "dist.habitat-b.n": "Habitat Dome B",
    "dist.agri.n": "Agri-Ring",
    "dist.power.n": "Helion Power Field",
    "dist.port.n": "Port Humorum",
    "dist.plaza.n": "Central Plaza Hope",
    "dist.habitat-a.d": "The first pressurized habitat. Triple-shelled against micrometeorites. A courtyard tree was planted here that will one day cast shade.",
    "dist.habitat-b.d": "The second habitat dome, completed 2023. Home to the clinic and the atmosphere-management station.",
    "dist.agri.d": "The Agri-Ring. Hydroponic and low-gravity crops feed the city — 89% self-sufficient and rising.",
    "dist.power.d": "Solar arrays, vast battery banks, ice mining, and an experimental fusion reactor that had its first ignition in 2026.",
    "dist.port.d": "Port Humorum. Every supply ship and every new settler from Earth arrives here. Rovers are built and repaired in its yards.",
    "dist.plaza.d": "Central Plaza Hope. The council, the school, the library, the kitchen — and the greenhouse where the founder still tends seedlings.",
    "infra.lead": "A city on the Moon is a machine that must never fully stop. Here is what keeps MASAFY alive.",
    "infra.water.t": "Water",
    "infra.water.d": "Ice is mined from the permanent shadows of nearby craters, melted, purified, and recovered after use at a rate of 98.7%. Water, the chief engineer says, is borrowed — never owned.",
    "infra.power.t": "Power",
    "infra.power.d": "Solar arrays charge enormous battery banks to survive the 14-day lunar night. An experimental compact fusion reactor reached first ignition in 2026.",
    "infra.air.t": "Atmosphere",
    "infra.air.d": "Oxygen is generated and the pressure of every dome is monitored 24 hours a day. A boring, unchanging log is considered the highest success.",
    "infra.food.t": "Food",
    "infra.food.d": "The Agri-Ring grows hydroponic greens, low-gravity rice and strawberries. A nutrition designer turns limited crops into full diets; the chef turns diets into meals people miss from home.",
    "infra.comms.t": "Communication & Records",
    "infra.comms.d": "A 1.3-second light-lag link to Earth, and a complete internal archive. MASAFY's history, the records lead says, does not exist unless someone writes it.",
    "residents.lead": "Thirty residents — twenty-four adults from sixteen countries, and the children growing up among them. Each keeps a public diary.",
    "civic.lead": "A city is more than survival. MASAFY has institutions — places to learn, to heal, to decide, to remember.",
    "civic.school.t": "City School",
    "civic.school.d": "Founded 2023 with five students. Every textbook is about MASAFY itself; children learn the geography of both Earth and the Moon.",
    "civic.clinic.t": "City Clinic",
    "civic.clinic.d": "One physician and one nurse track how low gravity reshapes the human body. A height chart on the wall holds every resident — with spots still waiting for the moon-born.",
    "civic.council.t": "The Council",
    "civic.council.d": "An elected body that meets in Central Plaza. It drafts and revises the Founding Charter and serves as the final arbiter of every dispute.",
    "civic.library.t": "City Library",
    "civic.library.d": "A copy of all Earth's knowledge, plus the new knowledge born here. The collection is digital — except for exactly three paper books.",
    "history.lead": "Five years, from one acre to a city of thirty.",
    "h.2021.t": "The First Acre",
    "h.2021.d": "April 1: Masato Suzuki founds MASAFY on the coordinates of his lunar deed. The first structures are printed from sintered regolith.",
    "h.2022.t": "Domes and Power",
    "h.2022.d": "Habitat Dome A is pressurized. The Helion Power Field and the Agri-Ring begin operation. The Founding Charter is drafted.",
    "h.2023.t": "From Camp to City",
    "h.2023.d": "The first moon-grown strawberries are harvested. The City School opens with five students. The citizen diary system goes live.",
    "h.2024.t": "Surviving the Night",
    "h.2024.d": "MASAFY crosses a full lunar night on stored power alone. The library opens. Population passes twenty.",
    "h.2025.t": "A Living City",
    "h.2025.d": "Food self-sufficiency reaches 89%. The lunar-dawn feast gathers all residents around one table. New settlers keep arriving through Port Humorum.",
    "h.2026.t": "Fifth Anniversary",
    "h.2026.d": "The experimental fusion reactor reaches first ignition. On April 1, all thirty residents — adults and children alike — gather in the plaza to hear the story of the first acre.",
    "apply.lead": "MASAFY accepts new residents. Submit an application and the Council Registry will issue you a provisional residency permit.",
    "apply.note": "This is a fictional city. Your application stays in your browser — nothing is sent anywhere. The permit is a keepsake.",
    "permit.welcome": "Welcome to MASAFY. Your life here begins now."
  },
  ja: {
    "nav.home": "ホーム", "nav.about": "都市について", "nav.map": "都市マップ",
    "nav.infra": "インフラ", "nav.residents": "住人",
    "nav.civic": "市民生活", "nav.news": "ニュース", "nav.feed": "フィード",
    "nav.history": "歴史", "nav.apply": "住人になる",
    "btn.apply": "住人申請をする", "btn.residents": "住人に会う",
    "btn.explore": "都市を見る", "btn.back": "ホームに戻る",
    "footer.tagline": "地球の月にある、ひとつの自治都市。",
    "footer.charter": "2021年4月1日 建国 — 湿りの海, Lot 193/228。",
    "footer.note": "MASAFYは架空の都市です。その土台となる月面区画証書は、実在のノベルティ文書です。",
    "home.tagline": "月の上の都市。ここで24人が、暮らしている。",
    "title.intro": "MASAFYとは",
    "title.pillars": "この都市を支えるもの",
    "title.deed": "この都市が立つ、一枚の証書",
    "title.about": "都市について",
    "title.map": "都市マップ",
    "title.infra": "インフラ",
    "title.residents": "住人",
    "title.civic": "市民生活",
    "title.history": "歴史",
    "title.news": "MASAFY デイリー",
    "title.feed": "都市フィード",
    "title.apply": "MASAFYの住人になる",
    "news.lead": "MASAFYの日刊紙——月の上のたった一つの都市から、毎日。",
    "feed.lead": "街の声。MASAFYの住人たちが投稿するタイムライン——大人も、子どもも、その間も。",
    "news.empty": "まだ記事はありません——最初の号は間もなく。",
    "feed.empty": "まだ投稿はありません——フィードはいま目を覚ましたばかり。",
    "stat.pop": "住人", "stat.districts": "地区",
    "stat.lang": "出身国", "stat.year": "建国",
    "res.filter_all": "すべての地区", "res.joined": "移住", "res.diary": "日記",
    "form.name": "名前", "form.email": "メールアドレス", "form.age": "年齢", "form.origin": "地球での出身国",
    "form.skill": "この都市にもたらせるもの",
    "form.district": "住みたい地区",
    "form.reason": "なぜ月で暮らしたいですか？",
    "form.submit": "申請を送信する",
    "permit.title": "仮 住 民 票",
    "permit.issued": "発行日", "permit.seal": "MASAFY評議会 記録簿に登録済み",
    "lang.label": "言語",
    "home.sub": "2021年4月1日、たった1エーカーの月面区画証書が、ひとつの都市の種になった。MASAFYはいま湿りの海に立つ——16カ国から来た大人たちと、月で生まれた最初の子どもたち、合わせて30人が、国境を持ち込まずに暮らす街。",
    "home.coords": "湿りの海 · エリアJ-5 · Lot 193/228 · 南9, 東17",
    "home.intro_lead": "MASAFYは植民地でも前哨基地でもない。これは都市だ。評議会があり、学校があり、診療所があり、図書館があり、畑があり、ここを故郷と呼ぶ人々がいる。",
    "pillar.gov.t": "政府ではなく、評議会",
    "pillar.gov.d": "意思決定は選挙で選ばれた評議会が行う。基本憲章は、地球のいかなる国の法も持ち込むことを禁じる——だが、正義の感覚は別だ。",
    "pillar.self.t": "自ら養い、自ら灯す",
    "pillar.self.d": "農業リングによる食料自給率89%、回収率98.7%の水、そして14日間の月の夜を越える電力。",
    "pillar.people.t": "16の国、ひとつの都市",
    "pillar.people.d": "住人は地球の16の国から来た。だが憲章は言う——この街に生まれた者は、そのどの国にも属さない。MASAFYにだけ属する。",
    "pillar.memory.t": "記憶する都市",
    "pillar.memory.d": "住人は全員、公開の日記をつける。語り部は言う——都市とは建物のことではない。それを覚えている人々のことだ。",
    "deed.lead": "MASAFYは実在の月面区画証書の上に立つ。2021年4月1日、鈴木まさとに発行されたものだ。このサイトの座標はすべて、その文書から取られている。",
    "deed.issued": "発行面積", "deed.area": "区画",
    "deed.location": "所在地", "deed.owner": "登録所有者",
    "deed.dated": "発行日", "deed.recorded": "記録機関",
    "deed.issued.v": "1（1）エーカー",
    "deed.area.v": "エリア J-5, クアドラント・ブラボー・トロット, Lot 193/228",
    "deed.location.v": "湿りの海 — 北西端から南へ9, 東へ17 squares",
    "deed.owner.v": "鈴木 まさと",
    "deed.dated.v": "2021年4月1日",
    "deed.recorded.v": "ルナ・エンバシー",
    "about.lead": "1エーカーの区画は、いかにして30人の都市になったか。",
    "about.story1": "2021年、鈴木まさとは1エーカーの月の土地の証書を手に、ひとつの素朴な問いを立てた——この土地が記念品ではなく、本当に暮らす場所だったら？ 彼は文書に記された座標——湿りの海、南へ9, 東へ17——に立ち、街を築き始めた。",
    "about.story2": "最初の数年は、配管と気圧の年月だった。水、空気、電力、壁。2024年までに、評議会の議題は『どう生き延びるか』から『図書館を建てよう』へと変わっていた。建国者は書いている——その変化こそが、MASAFYが野営地ではなく都市になった瞬間だった、と。",
    "about.story3": "いま、30人がここに暮らす——16カ国から来た24人の大人と、MASAFYの最初の子どもたち。氷を掘り、低重力で倒れない稲を育て、子どもたちに地球と月の両方の地理を教え、そして街が自らを忘れないよう、公開の記録をつけ続けている。",
    "about.charter.t": "基本憲章",
    "charter1": "第1条 — この街に生まれた者は、地球のいかなる国にも属さない。MASAFYに属する。",
    "charter2": "第2条 — 地球のいかなる国の法も持ち込まない。ただし、正義は任意ではない。",
    "charter3": "第3条 — 何ひとつ無駄にしない。水も、空気も、人の技能も、街の記憶も。",
    "map.lead": "MASAFYは最初の1エーカーの区画から外へと広がった。6つの地区。区画は、証書の月面チャートのグリッドに基づく。",
    "map.legend": "地区にカーソルを合わせると、その役割が表示されます。",
    "dist.habitat-a.n": "第一居住ドーム",
    "dist.habitat-b.n": "第二居住ドーム",
    "dist.agri.n": "農業リング",
    "dist.power.n": "ヘリオン発電区",
    "dist.port.n": "フモルム月港",
    "dist.plaza.n": "中央広場ホープ",
    "dist.habitat-a.d": "最初の与圧居住区。隕石片に備えた三層シェル。いつか木陰をつくる中庭の木が、ここに植えられた。",
    "dist.habitat-b.d": "2023年完成の第二居住ドーム。診療所と大気管理ステーションがある。",
    "dist.agri.d": "農業リング。水耕と低重力の作物が街を養う——自給率89%、いまも上昇中。",
    "dist.power.d": "太陽光パネル、巨大な蓄電バンク、氷採掘、そして2026年に初点火した実験的核融合炉。",
    "dist.port.d": "フモルム月港。地球からの補給船も移住者も、すべてここに着く。月面車はこの整備場で造られ、直される。",
    "dist.plaza.d": "中央広場ホープ。評議会、学校、図書館、厨房——そして建国者がいまも苗の世話をする温室がある。",
    "infra.lead": "月の都市とは、決して完全には止まってはならない機械だ。MASAFYを生かし続けるものを、ここに記す。",
    "infra.water.t": "水",
    "infra.water.d": "近くのクレーターの永久影から氷を掘り出し、溶かし、浄化し、使用後は98.7%の率で回収する。水は借り物だ——主任技師はそう言う。決して所有物ではない、と。",
    "infra.power.t": "電力",
    "infra.power.d": "太陽光パネルが巨大な蓄電バンクを充電し、14日間の月の夜を越える。実験的な小型核融合炉は2026年に初点火を迎えた。",
    "infra.air.t": "大気",
    "infra.air.d": "酸素を生成し、すべてのドームの気圧を24時間監視する。退屈で変化のない記録こそが、最高の成功とみなされる。",
    "infra.food.t": "食料",
    "infra.food.d": "農業リングは水耕の葉物、低重力の稲とイチゴを育てる。栄養設計士が限られた作物を完全な食事に変え、料理長がそれを、人々が故郷で恋しく思う一皿に変える。",
    "infra.comms.t": "通信と記録",
    "infra.comms.d": "地球との光速1.3秒の通信、そして完全な内部アーカイブ。MASAFYの歴史は、誰かが書かねば存在しない——記録主任はそう言う。",
    "residents.lead": "30人の住人——16カ国から来た24人の大人と、その間で育つ子どもたち。それぞれが公開の日記をつけている。",
    "civic.lead": "都市とは、生き延びること以上のものだ。MASAFYには制度がある——学ぶ場所、癒す場所、決める場所、覚えておく場所。",
    "civic.school.t": "市立学校",
    "civic.school.d": "2023年、生徒5人で開校。教科書はすべてMASAFYそのものについて。子どもたちは地球と月、両方の地理を学ぶ。",
    "civic.clinic.t": "市立診療所",
    "civic.clinic.d": "医師1人と看護師1人が、低重力が人体をどう作り変えるかを記録する。壁の身長グラフには全住民が——そして月で生まれる者を待つ、空白の点がある。",
    "civic.council.t": "評議会",
    "civic.council.d": "中央広場に集う、選挙で選ばれた組織。基本憲章を起草・改訂し、あらゆる揉め事の最終調停人を務める。",
    "civic.library.t": "市立図書館",
    "civic.library.d": "地球の全知識のコピーと、ここで生まれた新しい知識。蔵書はデジタル——ただし、ちょうど3冊の紙の本を除いて。",
    "history.lead": "5年間。1エーカーから、30人の都市へ。",
    "h.2021.t": "最初の1エーカー",
    "h.2021.d": "4月1日、鈴木まさとが月面区画証書の座標にMASAFYを建国。最初の建造物は、焼結したレゴリスから印刷された。",
    "h.2022.t": "ドームと電力",
    "h.2022.d": "第一居住ドーム与圧完了。ヘリオン発電区と農業リングが稼働を開始。基本憲章が起草される。",
    "h.2023.t": "野営地から都市へ",
    "h.2023.d": "月産イチゴが初収穫。市立学校が生徒5人で開校。市民日記システムが稼働する。",
    "h.2024.t": "夜を越える",
    "h.2024.d": "MASAFYが蓄電だけで月の夜をまるごと越える。図書館が開館。人口が20人を超える。",
    "h.2025.t": "生きている都市",
    "h.2025.d": "食料自給率が89%に到達。月の夜明けの祝祭で、全住民が一つのテーブルを囲む。移住者がフモルム月港を通って来続ける。",
    "h.2026.t": "建国5周年",
    "h.2026.d": "実験的核融合炉が初点火。4月1日、30人の住民——大人も子どもも——全員が広場に集まり、最初の1エーカーの物語を聞く。",
    "apply.lead": "MASAFYは新しい住人を受け入れている。申請を送信すると、評議会の記録簿があなたに仮住民票を発行する。",
    "apply.note": "これは架空の都市です。申請内容はブラウザの中にとどまり、どこにも送信されません。住民票は記念品です。",
    "permit.welcome": "MASAFYへようこそ。あなたのここでの暮らしが、いま始まります。"
  }
};

/* Chrome subset for the other 14 languages. Long-form keys fall back to English. */
const CHROME = {
  "zh-CN": {
    "nav.home":"首页","nav.about":"城市","nav.map":"城市地图","nav.infra":"基础设施","nav.residents":"居民","nav.civic":"市民生活","nav.history":"历史","nav.apply":"成为居民",
    "btn.apply":"申请居住","btn.residents":"认识居民","btn.explore":"探索城市","btn.back":"返回首页",
    "footer.tagline":"地球之月上的一座自治城市。","footer.charter":"建立于2021年4月1日 — 湿海, Lot 193/228。","footer.note":"MASAFY 是一座虚构的城市，其依据的月球地契是一份真实的纪念性文件。",
    "home.tagline":"月球上的城市，24人在此生活。",
    "title.intro":"什么是 MASAFY","title.pillars":"支撑这座城市的","title.deed":"城市所立的地契","title.about":"城市","title.map":"城市地图","title.infra":"基础设施","title.residents":"居民","title.civic":"市民生活","title.history":"历史","title.apply":"成为 MASAFY 的居民",
    "stat.pop":"居民","stat.districts":"区","stat.lang":"来源国","stat.year":"建立",
    "res.filter_all":"所有区","res.joined":"移居","res.diary":"日记",
    "form.name":"姓名","form.age":"年龄","form.origin":"在地球的祖国","form.skill":"你能为城市带来什么","form.district":"希望居住的区","form.reason":"你为何想在月球生活？","form.submit":"提交申请",
    "permit.title":"临时居民证","permit.issued":"签发日期","permit.seal":"已登记于 MASAFY 议会名录","lang.label":"语言"
  },
  "zh-TW": {
    "nav.home":"首頁","nav.about":"城市","nav.map":"城市地圖","nav.infra":"基礎設施","nav.residents":"居民","nav.civic":"市民生活","nav.history":"歷史","nav.apply":"成為居民",
    "btn.apply":"申請居住","btn.residents":"認識居民","btn.explore":"探索城市","btn.back":"返回首頁",
    "footer.tagline":"地球之月上的一座自治城市。","footer.charter":"建立於2021年4月1日 — 濕海, Lot 193/228。","footer.note":"MASAFY 是一座虛構的城市，其依據的月球地契是一份真實的紀念性文件。",
    "home.tagline":"月球上的城市，24人在此生活。",
    "title.intro":"什麼是 MASAFY","title.pillars":"支撐這座城市的","title.deed":"城市所立的地契","title.about":"城市","title.map":"城市地圖","title.infra":"基礎設施","title.residents":"居民","title.civic":"市民生活","title.history":"歷史","title.apply":"成為 MASAFY 的居民",
    "stat.pop":"居民","stat.districts":"區","stat.lang":"來源國","stat.year":"建立",
    "res.filter_all":"所有區","res.joined":"移居","res.diary":"日記",
    "form.name":"姓名","form.age":"年齡","form.origin":"在地球的祖國","form.skill":"你能為城市帶來什麼","form.district":"希望居住的區","form.reason":"你為何想在月球生活？","form.submit":"提交申請",
    "permit.title":"臨時居民證","permit.issued":"簽發日期","permit.seal":"已登記於 MASAFY 議會名錄","lang.label":"語言"
  },
  "ko": {
    "nav.home":"홈","nav.about":"도시","nav.map":"도시 지도","nav.infra":"인프라","nav.residents":"주민","nav.civic":"시민 생활","nav.history":"역사","nav.apply":"주민 되기",
    "btn.apply":"거주 신청","btn.residents":"주민 만나기","btn.explore":"도시 둘러보기","btn.back":"홈으로",
    "footer.tagline":"지구의 달에 있는 자치 도시.","footer.charter":"2021년 4월 1일 건국 — 습기의 바다, Lot 193/228.","footer.note":"MASAFY는 가상의 도시입니다. 그 토대가 된 달 토지 증서는 실재하는 기념용 문서입니다.",
    "home.tagline":"달 위의 도시. 이곳에서 24명이 살아갑니다.",
    "title.intro":"MASAFY란","title.pillars":"이 도시를 떠받치는 것","title.deed":"도시가 선 한 장의 증서","title.about":"도시","title.map":"도시 지도","title.infra":"인프라","title.residents":"주민","title.civic":"시민 생활","title.history":"역사","title.apply":"MASAFY의 주민 되기",
    "stat.pop":"주민","stat.districts":"지구","stat.lang":"출신국","stat.year":"건국",
    "res.filter_all":"모든 지구","res.joined":"이주","res.diary":"일기",
    "form.name":"이름","form.age":"나이","form.origin":"지구에서의 출신국","form.skill":"도시에 기여할 수 있는 것","form.district":"살고 싶은 지구","form.reason":"왜 달에서 살고 싶나요?","form.submit":"신청 제출",
    "permit.title":"임시 주민증","permit.issued":"발행일","permit.seal":"MASAFY 평의회 기록부에 등록됨","lang.label":"언어"
  },
  "th": {
    "nav.home":"หน้าแรก","nav.about":"เมือง","nav.map":"แผนที่เมือง","nav.infra":"โครงสร้างพื้นฐาน","nav.residents":"ผู้อยู่อาศัย","nav.civic":"ชีวิตพลเมือง","nav.history":"ประวัติ","nav.apply":"เป็นผู้อยู่อาศัย",
    "btn.apply":"สมัครพักอาศัย","btn.residents":"พบผู้อยู่อาศัย","btn.explore":"สำรวจเมือง","btn.back":"กลับหน้าแรก",
    "footer.tagline":"เมืองปกครองตนเองบนดวงจันทร์ของโลก","footer.charter":"ก่อตั้ง 1 เมษายน 2021 — ทะเลแห่งความชื้น, Lot 193/228","footer.note":"MASAFY เป็นเมืองสมมติ โฉนดดวงจันทร์ที่เป็นรากฐานเป็นเอกสารของที่ระลึกที่มีอยู่จริง",
    "home.tagline":"เมืองบนดวงจันทร์ ที่ซึ่ง 24 คนใช้ชีวิตอยู่",
    "title.intro":"MASAFY คืออะไร","title.pillars":"สิ่งที่ค้ำจุนเมืองนี้","title.deed":"โฉนดที่เมืองตั้งอยู่","title.about":"เมือง","title.map":"แผนที่เมือง","title.infra":"โครงสร้างพื้นฐาน","title.residents":"ผู้อยู่อาศัย","title.civic":"ชีวิตพลเมือง","title.history":"ประวัติ","title.apply":"เป็นผู้อยู่อาศัยของ MASAFY",
    "stat.pop":"ผู้อยู่อาศัย","stat.districts":"เขต","stat.lang":"ประเทศต้นทาง","stat.year":"ก่อตั้ง",
    "res.filter_all":"ทุกเขต","res.joined":"ย้ายเข้า","res.diary":"ไดอารี",
    "form.name":"ชื่อ","form.age":"อายุ","form.origin":"ประเทศบ้านเกิดบนโลก","form.skill":"สิ่งที่คุณจะนำมาสู่เมือง","form.district":"เขตที่อยากอาศัย","form.reason":"ทำไมคุณอยากอยู่บนดวงจันทร์?","form.submit":"ส่งใบสมัคร",
    "permit.title":"บัตรผู้อยู่อาศัยชั่วคราว","permit.issued":"วันที่ออก","permit.seal":"บันทึกในทะเบียนสภา MASAFY","lang.label":"ภาษา"
  },
  "vi": {
    "nav.home":"Trang chủ","nav.about":"Thành phố","nav.map":"Bản đồ","nav.infra":"Hạ tầng","nav.residents":"Cư dân","nav.civic":"Đời sống công dân","nav.history":"Lịch sử","nav.apply":"Trở thành cư dân",
    "btn.apply":"Đăng ký cư trú","btn.residents":"Gặp cư dân","btn.explore":"Khám phá thành phố","btn.back":"Về trang chủ",
    "footer.tagline":"Một thành phố tự quản trên Mặt Trăng của Trái Đất.","footer.charter":"Thành lập ngày 1 tháng 4 năm 2021 — Biển Ẩm, Lot 193/228.","footer.note":"MASAFY là một thành phố hư cấu. Văn tự đất Mặt Trăng làm nền tảng là một tài liệu lưu niệm có thật.",
    "home.tagline":"Một thành phố trên Mặt Trăng, nơi 24 người đang sống.",
    "title.intro":"MASAFY là gì","title.pillars":"Điều giữ vững thành phố","title.deed":"Văn tự mà thành phố dựng nên","title.about":"Thành phố","title.map":"Bản đồ thành phố","title.infra":"Hạ tầng","title.residents":"Cư dân","title.civic":"Đời sống công dân","title.history":"Lịch sử","title.apply":"Trở thành cư dân của MASAFY",
    "stat.pop":"Cư dân","stat.districts":"Khu","stat.lang":"Quốc gia gốc","stat.year":"Thành lập",
    "res.filter_all":"Tất cả khu","res.joined":"Chuyển đến","res.diary":"Nhật ký",
    "form.name":"Tên","form.age":"Tuổi","form.origin":"Quê hương trên Trái Đất","form.skill":"Điều bạn mang đến cho thành phố","form.district":"Khu bạn muốn ở","form.reason":"Vì sao bạn muốn sống trên Mặt Trăng?","form.submit":"Gửi đơn",
    "permit.title":"GIẤY CƯ TRÚ TẠM THỜI","permit.issued":"Ngày cấp","permit.seal":"Đã ghi vào Sổ đăng ký Hội đồng MASAFY","lang.label":"Ngôn ngữ"
  },
  "id": {
    "nav.home":"Beranda","nav.about":"Kota","nav.map":"Peta Kota","nav.infra":"Infrastruktur","nav.residents":"Penduduk","nav.civic":"Kehidupan Warga","nav.history":"Sejarah","nav.apply":"Jadi Penduduk",
    "btn.apply":"Ajukan Tempat Tinggal","btn.residents":"Temui Penduduk","btn.explore":"Jelajahi Kota","btn.back":"Kembali ke Beranda",
    "footer.tagline":"Sebuah kota mandiri di Bulan milik Bumi.","footer.charter":"Didirikan 1 April 2021 — Mare Humorum, Lot 193/228.","footer.note":"MASAFY adalah kota fiksi. Akta bulan yang menjadi dasarnya adalah dokumen suvenir yang nyata.",
    "home.tagline":"Sebuah kota di Bulan, tempat 24 orang menjalani hidup.",
    "title.intro":"Apa itu MASAFY","title.pillars":"Yang Menopang Kota Ini","title.deed":"Akta tempat kota berdiri","title.about":"Kota","title.map":"Peta Kota","title.infra":"Infrastruktur","title.residents":"Penduduk","title.civic":"Kehidupan Warga","title.history":"Sejarah","title.apply":"Jadi Penduduk MASAFY",
    "stat.pop":"Penduduk","stat.districts":"Distrik","stat.lang":"Negara asal","stat.year":"Didirikan",
    "res.filter_all":"Semua distrik","res.joined":"Pindah","res.diary":"Buku Harian",
    "form.name":"Nama","form.age":"Usia","form.origin":"Negara asal di Bumi","form.skill":"Yang Anda bawa untuk kota","form.district":"Distrik yang diinginkan","form.reason":"Mengapa ingin tinggal di Bulan?","form.submit":"Kirim Permohonan",
    "permit.title":"IZIN TINGGAL SEMENTARA","permit.issued":"Diterbitkan","permit.seal":"Tercatat dalam Daftar Dewan MASAFY","lang.label":"Bahasa"
  },
  "fr": {
    "nav.home":"Accueil","nav.about":"La Ville","nav.map":"Plan de la ville","nav.infra":"Infrastructure","nav.residents":"Habitants","nav.civic":"Vie civique","nav.history":"Histoire","nav.apply":"Devenir habitant",
    "btn.apply":"Demander la résidence","btn.residents":"Rencontrer les habitants","btn.explore":"Explorer la ville","btn.back":"Retour à l'accueil",
    "footer.tagline":"Une ville autonome sur la Lune de la Terre.","footer.charter":"Fondée le 1ᵉʳ avril 2021 — Mer des Humeurs, Lot 193/228.","footer.note":"MASAFY est une ville fictive. Le titre lunaire qui la fonde est un véritable document souvenir.",
    "home.tagline":"Une ville sur la Lune, où 24 personnes vivent leur vie.",
    "title.intro":"Qu'est-ce que MASAFY","title.pillars":"Ce qui soutient la ville","title.deed":"Le titre sur lequel elle repose","title.about":"La Ville","title.map":"Plan de la ville","title.infra":"Infrastructure","title.residents":"Habitants","title.civic":"Vie civique","title.history":"Histoire","title.apply":"Devenir habitant de MASAFY",
    "stat.pop":"Habitants","stat.districts":"Quartiers","stat.lang":"Pays d'origine","stat.year":"Fondée",
    "res.filter_all":"Tous les quartiers","res.joined":"Arrivé","res.diary":"Journal",
    "form.name":"Nom","form.age":"Âge","form.origin":"Pays d'origine sur Terre","form.skill":"Ce que vous apporteriez à la ville","form.district":"Quartier souhaité","form.reason":"Pourquoi voulez-vous vivre sur la Lune ?","form.submit":"Envoyer la demande",
    "permit.title":"PERMIS DE RÉSIDENCE PROVISOIRE","permit.issued":"Délivré le","permit.seal":"Inscrit au Registre du Conseil de MASAFY","lang.label":"Langue"
  },
  "de": {
    "nav.home":"Start","nav.about":"Die Stadt","nav.map":"Stadtplan","nav.infra":"Infrastruktur","nav.residents":"Bewohner","nav.civic":"Bürgerleben","nav.history":"Geschichte","nav.apply":"Bewohner werden",
    "btn.apply":"Aufenthalt beantragen","btn.residents":"Bewohner treffen","btn.explore":"Stadt erkunden","btn.back":"Zurück zum Start",
    "footer.tagline":"Eine selbstverwaltete Stadt auf dem Mond der Erde.","footer.charter":"Gegründet am 1. April 2021 — Mare Humorum, Lot 193/228.","footer.note":"MASAFY ist eine fiktive Stadt. Die Mondurkunde, auf der sie beruht, ist ein echtes Souvenir-Dokument.",
    "home.tagline":"Eine Stadt auf dem Mond, in der 24 Menschen leben.",
    "title.intro":"Was ist MASAFY","title.pillars":"Was die Stadt trägt","title.deed":"Die Urkunde, auf der sie steht","title.about":"Die Stadt","title.map":"Stadtplan","title.infra":"Infrastruktur","title.residents":"Bewohner","title.civic":"Bürgerleben","title.history":"Geschichte","title.apply":"Bewohner von MASAFY werden",
    "stat.pop":"Bewohner","stat.districts":"Bezirke","stat.lang":"Herkunftsländer","stat.year":"Gegründet",
    "res.filter_all":"Alle Bezirke","res.joined":"Zugezogen","res.diary":"Tagebuch",
    "form.name":"Name","form.age":"Alter","form.origin":"Heimatland auf der Erde","form.skill":"Was Sie der Stadt bringen würden","form.district":"Gewünschter Bezirk","form.reason":"Warum möchten Sie auf dem Mond leben?","form.submit":"Antrag senden",
    "permit.title":"VORLÄUFIGE AUFENTHALTSKARTE","permit.issued":"Ausgestellt","permit.seal":"Im Ratsregister von MASAFY eingetragen","lang.label":"Sprache"
  },
  "es": {
    "nav.home":"Inicio","nav.about":"La Ciudad","nav.map":"Mapa de la ciudad","nav.infra":"Infraestructura","nav.residents":"Habitantes","nav.civic":"Vida cívica","nav.history":"Historia","nav.apply":"Ser habitante",
    "btn.apply":"Solicitar residencia","btn.residents":"Conocer a los habitantes","btn.explore":"Explorar la ciudad","btn.back":"Volver al inicio",
    "footer.tagline":"Una ciudad autónoma en la Luna de la Tierra.","footer.charter":"Fundada el 1 de abril de 2021 — Mar de los Humores, Lot 193/228.","footer.note":"MASAFY es una ciudad ficticia. El título lunar sobre el que se asienta es un documento de recuerdo real.",
    "home.tagline":"Una ciudad en la Luna, donde 24 personas viven su vida.",
    "title.intro":"Qué es MASAFY","title.pillars":"Lo que sostiene la ciudad","title.deed":"El título sobre el que se levanta","title.about":"La Ciudad","title.map":"Mapa de la ciudad","title.infra":"Infraestructura","title.residents":"Habitantes","title.civic":"Vida cívica","title.history":"Historia","title.apply":"Ser habitante de MASAFY",
    "stat.pop":"Habitantes","stat.districts":"Distritos","stat.lang":"Países de origen","stat.year":"Fundada",
    "res.filter_all":"Todos los distritos","res.joined":"Llegó","res.diary":"Diario",
    "form.name":"Nombre","form.age":"Edad","form.origin":"País de origen en la Tierra","form.skill":"Lo que aportarías a la ciudad","form.district":"Distrito deseado","form.reason":"¿Por qué quieres vivir en la Luna?","form.submit":"Enviar solicitud",
    "permit.title":"PERMISO DE RESIDENCIA PROVISIONAL","permit.issued":"Emitido","permit.seal":"Inscrito en el Registro del Consejo de MASAFY","lang.label":"Idioma"
  },
  "it": {
    "nav.home":"Home","nav.about":"La Città","nav.map":"Mappa della città","nav.infra":"Infrastrutture","nav.residents":"Abitanti","nav.civic":"Vita civica","nav.history":"Storia","nav.apply":"Diventa abitante",
    "btn.apply":"Richiedi residenza","btn.residents":"Incontra gli abitanti","btn.explore":"Esplora la città","btn.back":"Torna alla home",
    "footer.tagline":"Una città autonoma sulla Luna della Terra.","footer.charter":"Fondata il 1º aprile 2021 — Mare Humorum, Lot 193/228.","footer.note":"MASAFY è una città immaginaria. L'atto lunare su cui sorge è un autentico documento ricordo.",
    "home.tagline":"Una città sulla Luna, dove 24 persone vivono la loro vita.",
    "title.intro":"Cos'è MASAFY","title.pillars":"Ciò che regge la città","title.deed":"L'atto su cui si fonda","title.about":"La Città","title.map":"Mappa della città","title.infra":"Infrastrutture","title.residents":"Abitanti","title.civic":"Vita civica","title.history":"Storia","title.apply":"Diventa abitante di MASAFY",
    "stat.pop":"Abitanti","stat.districts":"Distretti","stat.lang":"Paesi d'origine","stat.year":"Fondata",
    "res.filter_all":"Tutti i distretti","res.joined":"Arrivato","res.diary":"Diario",
    "form.name":"Nome","form.age":"Età","form.origin":"Paese d'origine sulla Terra","form.skill":"Cosa porteresti alla città","form.district":"Distretto desiderato","form.reason":"Perché vuoi vivere sulla Luna?","form.submit":"Invia domanda",
    "permit.title":"PERMESSO DI RESIDENZA PROVVISORIO","permit.issued":"Rilasciato","permit.seal":"Registrato nel Registro del Consiglio di MASAFY","lang.label":"Lingua"
  },
  "pt": {
    "nav.home":"Início","nav.about":"A Cidade","nav.map":"Mapa da cidade","nav.infra":"Infraestrutura","nav.residents":"Moradores","nav.civic":"Vida cívica","nav.history":"História","nav.apply":"Tornar-se morador",
    "btn.apply":"Solicitar residência","btn.residents":"Conhecer os moradores","btn.explore":"Explorar a cidade","btn.back":"Voltar ao início",
    "footer.tagline":"Uma cidade autônoma na Lua da Terra.","footer.charter":"Fundada em 1 de abril de 2021 — Mar das Humidades, Lot 193/228.","footer.note":"MASAFY é uma cidade fictícia. O título lunar sobre o qual ela se ergue é um documento de recordação real.",
    "home.tagline":"Uma cidade na Lua, onde 24 pessoas vivem suas vidas.",
    "title.intro":"O que é MASAFY","title.pillars":"O que sustenta a cidade","title.deed":"O título sobre o qual ela se ergue","title.about":"A Cidade","title.map":"Mapa da cidade","title.infra":"Infraestrutura","title.residents":"Moradores","title.civic":"Vida cívica","title.history":"História","title.apply":"Tornar-se morador de MASAFY",
    "stat.pop":"Moradores","stat.districts":"Distritos","stat.lang":"Países de origem","stat.year":"Fundada",
    "res.filter_all":"Todos os distritos","res.joined":"Chegou","res.diary":"Diário",
    "form.name":"Nome","form.age":"Idade","form.origin":"País de origem na Terra","form.skill":"O que você traria para a cidade","form.district":"Distrito desejado","form.reason":"Por que você quer viver na Lua?","form.submit":"Enviar candidatura",
    "permit.title":"AUTORIZAÇÃO DE RESIDÊNCIA PROVISÓRIA","permit.issued":"Emitida","permit.seal":"Registrada no Registro do Conselho de MASAFY","lang.label":"Idioma"
  },
  "nl": {
    "nav.home":"Home","nav.about":"De Stad","nav.map":"Stadsplattegrond","nav.infra":"Infrastructuur","nav.residents":"Bewoners","nav.civic":"Burgerleven","nav.history":"Geschiedenis","nav.apply":"Bewoner worden",
    "btn.apply":"Verblijf aanvragen","btn.residents":"Ontmoet de bewoners","btn.explore":"Verken de stad","btn.back":"Terug naar home",
    "footer.tagline":"Een zelfbesturende stad op de Maan van de Aarde.","footer.charter":"Gesticht op 1 april 2021 — Mare Humorum, Lot 193/228.","footer.note":"MASAFY is een fictieve stad. De maanakte waarop zij rust is een echt souvenirdocument.",
    "home.tagline":"Een stad op de Maan, waar 24 mensen hun leven leiden.",
    "title.intro":"Wat is MASAFY","title.pillars":"Wat de stad draagt","title.deed":"De akte waarop zij staat","title.about":"De Stad","title.map":"Stadsplattegrond","title.infra":"Infrastructuur","title.residents":"Bewoners","title.civic":"Burgerleven","title.history":"Geschiedenis","title.apply":"Bewoner van MASAFY worden",
    "stat.pop":"Bewoners","stat.districts":"Districten","stat.lang":"Landen van herkomst","stat.year":"Gesticht",
    "res.filter_all":"Alle districten","res.joined":"Aangekomen","res.diary":"Dagboek",
    "form.name":"Naam","form.age":"Leeftijd","form.origin":"Land van herkomst op Aarde","form.skill":"Wat u de stad zou brengen","form.district":"Gewenst district","form.reason":"Waarom wilt u op de Maan wonen?","form.submit":"Aanvraag verzenden",
    "permit.title":"VOORLOPIGE VERBLIJFSVERGUNNING","permit.issued":"Uitgegeven","permit.seal":"Vastgelegd in het Raadsregister van MASAFY","lang.label":"Taal"
  },
  "pl": {
    "nav.home":"Strona główna","nav.about":"Miasto","nav.map":"Mapa miasta","nav.infra":"Infrastruktura","nav.residents":"Mieszkańcy","nav.civic":"Życie obywatelskie","nav.history":"Historia","nav.apply":"Zostań mieszkańcem",
    "btn.apply":"Złóż wniosek o pobyt","btn.residents":"Poznaj mieszkańców","btn.explore":"Zwiedzaj miasto","btn.back":"Powrót na stronę główną",
    "footer.tagline":"Samorządne miasto na Księżycu Ziemi.","footer.charter":"Założone 1 kwietnia 2021 — Morze Wilgoci, Lot 193/228.","footer.note":"MASAFY to miasto fikcyjne. Akt własności Księżyca, na którym się opiera, jest prawdziwym dokumentem pamiątkowym.",
    "home.tagline":"Miasto na Księżycu, w którym żyją 24 osoby.",
    "title.intro":"Czym jest MASAFY","title.pillars":"Co podtrzymuje miasto","title.deed":"Akt, na którym stoi","title.about":"Miasto","title.map":"Mapa miasta","title.infra":"Infrastruktura","title.residents":"Mieszkańcy","title.civic":"Życie obywatelskie","title.history":"Historia","title.apply":"Zostań mieszkańcem MASAFY",
    "stat.pop":"Mieszkańcy","stat.districts":"Dzielnice","stat.lang":"Kraje pochodzenia","stat.year":"Założono",
    "res.filter_all":"Wszystkie dzielnice","res.joined":"Przybył","res.diary":"Dziennik",
    "form.name":"Imię","form.age":"Wiek","form.origin":"Kraj pochodzenia na Ziemi","form.skill":"Co wniesiesz do miasta","form.district":"Wybrana dzielnica","form.reason":"Dlaczego chcesz mieszkać na Księżycu?","form.submit":"Wyślij wniosek",
    "permit.title":"TYMCZASOWE POZWOLENIE NA POBYT","permit.issued":"Wydano","permit.seal":"Wpisano do Rejestru Rady MASAFY","lang.label":"Język"
  },
  "sv": {
    "nav.home":"Hem","nav.about":"Staden","nav.map":"Stadskarta","nav.infra":"Infrastruktur","nav.residents":"Invånare","nav.civic":"Medborgarliv","nav.history":"Historia","nav.apply":"Bli invånare",
    "btn.apply":"Ansök om boende","btn.residents":"Möt invånarna","btn.explore":"Utforska staden","btn.back":"Tillbaka till hem",
    "footer.tagline":"En självstyrande stad på jordens måne.","footer.charter":"Grundad 1 april 2021 — Fuktighetens hav, Lot 193/228.","footer.note":"MASAFY är en fiktiv stad. Månbrevet den vilar på är ett verkligt souvenirdokument.",
    "home.tagline":"En stad på månen, där 24 människor lever sina liv.",
    "title.intro":"Vad är MASAFY","title.pillars":"Det som bär staden","title.deed":"Brevet den står på","title.about":"Staden","title.map":"Stadskarta","title.infra":"Infrastruktur","title.residents":"Invånare","title.civic":"Medborgarliv","title.history":"Historia","title.apply":"Bli invånare i MASAFY",
    "stat.pop":"Invånare","stat.districts":"Distrikt","stat.lang":"Ursprungsländer","stat.year":"Grundad",
    "res.filter_all":"Alla distrikt","res.joined":"Anlände","res.diary":"Dagbok",
    "form.name":"Namn","form.age":"Ålder","form.origin":"Hemland på jorden","form.skill":"Vad du skulle ge staden","form.district":"Önskat distrikt","form.reason":"Varför vill du bo på månen?","form.submit":"Skicka ansökan",
    "permit.title":"PROVISORISKT UPPEHÅLLSTILLSTÅND","permit.issued":"Utfärdat","permit.seal":"Infört i MASAFY:s rådsregister","lang.label":"Språk"
  }
};
Object.assign(T, CHROME);

function resolve(lang, key) {
  return (T[lang] && T[lang][key]) || T.en[key] || T.ja[key] || key;
}

function applyI18n(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = resolve(lang, el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.setAttribute("placeholder", resolve(lang, el.getAttribute("data-i18n-ph")));
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = resolve(lang, el.getAttribute("data-i18n-html"));
  });
  if (typeof window.onLangChange === "function") window.onLangChange(lang);
}

function currentLang() {
  const saved = localStorage.getItem("masafy_lang");
  if (saved && T[saved]) return saved;
  const nav = (navigator.language || "en");
  if (T[nav]) return nav;
  const base = nav.split("-")[0];
  const hit = LANGS.find(l => l.code === base || l.code.split("-")[0] === base);
  return hit ? hit.code : "en";
}

function buildLangSelector() {
  const sel = document.querySelector(".lang-select");
  if (!sel) return;
  LANGS.forEach(l => {
    const o = document.createElement("option");
    o.value = l.code; o.textContent = l.label;
    sel.appendChild(o);
  });
  sel.value = currentLang();
  sel.addEventListener("change", () => {
    localStorage.setItem("masafy_lang", sel.value);
    applyI18n(sel.value);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildLangSelector();
  applyI18n(currentLang());
});

window.MASAFY_I18N = { resolve, currentLang, applyI18n };
