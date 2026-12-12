export const GOVERNANCE = {
  en: {
    kicker: "Operating controls",
    title: "Governance, access, and accountability",
    lede: "Mandata.ai holds political and constituency data that can damage a principal if it leaks, drifts, or is used without authority. Barnstorm Co-operations sets clear access rules: who may see data, who may send messages, who may close a case, and what the activity log records.",
    items: [
      {
        title: "Role-based access",
        body: "Each user has a named role, such as principal, chief of staff, booth in-charge or grievance desk, with their own login. Sensitive races are kept separate.",
      },
      {
        title: "Permissioned outreach",
        body: "Outreach messages can be sent only by users with permission, limited to an approved list, and that permission can be withdrawn.",
      },
      {
        title: "Activity history",
        body: "Case notes, assignments, outreach and fund-status changes are recorded in an activity log that a chief of staff can review.",
      },
      {
        title: "Human oversight",
        body: "Automated assistance can rank, route and draft briefings. It does not publish, sanction or close a case without a named staff member.",
      },
      {
        title: "Workflow governance",
        body: "Jan-Sunwai SLAs, presence calendar, and MPLADS / MLACDS status are visible to the roles that own them. Neglect is expensive because it is visible.",
      },
      {
        title: "Office-level discipline",
        body: "Constituency operations run as a controlled environment: who is in the file, who touched it, and whether the booth sheet still matches the graph.",
      },
      {
        title: "Operational discretion",
        body: "Live races and sensitive cases stay inside the room that owns them. Barnstorm Co-operations will not sit both sides of a contest. Platform licenses in a contested constituency are disclosed before contract.",
      },
    ],
  },
  hi: {
    kicker: "ऑपरेटिंग नियंत्रण",
    title: "शासन, पहुँच, और जवाबदेही",
    lede: "Mandata.ai राजनीतिक और क्षेत्रीय डेटा रखता है। बार्नस्टॉर्म को-ऑपरेशन्स पहुँच के साफ़ नियम तय करता है: कौन डेटा देख सकता है, कौन संदेश भेज सकता है, कौन केस बंद कर सकता है, और गतिविधि लॉग में क्या दर्ज होता है।",
    items: [
      {
        title: "भूमिका-आधारित पहुँच",
        body: "हर उपयोगकर्ता की एक नामित भूमिका होती है, जैसे प्रिंसिपल, चीफ़ ऑफ़ स्टाफ़, बूथ प्रभारी या शिकायत डेस्क, और उसका अपना लॉगिन। संवेदनशील चुनाव अलग रखे जाते हैं।",
      },
      {
        title: "अनुमति-युक्त आउटरीच",
        body: "संपर्क संदेश केवल अनुमति वाले उपयोगकर्ता भेज सकते हैं, स्वीकृत सूची तक सीमित, और यह अनुमति वापस ली जा सकती है।",
      },
      {
        title: "गतिविधि इतिहास",
        body: "केस नोट, असाइनमेंट, आउटरीच और निधि-स्थिति में बदलाव एक गतिविधि लॉग में दर्ज होते हैं, जिसे चीफ़ ऑफ़ स्टाफ़ देख सकता है।",
      },
      {
        title: "मानव निगरानी",
        body: "स्वचालित सहायता प्राथमिकता तय करने, शिकायतें आगे भेजने और ब्रीफिंग का मसौदा तैयार करने में मदद कर सकती है। नामित स्टाफ़ सदस्य के बिना यह न कुछ प्रकाशित करती है, न स्वीकृत करती है, न केस बंद करती है।",
      },
      {
        title: "वर्कफ़्लो शासन",
        body: "जन-सुनवाई SLA, उपस्थिति कैलेंडर, MPLADS / MLACDS — स्वामी भूमिकाओं को दिखते हैं। उपेक्षा इसलिए महंगी है क्योंकि वह दिखती है।",
      },
      {
        title: "कार्यालय अनुशासन",
        body: "नियंत्रित वातावरण: फ़ाइल में कौन, किसने छुआ, बूथ शीट ग्राफ़ से मिलती है या नहीं।",
      },
      {
        title: "ऑपरेशनल विवेक",
        body: "जीवित दौड़ उसी कमरे में रहती है जिसका वह है। हम एक चुनाव के दोनों पक्ष नहीं बैठते। विवादित क्षेत्र में प्लेटफ़ॉर्म लाइसेंस अनुबंध से पहले बताए जाते हैं।",
      },
    ],
  },
} as const;

export const WORKFLOWS = {
  en: [
    {
      title: "Grievance intake and routing",
      body: "Jan-Sunwai lands on a household, then a booth, then a named desk. SLA is a clock. The grievance redressal system makes delay visible before it becomes a political fact.",
    },
    {
      title: "Constituency visibility",
      body: "Which booths moved, which cases crossed their deadline and which works are stuck, shown together in one view for the leader.",
    },
    {
      title: "Outreach planning",
      body: "Citizen connect with role-based permissions. Visits and scheme camps are planned work, recorded against the booth and household record.",
    },
    {
      title: "Field write-back",
      body: "Contacts, IDs, and notes write the same night. A briefing that cannot be contradicted by a booth agent is folklore.",
    },
    {
      title: "Fund-tracking visibility",
      body: "MPLADS tracking for MPs and MLACDS tracking for MLAs, by ward and work: what is sanctioned, what is stalled and what is visible on the ground.",
    },
    {
      title: "Campaign-to-governance continuity",
      body: "The race file is the office file. Counting day is a handoff. The household in the campaign is the household in the inbox.",
    },
  ],
  hi: [
    {
      title: "शिकायत इनटेक और रूटिंग",
      body: "जन-सुनवाई घर पर, फिर बूथ पर, फिर नामित डेस्क पर। SLA एक घड़ी है। विलंब दिखता है, राजनीतिक तथ्य बनने से पहले।",
    },
    {
      title: "क्षेत्रीय दृश्यता",
      body: "कौन से बूथ बदले, कौन से केस समय-सीमा पार कर गए और कौन से कार्य अटके, सब नेता के लिए एक ही दृश्य में।",
    },
    {
      title: "आउटरीच योजना",
      body: "भूमिका-आधारित अनुमतियों के साथ नागरिक संपर्क। दौरे और योजना शिविर नियोजित काम हैं, जो बूथ और घर के रिकॉर्ड में दर्ज होते हैं।",
    },
    {
      title: "फ़ील्ड राइट-बैक",
      body: "संपर्क, ID, नोट उसी रात लिखे जाते हैं। जिसे बूथ एजेंट काट न सके, वह लोककथा है।",
    },
    {
      title: "निधि-ट्रैकिंग दृश्यता",
      body: "सांसदों के लिए MPLADS ट्रैकिंग और विधायकों के लिए MLACDS ट्रैकिंग, वार्ड और कार्य के हिसाब से: क्या स्वीकृत है, क्या अटका है और क्या ज़मीन पर दिखता है।",
    },
    {
      title: "अभियान-से-शासन निरंतरता",
      body: "दौड़ की फ़ाइल कार्यालय की फ़ाइल है। गिनती हैंडऑफ़ है। अभियान वाला घर इनबॉक्स वाला घर है।",
    },
  ],
} as const;
