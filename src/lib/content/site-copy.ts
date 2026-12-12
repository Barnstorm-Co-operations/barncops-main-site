export const SERVE = {
  en: {
    kicker: "Who we sit with",
    title: "Who Barnstorm Co-operations serves",
    lede: "A political consulting firm in India for candidates, MPs, MLAs and party units who plan the campaign and the work after the result together.",
    items: [
      {
        title: "Candidates in active campaign windows",
        body: "Election campaign management for candidates in a live race: win number, booth-wise planning, narrative strategy and a political war-room.",
      },
      {
        title: "Sitting MPs and MLAs",
        body: "Constituency work after the oath: Jan-Sunwai grievance handling, citizen feedback, MPLADS / MLACDS tracking and booth-level follow-up that continues after counting day.",
      },
      {
        title: "Party units and central operations",
        body: "One shared constituency record with named user access, and a seat in the war-room while the race is live.",
      },
      {
        title: "Constituency offices",
        body: "Office discipline: grievance redressal, presence against the map, fund-tracking visibility, a file the desk can close against.",
      },
      {
        title: "Serious principals on high-stakes mandates",
        body: "Dedicated campaign support for senior political leaders and party organisations handling high-stakes mandates.",
      },
    ],
  },
  hi: {
    kicker: "हम किसके साथ बैठते हैं",
    title: "बार्नस्टॉर्म को-ऑपरेशन्स किसके लिए है",
    lede: "भारत की एक राजनीतिक परामर्श संस्था, उन उम्मीदवारों, सांसदों, विधायकों और पार्टी इकाइयों के लिए जो अभियान और नतीजे के बाद के काम की योजना साथ बनाते हैं।",
    items: [
      {
        title: "सक्रिय अभियान खिड़की में उम्मीदवार",
        body: "सक्रिय चुनाव में उम्मीदवारों के लिए चुनाव अभियान प्रबंधन: विजय संख्या, बूथ-वार योजना, कथा रणनीति और राजनीतिक वॉर-रूम।",
      },
      {
        title: "बैठे सांसद और विधायक",
        body: "शपथ के बाद क्षेत्र का काम: जन-सुनवाई की शिकायतें, नागरिक प्रतिक्रिया, MPLADS / MLACDS ट्रैकिंग और बूथ-स्तर का फ़ॉलो-अप जो गिनती के बाद भी चलता रहता है।",
      },
      {
        title: "पार्टी इकाइयाँ और केंद्रीय संचालन",
        body: "नामित उपयोगकर्ता पहुँच के साथ एक साझा क्षेत्रीय रिकॉर्ड, और चुनाव के दौरान वॉर-रूम में एक सीट।",
      },
      {
        title: "क्षेत्रीय कार्यालय",
        body: "शिकायत निवारण, मानचित्र पर उपस्थिति, निधि-ट्रैकिंग दृश्यता, एक फ़ाइल जिसके विरुद्ध डेस्क केस बंद कर सके।",
      },
      {
        title: "उच्च-दांव वाले गंभीर प्रिंसिपल",
        body: "उच्च-दांव वाले जनादेश संभाल रहे वरिष्ठ राजनीतिक नेताओं और पार्टी संगठनों के लिए समर्पित अभियान सहयोग।",
      },
    ],
  },
} as const;

export const OFFER = {
  en: {
    kicker: "How the work is bought",
    title: "Advisory, Mandata.ai, or both",
    lede: "Barnstorm Co-operations offers political consulting and the [Mandata AI](/mandata) constituency management platform. You can hire our team for your campaign, license Mandata AI for your office, or use both together.",
    forLabel: "Who it is for",
    incLabel: "What it includes",
    whenLabel: "When to choose it",
    items: [
      {
        kicker: "01",
        kind: "Consulting seat",
        title: "Barnstorm Advisory",
        sig: "Election campaign consulting. A named chair in the war-room.",
        for: "Candidates in a live or coming cycle, sitting MPs and MLAs rebuilding a file, and party caucuses that need political war-room management without a forty-person circus.",
        inc: "Political strategy consulting: narrative, booth design, digital perception, ground war-room. One-page decision memos for principals. Field scripts a booth agent can execute.",
        when: "Choose advisory when the theory of the race does not yet exist, when booth-level intelligence is still folklore, or when the last 30–180 days need a named command.",
        cta: "See advisory",
        to: "/advisory" as const,
      },
      {
        kicker: "02",
        kind: "Constituency platform",
        title: "Mandata.ai",
        sig: "Data-driven constituency governance and citizen feedback analysis.",
        for: "Sitting MPs and MLAs, constituency offices, campaign command structures, and party operations teams that already have a bench.",
        inc: "Constituency management platform: household and booth graph, Jan-Sunwai workflow management, citizen connect, MPLADS / MLACDS tracking, booth intelligence, nightly briefing — under role-based access.",
        when: "Choose the platform when the need is infrastructure: MP and MLA constituency management that persists after counting day, not another visiting consultant.",
        cta: "See Mandata.ai",
        to: "/mandata" as const,
      },
      {
        kicker: "03",
        kind: "Consulting + Mandata AI",
        title: "Combined engagement",
        sig: "The room and the operating system. Campaign-to-governance as one brief.",
        for: "First-time principals, rebuilds, races inside ninety days, and offices that cannot afford a reset on counting day.",
        inc: "Advisory command plus Mandata.ai — one theory of the race, one write-back, election campaign management that still has to govern on Monday.",
        when: "Choose combined when you need both the seat and the graph, not a consultant and a separate vendor.",
        cta: "Discuss a mandate",
        to: "/contact" as const,
      },
    ],
  },
  hi: {
    kicker: "कार्य कैसे खरीदा जाता है",
    title: "सलाह, Mandata.ai, या दोनों",
    lede: "बार्नस्टॉर्म को-ऑपरेशन्स राजनीतिक परामर्श और [Mandata AI](/mandata) क्षेत्रीय प्रबंधन प्लेटफ़ॉर्म देता है। आप अपने अभियान के लिए हमारी टीम की सेवाएँ ले सकते हैं, अपने कार्यालय के लिए Mandata AI का लाइसेंस ले सकते हैं, या दोनों का साथ में उपयोग कर सकते हैं।",
    forLabel: "किसके लिए",
    incLabel: "क्या शामिल है",
    whenLabel: "कब चुनें",
    items: [
      {
        kicker: "01",
        kind: "कंसल्टिंग सीट",
        title: "बार्नस्टॉर्म सलाह",
        sig: "चुनाव अभियान परामर्श। वॉर-रूम में नामित कुर्सी।",
        for: "जीवित या आने वाले चक्र में उम्मीदवार, फ़ाइल पुनर्निर्माण करते बैठे सांसद-विधायक, और पार्टी कॉकस जिन्हें बिना चालीस-व्यक्ति सर्कस के वॉर-रूम चाहिए।",
        inc: "राजनीतिक रणनीति: कथा, बूथ डिज़ाइन, डिजिटल परसेप्शन, ग्राउंड वॉर-रूम। प्रिंसिपलों के लिए एक-पेज मेमो। फ़ील्ड स्क्रिप्ट जो बूथ एजेंट चला सके।",
        when: "जब दौड़ का सिद्धांत अभी नहीं है, बूथ इंटेलिजेंस लोककथा है, या अंतिम 30–180 दिनों को नामित कमांड चाहिए।",
        cta: "सलाह देखें",
        to: "/advisory" as const,
      },
      {
        kicker: "02",
        kind: "क्षेत्रीय प्लेटफ़ॉर्म",
        title: "Mandata.ai",
        sig: "डेटा-चालित क्षेत्रीय शासन और नागरिक प्रतिक्रिया विश्लेषण।",
        for: "बैठे सांसद-विधायक, क्षेत्रीय कार्यालय, अभियान कमांड, और जिन पार्टी टीमों के पास पहले से बेंच है।",
        inc: "क्षेत्रीय प्रबंधन प्लेटफ़ॉर्म: घर-बूथ ग्राफ़, जन-सुनवाई वर्कफ़्लो, नागरिक संपर्क, MPLADS / MLACDS ट्रैकिंग, बूथ इंटेलिजेंस, रात्रिकालीन ब्रीफिंग — भूमिका-आधारित पहुँच पर।",
        when: "जब ज़रूरत अवसंरचना की हो: गिनती के बाद भी चलने वाला सांसद-विधायक क्षेत्रीय प्रबंधन, एक और विजिटिंग कंसल्टेंट नहीं।",
        cta: "Mandata.ai देखें",
        to: "/mandata" as const,
      },
      {
        kicker: "03",
        kind: "परामर्श + Mandata AI",
        title: "संयुक्त एंगेजमेंट",
        sig: "कक्ष और ऑपरेटिंग सिस्टम। अभियान-से-शासन एक ब्रीफ।",
        for: "पहली बार के प्रिंसिपल, पुनर्निर्माण, नब्बे दिनों के भीतर की दौड़, और वे कार्यालय जो गिनती के दिन रीसेट नहीं सह सकते।",
        inc: "सलाह कमांड प्लस Mandata.ai — एक सिद्धांत, एक राइट-बैक, चुनाव अभियान प्रबंधन जो सोमवार को शासन भी करे।",
        when: "जब सीट और ग्राफ़ दोनों चाहिए, कंसल्टेंट और अलग वेंडर नहीं।",
        cta: "जनादेश पर चर्चा",
        to: "/contact" as const,
      },
    ],
  },
} as const;

export const WHY = {
  en: {
    kicker: "Why this firm",
    title: "Why principals choose Barnstorm Co-operations",
    items: [
      {
        title: "Discretion as operating discipline",
        body: "Named where the record is public. Silent where the race is live. Barnstorm Co-operations will not sit both sides of a contest. Live files stay inside the room that owns them.",
      },
      {
        title: "Booth-level intelligence from the electoral roll",
        body: "We build booth lists from the actual electoral roll and update them every night. Booth teams can check and question the targeting, which keeps election campaign management tied to ground reality.",
      },
      {
        title: "Field-to-command continuity",
        body: "The Friday memo and the turf sheet are the same document in two resolutions. Rapid decision support for principals; a sentence the field can execute.",
      },
      {
        title: "Campaign-to-governance continuity",
        body: "After counting day, the campaign record becomes the base for constituency work: Jan-Sunwai grievances, citizen feedback and MPLADS / MLACDS tracking for the same households.",
      },
      {
        title: "A consultant who works inside your war-room",
        body: "Our political strategy consultant works as a named member of your war-room. Data supports the team's decisions, and you get a working plan instead of a long presentation.",
      },
    ],
  },
  hi: {
    kicker: "यह संस्था क्यों",
    title: "प्रिंसिपल बार्नस्टॉर्म को-ऑपरेशन्स क्यों चुनते हैं",
    items: [
      {
        title: "गोपनीयता ऑपरेटिंग अनुशासन है",
        body: "जहाँ रिकॉर्ड सार्वजनिक है, नाम। जहाँ दौड़ जीवित है, मौन। हम एक ही चुनाव के दोनों पक्ष नहीं बैठते। जीवित फ़ाइल उसी कमरे में रहती है जिसका वह है।",
      },
      {
        title: "मतदाता सूची से बूथ-स्तरीय इंटेलिजेंस",
        body: "हम असली मतदाता सूची से बूथ सूचियाँ बनाते हैं और उन्हें हर रात अपडेट करते हैं। बूथ टीमें टारगेटिंग को जाँच सकती हैं और उस पर सवाल कर सकती हैं, जिससे चुनाव अभियान प्रबंधन ज़मीनी हकीकत से जुड़ा रहता है।",
      },
      {
        title: "फ़ील्ड से कमांड तक निरंतरता",
        body: "शुक्रवार का मेमो और टर्फ शीट एक ही दस्तावेज़ हैं, दो रेज़ोल्यूशन में। प्रिंसिपलों के लिए तेज़ निर्णय सहयोग; फ़ील्ड के लिए एक वाक्य।",
      },
      {
        title: "अभियान से शासन तक निरंतरता",
        body: "गिनती के बाद अभियान का रिकॉर्ड क्षेत्र के काम का आधार बनता है: उन्हीं घरों के लिए जन-सुनवाई की शिकायतें, नागरिक प्रतिक्रिया और MPLADS / MLACDS ट्रैकिंग।",
      },
      {
        title: "एक सलाहकार जो आपके वॉर-रूम के अंदर काम करता है",
        body: "हमारा राजनीतिक रणनीति सलाहकार आपके वॉर-रूम के नामित सदस्य के रूप में काम करता है। डेटा टीम के निर्णयों में मदद करता है, और आपको लंबी प्रस्तुति की जगह काम करने लायक योजना मिलती है।",
      },
    ],
  },
} as const;

export const PROCESS = {
  en: {
    kicker: "How an engagement begins",
    title: "From confidential intake to an embedded execution rhythm",
    items: [
      {
        n: "01",
        title: "Confidential intake",
        body: "A brief, treated as the first memo. Geography, clock, who is in the room, and whether the need is advisory, Mandata.ai, or both.",
      },
      {
        n: "02",
        title: "Strategic diagnostic",
        body: "A director at Barnstorm Co-operations reads it. If there is no fit, we say so. If there is, we describe the problem in practical terms.",
      },
      {
        n: "03",
        title: "Mandate definition",
        body: "A 30-minute principals-only call. Then a one-page proposal: race command, governing retainer, or platform license.",
      },
      {
        n: "04",
        title: "Operating cadence design",
        body: "Decision rights, Friday memo, booth write-back and, if licensed, the Mandata.ai instance under named roles.",
      },
      {
        n: "05",
        title: "Embedded execution rhythm",
        body: "Our strategist works inside your team. Field teams get clear instructions they can question, and leaders get the plan for the next 72 hours.",
      },
    ],
  },
  hi: {
    kicker: "एंगेजमेंट कैसे शुरू होता है",
    title: "गोपनीय इनटेक से एम्बेडेड निष्पादन लय तक",
    items: [
      {
        n: "01",
        title: "गोपनीय इनटेक",
        body: "ब्रीफ, पहले मेमो की तरह। भूगोल, घड़ी, कमरे में कौन, सलाह या Mandata.ai या दोनों।",
      },
      {
        n: "02",
        title: "रणनीतिक डायग्नोस्टिक",
        body: "बार्नस्टॉर्म को-ऑपरेशन्स का एक निदेशक इसे पढ़ता है। फ़िट नहीं तो हम कह देते हैं। फ़िट हो तो हम समस्या को व्यावहारिक भाषा में बताते हैं।",
      },
      {
        n: "03",
        title: "जनादेश परिभाषा",
        body: "प्रिंसिपल-ओनली 30 मिनट की कॉल। फिर एक पेज का प्रस्ताव: रेस कमांड, गवर्निंग रिटेनर, या प्लेटफ़ॉर्म लाइसेंस।",
      },
      {
        n: "04",
        title: "ऑपरेटिंग कैडेंस डिज़ाइन",
        body: "निर्णय अधिकार, शुक्रवार मेमो, बूथ राइट-बैक, और यदि लाइसेंस हो तो नामित भूमिकाओं पर Mandata.ai इंस्टेंस।",
      },
      {
        n: "05",
        title: "एम्बेडेड निष्पादन लय",
        body: "हमारा रणनीतिकार आपकी टीम के अंदर काम करता है। फ़ील्ड टीमों को साफ़ निर्देश मिलते हैं जिन पर वे सवाल कर सकें, और नेताओं को अगले 72 घंटों की योजना।",
      },
    ],
  },
} as const;
