/**
 * Surah Comprehension Check — Question Bank
 *
 * Scaling guide:
 * - Add more Surah objects to `window.HUURS_QUIZ_DATA`.
 * - Each Surah can hold 5 or more questions; the app shuffles the pool
 *   and selects 5 questions per session.
 * - Allowed `label` values: "Quran" | "Hadith" | "Tafsir" | "Reflection"
 */
window.HUURS_QUIZ_DATA = [
  {
    "number": 1,
    "name": "Al-Fatihah",
    "arabicName": "الفاتحة",
    "volume": "Volume 01",
    "theme": "The Opening — Covenant, Praise & Straight Path",
    "questions": [
      {
        "id": "1-q1",
        "label": "Hadith",
        "sourceRef": "Sahih al-Bukhari 4474",
        "prompt": "Which title did the Prophet (peace be upon him) give to Surah Al-Fatihah in Sahih al-Bukhari 4474?",
        "options": [
          "Umm al-Qur'an (Mother of the Qur'an) and Sab' al-Mathani",
          "The Heart of the Qur'an",
          "One-Third of the Qur'an",
          "The Verse of the Throne"
        ],
        "correctIndex": 0,
        "explanation": "In Sahih al-Bukhari 4474, the Prophet (peace be upon him) designated Al-Fatihah as Umm al-Qur'an (Mother of the Qur'an), Sab' al-Mathani (the Seven Oft-Repeated), and Ash-Shifa' (the Sovereign Cure)."
      },
      {
        "id": "1-q2",
        "label": "Hadith",
        "sourceRef": "Sahih Muslim 395",
        "prompt": "In the Hadith Qudsi (Sahih Muslim 395), how does Allah describe the recitation of Al-Fatihah in prayer?",
        "options": [
          "It is partitioned between Allah and His servant into two reciprocal halves",
          "It is recited silently only by the imam",
          "It replaces all other daily supplications",
          "It is divided into three equal thirds of legal rulings"
        ],
        "correctIndex": 0,
        "explanation": "Sahih Muslim 395 records the Divine Hadith Qudsi: 'I have partitioned the prayer between Myself and My servant into two reciprocal halves, and My servant shall have what he petitions.'"
      },
      {
        "id": "1-q3",
        "label": "Quran",
        "sourceRef": "An-Nahl (16:98)",
        "prompt": "What does the Qur'an instruct a believer to do before reciting the Qur'an (Isti'adhah)?",
        "options": [
          "Seek refuge in Allah from Satan, the outcast and expelled",
          "Recite from memory without looking at the script",
          "Wait until sunset before opening the mushaf",
          "Repeat the opening verse seven times"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Nahl (16:98) states: 'When you recite the Qur'an, seek refuge in Allah from Satan, the outcast and expelled'—protecting contemplation from distraction."
      },
      {
        "id": "1-q4",
        "label": "Tafsir",
        "sourceRef": "Classical Root: H-M-D & R-B-B",
        "prompt": "In classical tafsir, how does 'Al-Hamd' differ from 'Shukr'?",
        "options": [
          "Hamd unites intrinsic adoration with unconditional gratitude independent of circumstance, while Shukr responds to specific favors",
          "Shukr is only spoken in prayer, while Hamd is silent",
          "Hamd is reserved for blessings of wealth, while Shukr is for health",
          "There is no linguistic difference between the two roots"
        ],
        "correctIndex": 0,
        "explanation": "Classical lexicology distinguishes Hamd (unconditional praise and adoration of Allah's perfection in all states) from Shukr (reactive gratitude for specific favors)."
      },
      {
        "id": "1-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ar-Rahman Ar-Rahim",
        "prompt": "What is the key spiritual takeaway of placing 'Ar-Rahman Ar-Rahim' immediately after 'Rabbil-'Alamin'?",
        "options": [
          "It balances cosmic majesty and awe with sheltering, maternal tenderness so the soul does not fall into despair",
          "It shows that mercy applies only to the final day and not daily life",
          "It limits divine care to physical sustenance alone",
          "It means accountability is no longer part of faith"
        ],
        "correctIndex": 0,
        "explanation": "After evoking cosmic Lordship (Rabbil-'Alamin), Allah immediately emphasizes Ar-Rahman Ar-Rahim—anchoring the seeker in hope and mercy rather than paralyzing fear."
      }
    ]
  },
  {
    "number": 2,
    "name": "Al-Baqarah",
    "arabicName": "البقرة",
    "volume": "Volume 01",
    "theme": "The Peak of the Qur'an — Guidance, Taqwa & Moral Cultivation",
    "questions": [
      {
        "id": "2-q1",
        "label": "Hadith",
        "sourceRef": "Jami' at-Tirmidhi #2878",
        "prompt": "How did the Prophet (peace be upon him) describe Surah Al-Baqarah in Jami' at-Tirmidhi #2878?",
        "options": [
          "As the apex (sanam) of the Qur'an",
          "As one-third of the Qur'an",
          "As the shortest chapter of legal rulings",
          "As a surah revealed only in Makkah"
        ],
        "correctIndex": 0,
        "explanation": "In Jami' at-Tirmidhi #2878, the Prophet (peace be upon him) stated: 'Everything has an apex (sanam), and the apex of the Qur'an is Surah Al-Baqarah.'"
      },
      {
        "id": "2-q2",
        "label": "Tafsir",
        "sourceRef": "Al-Baqarah (2:2) — Rayb",
        "prompt": "In classical tafsir, how does 'Rayb' in 'La Rayba Feeh' (2:2) differ from ordinary casual doubt (Shakk)?",
        "options": [
          "Rayb denotes agitating, anxiety-inducing suspicion that unsettles peace of mind",
          "Rayb means forgetting a verse during prayer",
          "Rayb refers only to grammatical variations",
          "Rayb means temporary curiosity before learning"
        ],
        "correctIndex": 0,
        "explanation": "Classical lexicology distinguishes Rayb as disturbing, agitating suspicion—affirming that the Qur'an brings pure epistemic certitude and serenity."
      },
      {
        "id": "2-q3",
        "label": "Quran",
        "sourceRef": "Al-Baqarah (2:3–4)",
        "prompt": "Which foundational marks of the Muttaqin (God-conscious) are highlighted in verses 2:3–4?",
        "options": [
          "Believing in the Unseen (Ghayb), establishing prayer, spending from provision, and certainty in the Hereafter",
          "Isolating oneself from society and avoiding all trade",
          "Relying solely on tribal lineage for salvation",
          "Memorizing poetry before studying revelation"
        ],
        "correctIndex": 0,
        "explanation": "Verses 2:3–4 define the Muttaqin through belief in the Unseen, steadfast prayer (Iqamat as-Salah), charitable spending (Infaq), faith in revelation, and certainty (Yaqeen) in the Akhirah."
      },
      {
        "id": "2-q4",
        "label": "Tafsir",
        "sourceRef": "Classical Root: F-L-H (Al-Muflihun)",
        "prompt": "What is the agricultural root image behind 'Al-Muflihun' (the successful) in Surah Al-Baqarah?",
        "options": [
          "Breaking soil like a farmer (Fallah) to cultivate and harvest abundant fruit",
          "Finding buried treasure without effort",
          "Sailing across calm seas without wind",
          "Inheriting a palace from ancestors"
        ],
        "correctIndex": 0,
        "explanation": "From the root F-L-H (to split/plow soil like a farmer), Falah signifies spiritual prosperity won through dedicated daily cultivation of the heart."
      },
      {
        "id": "2-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Alif-Lam-Meem (2:1)",
        "prompt": "What spiritual attitude do the opening disjointed letters (Alif-Lam-Meem) invite from the reader?",
        "options": [
          "Intellectual humility at the threshold of revelation, recognizing finite reason cannot fathom all divine wisdom",
          "Skipping the opening verses without reflection",
          "Assuming the letters are secret mathematical codes for fortune-telling",
          "Believing that Arabic grammar is irrelevant to understanding"
        ],
        "correctIndex": 0,
        "explanation": "Alif-Lam-Meem reminds the seeker that while the Qur'an uses ordinary Arabic letters, its divine depth calls for intellectual humility before God's speech."
      }
    ]
  },
  {
    "number": 3,
    "name": "Ali 'Imran",
    "arabicName": "آل عمران",
    "volume": "Volume 01",
    "theme": "Steadfastness, Clear Foundations & Prophetic Emulation",
    "questions": [
      {
        "id": "3-q1",
        "label": "Quran",
        "sourceRef": "Ali 'Imran (3:7)",
        "prompt": "In Surah Ali 'Imran (3:7), what role do the 'Muhkamat' (clear, decisive verses) serve in the Qur'an?",
        "options": [
          "They are the foundational core (Umm al-Kitab) anchoring creed, morality, and law",
          "They are optional parables meant only for children",
          "They have been abrogated by later historical chronicles",
          "They are hidden verses known only to angels"
        ],
        "correctIndex": 0,
        "explanation": "Verse 3:7 designates the Muhkamat as Umm al-Kitab—the decisive, unequivocal foundation through which ambiguous (Mutashabihat) verses are properly understood."
      },
      {
        "id": "3-q2",
        "label": "Tafsir",
        "sourceRef": "Ali 'Imran (3:7) — Al-Rasikhuna fil-'Ilm",
        "prompt": "How do those 'deeply rooted in knowledge' (Al-Rasikhuna fil-'Ilm) respond to allegorical verses (Mutashabihat)?",
        "options": [
          "They interpret them in light of the clear core and say: 'We believe in it; all of it is from our Lord'",
          "They debate them endlessly to create sectarian discord",
          "They reject any verse whose full mystery is not immediately visible",
          "They replace them with personal philosophy"
        ],
        "correctIndex": 0,
        "explanation": "Deeply rooted scholars anchor ambiguous verses to the clear Muhkamat and respond with reverent surrender: 'We believe in it; all of it is from our Lord.'"
      },
      {
        "id": "3-q3",
        "label": "Quran",
        "sourceRef": "Ali 'Imran (3:8)",
        "prompt": "What supplication do the deeply rooted scholars make in Ayah 3:8 to guard their faith?",
        "options": [
          "'Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself'",
          "'Our Lord, grant us victory over every rival tribe'",
          "'Our Lord, exempt us from all worldly trials'",
          "'Our Lord, reveal to us the exact date of the Hour'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 3:8 teaches 'Rabbana la tuzigh qulubana ba'da idh hadaytana...'—reminding believers that intellectual knowledge cannot preserve faith without continuous divine grace."
      },
      {
        "id": "3-q4",
        "label": "Quran",
        "sourceRef": "Ali 'Imran (3:31)",
        "prompt": "According to Ayah 3:31, what is the true, verifiable metric of loving Allah?",
        "options": [
          "Following the Messenger (peace be upon him) in his guidance and example",
          "Claiming inward love while ignoring outward commands",
          "Withdrawing permanently from community life",
          "Composing eloquent poetry about spirituality"
        ],
        "correctIndex": 0,
        "explanation": "Verse 3:31 declares: 'Say: If you love Allah, then follow me, and Allah will love you and forgive your sins'—making Prophetic emulation the true measure of love."
      },
      {
        "id": "3-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — The Mihrab of Maryam (3:37)",
        "prompt": "What lesson does the Atlas draw from Maryam receiving out-of-season fruits in the sanctuary (Mihrab)?",
        "options": [
          "Devotion to Allah transcends biological seasons and material limits—He provides without measure",
          "Only priests are permitted to enter places of worship",
          "Worldly planning is unnecessary for daily life",
          "Miracles occur only outside sacred spaces"
        ],
        "correctIndex": 0,
        "explanation": "When Maryam received winter fruit in summer and summer fruit in winter, her reply—'It is from Allah; He provides without measure'—shows that divine provision transcends ordinary limits."
      }
    ]
  },
  {
    "number": 4,
    "name": "An-Nisa'",
    "arabicName": "النساء",
    "volume": "Volume 01",
    "theme": "Human Dignity, Family Justice & Sacred Trusts",
    "questions": [
      {
        "id": "4-q1",
        "label": "Quran",
        "sourceRef": "An-Nisa' (4:1)",
        "prompt": "How does the opening verse of Surah An-Nisa' establish the shared dignity of all humanity?",
        "options": [
          "It reminds humanity that all were created from a single soul (Nafsin Wahidah) and commands reverence for Allah and family ties (Arham)",
          "It assigns higher spiritual rank based on tribal ancestry",
          "It limits moral accountability to heads of households",
          "It separates spiritual duty from family responsibility"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 4:1 anchors human equality in a single primordial soul (Nafsin Wahidah) and pairs Taqwa of Allah directly with honoring the ties of kinship (Al-Arham)."
      },
      {
        "id": "4-q2",
        "label": "Quran",
        "sourceRef": "An-Nisa' (4:4 & 4:7)",
        "prompt": "What economic rights did Surah An-Nisa' establish for women against pre-Islamic custom?",
        "options": [
          "Mandatory bridal gifts (Saduqat) belonging solely to the woman and fixed shares in inheritance",
          "Requiring male guardians to hold all inherited property permanently",
          "Allowing families to reclaim dowries at will",
          "Excluding daughters and mothers from estate distribution"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Nisa' mandated the bridal gift (Saduqat) as an unconditional gift to the bride and assigned fixed, mathematically balanced inheritance shares to female heirs."
      },
      {
        "id": "4-q3",
        "label": "Quran",
        "sourceRef": "An-Nisa' (4:10)",
        "prompt": "How does Ayah 4:10 warn against unjustly consuming the property of orphans?",
        "options": [
          "Those who devour orphan wealth unjustly are only consuming blazing fire into their bellies",
          "They must simply pay a small fine to local elders",
          "Orphan wealth becomes lawful once the guardian reaches old age",
          "The sin applies only if the orphan notices the loss"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 4:10 delivers a stern warning: swallowing orphan property is equivalent to stuffing blazing fire into one's belly—making the protection of minors a core moral test."
      },
      {
        "id": "4-q4",
        "label": "Tafsir",
        "sourceRef": "An-Nisa' (4:21) — Meethaqan Ghaleedha",
        "prompt": "What solemn title does Ayah 4:21 give to the marriage bond?",
        "options": [
          "A weighty, solemn covenant (Meethaqan Ghaleedha)",
          "A temporary commercial arrangement",
          "A tribal alliance subject to cancellation",
          "An informal social custom"
        ],
        "correctIndex": 0,
        "explanation": "Marriage is elevated in 4:21 as 'Meethaqan Ghaleedha' (a solemn, weighty covenant), forbidding husbands from taking back paid dowries even if a treasure (Qintar) was given."
      },
      {
        "id": "4-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 4:19",
        "prompt": "What does 'Ashiroohunna bil-Ma'roof' (4:19) teach about character within marriage?",
        "options": [
          "Living with spouses in principled kindness regardless of fluctuating emotions, trusting Allah may place great good in what one dislikes",
          "Only showing kindness when there is zero disagreement",
          "Separating immediately at the first sign of hardship",
          "Evaluating marriage purely by financial gain"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 4:19 grounds marital conduct in steady moral character rather than passing moods, reminding believers that Allah often places immense good within patience."
      }
    ]
  },
  {
    "number": 5,
    "name": "Al-Ma'idah",
    "arabicName": "المائدة",
    "volume": "Volume 01",
    "theme": "Honoring Covenants, Objective Justice & Completion of Deen",
    "questions": [
      {
        "id": "5-q1",
        "label": "Quran",
        "sourceRef": "Al-Ma'idah (5:1)",
        "prompt": "With what sweeping legal and moral mandate does Surah Al-Ma'idah open?",
        "options": [
          "'O you who believe, fulfill your covenants and contracts (Awfoo bil-'Uqud)'",
          "'Travel the earth and build fortified cities'",
          "'Avoid all commercial trade with neighboring peoples'",
          "'Fast continuously throughout the sacred months'"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Ma'idah opens with 'Awfoo bil-'Uqud'—commanding believers to honor all solemn oaths with Allah, civil treaties, and everyday contracts."
      },
      {
        "id": "5-q2",
        "label": "Quran",
        "sourceRef": "Al-Ma'idah (5:3)",
        "prompt": "What historic proclamation was revealed in Ayah 5:3 on the Day of 'Arafah during the Farewell Pilgrimage?",
        "options": [
          "'This day I have perfected for you your religion and completed My favor upon you'",
          "'The direction of prayer is shifted to Jerusalem'",
          "'All prior treaties with Madinah are dissolved'",
          "'Pilgrimage is henceforth optional for residents'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 5:3 ('Al-Yawma akmaltu lakum deenakum...') sealed the perfection and completion of Islamic legislation, leaving no need for religious innovation."
      },
      {
        "id": "5-q3",
        "label": "Quran",
        "sourceRef": "Al-Ma'idah (5:8)",
        "prompt": "What high standard of justice does Ayah 5:8 demand even toward hostile opponents?",
        "options": [
          "Do not let the hatred of a people cause you to be unjust; be just—that is nearer to Taqwa",
          "Apply strict fairness only to close relatives and allies",
          "Suspend judicial standards during times of tension",
          "Judge disputes according to public popularity"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 5:8 establishes objective equity: animosity toward a people must never push believers into injustice, for fairness is closest to God-consciousness (Taqwa)."
      },
      {
        "id": "5-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Ma'idah (5:6) — Wudu & Tayammum",
        "prompt": "What spiritual purpose does Ayah 5:6 state behind the laws of Wudu, Ghusl, and Tayammum?",
        "options": [
          "Allah does not intend to place hardship upon you, but intends to purify you and complete His favor",
          "Water is scarce, so purification is meant to be burdensome",
          "Physical washing replaces inward sincerity",
          "Only scholars are required to perform Tayammum"
        ],
        "correctIndex": 0,
        "explanation": "After detailing ablution and dry purification (Tayammum), Allah affirms that His legislation aims at purification and ease—never needless hardship."
      },
      {
        "id": "5-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 5:2",
        "prompt": "How does the rule 'Cooperate in righteousness and Taqwa, not in sin and aggression' (5:2) guide community life?",
        "options": [
          "It builds partnerships around moral integrity rather than tribal loyalty or mutual wrongdoing",
          "It forbids working alongside anyone outside one's family",
          "It encourages ignoring injustice to keep social peace",
          "It limits cooperation to financial investments"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 5:2 sets an ethical filter for all collaboration: believers unite to advance goodness and God-consciousness, never to aid harm or transgression."
      }
    ]
  },
  {
    "number": 6,
    "name": "Al-An'am",
    "arabicName": "الأنعام",
    "volume": "Volume 01",
    "theme": "Pure Monotheism, Keys of the Unseen & Divine Omniscience",
    "questions": [
      {
        "id": "6-q1",
        "label": "Tafsir",
        "sourceRef": "Al-An'am (6:1) — Darkness & Light",
        "prompt": "Why does Ayah 6:1 mention 'darknesses' (Zulumat) in the plural while 'light' (Noor) is in the singular?",
        "options": [
          "Because paths of error and falsehood are many and fragmented, whereas divine truth is one unified light",
          "Because there are multiple suns in the solar system",
          "Because light is weaker than darkness in nature",
          "It is simply a poetic rhyme without theological meaning"
        ],
        "correctIndex": 0,
        "explanation": "In Qur'anic rhetoric, Zulumat is plural because falsehood fragments into endless errors, while Noor (truth and guidance) is singular and unified."
      },
      {
        "id": "6-q2",
        "label": "Hadith",
        "sourceRef": "Al-An'am (6:59) & Authenticated Sunnah",
        "prompt": "Which five realities did the Prophet (peace be upon him) enumerate as the 'Keys of the Unseen' (Mafatih al-Ghayb) known only to Allah?",
        "options": [
          "The Hour, when rain falls, what is in the wombs, what one will earn tomorrow, and where one will die",
          "The names of stars, ocean depths, mountain heights, wind speeds, and harvests",
          "Past kings, lost cities, hidden treasures, languages, and treaties",
          "The number of angels, length of rivers, and age of mountains"
        ],
        "correctIndex": 0,
        "explanation": "Authenticated Sunnah ties the five Keys of the Unseen (Mafatih al-Ghayb) to Surah Luqman 31:34: the Hour, rain, what is in the wombs, tomorrow's outcome, and the place of death."
      },
      {
        "id": "6-q3",
        "label": "Quran",
        "sourceRef": "Al-An'am (6:59)",
        "prompt": "How does Ayah 6:59 illustrate the precision of Allah's knowledge over the physical world?",
        "options": [
          "Not a single leaf falls without His knowledge, nor a grain in the darkness of the earth, moist or dry, except it is in a clear register",
          "He knows only major historical events and leaves small details to chance",
          "He records only human speech and not natural phenomena",
          "Only living animals are tracked in the Preserved Register"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 6:59 affirms absolute omniscience: every falling leaf and every hidden seed in subterranean darkness is known and recorded in Kitabin Mubeen."
      },
      {
        "id": "6-q4",
        "label": "Quran",
        "sourceRef": "Al-An'am (6:60)",
        "prompt": "What daily phenomenon does Ayah 6:60 present as a living sign of Allah's power to resurrect?",
        "options": [
          "Taking souls by night in sleep and awakening them each morning until the appointed term",
          "The changing colors of autumn leaves",
          "The migration of birds across deserts",
          "The rising and falling of ocean tides"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 6:60 describes nocturnal sleep as a minor recall of the soul—a daily living demonstration of how easily Allah restores life at the Resurrection."
      },
      {
        "id": "6-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 6:32",
        "prompt": "How does Ayah 6:32 ('Worldly life is nothing but play and amusement') reorient a believer's priorities?",
        "options": [
          "It reminds us that transient worldly prestige cannot compare to the enduring home of the Hereafter for those with Taqwa",
          "It forbids enjoying lawful blessings or resting",
          "It teaches that work and family duties have no value",
          "It suggests the physical world was created without purpose"
        ],
        "correctIndex": 0,
        "explanation": "By contrasting fleeting Dunya distraction with the lasting Hereafter, Ayah 6:32 calls the intellect to invest in what endures rather than chasing illusions."
      }
    ]
  },
  {
    "number": 7,
    "name": "Al-A'raf",
    "arabicName": "الأعراف",
    "volume": "Volume 01",
    "theme": "Primordial Trial, Scales of Justice & The Garment of Taqwa",
    "questions": [
      {
        "id": "7-q1",
        "label": "Quran",
        "sourceRef": "Al-A'raf (7:8–9)",
        "prompt": "What does Ayah 7:8–9 teach about the weighing of deeds (Al-Wazn) on the Day of Judgment?",
        "options": [
          "The weighing is true and just: those whose scales are heavy triumph, while those whose scales are light lose their souls",
          "Only scholars have their deeds weighed",
          "Good deeds and bad deeds are never compared",
          "Wealth earned on earth adds weight to the scale"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 7:8–9 establishes the objective reality of the Scales (Al-Wazn), where righteous deeds bring eternal success and injustice against Allah's signs brings ruin."
      },
      {
        "id": "7-q2",
        "label": "Tafsir",
        "sourceRef": "Al-A'raf (7:12) — Arrogance of Iblis",
        "prompt": "What flawed reasoning did Iblis use to justify refusing Allah's command to prostrate to Adam?",
        "options": [
          "'I am better than him; You created me from fire and created him from clay'",
          "'I did not hear the command clearly'",
          "'Prostration is only permitted on earth'",
          "'Adam asked me not to prostrate'"
        ],
        "correctIndex": 0,
        "explanation": "Iblis relied on arrogant false analogy—elevating elemental origin (fire over clay) above direct obedience to the Creator's explicit command."
      },
      {
        "id": "7-q3",
        "label": "Quran",
        "sourceRef": "Al-A'raf (7:23)",
        "prompt": "How did Adam and Hawwa respond after realizing their mistake with the forbidden tree?",
        "options": [
          "They took responsibility and prayed: 'Our Lord, we have wronged ourselves; if You do not forgive us, we will be among the losers'",
          "They blamed each other and refused to repent",
          "They argued that the command was unclear",
          "They demanded an immediate return to the Garden"
        ],
        "correctIndex": 0,
        "explanation": "Unlike Iblis's defiant arrogance, Adam and Hawwa turned to Allah in contrite repentance ('Rabbana zalamna anfusana...'), modeling the path of sincere Tawbah."
      },
      {
        "id": "7-q4",
        "label": "Quran",
        "sourceRef": "Al-A'raf (7:26)",
        "prompt": "After mentioning physical clothing that covers nakedness and adorns the body, what does Ayah 7:26 declare to be best?",
        "options": [
          "The garment of righteousness (Libas at-Taqwa)",
          "Fine silk garments worn only on festivals",
          "Armor forged for battle",
          "Ornaments of gold and silver"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 7:26 honors outer modesty and beauty, then declares: 'And the garment of righteousness (Libas at-Taqwa)—that is best.'"
      },
      {
        "id": "7-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 7:16–17",
        "prompt": "What does Iblis's vow to ambush humanity from front, back, right, and left remind the believer?",
        "options": [
          "Spiritual vigilance must be constant, especially when tempted toward ingratitude",
          "Evil can only tempt people during the night",
          "Once a person repents, temptations stop forever",
          "Material success removes all spiritual danger"
        ],
        "correctIndex": 0,
        "explanation": "Iblis's four-way ambush aims to make humanity ungrateful; recognizing this keeps the believer alert, humble, and anchored in gratitude and seeking refuge."
      }
    ]
  },
  {
    "number": 8,
    "name": "Al-Anfal",
    "arabicName": "الأنفال",
    "volume": "Volume 01",
    "theme": "The Battle of Badr, Traits of True Believers & Divine Assistance",
    "questions": [
      {
        "id": "8-q1",
        "label": "Quran",
        "sourceRef": "Al-Anfal (8:2–3)",
        "prompt": "Which inner and outer qualities define the true believers (Innamal-Mu'minoon) in verses 8:2–3?",
        "options": [
          "Hearts trembling with awe at Allah's mention, faith increasing when His verses are recited, trusting Him, praying, and spending",
          "Boasting about ancestral lineage and military numbers",
          "Seeking wealth from caravans above all else",
          "Avoiding community disputes by staying silent"
        ],
        "correctIndex": 0,
        "explanation": "Verses 8:2–3 define true faith by awe of Allah, growing faith upon hearing revelation, exclusive reliance (Tawakkul), steadfast prayer, and charitable spending."
      },
      {
        "id": "8-q2",
        "label": "Quran",
        "sourceRef": "Al-Anfal (8:9–10)",
        "prompt": "How did Allah answer the Prophet's urgent supplication (Istighathah) at the Battle of Badr?",
        "options": [
          "He reinforced the believers with a thousand angels in succession as glad tidings and reassurance",
          "He instructed them to retreat immediately to Madinah",
          "He sent a flood that washed away both camps",
          "He delayed assistance until the following year"
        ],
        "correctIndex": 0,
        "explanation": "In Ayah 8:9–10, Allah responded by sending a thousand angels in succession to reassure their hearts—affirming that victory comes solely from Allah."
      },
      {
        "id": "8-q3",
        "label": "Quran",
        "sourceRef": "Al-Anfal (8:11)",
        "prompt": "What two physical mercies did Allah send upon the believers on the eve of Badr in Ayah 8:11?",
        "options": [
          "Peaceful slumber (Nu'as) to calm their hearts and purifying rain to cleanse them and firm up the sand",
          "Strong winds to scatter their tents and intense heat",
          "Thick fog that hid the sun for three days",
          "A sudden mirage that confused the archers"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 8:11 describes tranquil slumber as security from Allah and rain from the sky to purify the believers, remove Satan's whispers, and make their footing firm."
      },
      {
        "id": "8-q4",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — Al-Anfal (8:15–16)",
        "prompt": "How did the Prophet (peace be upon him) classify fleeing the battlefield during an encounter with the enemy?",
        "options": [
          "As one of the seven destructive mortal sins (Mubiqat)",
          "As a minor etiquette error with no consequence",
          "As encouraged whenever the enemy outnumbers the Muslims",
          "As permissible for commanders only"
        ],
        "correctIndex": 0,
        "explanation": "In alignment with Ayah 8:15–16, the Prophet (peace be upon him) classified fleeing the battlefield as one of the seven mortal sins (Mubiqat), except for tactical repositioning."
      },
      {
        "id": "8-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Anfal (8:7)",
        "prompt": "At Badr, the believers hoped for an unarmed caravan, yet Allah decreed an encounter with the armed force. What does this teach?",
        "options": [
          "Human preference often seeks comfort, while Allah's wisdom directs events toward lasting truth and strength",
          "Planning ahead is unnecessary in difficult situations",
          "Material gain is always better than moral victory",
          "Small communities should never stand up to oppression"
        ],
        "correctIndex": 0,
        "explanation": "The believers wanted the easier caravan, but Allah willed to establish truth over falsehood—showing that divine wisdom sees beyond our immediate comfort."
      }
    ]
  },
  {
    "number": 9,
    "name": "At-Tawbah",
    "arabicName": "التوبة",
    "volume": "Volume 01",
    "theme": "Covenant Accountability, Sanctuary Purity & Battle of Hunayn",
    "questions": [
      {
        "id": "9-q1",
        "label": "Tafsir",
        "sourceRef": "At-Tawbah — Opening Without Basmalah",
        "prompt": "According to 'Ali ibn Abi Talib (may Allah be pleased with him), why does Surah At-Tawbah begin without the Basmalah?",
        "options": [
          "Because the Basmalah is a declaration of peace and security (Aman), whereas At-Tawbah opens by revoking treacherous treaties",
          "Because the scribes forgot to copy the first line",
          "Because it was revealed after the Prophet's passing",
          "Because it is a continuation of Surah Al-Fatihah"
        ],
        "correctIndex": 0,
        "explanation": "'Ali (RA) explained that Bismillah conveys mercy and security, while At-Tawbah opens with Bara'ah—terminating treaties with chronic treaty-breakers."
      },
      {
        "id": "9-q2",
        "label": "Quran",
        "sourceRef": "At-Tawbah (9:6)",
        "prompt": "What does Ayah 9:6 command if an enemy polytheist asks for protection (Istajaraka) during conflict?",
        "options": [
          "Grant him asylum so he may hear the Word of Allah, then escort him safely to his place of security",
          "Imprison him immediately without hearing his case",
          "Refuse protection until he pays a heavy ransom",
          "Force him to remain in the camp indefinitely"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 9:6 mandates granting asylum to any seeker, allowing them to hear Allah's Word freely without coercion, and escorting them safely home."
      },
      {
        "id": "9-q3",
        "label": "Quran",
        "sourceRef": "At-Tawbah (9:18)",
        "prompt": "According to Ayah 9:18, who are the true maintainers and custodians of Allah's mosques?",
        "options": [
          "Those who believe in Allah and the Last Day, establish prayer, give Zakah, and fear none except Allah",
          "Whoever descends from the wealthiest tribe in Makkah",
          "Whoever provides water to travelers regardless of belief",
          "Architectural builders hired by local rulers"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 9:18 states that true custodianship of the Masajid belongs to sincere believers who pray, give Zakah, and fear Allah alone—not mere lineage or civic pride."
      },
      {
        "id": "9-q4",
        "label": "Quran",
        "sourceRef": "At-Tawbah (9:25–26)",
        "prompt": "What crucial lesson did the believers learn on the Day of Hunayn when they were amazed by their 12,000-strong army?",
        "options": [
          "Large numbers availed them nothing against ambush until Allah sent down tranquility (Sakinah) and unseen forces",
          "Numerical superiority guarantees automatic victory",
          "Archers should never be deployed in narrow valleys",
          "Retreat is always followed by permanent defeat"
        ],
        "correctIndex": 0,
        "explanation": "At Hunayn (9:25–26), overconfidence in numbers collapsed under ambush until believers turned back to Allah, who sent Sakinah and angelic reinforcement."
      },
      {
        "id": "9-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — At-Tawbah (9:28)",
        "prompt": "When believers feared economic loss after idolaters were barred from the Sacred Mosque, what did Ayah 9:28 remind them?",
        "options": [
          "Allah will enrich them from His own bounty if they fear scarcity—material provision never requires compromising religious purity",
          "They should reopen the sanctuary to idols for trade",
          "Pilgrimage trade is the sole source of Madinah's livelihood",
          "Economic hardship means divine displeasure"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 9:28 reassures believers: 'If you fear poverty, Allah will enrich you out of His bounty'—teaching that sustenance comes from the Creator, not compromised principles."
      }
    ]
  },
  {
    "number": 10,
    "name": "Yunus",
    "arabicName": "يونس",
    "volume": "Volume 01",
    "theme": "Cosmic Signs, Lunar Precision & Moral Stewardship",
    "questions": [
      {
        "id": "10-q1",
        "label": "Quran",
        "sourceRef": "Yunus (10:3)",
        "prompt": "How does Ayah 10:3 refute the claim of automatic, independent intercessors in the divine court?",
        "options": [
          "There is no intercessor except after His explicit permission (Min ba'di idhnih)",
          "Intercessors act independently of divine judgment",
          "Angels decide who enters Paradise on their own",
          "Intercession is granted based on earthly wealth"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 10:3 dismantles polytheistic expectations by affirming that no intercession occurs anywhere except by Allah's explicit leave."
      },
      {
        "id": "10-q2",
        "label": "Tafsir",
        "sourceRef": "Yunus (10:5) — Diya' vs. Noor",
        "prompt": "What precise distinction does Ayah 10:5 draw between the sun and the moon?",
        "options": [
          "The sun is made a radiant heat-source (Diya'), while the moon is made a cool, reflected light (Noor) with measured phases",
          "Both the sun and moon generate identical internal heat",
          "The moon is larger than the sun in cosmic orbit",
          "Only the sun is used to calculate years and time"
        ],
        "correctIndex": 0,
        "explanation": "Classical tafsir highlights the lexical precision of Diya' (radiant solar light/heat) versus Noor (serene reflected lunar light) calibrated into 28 lunar stations (Manazil)."
      },
      {
        "id": "10-q3",
        "label": "Quran",
        "sourceRef": "Yunus (10:12)",
        "prompt": "What human inconsistency does Ayah 10:12 expose when hardship strikes and then passes?",
        "options": [
          "In affliction, man prays desperately in every posture, but once relieved, passes on as if he had never called upon Allah",
          "People remain equally grateful in both wealth and poverty",
          "Hardship causes people to stop speaking altogether",
          "Prayer is only answered when spoken aloud in public"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 10:12 exposes spiritual opportunism: turning to Allah only in crisis and forgetting Him the moment comfort returns."
      },
      {
        "id": "10-q4",
        "label": "Quran",
        "sourceRef": "Yunus (10:14)",
        "prompt": "Why does Ayah 10:14 say Allah appointed present generations as successors (Khala'if) upon the earth?",
        "options": [
          "To observe how they will act and steward their trust",
          "Because earlier nations had no prophets sent to them",
          "To guarantee permanent power regardless of tyranny",
          "So they could repeat the mistakes of past empires"
        ],
        "correctIndex": 0,
        "explanation": "Being made Khala'if (successors/stewards) is an active moral test—power and resources are trusts, not permanent entitlements."
      },
      {
        "id": "10-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Yunus (10:15)",
        "prompt": "What principle does the Prophet's reply—'It is not for me to change it of my own accord' (10:15)—teach about truth?",
        "options": [
          "Divine truth is never edited to please human preferences; the Messenger faithfully transmits what is revealed",
          "Scripture should be rewritten for each new generation",
          "Popular opinion determines which verses remain valid",
          "Compromising core principles brings lasting guidance"
        ],
        "correctIndex": 0,
        "explanation": "When critics demanded an altered Qur'an, Ayah 10:15 affirmed that revelation is sacred and unalterable—faithfulness to truth outranks social approval."
      }
    ]
  },
  {
    "number": 11,
    "name": "Hud",
    "arabicName": "هود",
    "volume": "Volume 01",
    "theme": "Istighfar, Guaranteed Sustenance & Steadfastness",
    "questions": [
      {
        "id": "11-q1",
        "label": "Quran",
        "sourceRef": "Hud (11:3)",
        "prompt": "What earthly and eternal blessings does Ayah 11:3 promise to those who seek forgiveness (Istighfar) and turn in repentance (Tawbah)?",
        "options": [
          "A good, dignified enjoyment of life (Mata'an Hasanan) until an appointed term, and reward for every possessor of merit",
          "Immediate immunity from all physical aging",
          "Exemption from daily prayers and charity",
          "Unlimited political authority over neighboring lands"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 11:3 links Istighfar and Tawbah directly to a dignified, blessed earthly provision (Mata'an Hasanan) alongside eternal reward."
      },
      {
        "id": "11-q2",
        "label": "Quran",
        "sourceRef": "Hud (11:6)",
        "prompt": "What reassuring promise about sustenance does Ayah 11:6 make for every living creature on earth?",
        "options": [
          "There is no creature on earth but that upon Allah is its provision, and He knows its dwelling and repository",
          "Only creatures in fertile valleys receive sustenance",
          "Human effort alone creates provision without divine decree",
          "Sustenance is distributed randomly without record"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 11:6 guarantees that every moving creature's nourishment rests upon Allah and is recorded in a clear register (Kitabin Mubeen), freeing the heart from scarcity panic."
      },
      {
        "id": "11-q3",
        "label": "Tafsir",
        "sourceRef": "Hud (11:7) — Ahsanu 'Amala",
        "prompt": "How did classical scholar Fudayl ibn 'Iyad define 'best in deed' (Ahsanu 'Amala) in Ayah 11:7?",
        "options": [
          "That which is most sincere (Akhlasuh) for Allah and most upright/compliant with the Sunnah (Aswabuh)",
          "Whichever deed is the longest and most publicized",
          "Deeds performed only in large crowds",
          "Financial charity given without intention"
        ],
        "correctIndex": 0,
        "explanation": "Fudayl ibn 'Iyad explained that Allah tests for quality, not mere quantity: a deed must be both sincere (ikhlas) and sound/Sunnah-compliant (sawab)."
      },
      {
        "id": "11-q4",
        "label": "Hadith",
        "sourceRef": "Sahih al-Bukhari — Hud (11:7)",
        "prompt": "What does Ayah 11:7 (supported in Sahih al-Bukhari) state about Allah's Throne before the creation of the heavens and earth?",
        "options": [
          "His Throne was over the Water",
          "The Throne was created after the mountains",
          "The sun and moon existed before the Throne",
          "Humanity was created prior to the heavens"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 11:7 declares: 'And it is He who created the heavens and the earth in six days—and His Throne was upon water'—attesting to Allah's eternal sovereignty."
      },
      {
        "id": "11-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Hud (11:9–11)",
        "prompt": "What contrast does the Atlas highlight between an unanchored soul and one grounded in Sabr and righteous deeds (11:9–11)?",
        "options": [
          "Without faith, people swing between bitter despair in loss and boastful pride in ease; Sabr and good deeds stabilize the soul in both",
          "Believers never experience grief or financial loss",
          "Prosperity always leads to humility without effort",
          "Hardship is a sign that one's prayers are rejected"
        ],
        "correctIndex": 0,
        "explanation": "Verses 11:9–11 show that Sabr cushions adversity while righteous deeds humble the soul during abundance—anchoring emotional stability."
      }
    ]
  },
  {
    "number": 12,
    "name": "Yusuf",
    "arabicName": "يوسف",
    "volume": "Volume 01",
    "theme": "The Best of Narratives, Discretion & Triumph After Trial",
    "questions": [
      {
        "id": "12-q1",
        "label": "Quran",
        "sourceRef": "Yusuf (12:3)",
        "prompt": "How does Allah describe the story of Prophet Yusuf in Ayah 12:3?",
        "options": [
          "As 'the best of narratives' (Ahsan al-Qasas)",
          "As a brief legal summary",
          "As a parable with no historical basis",
          "As a story revealed only for merchants"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 12:3 crowns Surah Yusuf as 'Ahsan al-Qasas' (the best of narratives), combining deep psychological realism, moral resilience, and divine providence."
      },
      {
        "id": "12-q2",
        "label": "Quran",
        "sourceRef": "Yusuf (12:4–5)",
        "prompt": "Why did Prophet Ya'qub advise young Yusuf not to share his dream of the eleven stars, sun, and moon with his brothers?",
        "options": [
          "Out of fear that Shaytan would incite sibling envy and cause them to plot against him",
          "Because dreams should never be shared even with parents",
          "Because the brothers did not understand Arabic",
          "Because the dream had no real meaning"
        ],
        "correctIndex": 0,
        "explanation": "Ya'qub immediately discerned the weighty honor in Yusuf's dream and warned him against sibling jealousy, naming Shaytan as an open enemy to humanity."
      },
      {
        "id": "12-q3",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — Kitman (Discretion)",
        "prompt": "What Prophetic principle aligns with Ya'qub's counsel to conceal emerging blessings until established?",
        "options": [
          "'Seek assistance in fulfilling your needs through quiet discretion (Kitman)'",
          "'Announce every personal plan publicly before starting'",
          "'Never trust any family member with good news'",
          "'Hide all knowledge from students'"
        ],
        "correctIndex": 0,
        "explanation": "The Atlas links Ya'qub's wisdom to the Prophetic maxim encouraging quiet discretion when pursuing important matters, protecting emerging blessings from envy."
      },
      {
        "id": "12-q4",
        "label": "Tafsir",
        "sourceRef": "Yusuf (12:6) — Ta'weel al-Ahadith",
        "prompt": "What special gift did Ya'qub foretell Allah would teach Yusuf in Ayah 12:6?",
        "options": [
          "The interpretation of dreams and unfolding events (Ta'weel al-Ahadith)",
          "Shipbuilding and maritime navigation",
          "Forging iron armor for armies",
          "Mastering Greek philosophy"
        ],
        "correctIndex": 0,
        "explanation": "Ta'weel al-Ahadith refers to prophetic insight into the inner reality of dreams and historical events—later manifested in Egypt's famine crisis."
      },
      {
        "id": "12-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Yusuf (12:9)",
        "prompt": "What moral danger is exposed in the brothers' plan: 'Kill Yusuf... and after that be righteous people' (12:9)?",
        "options": [
          "The trap of pre-planned repentance—rationalizing a grave sin today on the assumption of repenting later",
          "That repentance is never accepted for serious sins",
          "That sibling rivalry is harmless in childhood",
          "That exile is always preferable to dialogue"
        ],
        "correctIndex": 0,
        "explanation": "Pre-planned repentance treats divine mercy as a license for crime—exposing how the ego justifies betrayal when driven by jealousy."
      }
    ]
  },
  {
    "number": 13,
    "name": "Ar-Ra'd",
    "arabicName": "الرعد",
    "volume": "Volume 01",
    "theme": "Cosmic Equilibrium, Empirical Signs & Balanced Theology",
    "questions": [
      {
        "id": "13-q1",
        "label": "Quran",
        "sourceRef": "Ar-Ra'd (13:2)",
        "prompt": "How does Ayah 13:2 describe the elevation of the heavens and the governance of the sun and moon?",
        "options": [
          "Allah raised the heavens without visible pillars and subjected the sun and moon, each running for an appointed term",
          "The heavens rest on four physical mountains",
          "The sun and moon move randomly without fixed cycles",
          "Celestial bodies govern human destiny independently"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 13:2 highlights cosmic order: heavens suspended without visible columns and celestial bodies bound to precise, appointed terms."
      },
      {
        "id": "13-q2",
        "label": "Quran",
        "sourceRef": "Ar-Ra'd (13:4)",
        "prompt": "In Ayah 13:4, what botanical sign refutes the idea that nature operates by blind mechanical chance?",
        "options": [
          "Adjacent plots of land and diverse crops—grapes, grains, and palms—are watered by the very same water yet excel one another in taste",
          "Plants grow only when watered by different oceans",
          "All date palms produce identical fruit regardless of soil",
          "Roots grow upward toward the clouds"
        ],
        "correctIndex": 0,
        "explanation": "Identical water and neighboring soil yielding wildly different flavors, textures, and species point unmistakably to an intentional, choosing Creator."
      },
      {
        "id": "13-q3",
        "label": "Tafsir",
        "sourceRef": "Ar-Ra'd (13:6) — Forgiveness & Justice",
        "prompt": "What essential Sunni theological balance is affirmed in Ayah 13:6?",
        "options": [
          "Allah is full of forgiveness for humanity despite their wrongdoing, yet severe in penalty for persistent arrogance",
          "Allah only punishes and never pardons errors",
          "Forgiveness removes all moral accountability",
          "Only past nations faced divine justice"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 13:6 pairs boundless forgiveness (Dhu Maghfirah) with severe justice (Shadeed al-'Iqab), keeping the believer balanced between hope and awe."
      },
      {
        "id": "13-q4",
        "label": "Quran",
        "sourceRef": "Ar-Ra'd (13:5)",
        "prompt": "What inconsistency in the skeptics' thinking does Ayah 13:5 point out?",
        "options": [
          "They marvel at being told they will be recreated from dust, while ignoring the far greater creation of the cosmos already before them",
          "They believe in resurrection but deny the existence of soil",
          "They accept prophecy only when delivered by angels",
          "They refuse to study agriculture or astronomy"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 13:5 exposes the irrationality of doubting bodily resurrection when the Creator has already originated the vast heavens and earth."
      },
      {
        "id": "13-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ar-Ra'd (13:4)",
        "prompt": "Why does Ayah 13:4 conclude with 'Indeed in that are signs for a people who reason' (Ya'qiloon)?",
        "options": [
          "Because honest observation of nature's design naturally leads reason to recognize and revere its Maker",
          "Because faith and reason are opposites",
          "Because only botanists can understand the Qur'an",
          "Because natural signs are hidden from ordinary eyes"
        ],
        "correctIndex": 0,
        "explanation": "The Qur'an repeatedly calls upon human intellect ('Aql) to reflect on empirical creation as a bridge to spiritual certainty."
      }
    ]
  },
  {
    "number": 14,
    "name": "Ibrahim",
    "arabicName": "إبراهيم",
    "volume": "Volume 01",
    "theme": "From Darkness to Light, Gratitude & The Days of Allah",
    "questions": [
      {
        "id": "14-q1",
        "label": "Quran",
        "sourceRef": "Ibrahim (14:1)",
        "prompt": "What primary mission of the Qur'an is announced in the opening verse of Surah Ibrahim?",
        "options": [
          "To bring humanity out of darknesses (Zulumat) into the Light (Noor) by their Lord's permission",
          "To preserve ancient tribal genealogies",
          "To restrict guidance to a single language group",
          "To replace all prior prophets' histories"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 14:1 states that the Book was revealed to deliver mankind from manifold darknesses into unified Light, onto the path of the Almighty, the Praiseworthy."
      },
      {
        "id": "14-q2",
        "label": "Quran",
        "sourceRef": "Ibrahim (14:4)",
        "prompt": "According to Ayah 14:4, in what language did Allah send every messenger?",
        "options": [
          "In the language of his own people, so he might make the message clear to them",
          "Always in Classical Arabic regardless of the nation",
          "In a secret priestly tongue",
          "Without spoken words, using gestures only"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 14:4 establishes universal clarity: every messenger spoke his community's native tongue so no one could claim linguistic confusion."
      },
      {
        "id": "14-q3",
        "label": "Quran",
        "sourceRef": "Ibrahim (14:7)",
        "prompt": "What universal law of gratitude does Allah proclaim in Ayah 14:7?",
        "options": [
          "'If you are grateful, I will surely increase you; but if you deny/are ungrateful, indeed My punishment is severe'",
          "'Gratitude is optional once wealth is secured'",
          "'Increase comes only from hoarding resources'",
          "'Ingratitude affects only worldly crops'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 14:7 ('La'in shakartum la-azeedannakum') establishes gratitude (Shukr) as the spiritual law that preserves and multiplies blessings."
      },
      {
        "id": "14-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Tafsir — Anatomy of Shukr (14:7)",
        "prompt": "In classical tafsir, what are the three dimensions of true gratitude (Shukr)?",
        "options": [
          "Recognizing the Giver in the heart, praising Him on the tongue, and using His blessings in obedience",
          "Saying 'thank you' once a year during pilgrimage",
          "Accumulating wealth without spending it",
          "Fasting every day of the month"
        ],
        "correctIndex": 0,
        "explanation": "True Shukr integrates heart (acknowledging Allah as the source), tongue (humble praise), and limbs (deploying blessings in obedience rather than sin)."
      },
      {
        "id": "14-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayyam Allah (14:5)",
        "prompt": "Why was Prophet Musa commanded to remind his people of the 'Days of Allah' (Ayyam Allah)?",
        "options": [
          "Remembering past divine deliverance protects the heart from spiritual entitlement and nurtures patience and gratitude",
          "To boast about military victories over neighbors",
          "To forget present responsibilities and live in the past",
          "To record a secular calendar of kings"
        ],
        "correctIndex": 0,
        "explanation": "Recalling Ayyam Allah—moments of unmerited divine rescue—anchors a community in humility, patience (Sabr), and active gratitude (Shukr)."
      }
    ]
  },
  {
    "number": 15,
    "name": "Al-Hijr",
    "arabicName": "الحجر",
    "volume": "Volume 01",
    "theme": "Preservation of the Qur'an, Cosmic Order & Human Origins",
    "questions": [
      {
        "id": "15-q1",
        "label": "Quran",
        "sourceRef": "Al-Hijr (15:9)",
        "prompt": "What historic guarantee does Allah give regarding the Qur'an (the Dhikr) in Ayah 15:9?",
        "options": [
          "'Indeed, it is We who sent down the Reminder (Dhikr), and indeed, We will be its Guardian'",
          "'Its preservation depends solely on stone tablets'",
          "'Each century will receive a revised edition'",
          "'Only the opening chapters will remain intact'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 15:9 is Allah's unbroken covenant to preserve both the wording and message of the Qur'an against distortion or loss."
      },
      {
        "id": "15-q2",
        "label": "Quran",
        "sourceRef": "Al-Hijr (15:21)",
        "prompt": "How does Ayah 15:21 describe the source and distribution of all things in creation?",
        "options": [
          "With Allah are the storehouses (Khaza'in) of everything, and He sends it down only in a known, calibrated measure",
          "Resources are finite and beyond divine control",
          "Rain and sustenance fall in unmeasured chaos",
          "Storehouses exist only inside the earth's crust"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 15:21 affirms inexhaustible divine treasuries dispensed in exact, wise measure (Qadarin Ma'loom) suited to creation's needs."
      },
      {
        "id": "15-q3",
        "label": "Quran",
        "sourceRef": "Al-Hijr (15:22)",
        "prompt": "What ecological role of the winds is highlighted in Ayah 15:22?",
        "options": [
          "Allah sends the winds as fertilizing agents (Lawaqih) and sends down rain from the sky that humanity cannot store on its own",
          "Winds exist only to cool desert travelers",
          "Humanity has full power to store all rainwater permanently",
          "Clouds form without atmospheric movement"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 15:22 describes winds as Lawaqih (fertilizing clouds and flora) and reminds humanity of our dependence on Allah's hydrologic cycle."
      },
      {
        "id": "15-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Hijr (15:26–27) — Clay vs. Fire",
        "prompt": "How does Surah Al-Hijr contrast the elemental origins of humanity and the Jinn?",
        "options": [
          "Humanity was fashioned from sounding clay of altered mud, whereas the Jinn were created earlier from scorching, smokeless fire",
          "Both humanity and the Jinn were created from light",
          "Humanity was created from fire and the Jinn from water",
          "Neither creation has a physical origin"
        ],
        "correctIndex": 0,
        "explanation": "Verses 15:26–27 contrast man's humble origin in altered clay (Hama'in Masnoon) with the Jinn's creation from scorching fire (Naris-Samoom)."
      },
      {
        "id": "15-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Hijr (15:23)",
        "prompt": "What perspective on ownership does 'We give life and cause death, and We are the Inheritors' (15:23) cultivate?",
        "options": [
          "All earthly possessions are temporary trusts that ultimately revert to Allah, freeing the heart from greed",
          "Humans should never own property or homes",
          "Wealth is permanent if passed to heirs",
          "Effort in this life has no lasting meaning"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing Allah as Al-Warith (the Ultimate Inheritor) reminds us that we are temporary stewards, not absolute owners."
      }
    ]
  },
  {
    "number": 16,
    "name": "An-Nahl",
    "arabicName": "النحل",
    "volume": "Volume 01",
    "theme": "The Surah of Blessings — Creation, Beauty & Gratitude",
    "questions": [
      {
        "id": "16-q1",
        "label": "Tafsir",
        "sourceRef": "An-Nahl (16:1) — Ata Amru Allah",
        "prompt": "Why does Ayah 16:1 use the past tense ('The decree of Allah has arrived') for a future reckoning?",
        "options": [
          "To signify the absolute certainty and inevitability of Allah's decree",
          "Because the Day of Judgment already happened in ancient times",
          "It is a grammatical error by early scribes",
          "It refers only to a past solar eclipse"
        ],
        "correctIndex": 0,
        "explanation": "In Arabic rhetoric, using the past tense (Ata) for a future promise conveys total certainty—as good as already accomplished."
      },
      {
        "id": "16-q2",
        "label": "Quran",
        "sourceRef": "An-Nahl (16:4)",
        "prompt": "What human paradox does Ayah 16:4 highlight about our origin versus our attitude?",
        "options": [
          "Man is created from a humble fluid drop (Nutfah), yet becomes an open, contentious adversary against his Creator",
          "Man was created from gold and therefore deserves pride",
          "Human beings never question or argue about revelation",
          "Physical strength makes humans independent of God"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 16:4 contrasts our microscopic, dependent beginning (Nutfah) with the astonishing arrogance of arguing against the Creator."
      },
      {
        "id": "16-q3",
        "label": "Quran",
        "sourceRef": "An-Nahl (16:6)",
        "prompt": "Beyond warmth and food, what often-overlooked gift in livestock does Ayah 16:6 explicitly mention?",
        "options": [
          "Aesthetic beauty (Jamal) when you bring them home in the evening and lead them out in the morning",
          "Their ability to fly across oceans",
          "Using them as currency in royal courts",
          "Their silence during winter nights"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 16:6 validates human appreciation of beauty (Jamal)—the serene sight of flourishing herds returning at twilight and heading out at dawn."
      },
      {
        "id": "16-q4",
        "label": "Quran",
        "sourceRef": "An-Nahl (16:8)",
        "prompt": "After naming horses, mules, and donkeys for riding and splendor, what forward-looking statement does Ayah 16:8 make?",
        "options": [
          "'And He creates that which you do not yet know'",
          "'No other modes of travel will ever exist'",
          "'Only desert animals may be used for journeys'",
          "'Travel across seas is forbidden'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 16:8 leaves the horizon open—'And He creates that which you do not yet know'—encompassing future modes of transport across every era."
      },
      {
        "id": "16-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — An-Nahl (16:11–13)",
        "prompt": "What response should the earth's diverse colors, fruits, olives, palms, and alternating day and night awaken in the reader?",
        "options": [
          "Reflective contemplation and conscious remembrance (Tadhakkur) of the Creator's mercy",
          "Taking nature's rhythms for granted as routine",
          "Believing diversity came from blind accident",
          "Ignoring earthly blessings in favor of gloom"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Nahl—often called the Surah of Blessings—invites us to see every fruit, color, and sunrise as a living sign calling for gratitude and reflection."
      }
    ]
  },
  {
    "number": 17,
    "name": "Al-Isra'",
    "arabicName": "الإسراء",
    "volume": "Volume 02",
    "theme": "The Night Journey, Historical Law & Upright Guidance",
    "questions": [
      {
        "id": "17-q1",
        "label": "Tafsir",
        "sourceRef": "Al-Isra' (17:1) — Bi-'Abdihi",
        "prompt": "Why does Ayah 17:1 refer to Prophet Muhammad (peace be upon him) as 'His servant' (Bi-'Abdihi) during the Night Journey?",
        "options": [
          "To show that perfect servitude to Allah is humanity's highest rank and to guard against deifying the Prophet",
          "To suggest the journey was unimportant",
          "Because he traveled only in a dream",
          "To compare him to an earthly king"
        ],
        "correctIndex": 0,
        "explanation": "Calling the Prophet 'His servant' at the summit of spiritual honor affirms that servitude ('Ubudiyyah) to Allah is the highest human station."
      },
      {
        "id": "17-q2",
        "label": "Tafsir",
        "sourceRef": "Al-Isra' (17:1) — Bodily & Conscious Ascent",
        "prompt": "What evidence in the Meccan reaction supports the classical Sunni consensus that Al-Isra' was a physical, waking journey?",
        "options": [
          "Had it been a mere dream, Meccan pagans would never have mocked or contested it as impossible",
          "The Qur'an explicitly calls it a sleeping vision",
          "No one in Makkah heard about it until years later",
          "Caravans only traveled by night"
        ],
        "correctIndex": 0,
        "explanation": "Classical scholars note that dreams are never disputed as physically impossible; the Quraysh's intense disbelief confirms the Prophet experienced it bodily and awake."
      },
      {
        "id": "17-q3",
        "label": "Quran",
        "sourceRef": "Al-Isra' (17:8)",
        "prompt": "What universal historical law does Ayah 17:8 state after recounting the two transgressions of Bani Isra'il?",
        "options": [
          "'If you return [to transgression], We will return [to retribution]'—divine favor is tied to moral fidelity, not ethnicity",
          "'Past blessings guarantee immunity forever'",
          "'Only one nation in history is ever held accountable'",
          "'Political power never depends on justice'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 17:8 ('In 'uttum 'udna') establishes a timeless axiom: divine favor is never an unconditional birthright; returning to corruption brings accountability."
      },
      {
        "id": "17-q4",
        "label": "Quran",
        "sourceRef": "Al-Isra' (17:9)",
        "prompt": "How does Ayah 17:9 describe the guidance offered by the Qur'an?",
        "options": [
          "It guides to that which is most upright and balanced (Aqwam) and gives glad tidings to believers who do righteous deeds",
          "It guides only to ritual prayer and nothing else",
          "It leaves social justice out of religious teaching",
          "It applies only to ancient communities"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 17:9 affirms that the Qur'an leads to 'allati hiya aqwam'—the most upright path across creed, law, character, and society."
      },
      {
        "id": "17-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Isra' (17:11)",
        "prompt": "What human weakness does 'Man prays for evil just as he prays for good; and man is ever hasty' (17:11) warn us against?",
        "options": [
          "Speaking impulsive curses or harsh wishes in moments of anger instead of exercising patience",
          "Making du'a too frequently during the day",
          "Asking Allah for forgiveness after mistakes",
          "Planning ahead for long-term goals"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 17:11 exposes human hastiness in anger—reminding us to guard our tongues and pause before speaking rashly."
      }
    ]
  },
  {
    "number": 18,
    "name": "Al-Kahf",
    "arabicName": "الكهف",
    "volume": "Volume 02",
    "theme": "The Cave, Youthful Courage & Protection from Tribulation",
    "questions": [
      {
        "id": "18-q1",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — Al-Kahf Protection",
        "prompt": "What spiritual protection is associated in the Sunnah with memorizing the opening/closing verses of Surah Al-Kahf?",
        "options": [
          "Immunity and protection against the tribulation (Fitnah) of the Dajjal",
          "Exemption from Friday prayer",
          "Automatic mastery of Arabic poetry",
          "Guaranteed wealth within seven days"
        ],
        "correctIndex": 0,
        "explanation": "Authentic narrations highlight that memorizing the opening (or closing) verses of Surah Al-Kahf shields the believer from the deception of the Dajjal."
      },
      {
        "id": "18-q2",
        "label": "Quran",
        "sourceRef": "Al-Kahf (18:7–8)",
        "prompt": "Why did Allah place lush adornments upon the earth, only to turn them eventually into barren dust (Juruza)?",
        "options": [
          "To test which people are best in conduct—reminding us that worldly beauty is a temporary trial",
          "Because nature has no lasting value to its Creator",
          "So humanity would abandon farming altogether",
          "To prove that deserts cannot support life"
        ],
        "correctIndex": 0,
        "explanation": "Verses 18:7–8 explain that earth's beauty is an examination of character before everything returns to barren dust at the end of time."
      },
      {
        "id": "18-q3",
        "label": "Quran",
        "sourceRef": "Al-Kahf (18:10 & 18:14)",
        "prompt": "What did the young believers of the Cave pray for as they fled persecution with no material backup?",
        "options": [
          "'Our Lord, grant us mercy from Yourself and prepare for us from our affair right guidance'",
          "'Our Lord, make us rulers over the Roman empire'",
          "'Our Lord, turn the cave into a palace of gold'",
          "'Our Lord, conceal our faith so no one knows we believe'"
        ],
        "correctIndex": 0,
        "explanation": "In 18:10, they begged solely for Allah's mercy (Rahmah) and right guidance (Rashad), and Allah strengthened their hearts to stand firm."
      },
      {
        "id": "18-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Kahf (18:17–18) — Sunlight & Turning",
        "prompt": "How did Allah physically preserve the sleepers of the Cave across 309 years?",
        "options": [
          "By angling sunlight away from their bodies and turning them from right to left while casting awe over the entrance",
          "By freezing them inside solid ice",
          "By waking them every night to eat",
          "By sealing the cave entrance with molten iron"
        ],
        "correctIndex": 0,
        "explanation": "Verses 18:17–18 detail divine care: indirect sunlight, periodic turning (Nuqallibuhum) to prevent tissue decay, and an aura of awe deterring intruders."
      },
      {
        "id": "18-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — The Guard Dog (18:18)",
        "prompt": "What reflection does the Atlas draw from the faithful dog stretching its paws at the Cave's threshold?",
        "options": [
          "Keeping company with the righteous elevates even a humble creature to honorable mention in scripture",
          "Animals are forbidden near places of reflection",
          "Solitude means rejecting all companionship",
          "Only scholars are mentioned in the Qur'an"
        ],
        "correctIndex": 0,
        "explanation": "By staying loyal to the righteous youths, even their dog earned eternal mention in the Qur'an—showing the blessing of good companionship."
      }
    ]
  },
  {
    "number": 19,
    "name": "Maryam",
    "arabicName": "مريم",
    "volume": "Volume 02",
    "theme": "Intimate Supplication, Divine Mercy & Beyond Human Causality",
    "questions": [
      {
        "id": "19-q1",
        "label": "Quran",
        "sourceRef": "Maryam (19:3–4)",
        "prompt": "How did Prophet Zakariyya call upon his Lord in old age, and what does this teach about du'a?",
        "options": [
          "In a secret, quiet whisper (Nida'an Khafiyya)—showing that silent intimacy is a pure vehicle of sincerity",
          "By shouting from the roof of the temple",
          "By writing his request on parchment only",
          "By asking angels to pray instead of him"
        ],
        "correctIndex": 0,
        "explanation": "Zakariyya's quiet, private cry (19:3) models humility and sincerity before the All-Hearing Lord, who knows every whisper."
      },
      {
        "id": "19-q2",
        "label": "Quran",
        "sourceRef": "Maryam (19:5–6)",
        "prompt": "What kind of inheritance was Zakariyya seeking when he prayed for a righteous heir (Yahya)?",
        "options": [
          "Spiritual inheritance of prophethood, guidance, and knowledge of the House of Ya'qub—not worldly wealth",
          "Control over royal tax revenues",
          "A large estate of vineyards and silver",
          "Military command over Jerusalem"
        ],
        "correctIndex": 0,
        "explanation": "Zakariyya sought an heir pleasing to Allah to carry forward monotheistic stewardship and sacred knowledge."
      },
      {
        "id": "19-q3",
        "label": "Quran",
        "sourceRef": "Maryam (19:9)",
        "prompt": "How did Allah answer Zakariyya's astonishment at having a child in extreme old age?",
        "options": [
          "'It is easy for Me (Huwa 'alayya hayyin), for I created you before when you were nothing at all'",
          "'You must wait another fifty years'",
          "'Nature's laws cannot be bypassed'",
          "'Ask your community to pray for a miracle'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 19:9 shatters causal despair: the One who brought us into existence from nothing can easily grant any prayer."
      },
      {
        "id": "19-q4",
        "label": "Tafsir",
        "sourceRef": "Maryam (19:12–14) — Prophet Yahya",
        "prompt": "Which qualities distinguished Prophet Yahya from his youth in verses 19:12–14?",
        "options": [
          "Holding the scripture with strength, early wisdom, tenderness (Hanan), purity, and dutifulness to his parents without arrogance",
          "Seeking fame in royal courts",
          "Avoiding all contact with his elderly parents",
          "Rejecting scripture in favor of solitude"
        ],
        "correctIndex": 0,
        "explanation": "Verses 19:12–14 honor Yahya with firmness in revelation, early discernment, deep compassion (Hanan), purity, and tender filial piety."
      },
      {
        "id": "19-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Maryam (19:4)",
        "prompt": "What does Zakariyya's statement 'Never have I been in supplication to You, my Lord, unblessed' (19:4) teach?",
        "options": [
          "Remembering Allah's past mercies fuels unwavering hope when praying for seemingly impossible needs today",
          "Only young people should hope for answered prayers",
          "Past unanswered wishes mean Allah has forgotten us",
          "Supplication works only once in a lifetime"
        ],
        "correctIndex": 0,
        "explanation": "Zakariyya anchored his hope in Allah's unbroken track record of mercy—teaching believers never to despair of du'a."
      }
    ]
  },
  {
    "number": 20,
    "name": "Ta-Ha",
    "arabicName": "طه",
    "volume": "Volume 02",
    "theme": "Revelation as Solace, The Sacred Valley & Facing Tyranny",
    "questions": [
      {
        "id": "20-q1",
        "label": "Quran",
        "sourceRef": "Ta-Ha (20:2–3)",
        "prompt": "What purpose of the Qur'an is affirmed in the opening verses of Surah Ta-Ha?",
        "options": [
          "It was not sent down to cause misery or distress (Li-tashqa), but as a reminder for those who fear Allah",
          "It was revealed to burden believers with impossible gloom",
          "It applies only to prophets and not ordinary readers",
          "It discourages seeking peace of heart"
        ],
        "correctIndex": 0,
        "explanation": "Verses 20:2–3 reassure the Prophet (peace be upon him) and all believers that revelation brings solace, balance, and awakening—never needless misery."
      },
      {
        "id": "20-q2",
        "label": "Quran",
        "sourceRef": "Ta-Ha (20:7)",
        "prompt": "What does Ayah 20:7 state about Allah's knowledge of human speech and thought?",
        "options": [
          "He knows the secret and even what is more hidden than the secret",
          "He hears only words spoken aloud in prayer",
          "He knows actions but not unspoken intentions",
          "Only angels record hidden thoughts"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 20:7 affirms complete divine omniscience—encompassing spoken words, whispered secrets, and thoughts not yet articulated."
      },
      {
        "id": "20-q3",
        "label": "Tafsir",
        "sourceRef": "Ta-Ha (20:12) — Ikhla' Na'layk",
        "prompt": "Why was Prophet Musa commanded to remove his sandals in the sacred valley of Tuwa (20:12)?",
        "options": [
          "As an act of deep humility and reverence upon stepping onto sanctified ground",
          "Because his sandals were worn out from travel",
          "To prepare for crossing a deep river",
          "Because footwear was forbidden everywhere in Sinai"
        ],
        "correctIndex": 0,
        "explanation": "Removing his sandals expressed tactile humility and respect before receiving direct revelation in the holy valley of Tuwa."
      },
      {
        "id": "20-q4",
        "label": "Quran",
        "sourceRef": "Ta-Ha (20:14)",
        "prompt": "What prime purpose of establishing ritual prayer (Salah) is stated in Ayah 20:14?",
        "options": [
          "'Establish prayer for My remembrance (Li-dhikri)'",
          "'Establish prayer only during times of war'",
          "'Pray in order to gain public praise'",
          "'Prayer is only for the elderly'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 20:14 sets the heart of worship: establishing Salah as the living anchor for remembering Allah (Dhikr)."
      },
      {
        "id": "20-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ta-Ha (20:17–24)",
        "prompt": "When Musa's staff became a serpent and his hand shone white without illness, what did these signs prepare him for?",
        "options": [
          "Confronting Pharaoh's tyranny armed with certainty that Allah's power governs all physical matter",
          "Performing tricks in the marketplace",
          "Retreating permanently into the Sinai desert",
          "Replacing all spoken preaching with silent signs"
        ],
        "correctIndex": 0,
        "explanation": "The two celestial signs fortified Musa's heart so he could march directly to Pharaoh, trusting that Allah's sovereignty overrides any earthly empire."
      }
    ]
  },
  {
    "number": 21,
    "name": "Al-Anbiya'",
    "arabicName": "الأنبياء",
    "volume": "Volume 02",
    "theme": "Approaching Reckoning, Purposeful Creation & Unity of God",
    "questions": [
      {
        "id": "21-q1",
        "label": "Quran",
        "sourceRef": "Al-Anbiya' (21:1–2)",
        "prompt": "What warning about human heedlessness opens Surah Al-Anbiya'?",
        "options": [
          "Humanity's reckoning has drawn near, yet people turn away in heedlessness and treat fresh reminders as amusement",
          "The reckoning is infinitely far away so people need not prepare",
          "Only ancient nations were warned of accountability",
          "Reminders should be treated as light entertainment"
        ],
        "correctIndex": 0,
        "explanation": "Verses 21:1–2 warn that the Day of Reckoning draws closer every day while many consume sacred reminders casually without inner reform."
      },
      {
        "id": "21-q2",
        "label": "Quran",
        "sourceRef": "Al-Anbiya' (21:16 & 21:18)",
        "prompt": "How does Surah Al-Anbiya' describe the purpose of creating the heavens and earth, and the clash of truth with falsehood?",
        "options": [
          "Creation was not made in idle play (La'ibeen), and truth crushes falsehood until it vanishes",
          "The cosmos was formed by random amusement",
          "Truth and falsehood share equal eternal authority",
          "Falsehood only fades after centuries of debate"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 21:16 affirms creation's profound moral purpose, and 21:18 depicts truth striking falsehood's core (Fa-yadmaghuhu) so it collapses."
      },
      {
        "id": "21-q3",
        "label": "Tafsir",
        "sourceRef": "Al-Anbiya' (21:22)",
        "prompt": "What rational argument against multiple gods is presented in Ayah 21:22?",
        "options": [
          "If there were gods besides Allah in the heavens and earth, both realms would fall into ruin and chaos",
          "Multiple gods would simply divide the seasons peacefully",
          "Different planets require different creators",
          "Polytheism only fails in human cities"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 21:22 ('Law kana feehima alihatun illallahu la-fasadata') shows that unified cosmic order proves a single Sovereign Creator."
      },
      {
        "id": "21-q4",
        "label": "Quran",
        "sourceRef": "Al-Anbiya' (21:30–31)",
        "prompt": "Which cosmic and biological realities are cited in verses 21:30–31 as signs of divine power?",
        "options": [
          "Heavens and earth cleaved from a joined mass (Ratq), every living thing made from water, and mountains stabilizing the earth",
          "Mountains floating above the clouds",
          "Living creatures formed without water",
          "Oceans existing before the heavens"
        ],
        "correctIndex": 0,
        "explanation": "Verses 21:30–31 point to the cleaving of the joined cosmos (Ratq/Fatq), water as the matrix of all life, and stabilizing mountain formations (Rawasiya)."
      },
      {
        "id": "21-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Anbiya' (21:19–20)",
        "prompt": "What does the ceaseless, untiring glorification of the angels (21:19–20) teach the believer?",
        "options": [
          "True nobility lies in humble, consistent devotion to Allah—never in spiritual pride or slackening",
          "Humans should stop working to imitate angels",
          "Angels only glorify Allah during Ramadan",
          "Pride in worship is a sign of high rank"
        ],
        "correctIndex": 0,
        "explanation": "Even the highest celestial beings never grow too proud to worship Allah day and night—inviting us to humble consistency."
      }
    ]
  },
  {
    "number": 22,
    "name": "Al-Hajj",
    "arabicName": "الحج",
    "volume": "Volume 02",
    "theme": "The Hour, Stages of Creation & Unconditional Faith",
    "questions": [
      {
        "id": "22-q1",
        "label": "Quran",
        "sourceRef": "Al-Hajj (22:1–2)",
        "prompt": "How do verses 22:1–2 depict the overwhelming awe of the Earthquake of the Hour?",
        "options": [
          "Nursing mothers will forget their suckling infants and people will appear intoxicated from sheer dread of Allah's punishment",
          "People will calmly continue their daily trade",
          "Only coastal cities will feel the tremor",
          "Everyone will fall into a peaceful sleep"
        ],
        "correctIndex": 0,
        "explanation": "The opening of Al-Hajj shatters heedlessness by showing even the strongest earthly bond—a mother's care—overwhelmed by the awe of the Hour."
      },
      {
        "id": "22-q2",
        "label": "Quran",
        "sourceRef": "Al-Hajj (22:5)",
        "prompt": "What two proofs of Resurrection does Ayah 22:5 place side by side?",
        "options": [
          "Human embryonic development from dust and a drop of fluid, and barren earth quivering to life when rain falls",
          "The building of pyramids and the carving of stone",
          "Solar eclipses and volcanic eruptions",
          "Ancient poems and royal chronicles"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 22:5 pairs seven-fold human morphogenesis with parched soil bursting into vibrant plant pairs after rain—proving resurrection is effortless for Allah."
      },
      {
        "id": "22-q3",
        "label": "Tafsir",
        "sourceRef": "Al-Hajj (22:11) — 'Ala Harf",
        "prompt": "What does worshipping Allah 'upon an edge' ('Ala Harf) in Ayah 22:11 describe?",
        "options": [
          "Conditional, fair-weather faith—content when life goes smoothly, but turning away the moment hardship strikes",
          "Praying on the edge of a mountain cliff",
          "Studying Arabic grammar in detail",
          "Standing in the front row of congregational prayer"
        ],
        "correctIndex": 0,
        "explanation": "Worshipping 'ala harf means perching faith on the unstable rim of comfort—forfeiting both worldly peace and eternal salvation when tested."
      },
      {
        "id": "22-q4",
        "label": "Quran",
        "sourceRef": "Al-Hajj (22:5)",
        "prompt": "What stage of human frailty does Ayah 22:5 mention as 'Ardhal al-'Umur' (the feeblest old age)?",
        "options": [
          "Regression to helplessness where one knows nothing after having possessed knowledge",
          "Peak physical strength in youth",
          "The stage of learning to walk in childhood",
          "A period of uninterrupted memory"
        ],
        "correctIndex": 0,
        "explanation": "Ardhal al-'Umur reminds humanity of its total dependence on Allah, as even vast worldly knowledge fades in extreme old age."
      },
      {
        "id": "22-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Hajj (22:11)",
        "prompt": "How can a believer avoid the trap of 'conditional faith' ('Ala Harf)?",
        "options": [
          "By anchoring devotion in who Allah is—not in whether business, health, or comfort happens to align with our wishes",
          "By avoiding all tests and responsibilities",
          "By assuming hardship means faith has failed",
          "By expecting immediate material rewards for every prayer"
        ],
        "correctIndex": 0,
        "explanation": "Unconditional servitude recognizes that Allah is Lord in both ease and trial; true faith deepens rather than collapses under adversity."
      }
    ]
  },
  {
    "number": 23,
    "name": "Al-Mu'minun",
    "arabicName": "المؤمنون",
    "volume": "Volume 02",
    "theme": "The Traits of Successful Believers & Human Embryogenesis",
    "questions": [
      {
        "id": "23-q1",
        "label": "Quran",
        "sourceRef": "Al-Mu'minun (23:1–2)",
        "prompt": "With what declaration does Surah Al-Mu'minun open, and what is the very first trait of the believers named?",
        "options": [
          "'Certainly the believers have succeeded (Qad aflahal-mu'minoon)'—those who have reverence and humility (Khushu') in their prayer",
          "'Success belongs to the wealthiest merchants'—those who build castles",
          "'Only scholars will triumph'—those who debate all night",
          "'Travelers are blessed'—those who cross the sea"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Mu'minun opens by declaring the believers' success (Falah), beginning with Khushu'—stillness and deep presence of heart in Salah."
      },
      {
        "id": "23-q2",
        "label": "Quran",
        "sourceRef": "Al-Mu'minun (23:3–8)",
        "prompt": "Which of the following is part of the believers' portrait in verses 23:3–8?",
        "options": [
          "Turning away from vain talk/distraction (Laghw), paying Zakah, guarding chastity, and keeping trusts and covenants",
          "Engaging in idle arguments to pass the time",
          "Breaking agreements when they become inconvenient",
          "Hoarding wealth until retirement"
        ],
        "correctIndex": 0,
        "explanation": "Verses 23:1–9 map a complete ethical life: Khushu' in prayer, shunning Laghw, active Zakah, chastity, integrity with trusts/covenants, and guarding prayers."
      },
      {
        "id": "23-q3",
        "label": "Quran",
        "sourceRef": "Al-Mu'minun (23:10–11)",
        "prompt": "What ultimate reward awaits the believers who embody these traits in verses 23:10–11?",
        "options": [
          "They are the inheritors (Al-Warithun) who will inherit Al-Firdaus, abiding therein forever",
          "Temporary leadership on earth for one generation",
          "Exemption from all earthly work",
          "A brief visit to the lower gardens"
        ],
        "correctIndex": 0,
        "explanation": "Those who guard these qualities are honored as the inheritors of Al-Firdaus—the highest plateau of Paradise."
      },
      {
        "id": "23-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Mu'minun (23:12–14)",
        "prompt": "Which sequential stages of human creation are detailed in verses 23:12–14?",
        "options": [
          "Extract of clay, secure lodging in the womb, clinging clot ('Alaqah), tissue mass (Mudghah), bones, and clothing bones with flesh",
          "Instant full-grown appearance without stages",
          "Formation from wind and lightning",
          "Creation of flesh before any skeletal structure"
        ],
        "correctIndex": 0,
        "explanation": "Verses 23:12–14 trace human formation step by step from clay's essence to uterine development, culminating in 'Blessed be Allah, the best of creators.'"
      },
      {
        "id": "23-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Laghw (23:3)",
        "prompt": "Why does turning away from 'Laghw' (vain, pointless distraction) sit right next to Khushu' in prayer?",
        "options": [
          "A heart flooded with trivial noise and idle chatter struggles to find stillness when standing before Allah",
          "Believers are forbidden from smiling or relaxing",
          "Speech is only allowed inside the mosque",
          "Distraction has no effect on focus in Salah"
        ],
        "correctIndex": 0,
        "explanation": "Guarding one's attention from soul-draining Laghw protects the clarity and serenity needed for deep presence in prayer."
      }
    ]
  },
  {
    "number": 24,
    "name": "An-Nur",
    "arabicName": "النور",
    "volume": "Volume 02",
    "theme": "Protecting Honor, Evidentiary Rigor & Wholesome Presumption",
    "questions": [
      {
        "id": "24-q1",
        "label": "Quran",
        "sourceRef": "An-Nur (24:4)",
        "prompt": "What strict evidentiary standard does Ayah 24:4 require before accusing a chaste person of immorality?",
        "options": [
          "Four upright eyewitnesses; otherwise the accuser faces eighty lashes and rejection of future testimony",
          "A single anonymous rumor is sufficient",
          "Two hearsay reports from neighbors",
          "No witnesses are needed if the accuser is wealthy"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 24:4 shields innocent reputations with the rigor of four eyewitnesses and imposes the triple sanction of Qadhf on unproven slander."
      },
      {
        "id": "24-q2",
        "label": "Tafsir",
        "sourceRef": "An-Nur (24:6–9) — Li'an",
        "prompt": "What is the purpose of the judicial procedure of 'Li'an' in verses 24:6–9?",
        "options": [
          "To resolve an accusation between spouses when no external witnesses exist, using four solemn oaths plus a fifth invoking Allah's curse/wrath if lying",
          "To divide business profits between partners",
          "To settle land boundary disputes",
          "To replace marriage contracts entirely"
        ],
        "correctIndex": 0,
        "explanation": "Li'an balances spousal justice when witnesses are absent, placing the terrifying weight of five solemn oaths before Allah on both parties."
      },
      {
        "id": "24-q3",
        "label": "Quran",
        "sourceRef": "An-Nur (24:11)",
        "prompt": "How does Ayah 24:11 reframe the painful slander campaign (Al-Ifk) against the Prophetic household?",
        "options": [
          "'Do not think it is bad for you; rather it is good for you (Khayrun lakum)'—exposing hypocrisy and purifying faith",
          "'It was a minor misunderstanding of no consequence'",
          "'Rumors should be ignored without any moral lesson'",
          "'Only the Prophet's family was affected by gossip'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 24:11 reveals that severe trials can serve a higher good: exposing hidden hypocrisy, testing loyalty, and elevating the innocent."
      },
      {
        "id": "24-q4",
        "label": "Quran",
        "sourceRef": "An-Nur (24:12 & 24:16)",
        "prompt": "What immediate response does Surah An-Nur require from believers when they hear an unverified rumor about a fellow believer?",
        "options": [
          "Think well of believers (Husn az-Zann) and say: 'Glory be to You, this is a monstrous falsehood (Subhanaka hadha buhtanun 'adheem)'",
          "Forward the rumor quickly to warn others",
          "Assume the accusation is true until proven false",
          "Stay neutral and repeat it quietly"
        ],
        "correctIndex": 0,
        "explanation": "Verses 24:12 and 24:16 mandate wholesome presumption (Husn az-Zann) and active verbal rejection of unverified slander."
      },
      {
        "id": "24-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — An-Nur (24:1 & 24:10)",
        "prompt": "How do Surah An-Nur's laws on honor and privacy protect a community?",
        "options": [
          "Without Allah's mercy and strict boundaries against gossip, suspicion would tear families and communities apart",
          "They encourage people to spy on neighbors",
          "They eliminate the need for personal modesty",
          "They apply only to public officials"
        ],
        "correctIndex": 0,
        "explanation": "By criminalizing unproven slander and commanding good assumption, Surah An-Nur builds a culture of trust, dignity, and mercy."
      }
    ]
  },
  {
    "number": 25,
    "name": "Al-Furqan",
    "arabicName": "الفرقان",
    "volume": "Volume 02",
    "theme": "The Criterion, Prophetic Humanity & Absolute Sovereignty",
    "questions": [
      {
        "id": "25-q1",
        "label": "Tafsir",
        "sourceRef": "Al-Furqan (25:1)",
        "prompt": "What does the title 'Al-Furqan' in Ayah 25:1 signify about the Qur'an?",
        "options": [
          "The decisive Criterion that clearly separates truth from falsehood and guidance from error",
          "A book of ancient poetry",
          "A collection of local tribal customs",
          "A secret manual for kings"
        ],
        "correctIndex": 0,
        "explanation": "Al-Furqan is the Criterion sent down upon Allah's servant ('Abdihi) to be a universal warner to all worlds (Nadhiran lil-'Alamin)."
      },
      {
        "id": "25-q2",
        "label": "Quran",
        "sourceRef": "Al-Furqan (25:2–3)",
        "prompt": "How does Ayah 25:3 expose the impotence of false deities worshipped besides Allah?",
        "options": [
          "They create nothing—being created themselves—and possess no power over harm, benefit, death, life, or resurrection",
          "They control only rain and harvests",
          "They assist Allah in minor earthly matters",
          "They were once prophets who lost power"
        ],
        "correctIndex": 0,
        "explanation": "Contrasted with Allah's absolute kingship and precise measure (Taqdira), false gods are completely powerless over life, death, or any benefit."
      },
      {
        "id": "25-q3",
        "label": "Quran",
        "sourceRef": "Al-Furqan (25:7)",
        "prompt": "Why did the Meccan skeptics mock the Prophet (peace be upon him) in Ayah 25:7?",
        "options": [
          "Because he ate food and walked in the marketplaces like an ordinary human being rather than appearing with an angel or treasure",
          "Because he refused to speak Arabic",
          "Because he lived isolated in a mountain cave",
          "Because he demanded taxes from travelers"
        ],
        "correctIndex": 0,
        "explanation": "Skeptics confused spiritual leadership with worldly spectacle, failing to see that humanity needed a relatable mortal exemplar walking in everyday markets."
      },
      {
        "id": "25-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Furqan (25:4–6)",
        "prompt": "How does Ayah 25:6 refute the claim that the Qur'an was 'ancient myths' dictated to the Prophet?",
        "options": [
          "By affirming it was sent down by the One who knows every secret in the heavens and the earth, Ever-Forgiving and Merciful",
          "By naming historical librarians in Makkah",
          "By stating that myths are acceptable in scripture",
          "By promising future archaeological discoveries"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 25:6 answers the slander of plagiarism by anchoring revelation in the omniscience of the Creator of heaven and earth."
      },
      {
        "id": "25-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Furqan (25:1 & 25:7)",
        "prompt": "What lesson does the Prophet walking in public marketplaces teach about Islamic spirituality?",
        "options": [
          "Authentic faith is lived in everyday ethics, honest work, and humility—not in retreating from human society",
          "Markets are places devoid of moral responsibility",
          "Spiritual leaders must avoid ordinary people",
          "Material wealth is the true proof of divine favor"
        ],
        "correctIndex": 0,
        "explanation": "By eating food and walking in marketplaces, the Prophet (peace be upon him) demonstrated that moral excellence belongs right in the middle of daily life."
      }
    ]
  },
  {
    "number": 26,
    "name": "Ash-Shu'ara'",
    "arabicName": "الشعراء",
    "volume": "Volume 02",
    "theme": "Pastoral Compassion, Musa Before Pharaoh & Truth Consuming Illusion",
    "questions": [
      {
        "id": "26-q1",
        "label": "Quran",
        "sourceRef": "Ash-Shu'ara' (26:3–4)",
        "prompt": "Why does Allah gently console the Prophet (peace be upon him) in Ayah 26:3–4?",
        "options": [
          "He was nearly exhausting himself with grief over their disbelief; yet Allah wills voluntary faith, not forced submission",
          "He was commanded to stop preaching in Makkah",
          "He had forgotten part of the revelation",
          "He was instructed to ask for a compelling sky-sign"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 26:3–4 reveals the Prophet's immense compassion (Bakhi'un nafsaka) while reminding him that faith must be chosen freely, not coerced by overwhelming signs."
      },
      {
        "id": "26-q2",
        "label": "Quran",
        "sourceRef": "Ash-Shu'ara' (26:12–15)",
        "prompt": "When Musa voiced fears of rejection, speech impediment, and the charge against him, how did Allah reassure him?",
        "options": [
          "'No! Go both of you [Musa and Harun] with Our signs; indeed, We are with you, listening'",
          "'You will face Pharaoh completely alone without support'",
          "'Wait ten years before entering Egypt'",
          "'Negotiate silently without mentioning Bani Isra'il'"
        ],
        "correctIndex": 0,
        "explanation": "Allah granted Harun as Musa's partner and gave the supreme assurance of divine accompaniment: 'Inna ma'akum mustami'un' (26:15)."
      },
      {
        "id": "26-q3",
        "label": "Tafsir",
        "sourceRef": "Ash-Shu'ara' (26:18–22) — Reframing Pharaoh's Claim",
        "prompt": "How did Musa respond when Pharaoh tried to guilt him by mentioning that he raised Musa in his palace?",
        "options": [
          "Musa exposed the irony: that 'favor' only existed because Pharaoh had enslaved Bani Isra'il and slaughtered their sons",
          "Musa apologized and abandoned his mission",
          "Musa agreed that he owed Pharaoh total obedience",
          "Musa offered to pay Pharaoh silver for his upbringing"
        ],
        "correctIndex": 0,
        "explanation": "Musa dismantled Pharaoh's manipulation by pointing directly to the systemic oppression that forced his mother to cast him into the river in the first place."
      },
      {
        "id": "26-q4",
        "label": "Quran",
        "sourceRef": "Ash-Shu'ara' (26:45–50)",
        "prompt": "How did Pharaoh's own sorcerers respond once Musa's staff swallowed their illusions, and how did they face Pharaoh's threat of crucifixion?",
        "options": [
          "They fell in prostration believing in the Lord of Musa and Harun, declaring: 'No harm! To our Lord we will return'",
          "They begged Pharaoh for another chance to cast spells",
          "They fled the city in secret before speaking",
          "They claimed Musa used stronger magic than theirs"
        ],
        "correctIndex": 0,
        "explanation": "Knowing the difference between illusion and divine reality, the sorcerers surrendered immediately to Allah and met Pharaoh's brutal threats with fearless faith."
      },
      {
        "id": "26-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ash-Shu'ara' (26:45)",
        "prompt": "What does Musa's staff swallowing the sorcerers' ropes symbolize for a believer?",
        "options": [
          "Living truth always outlasts and consumes manufactured illusion, no matter how impressive falsehood looks at first",
          "Truth must imitate the methods of illusion to succeed",
          "Public spectacles are the only measure of faith",
          "Fear of powerful rulers should silence truth"
        ],
        "correctIndex": 0,
        "explanation": "Illusion may dazzle the eye briefly, but grounded truth (Haqq) dissolves falsehood completely."
      }
    ]
  },
  {
    "number": 27,
    "name": "An-Naml",
    "arabicName": "النمل",
    "volume": "Volume 02",
    "theme": "Certainty, Sacred Knowledge & Sulayman's Gratitude",
    "questions": [
      {
        "id": "27-q1",
        "label": "Quran",
        "sourceRef": "An-Naml (27:3)",
        "prompt": "Which three hallmarks of the righteous believers who receive glad tidings are named in Ayah 27:3?",
        "options": [
          "Establishing prayer, giving Zakah, and having firm certainty (Yooqinoon) in the Hereafter",
          "Building monuments, writing histories, and fasting",
          "Accumulating silver, ruling cities, and debating",
          "Traveling to distant lands without provision"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 27:3 pairs outward devotion (Salah and Zakah) with deep inward certainty (Yaqeen) in the Hereafter."
      },
      {
        "id": "27-q2",
        "label": "Quran",
        "sourceRef": "An-Naml (27:14)",
        "prompt": "Why did Pharaoh and his chiefs reject Musa's nine clear signs despite being inwardly convinced of their truth?",
        "options": [
          "Out of injustice and haughty arrogance (Zulman wa 'Uluwwa)",
          "Because the signs were too subtle to notice",
          "Because Musa spoke a language they could not understand",
          "Because they never witnessed the signs firsthand"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 27:14 exposes willful denial: their own souls were certain (Istayqanatha anfusuhum), yet pride and tyranny kept them in rejection."
      },
      {
        "id": "27-q3",
        "label": "Quran",
        "sourceRef": "An-Naml (27:15–16)",
        "prompt": "How did Prophets Dawud and Sulayman respond upon being granted specialized knowledge ('Ilm) and the language of birds?",
        "options": [
          "They praised Allah for favoring them above many of His believing servants, recognizing knowledge as a gift",
          "They credited their own intellect alone",
          "They hid their knowledge from their people",
          "They used it to boast over neighboring kings"
        ],
        "correctIndex": 0,
        "explanation": "Dawud and Sulayman modeled true gratitude ('Al-Hamdu lillah'), treating extraordinary knowledge and authority as a trust from Allah."
      },
      {
        "id": "27-q4",
        "label": "Tafsir",
        "sourceRef": "An-Naml (27:16) — Prophetic Inheritance",
        "prompt": "What did Sulayman inherit from Dawud in Ayah 27:16 ('Wa waritha Sulaymanu Dawuda')?",
        "options": [
          "Prophetic wisdom, knowledge, and spiritual stewardship—not perishable gold",
          "Only a private treasury of silver coins",
          "A fleet of merchant ships",
          "Exemptions from religious law"
        ],
        "correctIndex": 0,
        "explanation": "Classical tafsir affirms that prophets do not leave behind material wealth as inheritance; Sulayman inherited Dawud's prophethood, wisdom, and leadership of faith."
      },
      {
        "id": "27-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — An-Naml (27:17)",
        "prompt": "What lesson does Sulayman's disciplined marshaling of jinn, men, and birds (Yooza'oon) offer about power?",
        "options": [
          "True leadership exercises vast capability with order, restraint, and accountability—never reckless tyranny",
          "Power should be used without discipline",
          "Smaller creatures are beneath a leader's notice",
          "Authority removes the need for gratitude"
        ],
        "correctIndex": 0,
        "explanation": "Sulayman's ordered ranks show that power aligned with faith operates with restraint, attentiveness, and humility."
      }
    ]
  },
  {
    "number": 28,
    "name": "Al-Qasas",
    "arabicName": "القصص",
    "volume": "Volume 02",
    "theme": "Divine Providence, Lifting the Oppressed & Fortified Hearts",
    "questions": [
      {
        "id": "28-q1",
        "label": "Quran",
        "sourceRef": "Al-Qasas (28:4–5)",
        "prompt": "Against Pharaoh's tyrannical division of society into castes (Shiya'an), what did Allah will in Ayah 28:5?",
        "options": [
          "To confer favor upon those oppressed in the land and make them leaders and inheritors (Al-Waritheen)",
          "To leave the oppressed without hope until the next world",
          "To reward Pharaoh's advisors with eternal rule",
          "To move Bani Isra'il out of history"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 28:5 declares Allah's sovereign will to uplift the downtrodden and dismantle arrogant tyranny."
      },
      {
        "id": "28-q2",
        "label": "Quran",
        "sourceRef": "Al-Qasas (28:7)",
        "prompt": "What extraordinary act of trust did Allah inspire (Ilham) in the mother of Musa?",
        "options": [
          "To nurse him and, when fearing for his life, cast him into the river without fear or grief, trusting Allah would return him",
          "To hide him inside a mountain cave for twenty years",
          "To hand him over directly to Pharaoh's guards",
          "To flee alone across the Red Sea"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 28:7 pairs a mother's terrifying sacrifice with an ironclad divine promise: 'Indeed, We will return him to you and make him one of the messengers.'"
      },
      {
        "id": "28-q3",
        "label": "Quran",
        "sourceRef": "Al-Qasas (28:9)",
        "prompt": "Who shielded infant Musa inside Pharaoh's own palace, saying 'A comfort of the eye for me and you; do not kill him'?",
        "options": [
          "Pharaoh's righteous wife (Asiyah)",
          "Pharaoh's chief minister Haman",
          "A visiting merchant from Midian",
          "The palace magician"
        ],
        "correctIndex": 0,
        "explanation": "In sublime divine irony, Asiyah's compassion secured Musa's upbringing right inside the tyrant's own household."
      },
      {
        "id": "28-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Qasas (28:10) — Farighan & Rabatna",
        "prompt": "What happened to the heart of Musa's mother in Ayah 28:10, and how did Allah steady her?",
        "options": [
          "Her heart became emptied (Farighan) with grief and she nearly disclosed his secret, until Allah bound her heart firm with faith",
          "She immediately forgot her son completely",
          "She wrote a public letter to the palace",
          "She regretted placing him in the river"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 28:10 describes raw maternal anguish (Farighan) met by divine fortification (Rabatna 'ala qalbiha), keeping her steadfast."
      },
      {
        "id": "28-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Qasas (28:8–10)",
        "prompt": "What comfort does Musa's upbringing in Pharaoh's palace offer to believers facing overwhelming injustice?",
        "options": [
          "Allah's plan can turn an oppressor's own resources into the very means of his downfall and the believers' deliverance",
          "Believers should never take practical precautions",
          "Injustice always lasts as long as empires exist",
          "Grief means a lack of faith"
        ],
        "correctIndex": 0,
        "explanation": "Pharaoh unknowingly funded and protected the very prophet who would free Bani Isra'il—showing that no human scheme can outmaneuver Allah's decree."
      }
    ]
  },
  {
    "number": 29,
    "name": "Al-'Ankabut",
    "arabicName": "العنكبوت",
    "volume": "Volume 02",
    "theme": "The Furnace of Trials, Filial Boundaries & Moral Accountability",
    "questions": [
      {
        "id": "29-q1",
        "label": "Quran",
        "sourceRef": "Al-'Ankabut (29:2–3)",
        "prompt": "What existential question opens Surah Al-'Ankabut regarding the claim of faith?",
        "options": [
          "'Do people think they will be left to say \"We believe\" and they will not be tested?'",
          "'Do people think prayer is only for scholars?'",
          "'Will anyone be questioned about their wealth?'",
          "'Can faith exist without community?'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 29:2–3 establish that trials (Fitnah) are a universal law distinguishing truthful conviction from hollow claims."
      },
      {
        "id": "29-q2",
        "label": "Tafsir",
        "sourceRef": "Al-'Ankabut (29:2–3) — Fitnah as Smelting",
        "prompt": "What classical root image lies behind 'Fitnah' (testing) in Surah Al-'Ankabut?",
        "options": [
          "Smelting gold ore in fire to burn away impurities and reveal pure gold",
          "Planting seeds in winter frost",
          "Building a wall of uncarved stone",
          "Sailing without a compass"
        ],
        "correctIndex": 0,
        "explanation": "Fitnah originally refers to testing gold in a furnace—trials purify the soul and bring its true character into the open."
      },
      {
        "id": "29-q3",
        "label": "Quran",
        "sourceRef": "Al-'Ankabut (29:8)",
        "prompt": "What clear boundary does Ayah 29:8 set between honoring parents and obeying Allah?",
        "options": [
          "Treat parents with goodness (Husna), but if they strive to make you associate partners with Allah, do not obey them in that",
          "Obey parents even if they command polytheism",
          "Cut off all kindness to parents who disagree in religion",
          "Ignore parents' needs once you reach adulthood"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 29:8 (illustrated by Sa'd ibn Abi Waqqas's resolve) pairs supreme filial kindness with an absolute red line: no obedience to creation in disobedience to the Creator."
      },
      {
        "id": "29-q4",
        "label": "Quran",
        "sourceRef": "Al-'Ankabut (29:12–13)",
        "prompt": "How does Allah answer those who say 'Follow our way and we will carry your sins'?",
        "options": [
          "They will carry none of others' sins; instead, they will bear their own heavy burdens plus the added burden of those they misled",
          "Leaders can legally transfer followers' sins onto themselves",
          "Following a crowd removes personal accountability",
          "Only minor sins are carried by others"
        ],
        "correctIndex": 0,
        "explanation": "Verses 29:12–13 expose false guarantees: every soul answers for itself, while misleaders carry a double burden (Athqalahum) for deceiving others."
      },
      {
        "id": "29-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-'Ankabut (29:10–11)",
        "prompt": "What does the contrast between panicking at human mockery and rushing for spoils in victory (29:10) teach us?",
        "options": [
          "Fair-weather faith collapses under social pressure; sincere conviction stays steady in both hardship and ease",
          "Believers should seek popularity before practicing faith",
          "Criticism from people is equal to divine punishment",
          "Victory removes all future tests of sincerity"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 29:10 warns against equating human discomfort with Allah's punishment, calling for steady sincerity regardless of social winds."
      }
    ]
  },
  {
    "number": 30,
    "name": "Ar-Rum",
    "arabicName": "الروم",
    "volume": "Volume 02",
    "theme": "The Roman Prophecy, Surface vs. Depth & Rhythms of Praise",
    "questions": [
      {
        "id": "30-q1",
        "label": "Quran",
        "sourceRef": "Ar-Rum (30:2–4)",
        "prompt": "What bold prophecy did Surah Ar-Rum make after the Byzantines were defeated by Persia?",
        "options": [
          "That the Romans would overcome and win victory within a few years (Bid'i Sineen, 3 to 9 years)",
          "That Persia would rule Jerusalem forever",
          "That both empires would vanish within a month",
          "That no war would ever occur in the Levant again"
        ],
        "correctIndex": 0,
        "explanation": "At a moment when Rome seemed finished, Ayah 30:2–4 foretold their reversal within Bid'i Sineen (3–9 years)—a prophecy fulfilled alongside the Battle of Badr."
      },
      {
        "id": "30-q2",
        "label": "Tafsir",
        "sourceRef": "Ar-Rum (30:3) — Adna al-Ard",
        "prompt": "What dual meaning is noted in classical and modern reflection on 'Adna al-Ard' (30:3)?",
        "options": [
          "The nearest Levantine frontier to Arabia, which also corresponds to the Dead Sea basin—the lowest land elevation on earth",
          "The highest mountain peak in Persia",
          "A desert island in the Indian Ocean",
          "The northernmost coast of Europe"
        ],
        "correctIndex": 0,
        "explanation": "Adna al-Ard denotes both 'the nearest land' to the Hijaz and 'the lowest land'—matching the Dead Sea depression where the clash occurred."
      },
      {
        "id": "30-q3",
        "label": "Quran",
        "sourceRef": "Ar-Rum (30:7)",
        "prompt": "What spiritual blind spot does Ayah 30:7 diagnose in people absorbed purely by worldly affairs?",
        "options": [
          "They know only the outward surface (Zahiran) of worldly life while remaining completely heedless of the Hereafter",
          "They lack skill in trade and engineering",
          "They spend too much time studying the sky",
          "They care too deeply about eternal accountability"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 30:7 describes how one can master external mechanics—commerce, technology, politics—yet remain blind to ultimate reality."
      },
      {
        "id": "30-q4",
        "label": "Quran",
        "sourceRef": "Ar-Rum (30:17–18)",
        "prompt": "Which daily times of glorification and praise are woven through verses 30:17–18?",
        "options": [
          "Evening, morning, late afternoon, and midday—anchoring the entire day in Allah's remembrance",
          "Only once a week on Friday afternoon",
          "Only during eclipses and storms",
          "Strictly at midnight in total silence"
        ],
        "correctIndex": 0,
        "explanation": "Verses 30:17–18 call believers to glorify Allah at twilight, dawn, late afternoon, and noon—mapping the daily rhythm of Salah onto cosmic time."
      },
      {
        "id": "30-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ar-Rum (30:19)",
        "prompt": "What hope does 'He brings the living out of the dead and the dead out of the living' (30:19) inspire?",
        "options": [
          "No heart, family, or community is ever beyond Allah's power to revive—just as green shoots emerge from dry earth",
          "Change is impossible once a habit is formed",
          "Only agricultural cycles reflect divine power",
          "Hardship always ends in permanent decay"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 30:19 reminds us that Allah brings life from lifelessness—whether a bird from an egg, a believer from a heedless home, or revival from despair."
      }
    ]
  },
  {
    "number": 31,
    "name": "Luqman",
    "arabicName": "لقمان",
    "volume": "Volume 02",
    "theme": "True Wisdom, Gratitude & Guarding Against Empty Distraction",
    "questions": [
      {
        "id": "31-q1",
        "label": "Tafsir",
        "sourceRef": "Luqman (31:6) — Lahw al-Hadith",
        "prompt": "What historical context explains the warning against 'purchasing idle/diverting talk' (Lahw al-Hadith) in Ayah 31:6?",
        "options": [
          "Buying distracting tales and entertainment to turn people away from Allah's path and mock revelation",
          "Studying Arabic grammar and lexicology",
          "Listening to travelers share news of harvests",
          "Reading historical chronicles for moral lessons"
        ],
        "correctIndex": 0,
        "explanation": "Classical tafsir notes figures like Nadr ibn al-Harith buying distracting stories to pull listeners away from the Qur'an—a timeless warning against monetized triviality."
      },
      {
        "id": "31-q2",
        "label": "Quran",
        "sourceRef": "Luqman (31:10–11)",
        "prompt": "After pointing to pillarless heavens, stabilizing mountains, and rain-nourished life, what challenge does Ayah 31:11 pose?",
        "options": [
          "'This is the creation of Allah. So show Me what those other than Him have created'",
          "'Measure the exact weight of the mountains'",
          "'Stop the clouds from raining on barren land'",
          "'Count every star before dawn'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 31:11 confronts idolaters with undeniable cosmic craftsmanship, exposing the emptiness of anything worshipped besides Allah."
      },
      {
        "id": "31-q3",
        "label": "Quran",
        "sourceRef": "Luqman (31:12)",
        "prompt": "What was the very first command Allah paired with granting wisdom (Hikmah) to Luqman in Ayah 31:12?",
        "options": [
          "'Be grateful to Allah'—and whoever is grateful is only grateful for the benefit of his own soul",
          "'Build a school of philosophy'",
          "'Debate every rival sage in the land'",
          "'Withdraw from family and community'"
        ],
        "correctIndex": 0,
        "explanation": "In Ayah 31:12, true wisdom begins with Shukr (gratitude), which enriches the grateful soul while Allah remains completely Self-Sufficient (Al-Ghaniyy)."
      },
      {
        "id": "31-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Tafsir — Luqman's Status",
        "prompt": "What is the mainstream Ahl al-Sunnah view regarding Luqman's status?",
        "options": [
          "He was an exceptionally wise sage and righteous friend of Allah (Wali wa Hakim), not a prophet",
          "He was one of the four archangels",
          "He was a Roman emperor",
          "He was a fictional character in pre-Islamic poetry"
        ],
        "correctIndex": 0,
        "explanation": "Classical consensus identifies Luqman as a wise, righteous sage (Hakim) honored in the Qur'an for his silence, reflection, and counsel."
      },
      {
        "id": "31-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Luqman (31:12)",
        "prompt": "Why does 'Whoever is grateful is grateful for his own soul' (31:12) reshape how we view worship?",
        "options": [
          "Allah does not need our praise; gratitude and worship heal, elevate, and enrich our own souls",
          "Gratitude is only useful if others notice it",
          "Allah depends on human praise to maintain creation",
          "Worship has no personal benefit in this life"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing Allah as Al-Ghaniyy (Free of all need) frees worship from transactional thinking—gratitude is Allah's gift to our own hearts."
      }
    ]
  },
  {
    "number": 32,
    "name": "As-Sajdah",
    "arabicName": "السجدة",
    "volume": "Volume 02",
    "theme": "Friday Dawn Reflection, Certainty of Revelation & Cosmic Order",
    "questions": [
      {
        "id": "32-q1",
        "label": "Hadith",
        "sourceRef": "Sahih al-Bukhari 891 & Muslim 880",
        "prompt": "When did the Prophet (peace be upon him) consistently recite Surah As-Sajdah in full during congregational prayer?",
        "options": [
          "In the first rak'ah of Friday Fajr (dawn) prayer",
          "Only during eclipse prayers",
          "In the last rak'ah of Eid al-Adha",
          "Once a year on the night of 'Arafah"
        ],
        "correctIndex": 0,
        "explanation": "Sahih al-Bukhari 891 and Sahih Muslim 880 record that the Prophet (peace be upon him) regularly recited Surah As-Sajdah in Friday Fajr to awaken the community to creation and resurrection."
      },
      {
        "id": "32-q2",
        "label": "Hadith",
        "sourceRef": "Jami' at-Tirmidhi 2892",
        "prompt": "Which two surahs did the Prophet (peace be upon him) never retire to sleep without reciting at night (Jami' at-Tirmidhi 2892)?",
        "options": [
          "Surah As-Sajdah (32) and Surah Al-Mulk (67)",
          "Surah Al-Anfal (8) and Surah At-Tawbah (9)",
          "Surah Yusuf (12) and Surah Ibrahim (14)",
          "Surah Al-Hajj (22) and Surah An-Nur (24)"
        ],
        "correctIndex": 0,
        "explanation": "Jami' at-Tirmidhi 2892 narrates that the Prophet (peace be upon him) would not sleep until he recited As-Sajdah and Al-Mulk."
      },
      {
        "id": "32-q3",
        "label": "Quran",
        "sourceRef": "As-Sajdah (32:2–3)",
        "prompt": "How do verses 32:2–3 answer the skeptics' claim that the Prophet fabricated the Qur'an?",
        "options": [
          "The Book descends without doubt from the Lord of the worlds—it is the truth sent to warn a people to whom no warner had come before",
          "It was copied from earlier Roman legal codes",
          "It was composed gradually by Meccan poets",
          "It contains only local historical traditions"
        ],
        "correctIndex": 0,
        "explanation": "Verses 32:2–3 affirm 'Tanzil al-Kitab la rayba feeh' and rebut the accusation of fabrication (Iftirah)."
      },
      {
        "id": "32-q4",
        "label": "Tafsir",
        "sourceRef": "As-Sajdah (32:4) — Istiwa' Bila Kayf",
        "prompt": "How does classical Sunni creed understand Allah's ascension over the Throne (Istiwa' 'ala al-'Arsh) in Ayah 32:4?",
        "options": [
          "In a manner befitting His transcendent majesty, without likening Him to creation or asking 'how' (Bila Kayf)",
          "As requiring physical rest after six days of fatigue",
          "As metaphorical denial of Allah's sovereignty",
          "As sharing the Throne with created beings"
        ],
        "correctIndex": 0,
        "explanation": "Sunni theology affirms Istiwa' as revealed in Ayah 32:4 while strictly negating any bodily modality or resemblance to creatures."
      },
      {
        "id": "32-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — As-Sajdah (32:4)",
        "prompt": "What question does Ayah 32:4 ask at the end after reminding us we have no guardian or intercessor besides Allah?",
        "options": [
          "'Will you not then remember and reflect (Afala tatadhakkaroon)?'—calling the mind back from false dependencies",
          "'Will you not seek more earthly allies?'",
          "'Will you not delay repentance until old age?'",
          "'Will you not debate the angels?'"
        ],
        "correctIndex": 0,
        "explanation": "'Afala tatadhakkaroon' awakens the reader to let go of illusory protectors and turn wholeheartedly to the sole Sovereign."
      }
    ]
  },
  {
    "number": 33,
    "name": "Al-Ahzab",
    "arabicName": "الأحزاب",
    "volume": "Volume 03",
    "theme": "Single-Hearted Devotion, Lineage Equity & The Confederates",
    "questions": [
      {
        "id": "33-q1",
        "label": "Quran",
        "sourceRef": "Al-Ahzab (33:4)",
        "prompt": "What does Ayah 33:4 teach by stating 'Allah has not made for a man two hearts in his interior'?",
        "options": [
          "True devotion requires an undivided heart—and legal fictions like Zihar or artificial adoption cannot alter biological reality",
          "Human beings have no emotional capacity for family love",
          "Two believers cannot share the same opinion",
          "Biological ties have no place in Islamic law"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 33:4 rejects internal hypocrisy and pre-Islamic fictions, affirming that Allah speaks objective truth and calls for undivided allegiance."
      },
      {
        "id": "33-q2",
        "label": "Quran",
        "sourceRef": "Al-Ahzab (33:5)",
        "prompt": "How does Ayah 33:5 reform adoption practices to protect lineage and equity?",
        "options": [
          "Call adopted children by the names of their biological fathers (Ud'oohum li-aba'ihim); that is more just in Allah's sight",
          "Erase all memory of a child's biological family",
          "Forbid caring for orphans inside one's home",
          "Assign adopted children identical inheritance shares as biological sons"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 33:5 preserves true genealogy and inheritance equity—exemplified by restoring Zayd ibn Harithah's paternal name—while encouraging loving care."
      },
      {
        "id": "33-q3",
        "label": "Quran",
        "sourceRef": "Al-Ahzab (33:6)",
        "prompt": "What unique spiritual relationship does Ayah 33:6 establish between the Prophet (peace be upon him) and the believers?",
        "options": [
          "The Prophet is closer to the believers than their own selves, and his wives are their mothers (Ummahat al-Mu'mineen)",
          "The Prophet's authority applies only in Madinah",
          "Believers should prioritize tribal customs over Prophetic commands",
          "The Prophet's wives hold political office over provinces"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 33:6 establishes the Prophet's supreme moral claim over our own inclinations and honors his wives as Mothers of the Believers."
      },
      {
        "id": "33-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Ahzab (33:9) — Battle of the Trench",
        "prompt": "When the 10,000-strong Confederate coalition marched on Madinah, what defensive strategy proposed by Salman al-Farsi halted their cavalry?",
        "options": [
          "Excavating a deep trench across Madinah's exposed northern front",
          "Building a stone wall around Mount Uhud",
          "Flooding the palm groves with seawater",
          "Sending envoys to surrender the city"
        ],
        "correctIndex": 0,
        "explanation": "Salman al-Farsi's trench strategy stopped the confederate cavalry in freezing winter until Allah sent winds and unseen hosts to scatter the coalition."
      },
      {
        "id": "33-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Ahzab (33:4)",
        "prompt": "What does 'a single heart in the chest' remind a believer navigating modern distractions?",
        "options": [
          "A heart cannot sincerely serve Allah while simultaneously bowing to vanity and worldly idols; clarity begins with undivided loyalty",
          "Work and worship can never coexist",
          "Emotions should be suppressed completely",
          "Social customs always override revelation"
        ],
        "correctIndex": 0,
        "explanation": "Undivided spiritual allegiance brings inner coherence—aligning our daily loyalties under the single truth of Allah."
      }
    ]
  },
  {
    "number": 34,
    "name": "Saba'",
    "arabicName": "سبأ",
    "volume": "Volume 03",
    "theme": "Omniscience to an Atom's Weight & Certainty of the Hour",
    "questions": [
      {
        "id": "34-q1",
        "label": "Quran",
        "sourceRef": "Saba' (34:1–2)",
        "prompt": "Which four directional movements does Ayah 34:2 state Allah knows completely?",
        "options": [
          "What enters the earth, what emerges from it, what descends from the sky, and what ascends into it",
          "Only the movements of ocean ships and desert caravans",
          "Only spoken prayers inside mosques",
          "Only past historical battles"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 34:2 encompasses the entire vertical axis of creation—from buried seeds and aquifers to descending revelation and ascending deeds."
      },
      {
        "id": "34-q2",
        "label": "Quran",
        "sourceRef": "Saba' (34:3)",
        "prompt": "How does Allah respond in Ayah 34:3 to the disbelievers who claimed 'The Hour will never come to us'?",
        "options": [
          "'Yes, by my Lord, it will surely come to you—by the Knower of the Unseen, from whom not even an atom's weight escapes'",
          "'Wait until the stars disappear first'",
          "'Only prophets will experience the Hour'",
          "'The Hour applies only to ancient nations'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 34:3 delivers a solemn oath that the Hour is inevitable and grounds it in Allah's knowledge of every atom (Mithqalu dharrah) in a clear register."
      },
      {
        "id": "34-q3",
        "label": "Tafsir",
        "sourceRef": "Saba' (34:7) — The Riddle of Disintegration",
        "prompt": "Why did the Quraysh elite mock the Prophet in Ayah 34:7 regarding resurrection?",
        "options": [
          "They claimed that once bodies disintegrate into scattered dust, reassembling them into new life is impossible",
          "They believed the soul never leaves the body",
          "They thought resurrection already happened",
          "They disputed the Prophet's tribal lineage"
        ],
        "correctIndex": 0,
        "explanation": "Materialist skeptics scoffed at 'Idha muzziqtum kulla mumazzaq,' forgetting that the One who tracks every atom in heaven and earth easily restores what He originated."
      },
      {
        "id": "34-q4",
        "label": "Quran",
        "sourceRef": "Saba' (34:1)",
        "prompt": "In Ayah 34:1, why does Surah Saba' open with praise (Al-Hamd) belonging to Allah in both worlds?",
        "options": [
          "Because to Him belongs everything in the heavens and earth, and to Him belongs all praise in the Hereafter as the Wise, All-Aware",
          "Because praise is only valid during pilgrimage",
          "Because earthly blessings end at death",
          "Because angels alone offer praise"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 34:1 unites Allah's praise in primordial creation with His eternal praise in the Akhirah."
      },
      {
        "id": "34-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Saba' (34:3)",
        "prompt": "What comfort and accountability does 'Not an atom's weight escapes Him' (34:3) bring to daily life?",
        "options": [
          "No quiet act of sincerity is ever lost, and no hidden injustice goes unrecorded",
          "Small good deeds are too minor to matter",
          "Only public actions are noticed by Allah",
          "Human memory is the sole record of deeds"
        ],
        "correctIndex": 0,
        "explanation": "Knowing that Allah's knowledge encompasses every atom's weight makes every quiet kindness meaningful and every secret choice accountable."
      }
    ]
  },
  {
    "number": 35,
    "name": "Fatir",
    "arabicName": "فاطر",
    "volume": "Volume 03",
    "theme": "The Originator, Doors of Mercy & Guarding Against Deception",
    "questions": [
      {
        "id": "35-q1",
        "label": "Tafsir",
        "sourceRef": "Fatir (35:1) — Meaning of Fatir",
        "prompt": "What does the Divine Name 'Fatir' of the heavens and earth in Ayah 35:1 signify?",
        "options": [
          "The Originator who cleaves existence into being out of absolute non-existence without any prior model",
          "A builder who reshapes pre-existing eternal matter",
          "A ruler who governs only one continent",
          "An observer who leaves creation to chance"
        ],
        "correctIndex": 0,
        "explanation": "Fatir denotes original creation ex nihilo—bringing the entire cosmos into existence without any preceding blueprint."
      },
      {
        "id": "35-q2",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — Fatir (35:1)",
        "prompt": "In connection with angels having wings in twos, threes, and fours (35:1), how many wings did the Prophet (peace be upon him) see Angel Jibreel possessing?",
        "options": [
          "Six hundred wings spanning from east to west",
          "Exactly two wings",
          "Twelve wings",
          "Seventy wings"
        ],
        "correctIndex": 0,
        "explanation": "Authenticated narration records that the Prophet (peace be upon him) beheld Jibreel in his true form with 600 wings filling the horizon."
      },
      {
        "id": "35-q3",
        "label": "Quran",
        "sourceRef": "Fatir (35:2)",
        "prompt": "What absolute truth about Allah's mercy does Ayah 35:2 declare?",
        "options": [
          "Whatever mercy Allah opens for people, none can withhold it; and whatever He withholds, none can release after Him",
          "Mercy is controlled by earthly kings and merchants",
          "Human flattery can force open doors Allah closed",
          "Mercy is distributed by luck"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 35:2 liberates the heart from fearing people: no earthly power can block what Allah opens or open what He withholds."
      },
      {
        "id": "35-q4",
        "label": "Quran",
        "sourceRef": "Fatir (35:5)",
        "prompt": "Against which two illusions does Ayah 35:5 explicitly warn humanity?",
        "options": [
          "Do not let the worldly life deceive you, and do not let the Chief Deceiver (Al-Gharoor / Satan) deceive you about Allah",
          "Do not travel by sea and do not trade in markets",
          "Do not study history and do not ask questions",
          "Do not rest at night and do not eat fruits"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 35:5 warns against both worldly glitter and Satan's whisper that Allah's mercy excuses persisting in sin without repentance."
      },
      {
        "id": "35-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Fatir (35:3)",
        "prompt": "Why does Ayah 35:3 ask 'Is there any creator other than Allah who provides for you from the sky and earth?'",
        "options": [
          "To awaken gratitude and direct exclusive worship to the sole Sustainer who keeps us alive",
          "To suggest that rain comes from human effort",
          "To discourage farming and commerce",
          "To claim earthly provision has no spiritual lesson"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing that every breath and morsel comes from Allah alone naturally turns the heart toward Tawheed and gratitude."
      }
    ]
  },
  {
    "number": 36,
    "name": "Ya-Sin",
    "arabicName": "يس",
    "volume": "Volume 03",
    "theme": "The Wise Qur'an, Spiritual Blindness & Recorded Footsteps",
    "questions": [
      {
        "id": "36-q1",
        "label": "Quran",
        "sourceRef": "Ya-Sin (36:2–4)",
        "prompt": "What does Allah swear by in Ayah 36:2, and what does that oath confirm?",
        "options": [
          "By the Wise Qur'an (Wal-Qur'an al-Hakeem), confirming that Muhammad (peace be upon him) is indeed among the messengers on a straight path",
          "By the mountains of Makkah, confirming tribal leadership",
          "By the ocean tides, confirming trade routes",
          "By ancient kings, confirming royal lineage"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 36:2–4 swears by the Wise Qur'an to affirm the Prophetic mission on Sirat al-Mustaqeem."
      },
      {
        "id": "36-q2",
        "label": "Tafsir",
        "sourceRef": "Ya-Sin (36:8–9) — Shackles & Barriers",
        "prompt": "What do the 'iron collars up to the chins' (36:8) and 'barriers before and behind' (36:9) symbolize?",
        "options": [
          "Arrogant obstinacy that refuses to bow in humility and cognitive blindness to both present signs and past lessons",
          "Physical chains worn by travelers",
          "Defensive walls built around Madinah",
          "Natural mountain passes in Arabia"
        ],
        "correctIndex": 0,
        "explanation": "Aghlalan and Saddan depict self-inflicted spiritual rigidity—heads forced upward in pride, unable to see truth ahead or learn from history behind."
      },
      {
        "id": "36-q3",
        "label": "Quran",
        "sourceRef": "Ya-Sin (36:11)",
        "prompt": "Whom does Ayah 36:11 say the Prophetic warning truly benefits?",
        "options": [
          "Only the one who follows the Reminder (Dhikr) and fears the Most Merciful in the unseen",
          "Only those who demand physical miracles first",
          "Only the wealthiest elders of Makkah",
          "Everyone equally regardless of heart posture"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 36:11 shows that revelation awakens receptive hearts—those who follow the Dhikr and revere Allah even when unseen."
      },
      {
        "id": "36-q4",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — Banu Salimah (36:12)",
        "prompt": "When Banu Salimah wanted to move closer to the Prophet's Mosque, what did Ayah 36:12 ('We record what they sent ahead and their footsteps') affirm?",
        "options": [
          "Every step walked toward the mosque and every lasting legacy left behind is recorded by Allah",
          "Only prayers prayed inside the mosque count",
          "Long walks to prayer carry no extra reward",
          "Footsteps are erased once prayer ends"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet (peace be upon him) encouraged Banu Salimah to keep their homes, as Allah records every footstep (Atharahum) walked for good."
      },
      {
        "id": "36-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ya-Sin (36:12)",
        "prompt": "What responsibility does 'We record what they put forward and their footprints (Atharahum)' place on us?",
        "options": [
          "To be mindful of the lasting impact—good or bad—that our habits, words, and examples leave behind for others",
          "To erase all traces of our work",
          "To focus only on intentions and ignore actions",
          "To avoid teaching others"
        ],
        "correctIndex": 0,
        "explanation": "Our 'footprints'—the examples, charity, or harm we leave behind—continue echoing in our record even after we depart."
      }
    ]
  },
  {
    "number": 37,
    "name": "As-Saffat",
    "arabicName": "الصافات",
    "volume": "Volume 03",
    "theme": "Angelic Ranks, Pure Monotheism & The Day of Sorting",
    "questions": [
      {
        "id": "37-q1",
        "label": "Quran",
        "sourceRef": "As-Saffat (37:1–4)",
        "prompt": "After swearing by the angels ranged in ranks, driving clouds, and reciting the Reminder, what core truth does Ayah 37:4 affirm?",
        "options": [
          "'Indeed, your God is One (Inna Ilahakum la-Wahid)'—Lord of the heavens, earth, and all between",
          "'Each star has its own guardian deity'",
          "'Angels share in divine sovereignty'",
          "'The heavens are eternal without a Creator'"
        ],
        "correctIndex": 0,
        "explanation": "The majestic opening oaths of As-Saffat culminate in the uncompromising declaration of Tawheed: 'Inna Ilahakum la-Wahid.'"
      },
      {
        "id": "37-q2",
        "label": "Quran",
        "sourceRef": "As-Saffat (37:8–10)",
        "prompt": "How are the heavens guarded against eavesdropping devils in verses 37:8–10?",
        "options": [
          "They cannot listen to the exalted assembly; any devil attempting to snatch a word is pursued by a piercing flame (Shihab Thaqib)",
          "Devils are invited to attend heavenly councils",
          "The sky is left unguarded at night",
          "Only human astronomers guard the horizon"
        ],
        "correctIndex": 0,
        "explanation": "Verses 37:8–10 show that revelation is completely protected from demonic tampering—every eavesdropper is struck back by a blazing meteoric flame."
      },
      {
        "id": "37-q3",
        "label": "Quran",
        "sourceRef": "As-Saffat (37:19–21)",
        "prompt": "How effortlessly will the Resurrection occur according to Ayah 37:19?",
        "options": [
          "With a single rebuking blast (Zajratun Wahidah), and behold—humanity stands looking on in total clarity",
          "Over thousands of gradual centuries",
          "Only for those buried in stone tombs",
          "Without anyone realizing what happened"
        ],
        "correctIndex": 0,
        "explanation": "Despite skeptics mocking decayed bones, Ayah 37:19 shows a single command (Zajrah) instantly summons all creation to the Day of Sorting (Yawm al-Fasl)."
      },
      {
        "id": "37-q4",
        "label": "Tafsir",
        "sourceRef": "As-Saffat (37:24) — Waqifoohum",
        "prompt": "What happens when the command 'Halt them! Indeed, they are to be questioned' (37:24) is issued to the wrongdoers?",
        "options": [
          "They are stopped before the Fire for inquest, where followers and arrogant leaders turn on each other in mutual blame",
          "They are allowed to pass without questioning",
          "Their leaders step forward to bear all their followers' sins",
          "They are given a second earthly life"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 37:24–30 reveals how false earthly alliances shatter on Judgment Day into bitter mutual recrimination."
      },
      {
        "id": "37-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — As-Saffat (37:24–30)",
        "prompt": "What warning does the mutual blaming of followers and leaders on Judgment Day offer us today?",
        "options": [
          "Never surrender your moral conscience to crowd pressure or charismatic leaders—each soul answers individually",
          "Following a majority guarantees safety",
          "Leaders alone are accountable for a society's choices",
          "Loyalty to peers outranks truth"
        ],
        "correctIndex": 0,
        "explanation": "On the Day of Sorting, no leader can shield a follower who chose to follow misguidance."
      }
    ]
  },
  {
    "number": 38,
    "name": "Sad",
    "arabicName": "ص",
    "volume": "Volume 03",
    "theme": "Arrogance of Elites, Treasuries of Mercy & Prophetic Repentance",
    "questions": [
      {
        "id": "38-q1",
        "label": "Quran",
        "sourceRef": "Sad (38:1–2)",
        "prompt": "After swearing by the Qur'an full of reminder, what two traits does Ayah 38:2 say trap the disbelievers?",
        "options": [
          "Stubborn pride ('Izzah) and schismatic defiance/opposition (Shiqaq)",
          "Lack of access to clear Arabic",
          "Excessive humility and shyness",
          "Poverty and isolation"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 38:2 diagnoses rejection not as an intellectual lack, but as arrogant pride ('Izzah) and willful opposition (Shiqaq)."
      },
      {
        "id": "38-q2",
        "label": "Tafsir",
        "sourceRef": "Sad (38:5) — Abu Talib's Gathering",
        "prompt": "What shocked protest did the Quraysh chiefs make in Ayah 38:5 when called to worship Allah alone?",
        "options": [
          "'Has he made all the gods into One God? Indeed, this is a curious thing!'",
          "'We already worship only one God'",
          "'Bring us a book written in Persian'",
          "'Let us share leadership equally'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 38:5 captures the Meccan elite's outrage at pure Tawheed—refusing to give up their pantheon of tribal idols."
      },
      {
        "id": "38-q3",
        "label": "Quran",
        "sourceRef": "Sad (38:8–9)",
        "prompt": "When the elites asked in envy 'Was the Reminder sent down to him out of all of us?', how did Ayah 38:9 reply?",
        "options": [
          "'Or do they possess the treasuries of the mercy of your Lord, the Exalted in Might, the Bestower (Al-Wahhab)?'",
          "'Yes, revelation belongs to the wealthiest tribe'",
          "'Prophethood is decided by public vote'",
          "'Revelation will soon be given to them instead'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 38:9 rebukes their envy: Allah Al-Wahhab bestows prophethood and mercy by His sovereign wisdom, not human status."
      },
      {
        "id": "38-q4",
        "label": "Tafsir",
        "sourceRef": "Sad (38:17) — Dawud's Qualities",
        "prompt": "Which two qualities of Prophet Dawud does Ayah 38:17 highlight as a model for patience?",
        "options": [
          "Possessor of strength (Al-Ayd) and constant repentance/turning back to Allah (Awwab)",
          "Withdrawal from governance and silence",
          "Relying on armies without prayer",
          "Seeking vengeance against critics"
        ],
        "correctIndex": 0,
        "explanation": "Allah consoles the Prophet (peace be upon him) by pointing to Dawud—a powerful king whose defining strength was being Awwab (ever-turning to Allah)."
      },
      {
        "id": "38-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Sad (38:3)",
        "prompt": "What lesson does Ayah 38:3 ('How many generations We destroyed before them; they cried out when there was no longer time for escape') teach?",
        "options": [
          "Repentance must happen while the door of life is open—waiting until judgment strikes leaves no time to escape (Lata hina manas)",
          "Past civilizations vanished without warning",
          "Crying out in regret always reverses earthly ruin",
          "History has no relevance to modern life"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 38:3 urges immediate humility before the window of repentance closes."
      }
    ]
  },
  {
    "number": 39,
    "name": "Az-Zumar",
    "arabicName": "الزمر",
    "volume": "Volume 03",
    "theme": "Sincere Devotion (Ikhlas), Cosmic Signs & Knowledge vs. Ignorance",
    "questions": [
      {
        "id": "39-q1",
        "label": "Quran",
        "sourceRef": "Az-Zumar (39:2–3)",
        "prompt": "How does Ayah 39:3 refute those who worship saints or idols claiming 'We only worship them to bring us closer to Allah'?",
        "options": [
          "Pure, sincere religion belongs exclusively to Allah—Allah does not guide one who is a liar and ungrateful disbeliever",
          "Intermediary idols are helpful for beginners",
          "Allah accepts shared worship as long as He is named first",
          "Worship through statues is a harmless cultural custom"
        ],
        "correctIndex": 0,
        "explanation": "Az-Zumar (39:2–3) demands pure Ikhlas: worshipping Allah directly without fabricated intermediaries."
      },
      {
        "id": "39-q2",
        "label": "Tafsir",
        "sourceRef": "Az-Zumar (39:5–6) — Yukawwiru & Three Darknesses",
        "prompt": "What two natural realities in verses 39:5–6 demonstrate Allah's intricate design?",
        "options": [
          "Wrapping night over day and day over night (Yukawwiru), and developing the human embryo within three layers of darkness",
          "Static flat skies and instant adult creation",
          "Random winds and unguided stars",
          "Equal daylight across every season"
        ],
        "correctIndex": 0,
        "explanation": "Verses 39:5–6 highlight spherical day/night alternation (Yukawwiru) and fetal morphogenesis inside the abdomen, uterine wall, and amniotic membrane."
      },
      {
        "id": "39-q3",
        "label": "Quran",
        "sourceRef": "Az-Zumar (39:7)",
        "prompt": "What does Ayah 39:7 affirm about Allah's reaction to human disbelief versus gratitude?",
        "options": [
          "Allah is Self-Sufficient and has no need of you; He does not approve ingratitude, but if you are grateful, He is pleased with it for you",
          "Disbelief weakens Allah's dominion",
          "Allah is indifferent to whether people are grateful",
          "One soul can carry another's guilt"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 39:7 also affirms 'Wa la taziru waziratun wizra ukhra'—no soul bears another's burden, and gratitude benefits the servant."
      },
      {
        "id": "39-q4",
        "label": "Quran",
        "sourceRef": "Az-Zumar (39:9)",
        "prompt": "What rhetorical question does Ayah 39:9 ask to honor the devout who pray in the night and possess sacred knowledge?",
        "options": [
          "'Are those who know equal to those who do not know?'—only people of understanding take heed",
          "'Are the wealthy equal to the poor in worldly rank?'",
          "'Are travelers equal to residents?'",
          "'Are poets equal to merchants?'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 39:9 contrasts the heedless with the devout believer who stands in night prayer fearing the Hereafter and hoping in Allah's mercy."
      },
      {
        "id": "39-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Az-Zumar (39:8–9)",
        "prompt": "How does the devout night-worshipper (39:9) differ from the fair-weather caller (39:8)?",
        "options": [
          "The fair-weather caller remembers Allah only in crisis and forgets Him in ease; the devout believer seeks Allah steadily in quiet devotion",
          "The devout believer never faces hardship",
          "Prayer at night replaces daytime obligations",
          "Hope in mercy removes the need for awe"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 39:9 balances fear of the Akhirah with hope in Allah's mercy—producing steady sincerity rather than crisis-only devotion."
      }
    ]
  },
  {
    "number": 40,
    "name": "Ghafir",
    "arabicName": "غافر",
    "volume": "Volume 03",
    "theme": "The Forgiver of Sin, Angels of the Throne & Mercy and Justice",
    "questions": [
      {
        "id": "40-q1",
        "label": "Quran",
        "sourceRef": "Ghafir (40:3)",
        "prompt": "Which divine attributes open Surah Ghafir in Ayah 40:3?",
        "options": [
          "Forgiver of sin (Ghafir adh-dhanb), Accepter of repentance (Qabil at-tawb), Severe in punishment, and Possessor of bounty (Dhit-Tawl)",
          "Creator of rain and winds only",
          "Lord of a single tribe",
          "Judge who never accepts repentance"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 40:3 introduces Allah's majestic balance: eager to forgive and accept repentance, yet severe in retribution for persistent arrogance."
      },
      {
        "id": "40-q2",
        "label": "Quran",
        "sourceRef": "Ghafir (40:7–8)",
        "prompt": "What do the angels who bear the Throne (Hamalat al-'Arsh) and those around it pray for on behalf of the believers?",
        "options": [
          "That Allah forgive those who repent and follow His path, protect them from Hellfire, and admit them and their righteous families to Gardens of Eden",
          "That believers receive unlimited worldly gold",
          "That angels be excused from glorifying Allah",
          "That only solitary ascetics enter Paradise"
        ],
        "correctIndex": 0,
        "explanation": "Verses 40:7–9 reveal the awe-inspiring mercy of the Throne-bearing angels supplicating for repentant believers and their righteous parents, spouses, and offspring."
      },
      {
        "id": "40-q3",
        "label": "Tafsir",
        "sourceRef": "Ghafir (40:11) — Two Deaths & Two Lives",
        "prompt": "What do the condemned confess in Ayah 40:11 when they say 'Our Lord, You made us lifeless twice and gave us life twice'?",
        "options": [
          "First lifelessness before creation and first life in this world; second death at the end of earthly life and second life at Resurrection",
          "Reincarnation across multiple animal bodies",
          "Two separate lifetimes on earth",
          "Sleeping and waking each day"
        ],
        "correctIndex": 0,
        "explanation": "Classical tafsir explains the two deaths as pre-birth non-existence and physical death, and the two lives as earthly existence and Resurrection."
      },
      {
        "id": "40-q4",
        "label": "Quran",
        "sourceRef": "Ghafir (40:4)",
        "prompt": "Who disputes the signs of Allah according to Ayah 40:4, and what warning follows?",
        "options": [
          "None dispute Allah's signs except those who disbelieve—so do not be deceived by their temporary prosperity in the land",
          "Even sincere believers must constantly dispute revelation",
          "Worldly wealth proves a person's arguments are right",
          "Disputing signs is harmless entertainment"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 40:4 warns believers never to be intimidated or misled by the outward glitter and mobility of rejectors."
      },
      {
        "id": "40-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ghafir (40:7–9)",
        "prompt": "What does knowing the highest angels pray for repentant believers (40:7–9) inspire in our own hearts?",
        "options": [
          "Deep hope in Allah's mercy and motivation to repent sincerely, knowing heaven itself cheers for those who turn back to God",
          "Complacency to delay repentance indefinitely",
          "Belief that angels replace personal prayer",
          "Despair over past mistakes"
        ],
        "correctIndex": 0,
        "explanation": "The Throne-bearers' du'a ('You encompass all things in mercy and knowledge') reminds us how vast Allah's welcome is for anyone who repents."
      }
    ]
  },
  {
    "number": 41,
    "name": "Fussilat",
    "arabicName": "فصلت",
    "volume": "Volume 03",
    "theme": "Detailed Arabic Revelation, Moral Accountability & Warning of 'Ad and Thamud",
    "questions": [
      {
        "id": "41-q1",
        "label": "Quran",
        "sourceRef": "Fussilat (41:2–4)",
        "prompt": "How does Surah Fussilat describe the Qur'an's origin and dual purpose in verses 41:2–4?",
        "options": [
          "A revelation from the Most Merciful, whose verses are detailed in clear Arabic, bringing glad tidings and solemn warning",
          "A collection of obscure riddles for philosophers only",
          "A book of warning without any good news",
          "A local chronicle meant for one generation"
        ],
        "correctIndex": 0,
        "explanation": "Verses 41:2–4 present the Qur'an as lucid, detailed (Fussilat) revelation from Ar-Rahman Ar-Raheem—both Basheeran (glad tidings) and Nadheera (warning)."
      },
      {
        "id": "41-q2",
        "label": "Quran",
        "sourceRef": "Fussilat (41:5)",
        "prompt": "What excuse did the rejectors give in Ayah 41:5 for turning away from the Qur'an?",
        "options": [
          "'Our hearts are within coverings from what you call us to, in our ears is deafness, and between us and you is a partition'",
          "'The Arabic is too simple for us'",
          "'We have already memorized the entire Book'",
          "'Our ancestors forbade listening to poetry'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 41:5 records their boastful self-closure—preferring spiritual deafness over honest reflection."
      },
      {
        "id": "41-q3",
        "label": "Quran",
        "sourceRef": "Fussilat (41:6–7)",
        "prompt": "After affirming 'I am only a human like you, inspired that your God is One,' what specific failure does Ayah 41:7 link to woe?",
        "options": [
          "Withholding Zakat and disbelieving in the Hereafter",
          "Traveling without a guide",
          "Praying silently at home",
          "Fasting on Mondays"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 41:7 links rejection of Tawheed and the Akhirah directly to social selfishness—refusing Zakat to the needy."
      },
      {
        "id": "41-q4",
        "label": "Tafsir",
        "sourceRef": "Fussilat (41:8 & 41:13)",
        "prompt": "What contrast do verses 41:8 and 41:13 draw between the faithful and the stubbornly defiant?",
        "options": [
          "Believers who do good receive an uninterrupted reward (Ajrun ghayru mamnoon), while defiant nations risk a thunderbolt like 'Ad and Thamud",
          "Both groups receive identical outcomes",
          "Reward for believers ends after a few years",
          "Only 'Ad faced accountability"
        ],
        "correctIndex": 0,
        "explanation": "While faithful action earns endless, unceasing reward, persistent arrogance invites historical ruin like 'Ad and Thamud."
      },
      {
        "id": "41-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Fussilat (41:6)",
        "prompt": "What does 'So take a straight course to Him and seek His forgiveness' (41:6) teach about the spiritual path?",
        "options": [
          "Consistent uprightness (Istiqamah) paired with constant Istighfar keeps the believer humble and moving forward",
          "Perfection without ever needing forgiveness is required",
          "Istighfar is only for non-believers",
          "Once upright, one no longer needs repentance"
        ],
        "correctIndex": 0,
        "explanation": "Pairing straightness (Istaqimoo) with seeking forgiveness (Istaghfirooh) acknowledges human imperfection while keeping our compass aimed at Allah."
      }
    ]
  },
  {
    "number": 42,
    "name": "Ash-Shura",
    "arabicName": "الشورى",
    "volume": "Volume 03",
    "theme": "Unbroken Prophetic Inspiration, Reverent Heavens & True Guardianship",
    "questions": [
      {
        "id": "42-q1",
        "label": "Quran",
        "sourceRef": "Ash-Shura (42:3)",
        "prompt": "What continuity of revelation does Ayah 42:3 affirm?",
        "options": [
          "Allah reveals to Muhammad (peace be upon him) just as He revealed to the prophets before him—the Almighty, the All-Wise",
          "Each prophet taught a completely contradictory creed",
          "Revelation began only in the 7th century",
          "Earlier prophets received no divine inspiration"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 42:3 ('Kadhalika yoohee ilayka wa ilal-ladheena min qablik') confirms that one divine Source inspired the unbroken chain of prophets."
      },
      {
        "id": "42-q2",
        "label": "Quran",
        "sourceRef": "Ash-Shura (42:5)",
        "prompt": "How do the heavens and angels respond to Allah's majesty in Ayah 42:5?",
        "options": [
          "The heavens nearly split apart from above out of awe, while the angels glorify their Lord and ask forgiveness for those on earth",
          "The heavens remain silent and indifferent",
          "Angels ask forgiveness only for themselves",
          "The skies are unaffected by divine majesty"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 42:5 pairs cosmic awe (heavens nearly splitting) with angelic compassion (seeking forgiveness for earthly dwellers)."
      },
      {
        "id": "42-q3",
        "label": "Quran",
        "sourceRef": "Ash-Shura (42:7)",
        "prompt": "What is the Day of Gathering (Yawm al-Jam') announced in Ayah 42:7?",
        "options": [
          "The Day beyond all doubt when humanity is gathered and divided into two final destinies: a group in Paradise and a group in the Blaze",
          "An annual market festival in Makkah",
          "A council of tribal chiefs",
          "A temporary gathering before returning to earth"
        ],
        "correctIndex": 0,
        "explanation": "Revealed in clear Arabic to warn Umm al-Qura (Makkah) and all around it, Ayah 42:7 reminds humanity of the inevitable Day of Assembly."
      },
      {
        "id": "42-q4",
        "label": "Tafsir",
        "sourceRef": "Ash-Shura (42:8–9) — Al-Waliyy",
        "prompt": "Why did Allah not compel all people into a single community by force (42:8), and who alone is the true Protector (Al-Waliyy, 42:9)?",
        "options": [
          "Faith is a voluntary gift of mercy; Allah alone is the true Guardian (Al-Waliyy) who revives the dead and has power over all things",
          "Humanity has no free will at all",
          "Idols can protect their worshippers on Judgment Day",
          "Guidance depends solely on ancestry"
        ],
        "correctIndex": 0,
        "explanation": "Verses 42:8–9 reject coerced belief and false protectors, pointing exclusively to Allah as Al-Waliyy."
      },
      {
        "id": "42-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ash-Shura (42:5)",
        "prompt": "What should the angels' prayer of forgiveness for earth's inhabitants (42:5) inspire in us?",
        "options": [
          "Humility and compassion—if noble angels pray for those on earth, believers should also seek mercy for others",
          "Assuming we do not need to pray for ourselves",
          "Believing angels force people to repent",
          "Ignoring the faults of our own hearts"
        ],
        "correctIndex": 0,
        "explanation": "Knowing the angels intercede for earthly forgiveness nurtures both hope in Allah's mercy and generosity of spirit toward fellow believers."
      }
    ]
  },
  {
    "number": 43,
    "name": "Az-Zukhruf",
    "arabicName": "الزخرف",
    "volume": "Volume 03",
    "theme": "The Preserved Mother Book, Gratitude on Journeys & Blind Imitation",
    "questions": [
      {
        "id": "43-q1",
        "label": "Quran",
        "sourceRef": "Az-Zukhruf (43:4)",
        "prompt": "Where does Ayah 43:4 say the Qur'an's archetype resides?",
        "options": [
          "In the Mother of the Book (Umm al-Kitab / Al-Lawh al-Mahfooz) with Allah, exalted and full of wisdom",
          "Only in oral poetry of Quraysh",
          "In a temple library in Rome",
          "On temporary clay tablets"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 43:4 honors the Qur'an's celestial source in Umm al-Kitab—exalted and brimming with decisive wisdom."
      },
      {
        "id": "43-q2",
        "label": "Quran",
        "sourceRef": "Az-Zukhruf (43:13–14)",
        "prompt": "What supplication does Ayah 43:13–14 teach whenever mounting an animal or vehicle for travel?",
        "options": [
          "'Glory to Him who subjected this for us, for we could not have controlled it ourselves; and indeed, to our Lord we will return'",
          "'May our journey bring maximum profit'",
          "'Praise to the craftsmen who built this ship'",
          "'We rely solely on our own navigation skill'"
        ],
        "correctIndex": 0,
        "explanation": "The riding du'a ('Subhanalladhi sakh-khara lana hadha...') turns every physical journey into an acknowledgment of Allah's favor and our ultimate return to Him."
      },
      {
        "id": "43-q3",
        "label": "Quran",
        "sourceRef": "Az-Zukhruf (43:17)",
        "prompt": "What hypocrisy among pre-Islamic pagans does Ayah 43:17 expose?",
        "options": [
          "They attributed daughters to Allah while their own faces darkened with grief and anger at the birth of a daughter",
          "They celebrated daughters while rejecting sons",
          "They refused to marry altogether",
          "They worshipped only male angels"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 43:17–19 exposes the absurdity and injustice of pagan claims about angels while despising female children."
      },
      {
        "id": "43-q4",
        "label": "Tafsir",
        "sourceRef": "Az-Zukhruf (43:22–24)",
        "prompt": "How did the prophetic warner challenge the excuse 'We found our forefathers upon a way' (43:22)?",
        "options": [
          "'Even if I bring you better guidance than what you found your forefathers upon?'",
          "'Ancestral customs are always superior to revelation'",
          "'You must copy your ancestors in every detail'",
          "'Only young people are allowed to change traditions'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 43:24 dismantles blind traditionalism: truth is measured by divine guidance, not by how long an error has been practiced."
      },
      {
        "id": "43-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Az-Zukhruf (43:13–14)",
        "prompt": "Why does the travel supplication end with 'And indeed, to our Lord we will return'?",
        "options": [
          "Every physical trip reminds us that life itself is a journey back to Allah—keeping us humble and mindful on the road",
          "Because travel is always dangerous and forbidden",
          "So travelers forget their earthly destination",
          "Only long sea voyages require remembrance"
        ],
        "correctIndex": 0,
        "explanation": "Pairing gratitude for transport with remembrance of our final return transforms daily commutes into moments of reflection."
      }
    ]
  },
  {
    "number": 44,
    "name": "Ad-Dukhan",
    "arabicName": "الدخان",
    "volume": "Volume 03",
    "theme": "The Blessed Night, Warning of Smoke & Relapse After Relief",
    "questions": [
      {
        "id": "44-q1",
        "label": "Quran",
        "sourceRef": "Ad-Dukhan (44:3–4)",
        "prompt": "When was the Qur'an sent down according to Ayah 44:3–4, and what occurs on that night?",
        "options": [
          "On a blessed night (Laylat al-Qadr), during which every matter of wisdom is distinctly apportioned",
          "On the first morning of winter",
          "During a solar eclipse in Madinah",
          "Over a single afternoon after Badr"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 44:3–4 honors Laylatin Mubarakah (Laylat al-Qadr) as the blessed night of revelation and wise divine decree."
      },
      {
        "id": "44-q2",
        "label": "Quran",
        "sourceRef": "Ad-Dukhan (44:10–12)",
        "prompt": "How did the disbelievers react when the promised distress/smoke (Dukhan) enveloped them in Ayah 44:12?",
        "options": [
          "They pleaded: 'Our Lord, remove from us the torment; indeed, we are believers'",
          "They remained completely silent and indifferent",
          "They thanked Allah for the trial",
          "They left Makkah permanently"
        ],
        "correctIndex": 0,
        "explanation": "In acute distress (44:12), they promised to believe—yet Ayah 44:15 foretold that once relieved briefly, they would revert to arrogance."
      },
      {
        "id": "44-q3",
        "label": "Tafsir",
        "sourceRef": "Ad-Dukhan (44:16) — The Supreme Strike",
        "prompt": "What historical event do classical commentators identify as a key earthly fulfillment of 'the Day We strike with the greatest strike (Al-Batshah al-Kubra)' (44:16)?",
        "options": [
          "The decisive crushing of Qurayshi arrogance at the Battle of Badr",
          "The treaty of Hudaybiyyah",
          "The building of the Ka'bah by Ibrahim",
          "The migration to Abyssinia"
        ],
        "correctIndex": 0,
        "explanation": "Classical tafsir (including Ibn Mas'ud) links the earthly Batshah in Ad-Dukhan to the decisive defeat of Quraysh's leaders at Badr."
      },
      {
        "id": "44-q4",
        "label": "Quran",
        "sourceRef": "Ad-Dukhan (44:14)",
        "prompt": "What insult did the rejectors hurl at the trustworthy Messenger in Ayah 44:14 despite his clear proofs?",
        "options": [
          "'Taught [by others], a madman (Mu'allamun majnoon)!'",
          "'A wealthy king!'",
          "'A silent hermit!'",
          "'A Roman ambassador!'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 44:14 shows how prejudice dismisses clear truth by slandering the Messenger as tutored or insane."
      },
      {
        "id": "44-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ad-Dukhan (44:12–15)",
        "prompt": "What warning does the relapse after relief in 44:12–15 hold for our own spiritual life?",
        "options": [
          "True repentance must endure after a crisis passes—not vanish as soon as comfort returns",
          "Praying during hardship is pointless",
          "Allah never relieves earthly distress",
          "Promises made in crisis carry no weight"
        ],
        "correctIndex": 0,
        "explanation": "Temporary panic-faith fades when ease returns; genuine faith stays loyal to Allah in both ease and trial."
      }
    ]
  },
  {
    "number": 45,
    "name": "Al-Jathiyah",
    "arabicName": "الجاثية",
    "volume": "Volume 03",
    "theme": "Signs in Creation, Rain Reviving Earth & Rejecting Arrogant Denial",
    "questions": [
      {
        "id": "45-q1",
        "label": "Quran",
        "sourceRef": "Al-Jathiyah (45:3–5)",
        "prompt": "Which three domains of empirical signs does Surah Al-Jathiyah (45:3–5) summon humanity to contemplate?",
        "options": [
          "The heavens and earth, human creation and dispersed living creatures, and the alternation of night/day, rain reviving dead earth, and winds",
          "Only ancient palaces and tombs",
          "Only dreams and astrological charts",
          "Only tribal genealogies"
        ],
        "correctIndex": 0,
        "explanation": "Verses 45:3–5 progress from cosmic skies to human/animal biology to atmospheric rain and winds—calling people of faith, certainty, and reason."
      },
      {
        "id": "45-q2",
        "label": "Quran",
        "sourceRef": "Al-Jathiyah (45:5)",
        "prompt": "To whom are the signs of alternating night and day, rain reviving dead soil, and shifting winds addressed at the end of Ayah 45:5?",
        "options": [
          "A people who use reason (Li-qawmin ya'qiloon)",
          "A people who refuse to observe nature",
          "Only ancient astronomers",
          "Those who worship the winds"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 45:5 concludes with 'Li-qawmin ya'qiloon,' affirming that sound reason naturally reads nature's signs as pointing to Allah."
      },
      {
        "id": "45-q3",
        "label": "Quran",
        "sourceRef": "Al-Jathiyah (45:7–8)",
        "prompt": "What attitude of the 'sinful fabricator' (Affakin Atheem) is condemned in verses 45:7–8?",
        "options": [
          "Hearing Allah's verses recited clearly yet persisting in arrogance as if he never heard them",
          "Asking sincere questions to understand a verse",
          "Admitting mistakes and seeking forgiveness",
          "Listening quietly in the mosque"
        ],
        "correctIndex": 0,
        "explanation": "Verses 45:7–8 warn against haughty indifference—hearing clear truth daily yet brushing it off with pride."
      },
      {
        "id": "45-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Jathiyah (45:1–2)",
        "prompt": "What significance does Surah Al-Jathiyah hold within the seven 'Hawameem' chapters (Surahs 40–46)?",
        "options": [
          "It is part of the Ha-Meem series revealing the Book from Allah, the Exalted in Might, the All-Wise",
          "It is the only chapter revealed in Madinah without Ha-Meem",
          "It replaces the earlier Hawameem chapters",
          "It contains no cosmic signs"
        ],
        "correctIndex": 0,
        "explanation": "Surahs 40–46 form the cohesive Ha-Meem family, each opening with Ha-Meem and affirming the divine provenance of the Book."
      },
      {
        "id": "45-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Jathiyah (45:3–5)",
        "prompt": "How does contemplating biological design and rainfall (45:4–5) strengthen certainty (Yaqeen)?",
        "options": [
          "Seeing dead soil bloom after rain makes both Allah's care today and Resurrection tomorrow tangible and undeniable",
          "It proves nature operates without a Creator",
          "It replaces the need for revelation",
          "It applies only to farmers"
        ],
        "correctIndex": 0,
        "explanation": "Every rainstorm that awakens barren earth is a quiet, recurring reminder of Allah's power to revive both hearts and bodies."
      }
    ]
  },
  {
    "number": 46,
    "name": "Al-Ahqaf",
    "arabicName": "الأحقاف",
    "volume": "Volume 03",
    "theme": "Creation in Truth, Challenging False Gods & Prophetic Continuity",
    "questions": [
      {
        "id": "46-q1",
        "label": "Quran",
        "sourceRef": "Al-Ahqaf (46:3)",
        "prompt": "How does Ayah 46:3 define the creation of the heavens, earth, and everything between them?",
        "options": [
          "Created only in truth (Bil-Haqq) and for an appointed term (Ajalin Musamma)",
          "Created by accident without any end",
          "Created solely for human amusement",
          "Eternal without beginning or term"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 46:3 balances purposeful creation (Bil-Haqq) with finite duration (Ajalin Musamma), anchoring moral accountability."
      },
      {
        "id": "46-q2",
        "label": "Quran",
        "sourceRef": "Al-Ahqaf (46:4)",
        "prompt": "What three-part rational challenge does Ayah 46:4 pose to those who worship idols besides Allah?",
        "options": [
          "Show what portion of the earth they created, or what share they have in the heavens, or bring a prior scripture or trace of knowledge",
          "Count the sands of the desert, measure the ocean, or build a tower",
          "Prove their tribal lineage, wealth, or poetic skill",
          "Perform magic in the marketplace"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 46:4 demands evidence—either creative power on earth, partnership in the skies, or authentic scholarly/scriptural proof (Atharatin min 'Ilm)."
      },
      {
        "id": "46-q3",
        "label": "Quran",
        "sourceRef": "Al-Ahqaf (46:5)",
        "prompt": "Who does Ayah 46:5 describe as the most astray of all people?",
        "options": [
          "One who invokes besides Allah entities that will never answer him until the Day of Resurrection and are unaware of his supplication",
          "One who asks a sincere question about religion",
          "One who travels without a map",
          "One who forgets a worldly appointment"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 46:5 exposes the futility of praying to lifeless or powerless entities instead of the Living, All-Hearing Lord."
      },
      {
        "id": "46-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Ahqaf (46:9)",
        "prompt": "What does 'Say: I am not an unprecedented novelty among the messengers (Bid'an minar-rusul)' (46:9) affirm?",
        "options": [
          "Muhammad (peace be upon him) stands in the authentic, unbroken lineage of earlier prophets, following only what is revealed to him",
          "He is the very first prophet ever sent",
          "He knows every detail of the unseen on his own",
          "He invented a brand-new religion unrelated to Ibrahim or Musa"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 46:9 affirms Prophetic continuity and humility: he is neither an innovator nor a claimant of autonomous divine knowledge."
      },
      {
        "id": "46-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Ahqaf (46:4)",
        "prompt": "What does the Qur'anic demand for 'Atharatin min 'Ilm' (a trace of verified knowledge, 46:4) teach about belief?",
        "options": [
          "True faith welcomes evidence and verified knowledge, whereas falsehood rests on blind claims with zero proof",
          "Faith requires rejecting all evidence",
          "Speculation is equal to verified scripture",
          "Knowledge has no role in creed"
        ],
        "correctIndex": 0,
        "explanation": "Islam never asks for blind credulity—it challenges every rival claim to produce real evidence."
      }
    ]
  },
  {
    "number": 47,
    "name": "Muhammad",
    "arabicName": "محمد",
    "volume": "Volume 03",
    "theme": "Fruitless Falsehood, Rectifying the Believers & Moral Parables",
    "questions": [
      {
        "id": "47-q1",
        "label": "Quran",
        "sourceRef": "Muhammad (47:1 & 47:3)",
        "prompt": "Why does Ayah 47:1 state that Allah renders the deeds of those who disbelieve and obstruct His path fruitless (Adalla a'malahum)?",
        "options": [
          "Because they chose to follow falsehood (Al-Batil), whereas believers follow the Truth from their Lord (47:3)",
          "Because they performed too few rituals",
          "Because Allah ignores charity given in private",
          "Because only military deeds are rewarded"
        ],
        "correctIndex": 0,
        "explanation": "Verses 47:1–3 contrast building on falsehood—which collapses into emptiness—with building on revealed Truth."
      },
      {
        "id": "47-q2",
        "label": "Quran",
        "sourceRef": "Muhammad (47:2)",
        "prompt": "What two blessings does Ayah 47:2 promise those who believe, do righteous deeds, and trust what was revealed to Muhammad?",
        "options": [
          "Allah removes/expiates their misdeeds (Kaffara) and sets right their entire condition (Aslaha balahum)",
          "Exemption from all earthly trials and aging",
          "Automatic kingship over neighboring nations",
          "Knowledge of the exact date of the Hour"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 47:2 promises both spiritual purification (wiping out past errors) and holistic rectification of heart, mind, and affairs (Aslaha balahum)."
      },
      {
        "id": "47-q3",
        "label": "Tafsir",
        "sourceRef": "Muhammad (47:2) — Aslaha Balahum",
        "prompt": "What does the phrase 'Wa aslaha balahum' in Ayah 47:2 encompass in classical tafsir?",
        "options": [
          "Mending their hearts, inner peace, worldly affairs, and eternal standing",
          "Repairing physical buildings only",
          "Increasing only agricultural harvests",
          "Granting victory without moral effort"
        ],
        "correctIndex": 0,
        "explanation": "'Bal' refers to one's state of heart, mind, and circumstance—Allah brings harmony and soundness to the believer's whole being."
      },
      {
        "id": "47-q4",
        "label": "Quran",
        "sourceRef": "Muhammad (47:4)",
        "prompt": "After subduing active belligerents in lawful battle, what two humane options for captives does Ayah 47:4 permit?",
        "options": [
          "Either gracious release (Mannan) or ransom (Fida') until war lays down its burdens",
          "Permanent starvation without exception",
          "Banishing all families from the region",
          "Refusing any peace treaties"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 47:4 regulates armed conflict with strict ethical limits—allowing only gracious liberation or ransom once combat resistance ends."
      },
      {
        "id": "47-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Muhammad (47:24)",
        "prompt": "Surah Muhammad (47:24) asks: 'Then do they not reflect upon the Qur'an, or are there locks upon their hearts?' What does this call us to do?",
        "options": [
          "Move beyond hasty reading into deep Tadabbur so revelation unlocks and softens our hearts",
          "Read as fast as possible without thinking",
          "Leave reflection exclusively to scholars",
          "Avoid asking what verses mean for our lives"
        ],
        "correctIndex": 0,
        "explanation": "Tadabbur—reflective engagement with the Qur'an—is the very motto of the Atlas: READ. REFLECT. RETURN."
      }
    ]
  },
  {
    "number": 48,
    "name": "Al-Fath",
    "arabicName": "الفتح",
    "volume": "Volume 03",
    "theme": "The Manifest Victory of Hudaybiyyah, Sakeenah & Supreme Attainment",
    "questions": [
      {
        "id": "48-q1",
        "label": "Tafsir",
        "sourceRef": "Al-Fath (48:1) — Manifest Victory",
        "prompt": "Which historical event did Surah Al-Fath (48:1) celebrate as 'a clear, manifest victory' (Fathan Mubeena)?",
        "options": [
          "The Treaty of Hudaybiyyah, which opened the door to peaceful da'wah and massive growth of Islam",
          "The Battle of Uhud",
          "The migration to Abyssinia",
          "The Battle of Hunayn"
        ],
        "correctIndex": 0,
        "explanation": "Though some companions initially felt disappointed at Hudaybiyyah's truce, Allah revealed Al-Fath naming it a manifest victory that led directly to Makkah's opening."
      },
      {
        "id": "48-q2",
        "label": "Quran",
        "sourceRef": "Al-Fath (48:4)",
        "prompt": "What inner gift did Allah send down into the hearts of the believers in Ayah 48:4, and what effect did it have?",
        "options": [
          "Tranquility (Sakeenah), so that they might add faith upon their faith",
          "Sudden forgetfulness of their journey",
          "Anger against their leaders",
          "Desire for worldly spoils"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 48:4 shows that serenity (Sakeenah) is a divine gift that deepens and multiplies faith during tense moments."
      },
      {
        "id": "48-q3",
        "label": "Quran",
        "sourceRef": "Al-Fath (48:4 & 48:7)",
        "prompt": "What reminder about cosmic power accompanies the promise of victory in Ayah 48:4?",
        "options": [
          "To Allah belong the forces/armies of the heavens and the earth, and Allah is All-Knowing, All-Wise",
          "Victory depends solely on cavalry numbers",
          "Only earthly treaties determine outcomes",
          "Angels never assist believers in peace"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing that all celestial and terrestrial forces belong to Allah frees believers from despair when outward odds look uneven."
      },
      {
        "id": "48-q4",
        "label": "Quran",
        "sourceRef": "Al-Fath (48:6)",
        "prompt": "What toxic attitude of the hypocrites and idolaters is condemned in Ayah 48:6?",
        "options": [
          "Entertaining evil assumptions about Allah (Zanna as-Saw')—presuming He would abandon the Prophet and believers to annihilation",
          "Praying silently in private",
          "Asking for peace with neighbors",
          "Returning home after pilgrimage"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 48:6 exposes Zanna as-Saw' (cynical, evil thoughts about Allah's promise), turning their own dark expectation back upon them."
      },
      {
        "id": "48-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Hudaybiyyah (48:1)",
        "prompt": "What does calling the Treaty of Hudaybiyyah a 'manifest victory' teach us about setbacks?",
        "options": [
          "What looks like a frustrating delay or compromise to human eyes can be Allah's greatest opening in disguise",
          "Truces are always signs of weakness",
          "Short-term comfort is the best measure of success",
          "Patience never yields tangible results"
        ],
        "correctIndex": 0,
        "explanation": "Hudaybiyyah teaches believers to trust Allah's long-term wisdom even when immediate appearances feel disappointing."
      }
    ]
  },
  {
    "number": 49,
    "name": "Al-Hujurat",
    "arabicName": "الحجرات",
    "volume": "Volume 03",
    "theme": "Reverence for Revelation, Prophetic Etiquette & Social Ethics",
    "questions": [
      {
        "id": "49-q1",
        "label": "Quran",
        "sourceRef": "Al-Hujurat (49:1)",
        "prompt": "What foundational rule of Islamic discipline opens Surah Al-Hujurat in Ayah 49:1?",
        "options": [
          "'Do not put yourselves forward before Allah and His Messenger, and fear Allah'",
          "'Debate every ruling until everyone agrees'",
          "'Follow tribal customs before checking scripture'",
          "'Speak loudly to be heard in gatherings'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 49:1 establishes that personal opinion, passion, and custom must always bow to the verified guidance of Allah and His Messenger."
      },
      {
        "id": "49-q2",
        "label": "Quran",
        "sourceRef": "Al-Hujurat (49:2)",
        "prompt": "What grave consequence does Ayah 49:2 warn could happen if believers raise their voices above the Prophet's or address him disrespectfully?",
        "options": [
          "That their good deeds might become nullified/void without them even realizing it",
          "A small fine paid to the market inspector",
          "Temporary exclusion from trade",
          "No consequence at all if intended lightly"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 49:2 warns how irreverence toward the Messenger (peace be upon him) can quietly erode one's spiritual standing."
      },
      {
        "id": "49-q3",
        "label": "Quran",
        "sourceRef": "Al-Hujurat (49:3)",
        "prompt": "What spiritual reward does Ayah 49:3 promise those who lower their voices in the Prophet's presence?",
        "options": [
          "They are the ones whose hearts Allah has tested and refined for Taqwa; for them is forgiveness and a great reward",
          "They are exempted from daily prayers",
          "They receive leadership over provinces",
          "They never face any worldly tests"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 49:3 shows that outward adab (courtesy and restraint) reflects a heart purified and tested for God-consciousness."
      },
      {
        "id": "49-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Hujurat (49:4) — Al-Hujurat",
        "prompt": "Why is the Surah named 'Al-Hujurat' (The Private Chambers)?",
        "options": [
          "Because it rebuked desert tribesmen who shouted rudely from outside the Prophet's private domestic apartments",
          "Because it describes the rooms of Paradise",
          "Because it gives architectural plans for mosques",
          "Because it was revealed inside a cave"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 49:4 censured the lack of decency in shouting outside the Prophet's private quarters, teaching respect for privacy and sacred boundaries."
      },
      {
        "id": "49-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Hujurat (49:1–3)",
        "prompt": "How do the opening verses of Al-Hujurat apply to a believer reading Hadith and Sunnah today?",
        "options": [
          "By approaching the Prophet's words with humility, deference, and willingness to subordinate our ego to his guidance",
          "By treating Prophetic etiquette as irrelevant after his passing",
          "By prioritizing personal preference over clear Sunnah",
          "By valuing loud debate over quiet reflection"
        ],
        "correctIndex": 0,
        "explanation": "Reverence for the Prophet (peace be upon him) lives on in how respectfully we receive, study, and obey his Sunnah."
      }
    ]
  },
  {
    "number": 50,
    "name": "Qaf",
    "arabicName": "ق",
    "volume": "Volume 03",
    "theme": "The Flawless Sky, Rain & Resurrection Like Sprouting Earth",
    "questions": [
      {
        "id": "50-q1",
        "label": "Quran",
        "sourceRef": "Qaf (50:2–4)",
        "prompt": "How does Ayah 50:4 answer the skeptics who scoffed 'When we die and become dust, that is a far-fetched return!'?",
        "options": [
          "'We already know what the earth diminishes/consumes of them, and with Us is a preserving record (Kitabun Hafeedh)'",
          "'Only souls without bodies will be remembered'",
          "'The earth keeps no trace of past generations'",
          "'Resurrection happens only in spirit'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 50:4 affirms total divine knowledge over every decomposed particle and its preservation in Allah's unfailing register."
      },
      {
        "id": "50-q2",
        "label": "Quran",
        "sourceRef": "Qaf (50:6)",
        "prompt": "What does Ayah 50:6 invite skeptics to look up at in order to cure their doubt?",
        "options": [
          "The sky above them—how Allah built it and adorned it, and how it has zero rifts or flaws (Furuj)",
          "Only the ruins of ancient palaces",
          "Desert mirages at noon",
          "The shadows of passing caravans"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 50:6 directs our gaze upward to the seamless perfection of the cosmos—proving the Creator's effortless power."
      },
      {
        "id": "50-q3",
        "label": "Quran",
        "sourceRef": "Qaf (50:9–11)",
        "prompt": "What natural cycle in verses 50:9–11 directly illustrates 'Kadhalika al-khurooj' (Such is the emergence from graves)?",
        "options": [
          "Blessed rainwater descending from the sky to produce gardens, grain, and towering palms—reviving dead, barren land",
          "The rising and setting of ocean tides",
          "Sandstorms shaping desert dunes",
          "Birds migrating south in winter"
        ],
        "correctIndex": 0,
        "explanation": "Verses 50:9–11 connect blessed rain reviving dead soil directly to bodily Resurrection—turning every spring bloom into a reminder of the Akhirah."
      },
      {
        "id": "50-q4",
        "label": "Tafsir",
        "sourceRef": "Qaf (50:12–14) — Vanished Nations",
        "prompt": "Which past communities are cited in verses 50:12–14 as warnings to those who deny the Resurrection?",
        "options": [
          "The people of Nuh, the dwellers of Ar-Rass, Thamud, 'Ad, Pharaoh, and the brethren of Lut",
          "Only the kings of Persia and Rome",
          "Communities that never received any prophets",
          "Mythical tribes invented by poets"
        ],
        "correctIndex": 0,
        "explanation": "Verses 50:12–14 summon the historical record of rebellious nations who denied their messengers and met the promised truth."
      },
      {
        "id": "50-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Qaf (50:6–11)",
        "prompt": "How can looking at the seamless sky (50:6) and rain-fed gardens (50:9–11) transform an ordinary walk outdoors?",
        "options": [
          "It turns nature into a living reminder of Allah's artistry, provision, and the certainty of meeting Him",
          "It distracts the mind from worship",
          "It suggests creation sustains itself",
          "It limits contemplation to nighttime"
        ],
        "correctIndex": 0,
        "explanation": "Surah Qaf trains the believer's eye to see the sky and rain not as background scenery, but as clear signs of Resurrection and divine care."
      }
    ]
  },
  {
    "number": 51,
    "name": "Adh-Dhariyat",
    "arabicName": "الذاريات",
    "volume": "Volume 04",
    "theme": "Cosmic Oaths, Inevitable Recompense & Rejecting Conjecture",
    "questions": [
      {
        "id": "51-q1",
        "label": "Quran",
        "sourceRef": "Adh-Dhariyat (51:1–6)",
        "prompt": "After swearing by the scattering winds, rain-laden clouds, gliding vessels/bodies, and apportioning angels, what do verses 51:5–6 declare?",
        "options": [
          "'Indeed, what you are promised is true, and indeed, the Recompense/Judgment is bound to occur'",
          "'Nature repeats forever without judgment'",
          "'Only earthly storms matter'",
          "'Human deeds are never weighed'"
        ],
        "correctIndex": 0,
        "explanation": "The four dynamic cosmic oaths (51:1–4) anchor the certainty of Resurrection and Final Recompense (51:5–6)."
      },
      {
        "id": "51-q2",
        "label": "Tafsir",
        "sourceRef": "Adh-Dhariyat (51:7) — Dhatil-Hubuk",
        "prompt": "What does swearing by the sky 'Dhatil-Hubuk' (51:7) highlight?",
        "options": [
          "The sky's woven, intricate pathways, orbits, and beauty",
          "A flat ceiling without stars",
          "Empty darkness devoid of order",
          "Clouds blocking all starlight"
        ],
        "correctIndex": 0,
        "explanation": "Al-Hubuk denotes woven tracks, beauty, and structural harmony—pointing to the ordered pathways of celestial bodies."
      },
      {
        "id": "51-q3",
        "label": "Quran",
        "sourceRef": "Adh-Dhariyat (51:8–10)",
        "prompt": "How does Surah Adh-Dhariyat describe those who reject the Qur'an's message in verses 51:8–10?",
        "options": [
          "They are in differing, conflicting speech, and ruined are the speculative guessers/liars (Al-Kharrasoon)",
          "They share a unified, proven alternative",
          "They base their denial on verified science",
          "They remain respectful and silent"
        ],
        "correctIndex": 0,
        "explanation": "Verses 51:8–11 contrast revealed truth with the contradictory guesswork (Khars) of those submerged in heedlessness."
      },
      {
        "id": "51-q4",
        "label": "Quran",
        "sourceRef": "Adh-Dhariyat (51:11)",
        "prompt": "What state of soul is described by 'Alladhina hum fee ghamratin sahoon' in Ayah 51:11?",
        "options": [
          "Being submerged in ignorance and heedless complacency",
          "Deep focus during night prayer",
          "Studying revelation with humility",
          "Seeking forgiveness at dawn"
        ],
        "correctIndex": 0,
        "explanation": "Ghamrah is like deep water covering one's head—symbolizing total heedlessness to the approaching reckoning."
      },
      {
        "id": "51-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Adh-Dhariyat (51:1–6)",
        "prompt": "What does pairing winds, clouds, and angels with the promise of Judgment (51:1–6) remind us?",
        "options": [
          "Just as surely as winds blow and rain falls by Allah's order, accountability will arrive right on time",
          "Natural laws are separate from moral law",
          "Judgment is merely symbolic",
          "Heedlessness is harmless if widespread"
        ],
        "correctIndex": 0,
        "explanation": "The reliability of Allah's physical cosmos is a daily pledge of the reliability of His moral promise."
      }
    ]
  },
  {
    "number": 52,
    "name": "At-Tur",
    "arabicName": "الطور",
    "volume": "Volume 04",
    "theme": "The Mount, The Frequented House & Unstoppable Accountability",
    "questions": [
      {
        "id": "52-q1",
        "label": "Tafsir",
        "sourceRef": "At-Tur (52:4) — Al-Bayt al-Ma'moor",
        "prompt": "What is 'Al-Bayt al-Ma'moor' (the Much-Frequented House) sworn by in Ayah 52:4?",
        "options": [
          "The celestial sanctuary directly above the Ka'bah where seventy thousand angels pray daily without returning a second time",
          "An ancient palace in Yemen",
          "A marketplace in Makkah",
          "The library of Jerusalem"
        ],
        "correctIndex": 0,
        "explanation": "Authenticated narrations explain Al-Bayt al-Ma'moor as the heavenly counterpart of the Ka'bah, filled daily by 70,000 worshipping angels."
      },
      {
        "id": "52-q2",
        "label": "Quran",
        "sourceRef": "At-Tur (52:7–8)",
        "prompt": "What do the five opening oaths of Surah At-Tur (the Mount, Inscribed Book, Frequented House, Raised Roof, Swelling Sea) affirm in verses 52:7–8?",
        "options": [
          "'Indeed, the punishment of your Lord will surely occur; of it there is no preventer (Ma lahu min dafi')'",
          "'Earthly armies can delay the Day of Judgment'",
          "'The oceans will never change'",
          "'Only Mount Sinai will remain standing'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 52:7–8 declare with unmistakable finality that no power in creation can ward off Allah's decreed reckoning."
      },
      {
        "id": "52-q3",
        "label": "Quran",
        "sourceRef": "At-Tur (52:9–10)",
        "prompt": "What cosmic transformations mark the arrival of that Day in verses 52:9–10?",
        "options": [
          "The heaven will shake with violent motion and the mountains will move away like drifting clouds",
          "The mountains will grow taller and harder",
          "The sky will remain completely still",
          "Only desert sands will shift"
        ],
        "correctIndex": 0,
        "explanation": "Verses 52:9–10 shatter the illusion of earthly permanence—even massive mountains will dissolve and drift away."
      },
      {
        "id": "52-q4",
        "label": "Quran",
        "sourceRef": "At-Tur (52:11–12)",
        "prompt": "What attitude in worldly life brings woe upon the deniers in verses 52:11–12?",
        "options": [
          "Amusing themselves in frivolous, cynical discourse (Fee khawdin yal'aboon)",
          "Asking sincere questions to learn",
          "Working honestly to support their families",
          "Reflecting quietly on scripture"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 52:12 warns against treating life and sacred truth as a careless game of cynical mockery."
      },
      {
        "id": "52-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — At-Tur (52:1–8)",
        "prompt": "What urgency should 'Ma lahu min dafi'' (None can ward it off, 52:8) awaken in the believer?",
        "options": [
          "To seek safety with Allah today through sincerity and repentance, rather than relying on worldly status that cannot shield us",
          "To fear nature without trusting Allah",
          "To assume repentance is too late",
          "To ignore daily responsibilities"
        ],
        "correctIndex": 0,
        "explanation": "Since nothing can block Allah's decree, true security lies in turning to Him right now."
      }
    ]
  },
  {
    "number": 53,
    "name": "An-Najm",
    "arabicName": "النجم",
    "volume": "Volume 04",
    "theme": "Purity of Revelation, Gabriel on the Horizon & Sidrat al-Muntaha",
    "questions": [
      {
        "id": "53-q1",
        "label": "Quran",
        "sourceRef": "An-Najm (53:2–4)",
        "prompt": "How do verses 53:2–4 vindicate the Prophet Muhammad (peace be upon him) and the authenticity of his message?",
        "options": [
          "'Your companion has neither strayed nor erred, nor does he speak from personal desire; it is nothing but revelation inspired'",
          "'He speaks from poetic inspiration of his own mind'",
          "'He occasionally mixes personal opinion into the Qur'an'",
          "'He learned these stories from desert travelers'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 53:2–4 establish total prophetic integrity: every word of revelation is pure Wahy, free of caprice or error."
      },
      {
        "id": "53-q2",
        "label": "Quran",
        "sourceRef": "An-Najm (53:5–9)",
        "prompt": "Who taught the Prophet (peace be upon him) this revelation and appeared on the highest horizon before drawing near (Qaba Qawsayn)?",
        "options": [
          "One mighty in power—Archangel Gabriel (Jibreel)",
          "A wandering sage from Syria",
          "A council of Meccan elders",
          "An earthly king"
        ],
        "correctIndex": 0,
        "explanation": "Verses 53:5–9 describe Gabriel ('Allamahu shadeedul-quwa) appearing in majestic celestial reality."
      },
      {
        "id": "53-q3",
        "label": "Quran",
        "sourceRef": "An-Najm (53:11)",
        "prompt": "What does 'The heart did not lie about what it saw' (53:11) affirm about the Prophet's spiritual vision?",
        "options": [
          "What he witnessed was true, clear reality—not hallucination, illusion, or self-deception",
          "It was a passing dream he forgot",
          "His eyes saw something his heart doubted",
          "He only heard a distant echo"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 53:11 confirms perfect harmony between the Prophet's sight and heart during his encounter with divine signs."
      },
      {
        "id": "53-q4",
        "label": "Tafsir",
        "sourceRef": "An-Najm (53:13–14) — Sidrat al-Muntaha",
        "prompt": "Where did the Prophet (peace be upon him) behold Gabriel in another descent during the Mi'raj (53:13–14)?",
        "options": [
          "At Sidrat al-Muntaha (the Lote-Tree of the Utmost Boundary)",
          "At the base of Mount Hira",
          "Inside the Ka'bah courtyard",
          "By the shores of the Red Sea"
        ],
        "correctIndex": 0,
        "explanation": "Sidrat al-Muntaha marks the supreme celestial boundary reached during the Night Ascent (Al-Mi'raj)."
      },
      {
        "id": "53-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — An-Najm (53:3–4)",
        "prompt": "What trust does knowing 'He does not speak from caprice; it is pure revelation' (53:3–4) give a student of the Qur'an and Sunnah?",
        "options": [
          "Confidence that Prophetic guidance comes from Allah's wisdom—not shifting human ego or cultural bias",
          "That personal desire should guide how we interpret verses",
          "That revelation changes with every century",
          "That Sunnah is unrelated to divine guidance"
        ],
        "correctIndex": 0,
        "explanation": "Because the Messenger is guarded from caprice (Hawa), following his guidance anchors us in timeless divine truth."
      }
    ]
  },
  {
    "number": 54,
    "name": "Al-Qamar",
    "arabicName": "القمر",
    "volume": "Volume 04",
    "theme": "The Splitting of the Moon, Stubborn Denial & Lessons of Noah",
    "questions": [
      {
        "id": "54-q1",
        "label": "Quran",
        "sourceRef": "Al-Qamar (54:1)",
        "prompt": "With what dramatic declaration and celestial miracle does Surah Al-Qamar open?",
        "options": [
          "'The Hour has drawn near, and the moon has split'",
          "'The sun has stopped rising in the east'",
          "'The oceans have dried up'",
          "'The stars have fallen to earth'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 54:1 announces the proximity of the Hour alongside the historic miracle of the splitting of the moon witnessed in Makkah."
      },
      {
        "id": "54-q2",
        "label": "Quran",
        "sourceRef": "Al-Qamar (54:2)",
        "prompt": "How did the stubborn deniers respond even after witnessing the moon split in two?",
        "options": [
          "They turned away and said: 'Continuous, passing magic!'",
          "They immediately embraced Islam without hesitation",
          "They admitted it was a clear divine miracle",
          "They remained silent for a year"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 54:2 proves that when hearts are locked in arrogance, even splitting the moon is dismissed as 'Sihrun mustamirr' (passing magic)."
      },
      {
        "id": "54-q3",
        "label": "Quran",
        "sourceRef": "Al-Qamar (54:6–7)",
        "prompt": "How are the resurrected described emerging from their graves in Ayah 54:7?",
        "options": [
          "With humbled, downcast eyes, spreading forth like scattered locusts",
          "Marching proudly with banners",
          "Calmly debating their records",
          "Looking upward without fear"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 54:7 paints a vivid scene of total humility and awe as creation surges toward the Summoner."
      },
      {
        "id": "54-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Qamar (54:9) — Noah's Rejection",
        "prompt": "How did Noah's people treat him when he delivered Allah's warning in Ayah 54:9?",
        "options": [
          "They rejected him, called him possessed/mad (Majnoon), and aggressively rebuked and intimidated him (Uzdujir)",
          "They built the ark alongside him",
          "They listened politely without opposition",
          "They asked him to govern their city"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 54:9 consoles the Prophet (peace be upon him) by recalling how Noah endured slander and threats for centuries."
      },
      {
        "id": "54-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Qamar (54:2–3)",
        "prompt": "What does the Quraysh dismissing a split moon as 'magic' teach us about faith?",
        "options": [
          "Guidance depends on an open, humble heart—not on demanding ever-bigger spectacles while clinging to caprice",
          "Miracles never convince anyone",
          "Faith requires seeing celestial miracles daily",
          "Desires have no effect on perception"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 54:3 explains why they denied: 'they followed their desires'—showing that ego, not lack of proof, blinds the soul."
      }
    ]
  },
  {
    "number": 55,
    "name": "Ar-Rahman",
    "arabicName": "الرحمن",
    "volume": "Volume 04",
    "theme": "The Most Merciful, The Gift of Qur'an & Cosmic Balance (Mizan)",
    "questions": [
      {
        "id": "55-q1",
        "label": "Quran",
        "sourceRef": "Ar-Rahman (55:1–4)",
        "prompt": "In the opening sequence of Surah Ar-Rahman (55:1–4), what gift does Allah mention even BEFORE creating man?",
        "options": [
          "Teaching the Qur'an ('Allama al-Qur'an)—followed by creating man and teaching him articulate speech (Al-Bayan)",
          "Building mountains and oceans",
          "Granting silver and gold",
          "Teaching shipbuilding"
        ],
        "correctIndex": 0,
        "explanation": "Placing 'Allama al-Qur'an' first highlights that revelation is Ar-Rahman's supreme mercy—giving meaning to human existence and speech."
      },
      {
        "id": "55-q2",
        "label": "Quran",
        "sourceRef": "Ar-Rahman (55:5)",
        "prompt": "How do the sun and moon move according to Ayah 55:5?",
        "options": [
          "By precise, exact calculation (Bi-husban)",
          "At random speeds each year",
          "Without affecting seasons on earth",
          "Only during daylight"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 55:5 ('Ash-shamsu wal-qamaru bi-husban') points to the mathematical regularity that makes life and timekeeping possible."
      },
      {
        "id": "55-q3",
        "label": "Quran",
        "sourceRef": "Ar-Rahman (55:6)",
        "prompt": "What do 'the stars/stemless plants and the trees' do in Ayah 55:6?",
        "options": [
          "Both prostrate in humble submission to Allah (Yasjudaan)",
          "They compete for sunlight without order",
          "They grow independently of divine command",
          "They exist solely for decoration"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 55:6 depicts all creation—from celestial bodies/herbs to towering trees—joined in a quiet liturgy of submission."
      },
      {
        "id": "55-q4",
        "label": "Tafsir",
        "sourceRef": "Ar-Rahman (55:7–9) — Al-Mizan",
        "prompt": "After raising the heaven and establishing the Balance (Al-Mizan, 55:7), what ethical command follows?",
        "options": [
          "Do not transgress in the balance; establish weight in justice and do not shortchange the scale",
          "Ignore fair measurements in markets",
          "Keep scales only for precious metals",
          "Favor wealthy buyers in trade"
        ],
        "correctIndex": 0,
        "explanation": "Cosmic equilibrium (Mizan) in the sky mirrors moral and commercial justice on earth—everything rests on balance."
      },
      {
        "id": "55-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ar-Rahman (55:1–4)",
        "prompt": "Why is 'Al-Bayan' (articulate speech and discernment, 55:4) paired with teaching the Qur'an?",
        "options": [
          "The gift of language and understanding is meant to be used in truth, kindness, and reflecting on Allah's Word",
          "Speech is meant for boasting and idle argument",
          "Only poets possess Al-Bayan",
          "Silence is always better than speaking truth"
        ],
        "correctIndex": 0,
        "explanation": "Allah honored humanity with expressive speech so we can understand revelation, speak justice, and worship Him."
      }
    ]
  },
  {
    "number": 56,
    "name": "Al-Waqi'ah",
    "arabicName": "الواقعة",
    "volume": "Volume 04",
    "theme": "The Inevitable Event, Reversal of Ranks & Three Companies",
    "questions": [
      {
        "id": "56-q1",
        "label": "Quran",
        "sourceRef": "Al-Waqi'ah (56:1–3)",
        "prompt": "What does 'Khafidah Rafi'ah' (Abasing and Exalting) in Ayah 56:3 mean about the Day of Resurrection?",
        "options": [
          "It will bring down arrogant oppressors who seemed high on earth and exalt humble believers",
          "It will lower ocean levels and raise deserts",
          "It will keep all earthly social ranks unchanged",
          "It applies only to mountain heights"
        ],
        "correctIndex": 0,
        "explanation": "Al-Waqi'ah overturns worldly illusions of prestige—lowering the arrogant and raising the righteous."
      },
      {
        "id": "56-q2",
        "label": "Quran",
        "sourceRef": "Al-Waqi'ah (56:4–6)",
        "prompt": "What happens to the earth and mountains when Al-Waqi'ah strikes in verses 56:4–6?",
        "options": [
          "The earth is shaken violently and the mountains are crumbled into scattered, airborne dust",
          "The mountains remain untouched as shelters",
          "Only coastal plains shake gently",
          "The earth freezes solid"
        ],
        "correctIndex": 0,
        "explanation": "Verses 56:4–6 strip away any false sense of permanence in stone monuments."
      },
      {
        "id": "56-q3",
        "label": "Quran",
        "sourceRef": "Al-Waqi'ah (56:7–11)",
        "prompt": "Into which three groups is all of humanity divided on the Day of Resurrection (56:7–11)?",
        "options": [
          "Companions of the Right, Companions of the Left, and the Foremost (As-Sabiqun / Al-Muqarraboon)",
          "Merchants, farmers, and rulers",
          "Scholars, travelers, and soldiers",
          "Elders, youths, and children"
        ],
        "correctIndex": 0,
        "explanation": "Verses 56:7–11 categorize humanity strictly by spiritual destiny: As-hab al-Maymanah, As-hab al-Mash'amah, and As-Sabiqun (those brought nearest to Allah)."
      },
      {
        "id": "56-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Waqi'ah (56:10–14) — As-Sabiqun",
        "prompt": "Who are 'As-Sabiquna as-Sabiqun' (the Foremost) honored in verses 56:10–14?",
        "options": [
          "Those who raced ahead to faith, righteousness, and sacrifice—a multitude from earlier generations and a company from later ones",
          "Only those who lived in the first century",
          "People who delayed good deeds until old age",
          "Those who won earthly races and competitions"
        ],
        "correctIndex": 0,
        "explanation": "As-Sabiqun are the spiritual frontrunners who hastened to obey Allah, earning supreme nearness (Al-Muqarraboon)."
      },
      {
        "id": "56-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Waqi'ah (56:7–11)",
        "prompt": "How does knowing humanity ends in three distinct companies shape our daily choices?",
        "options": [
          "It invites us to race toward goodness rather than settling for bare-minimum complacency",
          "It means effort makes no difference",
          "It encourages judging others harshly",
          "It implies later generations cannot be among the Foremost"
        ],
        "correctIndex": 0,
        "explanation": "Knowing that Allah welcomes a company of the Foremost even from later generations inspires hopeful, energetic devotion."
      }
    ]
  },
  {
    "number": 57,
    "name": "Al-Hadid",
    "arabicName": "الحديد",
    "volume": "Volume 04",
    "theme": "The First and Last, Omnipresent Nearness & Stewardship of Wealth",
    "questions": [
      {
        "id": "57-q1",
        "label": "Quran",
        "sourceRef": "Al-Hadid (57:3)",
        "prompt": "Which four transcendent Divine Names appear together in Ayah 57:3?",
        "options": [
          "The First (Al-Awwal), the Last (Al-Akhir), the Manifest (Az-Zahir), and the Hidden (Al-Batin)",
          "The Creator of Rain, Wind, Fire, and Clay",
          "The King of Makkah, Madinah, Sham, and Yemen",
          "The Lord of Dawn, Noon, Dusk, and Night"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 57:3 encompasses all time and reality: Allah precedes everything, outlasts everything, is evident in His signs, and is veiled beyond mortal grasp."
      },
      {
        "id": "57-q2",
        "label": "Quran",
        "sourceRef": "Al-Hadid (57:4)",
        "prompt": "What reassuring truth about Allah's awareness does Ayah 57:4 state right after mentioning His Throne?",
        "options": [
          "'And He is with you wherever you are (Wa Huwa ma'akum ayna ma kuntum), and Allah is All-Seeing of what you do'",
          "'He watches only those inside sanctuaries'",
          "'He leaves earthly affairs to stars'",
          "'Only spoken deeds are seen'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 57:4 balances Allah's transcendent majesty above the Throne with His intimate knowledge and presence with us everywhere."
      },
      {
        "id": "57-q3",
        "label": "Quran",
        "sourceRef": "Al-Hadid (57:7)",
        "prompt": "How does Ayah 57:7 redefine human ownership of money and possessions?",
        "options": [
          "'Spend out of that in which He has made you trustees/successors (Mustakhlafeen)'—wealth belongs to Allah, lent to our hands",
          "'You created your wealth solely by your own skill'",
          "'Hoarding wealth is the safest path'",
          "'Charity is optional for wealthy believers'"
        ],
        "correctIndex": 0,
        "explanation": "Calling us 'Mustakhlafeen' (trustees) dissolves greed: we are temporary stewards spending from Allah's own treasury."
      },
      {
        "id": "57-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Hadid (57:1–4)",
        "prompt": "What do the opening verses of Surah Al-Hadid teach about creation's relationship to Allah?",
        "options": [
          "Everything in the heavens and earth glorifies Him, and He created the cosmos in six epochs with total knowledge",
          "Only living animals glorify Allah",
          "Creation came into being instantaneously without stages",
          "Hidden thoughts are outside Allah's knowledge"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Hadid opens with universal Tasbih, establishing Allah's sovereignty, omniscience, and purposeful creation."
      },
      {
        "id": "57-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Hadid (57:4 & 57:7)",
        "prompt": "How do 'He is with you wherever you are' (57:4) and 'Spend from what He made you trustees of' (57:7) work together?",
        "options": [
          "Feeling Allah's nearness replaces loneliness with courage and turns stinginess into generous stewardship",
          "Stewardship means never enjoying lawful provision",
          "Allah's nearness removes personal responsibility",
          "Wealth is evil by nature"
        ],
        "correctIndex": 0,
        "explanation": "When we know Allah is with us and owns all we hold, fear fades and generosity flows naturally."
      }
    ]
  },
  {
    "number": 58,
    "name": "Al-Mujadilah",
    "arabicName": "المجادلة",
    "volume": "Volume 04",
    "theme": "Allah Hears the Vulnerable, Abolishing Zihar & Legal Mercy",
    "questions": [
      {
        "id": "58-q1",
        "label": "Quran",
        "sourceRef": "Al-Mujadilah (58:1)",
        "prompt": "Whose distressed voice did Allah immediately answer from above the seven heavens in Ayah 58:1?",
        "options": [
          "Khawlah bint Tha'labah, who pleaded with the Prophet (peace be upon him) concerning her husband's unjust Zihar",
          "A Roman envoy seeking a trade treaty",
          "A wealthy merchant disputing a caravan fee",
          "A tribal poet in Makkah"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 58:1 ('Qad sami'a Allahu qawla allati tujadiluka...') validates the voice of a vulnerable woman—proving Allah is Samee'un Baseer."
      },
      {
        "id": "58-q2",
        "label": "Tafsir",
        "sourceRef": "Al-Mujadilah (58:2) — Abolishing Zihar",
        "prompt": "What pre-Islamic injustice did Ayah 58:2 abolish?",
        "options": [
          "Zihar—where a husband declared his wife as forbidden to him as his mother's back, trapping her in marital limbo",
          "Paying bridal gifts (Mahr) to wives",
          "Allowing women to inherit property",
          "Writing down marriage contracts"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 58:2 bluntly declares such words an abhorrent falsehood (Munkaran min al-qawli wa zoora): wives are not mothers."
      },
      {
        "id": "58-q3",
        "label": "Quran",
        "sourceRef": "Al-Mujadilah (58:3)",
        "prompt": "What tiered atonement (Kaffarah) did Allah prescribe for a husband who retracts Zihar before resuming intimacy?",
        "options": [
          "Freeing a slave (or fasting two consecutive months, or feeding sixty needy people)",
          "Paying a fine to tribal elders",
          "Divorcing permanently without recourse",
          "Waiting seven years"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 58:3–4 provides a compassionate legal remedy while imposing a serious expiation to deter verbal abuse in marriage."
      },
      {
        "id": "58-q4",
        "label": "Hadith",
        "sourceRef": "Atlas Context — 'A'ishah (RA) & Khawlah (58:1)",
        "prompt": "What remarkable detail did 'A'ishah (RA) note about Khawlah's conversation with the Prophet (peace be upon him)?",
        "options": [
          "Even though 'A'ishah was in the same room and missed some whispered words, Allah heard every word from above the heavens",
          "Khawlah shouted so loudly the whole city heard",
          "The conversation lasted three days",
          "No one else was in Madinah at the time"
        ],
        "correctIndex": 0,
        "explanation": "'A'ishah marveled at Allah's all-encompassing hearing—confirming that no quiet tear or whispered plea ever goes unheard."
      },
      {
        "id": "58-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Mujadilah (58:1–2)",
        "prompt": "What does Surah Al-Mujadilah teach about how Islam treats the cries of the oppressed?",
        "options": [
          "Allah hears the quietest plea of the vulnerable and reforms unjust customs to protect dignity",
          "Social customs should never be questioned",
          "Private family harm is beneath religious concern",
          "Words spoken in anger carry no moral weight"
        ],
        "correctIndex": 0,
        "explanation": "Opening an entire Surah with a woman's plea shows how deeply Allah cares for justice and compassion inside the home."
      }
    ]
  },
  {
    "number": 59,
    "name": "Al-Hashr",
    "arabicName": "الحشر",
    "volume": "Volume 04",
    "theme": "Collapse of False Fortresses, Historical Warning & Divine Protection",
    "questions": [
      {
        "id": "59-q1",
        "label": "Quran",
        "sourceRef": "Al-Hashr (59:2)",
        "prompt": "How did Allah bring about the exile of the covenant-breaking Banu Nadir in Ayah 59:2?",
        "options": [
          "Allah came upon them from where they never expected and cast terror into their hearts, so they tore down their own homes",
          "They surrendered after a ten-year siege",
          "An earthquake collapsed only their walls",
          "They left willingly before any treaty"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 59:2 shows that stone fortresses are useless when hearts lose divine protection—they demolished their own mansions with their own hands."
      },
      {
        "id": "59-q2",
        "label": "Quran",
        "sourceRef": "Al-Hashr (59:2)",
        "prompt": "With what timeless call to reflection does Ayah 59:2 conclude?",
        "options": [
          "'So take warning, O people of insight (Fa'tabiroo ya olee al-absar)!'",
          "'Build taller stone walls for safety!'",
          "'Never trust any neighbor!'",
          "'Forget past events quickly!'"
        ],
        "correctIndex": 0,
        "explanation": "Fa'tabiroo ya olee al-absar urges believers to extract lasting moral lessons from how arrogance and betrayal collapse."
      },
      {
        "id": "59-q3",
        "label": "Tafsir",
        "sourceRef": "Al-Hashr (59:5)",
        "prompt": "Why does Ayah 59:5 address the cutting or sparing of palm trees during the siege?",
        "options": [
          "To clarify that strategic actions taken during the lawful siege were by Allah's permission to humble the defiant rebels",
          "To encourage destroying orchards in peacetime",
          "To forbid planting date palms in Madinah",
          "To show that trees have no value"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 59:5 reassured the believers that the limited, strategic measure taken during the siege was divinely sanctioned."
      },
      {
        "id": "59-q4",
        "label": "Quran",
        "sourceRef": "Al-Hashr (59:1)",
        "prompt": "What universal reality opens Surah Al-Hashr in Ayah 59:1?",
        "options": [
          "Whatever is in the heavens and whatever is on the earth glorifies Allah, and He is the Exalted in Might, the All-Wise",
          "Only Madinah glorifies Allah",
          "Fortresses determine history",
          "Human plans always succeed"
        ],
        "correctIndex": 0,
        "explanation": "Opening with universal Tasbih frames the entire historical event under Allah's wise, invincible governance."
      },
      {
        "id": "59-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Hashr (59:2)",
        "prompt": "What illusion does the fall of Banu Nadir's 'impenetrable fortresses' expose?",
        "options": [
          "Material security without moral integrity is fragile; true safety comes from honoring covenants and trusting Allah",
          "Physical homes should never be built",
          "Treaties are meant to be broken when convenient",
          "Only military force matters"
        ],
        "correctIndex": 0,
        "explanation": "When hearts betray truth, no external fortress can hold; true security is spiritual before it is architectural."
      }
    ]
  },
  {
    "number": 60,
    "name": "Al-Mumtahanah",
    "arabicName": "الممتحنة",
    "volume": "Volume 04",
    "theme": "Principled Allegiance, Ibrahim's Example & Limits of Blood Ties",
    "questions": [
      {
        "id": "60-q1",
        "label": "Quran",
        "sourceRef": "Al-Mumtahanah (60:1)",
        "prompt": "Against what dangerous mistake does Ayah 60:1 warn the believers?",
        "options": [
          "Taking Allah's enemies and their enemies as close allies/confidants, offering secret affection to those who drove out the Messenger for their faith",
          "Trading fairly with peaceful neighbors",
          "Showing kindness to non-hostile relatives",
          "Keeping written treaties"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 60:1 addresses active belligerents who expelled the believers—warning against compromising community security out of misplaced sentiment."
      },
      {
        "id": "60-q2",
        "label": "Quran",
        "sourceRef": "Al-Mumtahanah (60:3)",
        "prompt": "What sobering truth about family ties on the Day of Resurrection does Ayah 60:3 state?",
        "options": [
          "Neither your relatives nor your children will benefit you on the Day of Resurrection; Allah will judge between you",
          "Blood ties guarantee entry to Paradise",
          "Parents automatically carry their children's sins",
          "Only tribes are judged together"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 60:3 puts earthly kinship in proper perspective: love for family must never override loyalty to Allah."
      },
      {
        "id": "60-q3",
        "label": "Quran",
        "sourceRef": "Al-Mumtahanah (60:4)",
        "prompt": "Which prophet and his followers are held up as 'an excellent example' (Uswatun Hasanah) in Ayah 60:4?",
        "options": [
          "Prophet Ibrahim and those with him, when they disavowed idolatry while praying for Allah's guidance",
          "Qarun and his treasurers",
          "The people of Saba'",
          "Pharaoh's magicians before faith"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 60:4 honors Ibrahim's moral courage in drawing a clear line between Tawheed and idolatry."
      },
      {
        "id": "60-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Mumtahanah (60:2)",
        "prompt": "How does Ayah 60:2 unmask the true attitude of hostile opponents if they were to gain the upper hand?",
        "options": [
          "They would act as open enemies, stretching out hands and tongues in harm and wishing believers would revert to disbelief",
          "They would immediately protect the believers",
          "They would respect religious freedom",
          "They would forget past hostility"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 60:2 calls for clear-eyed realism about active adversaries who seek the community's harm."
      },
      {
        "id": "60-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Mumtahanah (60:3–4)",
        "prompt": "How does Ibrahim's example in 60:4 guide a believer's loyalties today?",
        "options": [
          "Hold firm to faith and principle without compromise, while remaining just and kind to peaceful people",
          "Treat all non-Muslims as hostile enemies",
          "Abandon family duties altogether",
          "Hide one's faith to please everyone"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Mumtahanah distinguishes clearly between active enemies (60:1–2) and peaceful neighbors whom Islam commands us to treat with kindness and justice."
      }
    ]
  },
  {
    "number": 61,
    "name": "As-Saff",
    "arabicName": "الصف",
    "volume": "Volume 04",
    "theme": "Alignment of Word & Deed, Integrity & Standing in Ranks",
    "questions": [
      {
        "id": "61-q1",
        "label": "Quran",
        "sourceRef": "As-Saff (61:2–3)",
        "prompt": "What piercing indictment do verses 61:2–3 deliver against empty verbal bravado?",
        "options": [
          "'O you who believe, why do you say what you do not do? Greatly hateful in the sight of Allah is that you say what you do not do'",
          "'Speaking good words is enough without action'",
          "'Only scholars need to match words with deeds'",
          "'Mistakes in speech are never noticed'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 61:2–3 demand radical integrity—aligning our outward promises with sincere action."
      },
      {
        "id": "61-q2",
        "label": "Tafsir",
        "sourceRef": "As-Saff (61:2–3) — Ibn Salam's Narration",
        "prompt": "What prompted the revelation of verses 61:2–3 according to the narration of 'Abdullah ibn Salam?",
        "options": [
          "Believers asked which deed was most beloved to Allah so they might do it, yet when tested with struggle, some hesitated",
          "Merchants argued over market prices",
          "Travelers lost their way in the desert",
          "Poets competed at a festival"
        ],
        "correctIndex": 0,
        "explanation": "When some who had eagerly asked for the hardest deed wavered when it was revealed, Allah taught them to match aspiration with follow-through."
      },
      {
        "id": "61-q3",
        "label": "Quran",
        "sourceRef": "As-Saff (61:4)",
        "prompt": "Whom does Allah love in Ayah 61:4?",
        "options": [
          "Those who strive/fight in His cause in disciplined ranks (Saffan), as though they were a solid, joined structure",
          "Those who act alone without cooperation",
          "Those who make grand promises and stay home",
          "Those who seek personal fame"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 61:4 honors disciplined unity—standing shoulder-to-shoulder for truth like a cemented wall (Bunyanun marsoos)."
      },
      {
        "id": "61-q4",
        "label": "Quran",
        "sourceRef": "As-Saff (61:1)",
        "prompt": "Which two Divine Names close the cosmic glorification in Ayah 61:1?",
        "options": [
          "Al-'Azeez (the Almighty) and Al-Hakeem (the All-Wise)",
          "Al-Awwal and Al-Akhir",
          "Al-Khaliq and Al-Bari'",
          "Al-Latif and Al-Khabir"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 61:1 pairs unassailable might (Al-'Azeez) with flawless wisdom (Al-Hakeem) in all commands."
      },
      {
        "id": "61-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — As-Saff (61:2–4)",
        "prompt": "How can a believer apply 'Why do you say what you do not do?' (61:2) in everyday life?",
        "options": [
          "By keeping promises small and realistic—and honoring them consistently—rather than making loud claims we fail to live by",
          "By never advising anyone else",
          "By hiding all good intentions",
          "By avoiding community teamwork"
        ],
        "correctIndex": 0,
        "explanation": "True integrity starts with quiet consistency between what we profess and how we act."
      }
    ]
  },
  {
    "number": 62,
    "name": "Al-Jumu'ah",
    "arabicName": "الجمعة",
    "volume": "Volume 04",
    "theme": "Four Prophetic Pillars, Purification & Universal Reach of Faith",
    "questions": [
      {
        "id": "62-q1",
        "label": "Quran",
        "sourceRef": "Al-Jumu'ah (62:1)",
        "prompt": "Which four Divine Names are celebrated in the opening verse of Surah Al-Jumu'ah?",
        "options": [
          "The Sovereign King (Al-Malik), the Pure/Holy (Al-Quddoos), the Almighty (Al-'Azeez), and the All-Wise (Al-Hakeem)",
          "The Creator, the Fashioner, the Provider, and the Judge",
          "The First, the Last, the Manifest, and the Hidden",
          "The Living, the Sustainer, the Hearing, and the Seeing"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 62:1 anchors human guidance in Allah's absolute kingship, transcendent purity, invincible strength, and perfect wisdom."
      },
      {
        "id": "62-q2",
        "label": "Quran",
        "sourceRef": "Al-Jumu'ah (62:2)",
        "prompt": "What are the three core missions of the Messenger sent to the unlettered people in Ayah 62:2?",
        "options": [
          "Reciting Allah's signs (Tilawah), purifying their souls (Tazkiyah), and teaching them the Book and Wisdom (Ta'leem)",
          "Building palaces, collecting taxes, and writing poetry",
          "Mapping stars, sailing seas, and mining silver",
          "Isolating the community from the rest of the world"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 62:2 outlines the complete prophetic curriculum: Tilawah (revelation), Tazkiyah (spiritual purification), and Ta'leem (Scripture and Sunnah)."
      },
      {
        "id": "62-q3",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — Salman al-Farsi (62:3)",
        "prompt": "When asked about 'and others among them who have not yet joined them' (62:3), what did the Prophet (peace be upon him) say while placing his hand on Salman al-Farsi?",
        "options": [
          "'Even if faith were at the Pleiades (Ath-Thurayya), men from these [Persians] would attain it'",
          "'This verse applies only to residents of Madinah'",
          "'Future generations will not receive guidance'",
          "'Only Arabic speakers will preserve faith'"
        ],
        "correctIndex": 0,
        "explanation": "This famous narration affirms the universal reach of Islam across all nations and future eras."
      },
      {
        "id": "62-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Jumu'ah (62:2) — Al-Hikmah",
        "prompt": "In classical tafsir of Ayah 62:2 ('teaching them the Book and Wisdom'), what does 'Al-Hikmah' (Wisdom) specifically refer to?",
        "options": [
          "The Prophetic Sunnah and sound understanding of how to live revelation",
          "Greek philosophy",
          "Pre-Islamic tribal proverbs",
          "Astrological calculations"
        ],
        "correctIndex": 0,
        "explanation": "Classical scholars (such as Ash-Shafi'i and Ibn Kathir) identify Al-Hikmah paired with Al-Kitab as the Sunnah of the Messenger (peace be upon him)."
      },
      {
        "id": "62-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Jumu'ah (62:2)",
        "prompt": "Why does 'purifying them' (Tazkiyah) sit right between reciting verses and teaching the Book in 62:2?",
        "options": [
          "Knowledge without inner purification of the heart can breed pride; Tazkiyah prepares the soul to live the Book sincerely",
          "Purification means avoiding all study",
          "Recitation alone is enough without character",
          "Tazkiyah is optional after learning"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet's mission integrates mind and heart—cleansing arrogance so sacred knowledge bears fruit in character."
      }
    ]
  },
  {
    "number": 63,
    "name": "Al-Munafiqun",
    "arabicName": "المنافقون",
    "volume": "Volume 04",
    "theme": "Exposing Hypocrisy, False Oaths & Sealed Hearts",
    "questions": [
      {
        "id": "63-q1",
        "label": "Quran",
        "sourceRef": "Al-Munafiqun (63:1)",
        "prompt": "Why does Allah testify that the hypocrites are liars even though their words—'We bear witness that you are Allah's Messenger'—sound true?",
        "options": [
          "Because their tongues utter orthodox words while their hearts secretly reject and despise the truth",
          "Because they spoke in a foreign language",
          "Because they forgot the wording of the testimony",
          "Because they spoke too quietly"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 63:1 distinguishes objective truth (Allah knows Muhammad is His Messenger) from inward sincerity—the hypocrites lied about what was in their own hearts."
      },
      {
        "id": "63-q2",
        "label": "Quran",
        "sourceRef": "Al-Munafiqun (63:2)",
        "prompt": "How do the hypocrites use their solemn oaths according to Ayah 63:2?",
        "options": [
          "They take their oaths as a protective shield (Junnah) to hide behind while obstructing people from Allah's path",
          "They swear oaths only in commercial contracts",
          "They avoid making promises altogether",
          "They use oaths to reconcile disputes"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 63:2 exposes how insincere people weaponize pious language and oaths to gain cover while sabotaging the community from within."
      },
      {
        "id": "63-q3",
        "label": "Quran",
        "sourceRef": "Al-Munafiqun (63:3)",
        "prompt": "What sequence led to the sealing of the hypocrites' hearts in Ayah 63:3?",
        "options": [
          "They believed outwardly, then deliberately disbelieved inwardly, so a seal was set upon their hearts and they do not understand",
          "They were born without the ability to understand",
          "They never heard the Qur'an recited",
          "They asked too many sincere questions"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 63:3 shows that spiritual sealing (Tab') is the consequence of deliberate betrayal after recognizing truth."
      },
      {
        "id": "63-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Munafiqun (63:1–3)",
        "prompt": "Why does the Qur'an warn so sternly against internal hypocrisy (Nifaq)?",
        "options": [
          "Because fifth-column saboteurs speaking pious vocabulary can undermine trust and misguide others from inside the community",
          "Because external enemies pose no threat",
          "Because outward manners do not matter",
          "Because everyone has minor doubts"
        ],
        "correctIndex": 0,
        "explanation": "Hypocrisy wears the mask of faith while working against it, making vigilance and inward sincerity essential."
      },
      {
        "id": "63-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Munafiqun (63:1–3)",
        "prompt": "What personal safeguard does studying Surah Al-Munafiqun encourage in a believer?",
        "options": [
          "Regularly checking our private intentions so our inward heart matches our outward words before Allah",
          "Suspecting every neighbor of hypocrisy",
          "Stopping public worship out of fear",
          "Valuing appearances over honesty"
        ],
        "correctIndex": 0,
        "explanation": "The Companions feared hypocrisy for themselves most of all—using this Surah as a mirror to keep their own hearts clean."
      }
    ]
  },
  {
    "number": 64,
    "name": "At-Taghabun",
    "arabicName": "التغابن",
    "volume": "Volume 04",
    "theme": "Absolute Dominion, Free Moral Agency & Purposeful Creation",
    "questions": [
      {
        "id": "64-q1",
        "label": "Quran",
        "sourceRef": "At-Taghabun (64:1)",
        "prompt": "What three total realities does Ayah 64:1 affirm right after declaring that everything in the heavens and earth glorifies Allah?",
        "options": [
          "To Him belongs all dominion (Al-Mulk), to Him belongs all praise (Al-Hamd), and He is over all things competent (Qadeer)",
          "Only earthly kings hold temporary dominion",
          "Praise belongs to creation for its beauty",
          "Power is divided among cosmic forces"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 64:1 leaves zero room for rival ownership: all sovereignty, all praise, and all omnipotence belong exclusively to Allah."
      },
      {
        "id": "64-q2",
        "label": "Quran",
        "sourceRef": "At-Taghabun (64:2)",
        "prompt": "What human reality does Ayah 64:2 pair with Allah creating all humanity?",
        "options": [
          "'Among you is a disbeliever and among you is a believer, and Allah is Seeing of what you do'",
          "'Every human being is forced into the exact same choice'",
          "'Deeds are unseen until the end of time'",
          "'Belief depends purely on geography'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 64:2 affirms moral agency and accountability: Allah created us with real choice, and He sees every path we take."
      },
      {
        "id": "64-q3",
        "label": "Quran",
        "sourceRef": "At-Taghabun (64:3)",
        "prompt": "How does Ayah 64:3 describe Allah's creation of the cosmos and of human form?",
        "options": [
          "He created the heavens and earth in truth, and formed you and perfected your forms (Fa-ahsana suwarakum)",
          "He created humanity without care or design",
          "Only the skies were formed in truth",
          "Human form is a random accident"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 64:3 honors both cosmic truth and the excellence of human design—ending with 'and to Him is the final destination.'"
      },
      {
        "id": "64-q4",
        "label": "Tafsir",
        "sourceRef": "At-Taghabun — Meaning of At-Taghabun",
        "prompt": "What does the Surah's title 'At-Taghabun' (Mutual Loss and Gain) signify on the Day of Judgment?",
        "options": [
          "The Day when true gain and loss are exposed—those who traded away the Hereafter for fleeting Dunya suffer immense loss",
          "A seasonal trade fair in Arabia",
          "Equal exchange of worldly goods",
          "A treaty between tribes"
        ],
        "correctIndex": 0,
        "explanation": "On Yawm at-Taghabun, the illusions of worldly winners and losers are reversed in absolute truth."
      },
      {
        "id": "64-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — At-Taghabun (64:2–3)",
        "prompt": "What gratitude and responsibility arise from 'He perfected your forms' (64:3) and 'He sees what you do' (64:2)?",
        "options": [
          "Honoring the body and mind Allah gifted us by using them in obedience rather than ingratitude",
          "Obsessing over outward appearance for vanity",
          "Believing choices have no eternal weight",
          "Ignoring moral agency"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing our faculties as Allah's perfected gift inspires both gratitude and mindful stewardship."
      }
    ]
  },
  {
    "number": 65,
    "name": "At-Talaq",
    "arabicName": "الطلاق",
    "volume": "Volume 04",
    "theme": "Dignity in Divorce, Sanctuary of Home & Allah's Boundaries",
    "questions": [
      {
        "id": "65-q1",
        "label": "Quran",
        "sourceRef": "At-Talaq (65:1)",
        "prompt": "What strict timing and counting rule does Ayah 65:1 command if divorce occurs?",
        "options": [
          "Divorce for their prescribed waiting period ('Iddah)—during purity without intimacy—and count the 'Iddah accurately",
          "Divorce impulsively at any moment without tracking time",
          "Skip the waiting period altogether",
          "Leave the count to guesswork"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 65:1 slows down impulsive separation, protects lineage, and preserves a calm window for possible reconciliation."
      },
      {
        "id": "65-q2",
        "label": "Quran",
        "sourceRef": "At-Talaq (65:1)",
        "prompt": "What protection for the wife's housing does Ayah 65:1 establish during the 'Iddah?",
        "options": [
          "Do not turn them out of their homes, nor should they leave (except in proven open indecency)",
          "The wife must leave the home the same evening",
          "Housing is optional if the husband is angry",
          "Only relatives must shelter her"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 65:1 protects the marital home as a dignified sanctuary during the waiting period, preventing vindictive eviction."
      },
      {
        "id": "65-q3",
        "label": "Quran",
        "sourceRef": "At-Talaq (65:2)",
        "prompt": "When the waiting period nears its end, what two honorable options does Ayah 65:2 lay down?",
        "options": [
          "Either retain them in recognized kindness (Bi-ma'roof) or part with them in recognized kindness (Bi-ma'roof)",
          "Keep them in limbo indefinitely without care",
          "Part with hostility and public slander",
          "Withhold their rightful dues"
        ],
        "correctIndex": 0,
        "explanation": "Whether a marriage heals or ends, Ayah 65:2 insists on Ma'roof—honorable, dignified conduct at every step."
      },
      {
        "id": "65-q4",
        "label": "Tafsir",
        "sourceRef": "At-Talaq (65:1) — Hudoodullah",
        "prompt": "Why does Ayah 65:1 call these family regulations 'the boundaries of Allah' (Hudoodullah)?",
        "options": [
          "Because violating them wrongs one's own soul, whereas observing them with Taqwa opens unexpected pathways of mercy",
          "Because family law is merely cultural advice",
          "Because boundaries apply only to judges",
          "Because divorce has no spiritual dimension"
        ],
        "correctIndex": 0,
        "explanation": "Even in painful domestic moments, Allah's boundaries protect justice, dignity, and hope ('Perhaps Allah will bring about a new situation afterward')."
      },
      {
        "id": "65-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — At-Talaq (65:1–2)",
        "prompt": "What does 'Perhaps Allah will bring about after that a [different] matter' (65:1) teach about patience during conflict?",
        "options": [
          "Following Allah's calm, dignified rules during conflict leaves room for reconciliation and healing rather than burning bridges in anger",
          "Anger should dictate immediate decisions",
          "Waiting periods serve no practical purpose",
          "Kindness is only for peaceful times"
        ],
        "correctIndex": 0,
        "explanation": "Allah's legislation builds cooling-off wisdom right into human relationships, protecting families from rash regret."
      }
    ]
  },
  {
    "number": 66,
    "name": "At-Tahrim",
    "arabicName": "التحريم",
    "volume": "Volume 04",
    "theme": "Not Forbidding the Lawful, Expiation of Oaths & Trust in the Home",
    "questions": [
      {
        "id": "66-q1",
        "label": "Quran",
        "sourceRef": "At-Tahrim (66:1)",
        "prompt": "With what gentle divine question does Surah At-Tahrim open?",
        "options": [
          "'O Prophet, why do you prohibit [yourself] what Allah has made lawful for you, seeking the approval of your wives?'",
          "'O Prophet, why do you travel so often?'",
          "'Why do you eat honey in the morning?'",
          "'Why do you forgive your companions?'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 66:1 gently teaches the entire Ummah that no human being—not even to please loved ones—should declare unlawful what Allah made Halal."
      },
      {
        "id": "66-q2",
        "label": "Quran",
        "sourceRef": "At-Tahrim (66:2)",
        "prompt": "What legal solution does Ayah 66:2 provide when someone swears an oath prohibiting something lawful?",
        "options": [
          "Allah has ordained the dissolution/expiation of oaths (Tahillata aymanikum / Kaffarah) so one is not bound to forbid the Halal",
          "The oath must be kept forever without exception",
          "No expiation exists for hasty oaths",
          "The oath becomes permanent religious law"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 66:2 establishes Kaffarah—freeing believers from rash vows that restrict lawful blessings."
      },
      {
        "id": "66-q3",
        "label": "Tafsir",
        "sourceRef": "At-Tahrim (66:1–3) — Context",
        "prompt": "In classical tafsir, what domestic incident prompted the opening verses of Surah At-Tahrim?",
        "options": [
          "The Prophet (peace be upon him) vowed to abstain from honey (or a lawful comfort) to preserve harmony among his wives, and a private confidence was later disclosed",
          "A dispute over inheritance of land",
          "A disagreement about military strategy",
          "A public sermon in the marketplace"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet's tender desire for domestic peace led him to restrict himself, and Allah revealed At-Tahrim to affirm Halal boundaries and trust."
      },
      {
        "id": "66-q4",
        "label": "Quran",
        "sourceRef": "At-Tahrim (66:2)",
        "prompt": "Which reassuring declaration closes Ayah 66:2?",
        "options": [
          "'And Allah is your Protector/Guardian (Mawlakum), and He is the All-Knowing, the All-Wise'",
          "'You must solve domestic issues without guidance'",
          "'Only external treaties matter'",
          "'Oaths are above divine law'"
        ],
        "correctIndex": 0,
        "explanation": "Naming Allah as Mawlakum (Protector) reassures the Prophet and believers that divine wisdom guides even intimate household matters."
      },
      {
        "id": "66-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — At-Tahrim (66:1–3)",
        "prompt": "What two household values do the opening verses of At-Tahrim reinforce?",
        "options": [
          "Respecting Allah's boundary between Halal and Haram, and guarding private confidences with trustworthiness",
          "Making personal vows to forbid lawful foods",
          "Sharing private family secrets casually",
          "Ignoring household harmony"
        ],
        "correctIndex": 0,
        "explanation": "Both clear divine boundaries and keeping private trust inside the family protect peace and dignity."
      }
    ]
  },
  {
    "number": 67,
    "name": "Al-Mulk",
    "arabicName": "الملك",
    "volume": "Volume 04",
    "theme": "Absolute Sovereignty, Test of Life & Death & Flawless Heavens",
    "questions": [
      {
        "id": "67-q1",
        "label": "Quran",
        "sourceRef": "Al-Mulk (67:2)",
        "prompt": "Why did Allah create death and life according to Ayah 67:2?",
        "options": [
          "'To test which of you is best in deed (Ahsanu 'amala)'",
          "'To see who accumulates the most wealth'",
          "'Without any moral purpose'",
          "'Only to test the prophets'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 67:2 frames earthly life as a purposeful proving ground for sincerity and excellence in conduct—and closes with Al-'Azeez Al-Ghafoor."
      },
      {
        "id": "67-q2",
        "label": "Quran",
        "sourceRef": "Al-Mulk (67:3–4)",
        "prompt": "What happens when a person looks repeatedly at the seven layered heavens according to verses 67:3–4?",
        "options": [
          "You see no disproportion or flaw in the creation of Ar-Rahman; your sight returns to you humbled and exhausted",
          "You quickly find cracks in the sky",
          "The stars appear disorganized",
          "Human eyes can measure the entire universe easily"
        ],
        "correctIndex": 0,
        "explanation": "Verses 67:3–4 challenge the sharpest human scrutiny to find a single flaw in Allah's cosmic architecture—eyesight returns dazzled and humbled."
      },
      {
        "id": "67-q3",
        "label": "Quran",
        "sourceRef": "Al-Mulk (67:5)",
        "prompt": "What dual role of the 'lamps' (Masabeeh / stars) adorning the lowest heaven is mentioned in Ayah 67:5?",
        "options": [
          "Beauty/adornment for the sky and missiles against eavesdropping devils",
          "Predicting human fortunes",
          "Heating the ocean floor",
          "Replacing sunlight during winter"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 67:5 combines aesthetic wonder (stars as lamps) with cosmic defense against satanic eavesdropping."
      },
      {
        "id": "67-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Mulk (67:1–2) — Al-'Azeez Al-Ghafoor",
        "prompt": "Why does Ayah 67:2 pair 'Al-'Azeez' (the Almighty) with 'Al-Ghafoor' (the Ever-Forgiving) right after saying life is a test?",
        "options": [
          "To remind us that while Allah holds absolute power to hold us accountable, He is also eager to forgive anyone who repents",
          "Because forgiveness removes the need for good deeds",
          "Because power is unrelated to mercy",
          "Because only angels are tested"
        ],
        "correctIndex": 0,
        "explanation": "This pairing keeps the striving believer hopeful: we will stumble in the test, and Al-Ghafoor welcomes our return."
      },
      {
        "id": "67-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Mulk (67:2)",
        "prompt": "Notice that Ayah 67:2 says 'death and life' (death before life). What reflection does this invite?",
        "options": [
          "Remembering mortality awakens urgency and clarifies what truly matters while we are alive",
          "Life has no joy or meaning",
          "Death is the end of human existence",
          "Good deeds can wait until old age"
        ],
        "correctIndex": 0,
        "explanation": "Keeping death in view sharpens our focus on 'Ahsanu 'amala'—living each day with sincerity and purpose."
      }
    ]
  },
  {
    "number": 68,
    "name": "Al-Qalam",
    "arabicName": "القلم",
    "volume": "Volume 04",
    "theme": "The Pen, Supreme Prophetic Character & Refusing Compromise",
    "questions": [
      {
        "id": "68-q1",
        "label": "Quran",
        "sourceRef": "Al-Qalam (68:1–4)",
        "prompt": "What supreme tribute does Ayah 68:4 pay to the Prophet Muhammad (peace be upon him) right after defending him against slander?",
        "options": [
          "'And indeed, you are of a tremendous moral character (Khuluqin 'Azeem)'",
          "'And indeed, you possess the greatest wealth in Makkah'",
          "'And indeed, you are the strongest poet'",
          "'And indeed, you will never face opposition'"
        ],
        "correctIndex": 0,
        "explanation": "Swearing by the Pen (Al-Qalam), Allah vindicates His Messenger from madness and honors him with 'Khuluqin 'Azeem'."
      },
      {
        "id": "68-q2",
        "label": "Hadith",
        "sourceRef": "Atlas Hadith Note — 'A'ishah (RA) on 68:4",
        "prompt": "How did 'A'ishah (may Allah be pleased with her) summarize the Prophet's tremendous character (68:4)?",
        "options": [
          "'His character was the Qur'an'",
          "'He spoke only in poetry'",
          "'He avoided all social gatherings'",
          "'He never smiled in public'"
        ],
        "correctIndex": 0,
        "explanation": "'A'ishah (RA) testified that the Prophet's character was the living embodiment of the Qur'an."
      },
      {
        "id": "68-q3",
        "label": "Quran",
        "sourceRef": "Al-Qalam (68:8–9)",
        "prompt": "What warning does Allah give the Prophet in verses 68:8–9 regarding the demands of the deniers?",
        "options": [
          "Do not obey the deniers; they wish you would soften/compromise (Tudhinu) so they too might compromise",
          "Adjust the message to win over tribal leaders",
          "Accept partial idol worship temporarily",
          "Stop reciting the Qur'an in public"
        ],
        "correctIndex": 0,
        "explanation": "Verses 68:8–9 forbid bartering core revelation for political ease—truth cannot be diluted to please arrogance."
      },
      {
        "id": "68-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Qalam (68:3)",
        "prompt": "What does 'Ghayru mamnoon' in Ayah 68:3 ('For you is a reward uninterrupted') mean?",
        "options": [
          "An endless, unceasing reward that is never cut off or reminded as a favor",
          "A temporary reward lasting one lifetime",
          "A reward dependent on tribal approval",
          "A small earthly gift"
        ],
        "correctIndex": 0,
        "explanation": "Ghayru mamnoon means continuous, unfailing recompense from Allah that never diminishes."
      },
      {
        "id": "68-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Qalam (68:4 & 68:9)",
        "prompt": "How do verses 68:4 and 68:9 balance a believer's demeanor?",
        "options": [
          "Gentle, noble character (Khuluqin 'Azeem) toward people, paired with unyielding firmness on core truth (68:9)",
          "Harshness toward everyone in order to appear firm",
          "Compromising truth in order to appear polite",
          "Avoiding all engagement with others"
        ],
        "correctIndex": 0,
        "explanation": "True Islamic character is soft in manner yet unshakeable in principle—never trading truth for applause."
      }
    ]
  },
  {
    "number": 69,
    "name": "Al-Haqqah",
    "arabicName": "الحاقة",
    "volume": "Volume 04",
    "theme": "The Inevitable Reality, Ruin of 'Ad and Thamud & The Single Blast",
    "questions": [
      {
        "id": "69-q1",
        "label": "Tafsir",
        "sourceRef": "Al-Haqqah (69:1–3)",
        "prompt": "Why does Surah Al-Haqqah repeat 'Al-Haqqah! Ma al-Haqqah? Wa ma adraka ma al-Haqqah?' at its opening?",
        "options": [
          "To emphasize the awe-inspiring magnitude of the Inevitable Reality when every truth is laid bare",
          "Because the scribes repeated a line",
          "To ask a riddle with no answer",
          "To describe a past earthly battle"
        ],
        "correctIndex": 0,
        "explanation": "This Qur'anic rhetorical repetition magnifies the Day of Judgment—Al-Haqqah, the hour when all illusions shatter."
      },
      {
        "id": "69-q2",
        "label": "Quran",
        "sourceRef": "Al-Haqqah (69:5–7)",
        "prompt": "By what distinct divine punishments were Thamud and 'Ad destroyed in verses 69:5–7?",
        "options": [
          "Thamud by an overwhelming blast (At-Taghiyah), and 'Ad by a furious, howling windstorm for seven nights and eight days",
          "Both were destroyed by volcanic lava",
          "Both vanished during a peaceful famine",
          "Both were conquered by Roman legions"
        ],
        "correctIndex": 0,
        "explanation": "Verses 69:5–8 contrast Thamud's overpowering blast with the relentless 7-night, 8-day gale that left 'Ad like hollow fallen palm trunks."
      },
      {
        "id": "69-q3",
        "label": "Quran",
        "sourceRef": "Al-Haqqah (69:8)",
        "prompt": "What haunting question closes the account of 'Ad in Ayah 69:8?",
        "options": [
          "'Then do you see of them any remaining trace (Fa-hal tara lahum min baqiyah)?'",
          "'Will they rebuild their palaces next year?'",
          "'Did their neighbors rescue them?'",
          "'Were their treasures buried safely?'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 69:8 points to the silent southern sands—not a single survivor of their boasted power remained."
      },
      {
        "id": "69-q4",
        "label": "Quran",
        "sourceRef": "Al-Haqqah (69:13–14)",
        "prompt": "What happens to the earth and mountains at the single blast of the Trumpet in verses 69:13–14?",
        "options": [
          "The earth and mountains are lifted and crushed with one single blow (Dakkatan wahidah)",
          "They sink slowly over centuries",
          "Only cities are affected",
          "The mountains turn into oceans"
        ],
        "correctIndex": 0,
        "explanation": "A single Trumpet blast and a single crushing blow (69:13–14) demonstrate how effortless cosmic termination is for Allah."
      },
      {
        "id": "69-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Haqqah (69:4–8)",
        "prompt": "What does the fate of 'Ad and Thamud warn modern readers against?",
        "options": [
          "Trusting in towering monuments, technology, or physical might while denying moral accountability",
          "Building safe homes for families",
          "Studying ancient history",
          "Living in mountainous regions"
        ],
        "correctIndex": 0,
        "explanation": "No civilization's strength can shield it when it rejects divine truth and persists in arrogance."
      }
    ]
  },
  {
    "number": 70,
    "name": "Al-Ma'arij",
    "arabicName": "المعارج",
    "volume": "Volume 04",
    "theme": "Graceful Patience, Cosmic Scale of Time & Imminence of the Hour",
    "questions": [
      {
        "id": "70-q1",
        "label": "Quran",
        "sourceRef": "Al-Ma'arij (70:1–3)",
        "prompt": "How does Surah Al-Ma'arij respond to the cynic who demanded an immediate taste of punishment?",
        "options": [
          "It is an inevitable punishment for the disbelievers that none can repel, coming from Allah, Lord of the Ascending Ways (Dhi'l-Ma'arij)",
          "Punishment will never actually arrive",
          "Anyone can pay a ransom to cancel it",
          "It applies only to ancient tribes"
        ],
        "correctIndex": 0,
        "explanation": "Verses 70:1–3 affirm that mockery cannot rush or deflect Allah's appointed justice."
      },
      {
        "id": "70-q2",
        "label": "Quran",
        "sourceRef": "Al-Ma'arij (70:4)",
        "prompt": "What cosmic span of time is mentioned in Ayah 70:4 as the angels and the Spirit (Gabriel) ascend to Allah?",
        "options": [
          "A Day whose measure is fifty thousand years",
          "Exactly twenty-four hours",
          "Seven days and eight nights",
          "One hundred years"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 70:4 reveals the vast relativity of cosmic time—50,000 earthly years—expanding our awe of Allah's majesty."
      },
      {
        "id": "70-q3",
        "label": "Quran",
        "sourceRef": "Al-Ma'arij (70:5)",
        "prompt": "What specific kind of patience is the Prophet (peace be upon him) commanded to practice in Ayah 70:5?",
        "options": [
          "Graceful, beautiful patience (Sabran Jameela)—enduring insults without bitterness or complaint",
          "Silent anger waiting for revenge",
          "Retreating from all teaching",
          "Debating mockers harshly"
        ],
        "correctIndex": 0,
        "explanation": "Sabran Jameela in 70:5 is dignified perseverance—staying calm and composed even when mocked by cynics."
      },
      {
        "id": "70-q4",
        "label": "Quran",
        "sourceRef": "Al-Ma'arij (70:6–9)",
        "prompt": "How do the skeptics view the Day when the sky becomes like molten dross (Al-Muhl) and mountains like carded wool (Al-'Ihn), versus how Allah views it?",
        "options": [
          "They see it as far away, while Allah sees it as near (Wa narahu qareeba)",
          "Both see it as infinitely distant",
          "Skeptics expect it tomorrow",
          "Allah leaves its timing undecided"
        ],
        "correctIndex": 0,
        "explanation": "Verses 70:6–9 contrast human shortsightedness ('they see it far') with divine certainty ('We see it near')."
      },
      {
        "id": "70-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Sabran Jameela (70:5–7)",
        "prompt": "Why is 'Sabran Jameela' placed right before 'They see it far, and We see it near' (70:5–7)?",
        "options": [
          "Knowing Allah's justice is near gives the believer quiet strength to endure mockery with grace today",
          "Patience is only needed for a few minutes",
          "Believers should wish for others' immediate ruin",
          "Distance in time makes accountability unreal"
        ],
        "correctIndex": 0,
        "explanation": "Certainty in Allah's nearness frees us from bitterness—we can be patient and dignified because truth will prevail."
      }
    ]
  },
  {
    "number": 71,
    "name": "Nuh",
    "arabicName": "نوح",
    "volume": "Volume 04",
    "theme": "The Triad of Salvation, Unpostponable Deadline & Tireless Da'wah",
    "questions": [
      {
        "id": "71-q1",
        "label": "Quran",
        "sourceRef": "Nuh (71:3)",
        "prompt": "Which three core commands summarize Prophet Noah's call to his people in Ayah 71:3?",
        "options": [
          "'Worship Allah, fear Him, and obey me'",
          "'Build ships, store grain, and flee the valley'",
          "'Debate the elders, pay taxes, and guard the gates'",
          "'Travel abroad, write laws, and fast'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 71:3 states the timeless triad of salvation: Tawheed (worship Allah), Taqwa (fear Him), and following Prophetic guidance."
      },
      {
        "id": "71-q2",
        "label": "Quran",
        "sourceRef": "Nuh (71:4)",
        "prompt": "What solemn truth about deadlines does Ayah 71:4 state?",
        "options": [
          "'Indeed, the time/term of Allah, when it comes, cannot be delayed (La yu'akhkhar), if you only knew'",
          "'Deadlines can be extended indefinitely'",
          "'Repentance works even after punishment arrives'",
          "'Only prophets have appointed terms'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 71:4 urges urgency: human life is a finite window, and when Allah's appointed term arrives, no delay is possible."
      },
      {
        "id": "71-q3",
        "label": "Quran",
        "sourceRef": "Nuh (71:5–6)",
        "prompt": "How did Noah describe his persistence and his people's reaction in verses 71:5–6?",
        "options": [
          "'I called my people night and day, yet my calling only increased them in flight'",
          "'I spoke once a year and they listened gladly'",
          "'They asked me to repeat the message daily'",
          "'I stopped calling after the first refusal'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 71:5–6 reveal Noah's extraordinary endurance—calling tirelessly night and day even when met with stubborn evasion."
      },
      {
        "id": "71-q4",
        "label": "Tafsir",
        "sourceRef": "Nuh (71:1–4)",
        "prompt": "What reward did Noah promise his people in Ayah 71:4 if they responded with worship, Taqwa, and obedience?",
        "options": [
          "Allah would forgive their sins and grant them respite until an appointed term",
          "Immediate immortality on earth",
          "Exemption from all work",
          "Rule over neighboring nations"
        ],
        "correctIndex": 0,
        "explanation": "Divine warning always opens with mercy first: forgiveness and peaceful respite are offered to all who turn back."
      },
      {
        "id": "71-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Nuh (71:4–6)",
        "prompt": "What does Noah's centuries-long perseverance teach anyone trying to share goodness today?",
        "options": [
          "Our duty is sincere, patient conveyance—results and hearts belong to Allah, not our impatience",
          "Stop advising others if they refuse the first time",
          "Success is measured only by immediate applause",
          "Truth should be softened when people turn away"
        ],
        "correctIndex": 0,
        "explanation": "Noah's tireless devotion reminds us that faithfulness in effort is what Allah honors, regardless of how few respond."
      }
    ]
  },
  {
    "number": 72,
    "name": "Al-Jinn",
    "arabicName": "الجن",
    "volume": "Volume 04",
    "theme": "The Unseen Listeners, Wondrous Qur'an & Renouncing Shirk",
    "questions": [
      {
        "id": "72-q1",
        "label": "Quran",
        "sourceRef": "Al-Jinn (72:1–2)",
        "prompt": "How did the company of jinn describe the Qur'an after listening to its recitation in verses 72:1–2?",
        "options": [
          "'Indeed, we have heard an amazing/wondrous Qur'an (Qur'anan 'Ajaba) that guides to rectitude (Ar-Rushd), so we believed in it'",
          "'We heard ordinary human poetry'",
          "'We found it confusing and unclear'",
          "'It applies only to mankind and not to us'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 72:1–2 reveal how the jinn immediately recognized the Qur'an's transcendent beauty and guidance to sanity and rectitude."
      },
      {
        "id": "72-q2",
        "label": "Quran",
        "sourceRef": "Al-Jinn (72:3)",
        "prompt": "What theological truth did the believing jinn affirm in Ayah 72:3?",
        "options": [
          "'Exalted is the majesty of our Lord—He has taken neither a consort (Sahibah) nor a child (Walad)'",
          "'Our Lord shares rule with lesser spirits'",
          "'Jinn are independent of divine judgment'",
          "'Angels are Allah's daughters'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 72:3 purifies Tawheed of every anthropomorphic myth—affirming Allah's absolute transcendence."
      },
      {
        "id": "72-q3",
        "label": "Quran",
        "sourceRef": "Al-Jinn (72:6)",
        "prompt": "What happened when certain humans sought refuge with jinn instead of Allah in Ayah 72:6?",
        "options": [
          "The jinn only increased those humans in fear, burden, and transgression (Rahaqa)",
          "The jinn protected them permanently from all harm",
          "They gained lasting peace of heart",
          "It became a recommended travel custom"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 72:6 exposes superstition: seeking protection from created spirits instead of Allah only deepens anxiety and spiritual delusion."
      },
      {
        "id": "72-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Jinn (72:4–5)",
        "prompt": "Who did the believing jinn realize was behind the 'outrageous lies' spoken against Allah (72:4–5)?",
        "options": [
          "Their foolish leaders (such as Iblis and his cohorts), who fabricated falsehoods against Allah",
          "The prophets of earlier nations",
          "The angels of the Throne",
          "Honest travelers"
        ],
        "correctIndex": 0,
        "explanation": "Hearing the Qur'an shattered their illusions—exposing how foolish arrogance had invented lies about God."
      },
      {
        "id": "72-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Jinn (72:1–2 & 72:6)",
        "prompt": "What contrast does Surah Al-Jinn draw between turning to the Qur'an and turning to superstition?",
        "options": [
          "The Qur'an leads to clarity and rectitude (Ar-Rushd), whereas superstition traps the heart in fear and delusion (Rahaqa)",
          "Both lead to the same peace of mind",
          "Superstition is harmless in dark places",
          "Only scholars benefit from listening to the Qur'an"
        ],
        "correctIndex": 0,
        "explanation": "Seeking refuge in Allah alone frees the soul from superstitious fear and anchors it in Ar-Rushd."
      }
    ]
  },
  {
    "number": 73,
    "name": "Al-Muzzammil",
    "arabicName": "المزمل",
    "volume": "Volume 04",
    "theme": "Night Vigil, Measured Tarteel & The Weighty Word",
    "questions": [
      {
        "id": "73-q1",
        "label": "Quran",
        "sourceRef": "Al-Muzzammil (73:1–4)",
        "prompt": "What practice did Allah command the Prophet (peace be upon him) in the opening verses of Surah Al-Muzzammil, and how was the Qur'an to be recited?",
        "options": [
          "Standing in night prayer (Qiyam al-Layl) and reciting the Qur'an with slow, measured clarity (Tarteela)",
          "Speaking rapidly without pausing",
          "Replacing all night rest with daytime debate",
          "Reciting only in large public crowds"
        ],
        "correctIndex": 0,
        "explanation": "Verses 73:1–4 establish the night vigil and Tarteel—slow, contemplative recitation—as the spiritual foundation for Prophetic strength."
      },
      {
        "id": "73-q2",
        "label": "Quran",
        "sourceRef": "Al-Muzzammil (73:5)",
        "prompt": "Why did the Prophet need this deep nightly preparation according to Ayah 73:5?",
        "options": [
          "'Indeed, We will cast upon you a weighty word (Qawlan Thaqeela)'",
          "'Because daytime prayers are not accepted'",
          "'To memorize tribal genealogies'",
          "'To avoid speaking with people'"
        ],
        "correctIndex": 0,
        "explanation": "Bearing the colossal weight of revelation and global mission required deep nocturnal communion with Allah."
      },
      {
        "id": "73-q3",
        "label": "Quran",
        "sourceRef": "Al-Muzzammil (73:6–7)",
        "prompt": "Why does Ayah 73:6–7 say the hours of the night (Nashi'atal-Layl) are uniquely effective?",
        "options": [
          "They make the deepest impression on the heart and produce the most upright speech, whereas by day one has long worldly occupations",
          "Because angels only listen at night",
          "Because daytime work is sinful",
          "Because memory stops working after sunrise"
        ],
        "correctIndex": 0,
        "explanation": "Quiet night hours free the mind from daytime noise, letting revelation sink deeply into the heart."
      },
      {
        "id": "73-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Muzzammil (73:8) — Tabattul",
        "prompt": "What does 'Wa tabattal ilayhi tabteela' in Ayah 73:8 command?",
        "options": [
          "Devoting oneself wholeheartedly and exclusively to Allah, detaching the heart from false worldly dependencies",
          "Abandoning family and livelihood completely",
          "Speaking only once a week",
          "Building an isolated monastery"
        ],
        "correctIndex": 0,
        "explanation": "Tabattul is inner detachment from idols and distraction—turning all devotion sincerely to Allah while fulfilling daytime duties."
      },
      {
        "id": "73-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Tarteel (73:4–7)",
        "prompt": "What can a busy modern reader learn from pairing 'daytime occupations' (73:7) with quiet Tarteel (73:4)?",
        "options": [
          "Carving out even a few quiet minutes away from daytime noise to recite slowly and reflect nourishes resilience for the whole day",
          "Only people without jobs can connect with the Qur'an",
          "Speed-reading is better than slow reflection",
          "Daytime work has no place in faith"
        ],
        "correctIndex": 0,
        "explanation": "Even brief, unhurried Tarteel in the quiet of night or dawn anchors the heart before daytime busyness begins."
      }
    ]
  },
  {
    "number": 74,
    "name": "Al-Muddaththir",
    "arabicName": "المدثر",
    "volume": "Volume 04",
    "theme": "Arise and Warn, Purity of Conduct & Sincerity in Giving",
    "questions": [
      {
        "id": "74-q1",
        "label": "Tafsir",
        "sourceRef": "Al-Muddaththir (74:1–2)",
        "prompt": "What monumental transition in the Prophet's life do the opening commands 'O you wrapped in garments, arise and warn!' (74:1–2) mark?",
        "options": [
          "The transition from private Prophethood (Nubuwwah) to active public Apostolic Mission (Risalah)",
          "The migration from Makkah to Madinah",
          "The final pilgrimage at 'Arafah",
          "The retirement from public preaching"
        ],
        "correctIndex": 0,
        "explanation": "With 'Qum fa-andhir' (74:2), the Prophet (peace be upon him) stepped out of seclusion to call all humanity to Allah."
      },
      {
        "id": "74-q2",
        "label": "Quran",
        "sourceRef": "Al-Muddaththir (74:3–5)",
        "prompt": "Which three foundational commands follow 'Arise and warn' in verses 74:3–5?",
        "options": [
          "Magnify your Lord (Fakabbir), purify your garments/character (Fatahhir), and shun all defilement/idolatry (Fahjur)",
          "Collect taxes, build forts, and travel",
          "Debate poets, hide in caves, and stay silent",
          "Seek tribal alliances first"
        ],
        "correctIndex": 0,
        "explanation": "Verses 74:3–5 unite theological grandeur (Takbir), moral/physical purity, and complete rejection of idolatry before preaching to others."
      },
      {
        "id": "74-q3",
        "label": "Quran",
        "sourceRef": "Al-Muddaththir (74:6)",
        "prompt": "What selfish motive in giving does Ayah 74:6 ('Wa la tamnun tastakthir') forbid?",
        "options": [
          "Giving favors or charity while expecting or demanding a greater worldly return from people",
          "Giving quietly without telling anyone",
          "Helping relatives in need",
          "Working hard for an honest living"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 74:6 purifies generosity: give for Allah's sake without treating favors as investments for leverage or bigger payback."
      },
      {
        "id": "74-q4",
        "label": "Quran",
        "sourceRef": "Al-Muddaththir (74:7)",
        "prompt": "For whose sake does Ayah 74:7 command the Prophet to be patient?",
        "options": [
          "'And for your Lord be patient (Wa li-Rabbika fasbir)'",
          "'For the praise of Quraysh be patient'",
          "'For worldly wealth be patient'",
          "'Until others apologize first'"
        ],
        "correctIndex": 0,
        "explanation": "Anchoring patience purely 'li-Rabbika' (for your Lord) makes perseverance unbreakable regardless of human gratitude or hostility."
      },
      {
        "id": "74-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Muddaththir (74:3–7)",
        "prompt": "Why does Surah Al-Muddaththir emphasize inner/outer purity and selfless giving right at the start of public mission?",
        "options": [
          "Effective calling to goodness begins with personal integrity—magnifying Allah, keeping conduct pure, and serving without selfish strings",
          "Public speaking matters more than personal character",
          "Purity is only for outward clothing",
          "Charity should always be publicized"
        ],
        "correctIndex": 0,
        "explanation": "Before calling others, the caller's own heart, conduct, and motives must be anchored cleanly in Allah."
      }
    ]
  },
  {
    "number": 75,
    "name": "Al-Qiyamah",
    "arabicName": "القيامة",
    "volume": "Volume 04",
    "theme": "The Reproaching Soul, Fingertips Restored & Moral Denial",
    "questions": [
      {
        "id": "75-q1",
        "label": "Quran",
        "sourceRef": "Al-Qiyamah (75:1–2)",
        "prompt": "Which two realities does Allah swear by at the opening of Surah Al-Qiyamah?",
        "options": [
          "The Day of Resurrection and the self-reproaching soul/conscience (An-Nafs al-Lawwamah)",
          "The sun and the moon",
          "Mount Sinai and the sea",
          "The winds and the rainclouds"
        ],
        "correctIndex": 0,
        "explanation": "Swearing by An-Nafs al-Lawwamah shows that our own moral conscience—constantly auditing right and wrong—witnesses to accountability."
      },
      {
        "id": "75-q2",
        "label": "Quran",
        "sourceRef": "Al-Qiyamah (75:3–4)",
        "prompt": "How does Ayah 75:4 answer the skeptic's doubt 'Does man think We will not assemble his bones?'",
        "options": [
          "'Yes indeed! We are Able to proportion even his very fingertips (Bananah)'",
          "'Only large bones will be gathered'",
          "'Souls will return without physical bodies'",
          "'Bones remain permanently in the earth'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 75:4 answers with astonishing precision: not only will Allah reassemble bones, He will restore the finest unique ridges of one's fingertips."
      },
      {
        "id": "75-q3",
        "label": "Quran",
        "sourceRef": "Al-Qiyamah (75:5–6)",
        "prompt": "According to Ayah 75:5, what is the real motive behind the skeptic's mocking question 'When is the Day of Resurrection?'",
        "options": [
          "Man desires to continue sinning recklessly ahead (Yureedu al-insanu li-yafjura amamah) without moral restraint",
          "Genuine scientific curiosity",
          "Eagerness to prepare good deeds",
          "Confusion about calendar dates"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 75:5 unmasks moral denial: many deny accountability not for lack of evidence, but because they want freedom to sin without guilt."
      },
      {
        "id": "75-q4",
        "label": "Quran",
        "sourceRef": "Al-Qiyamah (75:7–8)",
        "prompt": "What two signs mark the onset of the Day in verses 75:7–8?",
        "options": [
          "Eyesight is dazzled/confounded (Bariqa al-basar) and the moon is darkened/eclipsed (Khasafa al-qamar)",
          "The moon shines brighter than ever",
          "Human eyes remain calm and focused",
          "Only daytime shadows lengthen"
        ],
        "correctIndex": 0,
        "explanation": "Verses 75:7–9 depict the cosmic upheaval when the sun and moon are joined and mortal sight is stunned."
      },
      {
        "id": "75-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — An-Nafs al-Lawwamah (75:2)",
        "prompt": "Why is having a 'self-reproaching soul' (An-Nafs al-Lawwamah) a blessing rather than a curse?",
        "options": [
          "A living conscience that notices mistakes pulls us back toward repentance before it is too late",
          "Conscience is meant to drive us into permanent despair",
          "Only careless people have peace of mind",
          "Self-reflection has no value"
        ],
        "correctIndex": 0,
        "explanation": "A healthy conscience is Allah's built-in alarm system—awakening us from heedlessness toward growth and Tawbah."
      }
    ]
  },
  {
    "number": 76,
    "name": "Al-Insan",
    "arabicName": "الإنسان",
    "volume": "Volume 04",
    "theme": "Humble Origins, Moral Choice & Gratitude vs. Ingratitude",
    "questions": [
      {
        "id": "76-q1",
        "label": "Quran",
        "sourceRef": "Al-Insan (76:1–2)",
        "prompt": "What two facts about human beginnings open Surah Al-Insan in verses 76:1–2?",
        "options": [
          "There was a span of time when man was not even a thing mentioned, and then Allah created him from a mingled fluid drop (Nutfatin amshaj) to test him",
          "Humanity existed eternally without a beginning",
          "Man was created from solid gold",
          "Human beings are not subject to testing"
        ],
        "correctIndex": 0,
        "explanation": "Verses 76:1–2 cure human arrogance by reminding us we were once nothing mentioned, then formed from a humble drop and gifted hearing and sight."
      },
      {
        "id": "76-q2",
        "label": "Quran",
        "sourceRef": "Al-Insan (76:3)",
        "prompt": "What two clear paths does Ayah 76:3 say lie before every human being after Allah showed the way?",
        "options": [
          "'Whether grateful (Shakiran) or ungrateful (Kafoora)'",
          "'Whether wealthy or poor'",
          "'Whether famous or unknown'",
          "'Whether scholar or merchant'"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 76:3 distills all human life into one decisive choice: grateful alignment with Allah or obstinate ingratitude."
      },
      {
        "id": "76-q3",
        "label": "Quran",
        "sourceRef": "Al-Insan (76:4)",
        "prompt": "What consequence awaits the obstinately ungrateful (Al-Kafireen) in Ayah 76:4?",
        "options": [
          "Chains (Salasila), iron collars (Aghlal), and a blazing Fire",
          "Temporary regret with no consequence",
          "Automatic entry into gardens",
          "Rebirth into another earthly life"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 76:4 contrasts the freedom of gratitude with the self-chosen shackles of rejecting divine truth."
      },
      {
        "id": "76-q4",
        "label": "Tafsir",
        "sourceRef": "Al-Insan (76:2) — Sami'an Baseera",
        "prompt": "Why does Ayah 76:2 mention making man 'hearing and seeing' (Sami'an Baseera) right after saying 'to test him'?",
        "options": [
          "Because hearing and sight are the instruments of perception that make moral choice and accountability possible",
          "Only so humans can enjoy music and art",
          "Because physical senses replace revelation",
          "To compare humans to eagles"
        ],
        "correctIndex": 0,
        "explanation": "Gifting humanity hearing, sight, and reason equips us to examine Allah's signs and choose the path of gratitude."
      },
      {
        "id": "76-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Insan (76:1–3)",
        "prompt": "How does remembering 'there was a time when you were not even mentioned' (76:1) shape our daily attitude?",
        "options": [
          "It replaces entitlement with deep humility and gratitude for every breath, sense, and opportunity Allah has given us",
          "It makes life feel meaningless",
          "It discourages setting goals",
          "It means human choices do not matter"
        ],
        "correctIndex": 0,
        "explanation": "Everything we have is an unmerited gift from Allah—inviting us to live as 'Shakiran' (grateful servants)."
      }
    ]
  },
  {
    "number": 77,
    "name": "Al-Mursalat",
    "arabicName": "المرسلات",
    "volume": "Volume 04",
    "theme": "The Sent-Forth Forces, Certainty of Promise & Cosmic Upheaval",
    "questions": [
      {
        "id": "77-q1",
        "label": "Quran",
        "sourceRef": "Al-Mursalat (77:1–7)",
        "prompt": "After swearing by the forces sent forth in succession, raging gusts, scatterers, and bearers of the Reminder, what do verses 77:7 assert?",
        "options": [
          "'Indeed, what you are promised is surely going to occur (Innama too'adoona la-waqi')'",
          "'Natural forces operate forever without an end'",
          "'Only winds carry divine commands'",
          "'The Reminder is meant only for angels'"
        ],
        "correctIndex": 0,
        "explanation": "The majestic oaths of 77:1–6 culminate in 77:7: the promised Resurrection and Reckoning are an absolute certainty."
      },
      {
        "id": "77-q2",
        "label": "Tafsir",
        "sourceRef": "Al-Mursalat (77:6) — 'Udhran aw Nudhra",
        "prompt": "Why does Ayah 77:6 say the Reminder is cast down 'as an excuse/justification or as a warning' ('Udhran aw Nudhra)?",
        "options": [
          "To establish complete clarity—leaving humanity with no excuse on Judgment Day while warning them to turn back",
          "To excuse people from obeying commands",
          "To confuse listeners with multiple meanings",
          "To apply only to past nations"
        ],
        "correctIndex": 0,
        "explanation": "Classical tafsir explains 'Udhran as cutting off all excuses before Allah, and Nudhra as a compassionate warning to awaken hearts."
      },
      {
        "id": "77-q3",
        "label": "Quran",
        "sourceRef": "Al-Mursalat (77:8–9)",
        "prompt": "What two cosmic events mark the arrival of the promised Day in verses 77:8–9?",
        "options": [
          "The stars are extinguished/obliterated (Tumisat) and the sky is split open (Furijat)",
          "New stars appear to light the earth forever",
          "The sky turns into solid iron",
          "Only ocean waves rise higher"
        ],
        "correctIndex": 0,
        "explanation": "Verses 77:8–9 show the current cosmic order concluding—stars dimmed and heavens cleft—as creation transitions to Judgment."
      },
      {
        "id": "77-q4",
        "label": "Quran",
        "sourceRef": "Al-Mursalat (77:1–5)",
        "prompt": "What does 'Al-Mursalat 'urfa' (77:1) signify in classical commentary?",
        "options": [
          "Winds or angelic emissaries sent forth in continuous succession like a horse's mane",
          "Silent clouds that never bring rain",
          "Earthly messengers sent by kings",
          "Seasonal desert caravans"
        ],
        "correctIndex": 0,
        "explanation": "'Urfa denotes continuous, ordered waves—reflecting the precision of Allah's cosmic and angelic messengers."
      },
      {
        "id": "77-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Mursalat (77:7–9)",
        "prompt": "How does awareness that 'what you are promised will surely occur' (77:7) transform ordinary daily decisions?",
        "options": [
          "It gives eternal weight to everyday honesty, prayer, and kindness—shattering the illusion that life has no conclusion",
          "It causes panic that stops daily work",
          "It means earthly life has no value",
          "It delays accountability indefinitely"
        ],
        "correctIndex": 0,
        "explanation": "Remembering that this world has a definite conclusion turns every ordinary day into meaningful preparation."
      }
    ]
  },
  {
    "number": 78,
    "name": "An-Naba'",
    "arabicName": "النبأ",
    "volume": "Volume 05",
    "theme": "The Great Tiding of Resurrection & Cosmic Proofs",
    "questions": [
      {
        "id": "78-q1",
        "label": "Quran",
        "sourceRef": "An-Naba' (78:1–3)",
        "prompt": "What is 'An-Naba' al-'Adhim' (the Great News) over which the disbelievers of Makkah were disputing at the start of Surah An-Naba'?",
        "options": [
          "The Resurrection and the Day of Judgment",
          "The outcome of a seasonal trade caravan",
          "The construction of a new sanctuary in Ta'if",
          "The genealogy of the tribes of Arabia"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Naba' (78:1–3) opens by confronting the skeptics' dispute over 'the great news'—the certainty of Resurrection and final accountability."
      },
      {
        "id": "78-q2",
        "label": "Quran",
        "sourceRef": "An-Naba' (78:6–7)",
        "prompt": "In Surah An-Naba', how does Allah describe the earth and the mountains as signs of His creative power?",
        "options": [
          "The earth as a resting place (mihad) and the mountains as stabilizing pegs (awtad)",
          "The earth as an unmoving disc and the mountains as clouds",
          "The earth as a temporary bridge and the mountains as mirrors",
          "The earth as an ocean floor and the mountains as floating islands"
        ],
        "correctIndex": 0,
        "explanation": "Verses 78:6–7 ask: 'Have We not made the earth a resting place and the mountains as pegs?'—highlighting how deep mountain roots stabilize the earth's crust."
      },
      {
        "id": "78-q3",
        "label": "Quran",
        "sourceRef": "An-Naba' (78:14–16)",
        "prompt": "What does Allah bring forth by sending pouring rain from the rainclouds in verses 14–16?",
        "options": [
          "Grain, vegetation, and lush gardens of entwined growth",
          "Precious metals and gemstones from desert cliffs",
          "Frozen glaciers that remain barren all year",
          "Saltwater springs unfit for cultivation"
        ],
        "correctIndex": 0,
        "explanation": "Allah sends down pouring water from rainclouds to bring forth grain, vegetation, and gardens of dense growth—demonstrating His power to revive dead earth just as He revives the dead."
      },
      {
        "id": "78-q4",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Umar & Abu Hurayrah (RA) — Ayah 78:40",
        "prompt": "According to Ibn 'Umar and Abu Hurayrah (RA), why will the disbeliever cry 'Ya laytani kuntu turaba' (Oh, I wish I were dust!) on the Day of Judgment?",
        "options": [
          "Because after Allah settles justice among animals and commands them to become dust, the disbeliever envies their escape from Hellfire",
          "Because dust is used to build homes in Paradise",
          "Because the earth will not be resurrected at all",
          "Because angels are created from soil rather than light"
        ],
        "correctIndex": 0,
        "explanation": "In classical tafsir, once justice is settled even between horned and hornless animals, Allah commands them: 'Kuni turaba (Become dust!)'—leading the disbeliever to wish for the same fate."
      },
      {
        "id": "78-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 78:7 & 78:16",
        "prompt": "What spiritual parallel does the Atlas draw between rain reviving dead earth and revelation?",
        "options": [
          "Just as pouring rain transforms barren soil into lush orchards, divine guidance revives a sleeping heart",
          "Rain only benefits farmers, whereas revelation is only for scholars",
          "Hardship should be avoided like desert storms",
          "Spiritual growth happens automatically without seeking guidance"
        ],
        "correctIndex": 0,
        "explanation": "The physical revival of dead earth by rain mirrors the spiritual revival of a heedless heart when it opens to the Qur'an."
      }
    ]
  },
  {
    "number": 79,
    "name": "An-Nazi'at",
    "arabicName": "النازعات",
    "volume": "Volume 05",
    "theme": "The Extraction of Souls, Overthrow of Tyranny & The Great Calamity",
    "questions": [
      {
        "id": "79-q1",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas (RA) — Ayah 79:1–2",
        "prompt": "According to Ibn 'Abbas (RA), what is the contrast between 'An-Nazi'ati gharqa' and 'An-Nashitati nashta' at the start of Surah An-Nazi'at?",
        "options": [
          "Angels violently tearing out the souls of wicked deniers versus angels gently drawing out the souls of believers",
          "Desert winds versus ocean waves",
          "Daytime prayers versus nighttime vigils",
          "Migrating birds versus grazing livestock"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas (RA) explained that An-Nazi'at are the angels who extract the disbeliever's soul with severe agony, while An-Nashitat gently release the believer's soul."
      },
      {
        "id": "79-q2",
        "label": "Quran",
        "sourceRef": "An-Nazi'at (79:24)",
        "prompt": "What arrogant claim did Pharaoh proclaim to his people before Allah seized him with exemplary punishment?",
        "options": [
          "'I am your supreme lord' (Ana Rabbukumul-A'la)",
          "'I am merely a humble servant of the unseen'",
          "'Moses is my equal partner in rule'",
          "'My kingdom will end tomorrow'"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Nazi'at (79:24) records Pharaoh's supreme arrogance—'I am your most exalted lord'—immediately followed by his sudden destruction as a warning."
      },
      {
        "id": "79-q3",
        "label": "Quran",
        "sourceRef": "An-Nazi'at (79:27–33)",
        "prompt": "When skeptics doubted resurrection, what cosmic comparison did Allah ask in verse 79:27?",
        "options": [
          "'Are you a more difficult creation or is the heaven? He constructed it'",
          "'Can any mountain speak without wind?'",
          "'Is silver heavier than gold in the earth?'",
          "'Why do rivers flow toward the sea?'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 79:27–33 reminds humanity that creating the vast, proportioned heaven with its water, pasture, and firmly set mountains is far greater than recreating human beings."
      },
      {
        "id": "79-q4",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Al-Qurtubi — Ayah 79:40–41",
        "prompt": "Which two conditions does Surah An-Nazi'at (79:40–41) name as the pathway to Paradise?",
        "options": [
          "Fearing the standing before one's Lord and restraining the soul from base desires (al-hawa)",
          "Accumulating vast wealth and building monuments",
          "Traveling across seven seas and fasting continuously",
          "Memorizing genealogies and debating poets"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and Al-Qurtubi highlight verses 79:40–41: whoever feared standing before his Lord and restrained his soul from unlawful desire—indeed, Paradise will be his refuge."
      },
      {
        "id": "79-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 79:46",
        "prompt": "How will the entire lifespan of this world feel on the Day the Hour arrives, according to the closing verse of Surah An-Nazi'at?",
        "options": [
          "As if people had remained in the world only an evening or a morning thereof",
          "As if they had lived for millions of uninterrupted centuries",
          "As if time had never existed at all",
          "As if worldly status continued unchanged"
        ],
        "correctIndex": 0,
        "explanation": "Verse 79:46 reveals that on the Day they see the Hour, all worldly time will feel like a single evening or morning—urging us not to trade eternity for a fleeting hour."
      }
    ]
  },
  {
    "number": 80,
    "name": "'Abasa",
    "arabicName": "عبس",
    "volume": "Volume 05",
    "theme": "Divine Correction of Priorities & The Sincere Seeker",
    "questions": [
      {
        "id": "80-q1",
        "label": "Quran",
        "sourceRef": "'Abasa (80:1–4)",
        "prompt": "Why did Surah 'Abasa begin with a gentle divine correction of the Prophet (peace be upon him)?",
        "options": [
          "He frowned and turned away from a blind seeker while hoping to guide wealthy Quraysh leaders",
          "He delayed the afternoon prayer past sunset",
          "He refused to travel to Madinah with his companions",
          "He forgot to recite Basmalah before a treaty"
        ],
        "correctIndex": 0,
        "explanation": "Surah 'Abasa (80:1–4) teaches that the sincere, humble seeker (Abdullah ibn Umm Maktum, RA) who comes desiring purification is infinitely more worthy of attention than arrogant elites."
      },
      {
        "id": "80-q2",
        "label": "Tafsir",
        "sourceRef": "Al-Qurtubi & Ibn Kathir — Abdullah ibn Umm Maktum",
        "prompt": "How did the Prophet (peace be upon him) honor Abdullah ibn Umm Maktum (RA) whenever he saw him after Surah 'Abasa was revealed?",
        "options": [
          "He spread his cloak for him to sit on and greeted him: 'Welcome to the one on whose account my Lord reprimanded me'",
          "He asked him to wait outside until all meetings ended",
          "He sent him away to another town to avoid interruption",
          "He forbade him from asking questions in public"
        ],
        "correctIndex": 0,
        "explanation": "Al-Qurtubi and Ibn Kathir record the Prophet's profound humility: he honored Ibn Umm Maktum warmly, spread his cloak for him, and welcomed him with those exact words."
      },
      {
        "id": "80-q3",
        "label": "Quran",
        "sourceRef": "'Abasa (80:24–32)",
        "prompt": "When verse 80:24 commands, 'Then let mankind look at his food,' what sequence of divine generosity does it trace?",
        "options": [
          "Pouring rain, splitting the earth with sprouts, and growing grain, grapes, olives, palms, and lush gardens",
          "Carving stone palaces and mining iron from mountains",
          "Sailing ships across uncharted oceans",
          "Trading silver coins in seasonal markets"
        ],
        "correctIndex": 0,
        "explanation": "Verses 80:24–32 trace the entire agricultural miracle—rain, soil splitting, grain, fruit, and pasture—as a direct, daily provision from Allah for humans and livestock."
      },
      {
        "id": "80-q4",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas (RA) — Ayah 80:33–37",
        "prompt": "Why will a person flee from his own brother, mother, father, spouse, and children on the Day of the Deafening Blast (As-Sakhkhah)?",
        "options": [
          "Out of sheer terror that family members will claim rights or ask for good deeds, and because every soul is utterly preoccupied with its own fate",
          "Because family ties are forbidden to be remembered in the Hereafter",
          "Because people will no longer recognize one another's faces",
          "Because angels separate relatives into different continents"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas (RA) explained that the overwhelming horror of As-Sakhkhah and fear of having one's good deeds claimed leaves every person consumed by their own reckoning."
      },
      {
        "id": "80-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 80:1–10",
        "prompt": "What moral priority does Surah 'Abasa establish for callers to truth and community leaders today?",
        "options": [
          "Measure people by their sincerity and eagerness to be purified, never by wealth, status, or public influence",
          "Focus exclusively on influential figures and ignore ordinary learners",
          "Avoid teaching beginners until they master rhetoric",
          "Reserve spiritual counsel only for formal conferences"
        ],
        "correctIndex": 0,
        "explanation": "Surah 'Abasa sets an eternal standard: the trembling, sincere seeker outweighs all worldly prestige."
      }
    ]
  },
  {
    "number": 81,
    "name": "At-Takwir",
    "arabicName": "التكوير",
    "volume": "Volume 05",
    "theme": "Cosmic Dismantling, Vindication of the Innocent & Truth of Revelation",
    "questions": [
      {
        "id": "81-q1",
        "label": "Hadith",
        "sourceRef": "Prophetic Narration — Surah At-Takwir",
        "prompt": "What did the Prophet (peace be upon him) say about the person who wishes to see the Day of Resurrection as if looking at it with their own eyes?",
        "options": [
          "Let them recite 'Idha ash-shamsu kuwwirat' (Surah At-Takwir)",
          "Let them climb the highest mountain in Makkah",
          "Let them fast for forty consecutive days",
          "Let them study ancient astronomy charts"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet (peace be upon him) said that whoever wishes to look at the Day of Resurrection as if seeing it directly should recite Surah At-Takwir (and Al-Infitar and Al-Inshiqaq)."
      },
      {
        "id": "81-q2",
        "label": "Quran",
        "sourceRef": "At-Takwir (81:1–6)",
        "prompt": "Which cosmic events open Surah At-Takwir's portrait of the Last Day?",
        "options": [
          "The sun wrapped up in darkness, the stars dispersing, the mountains set in motion, and the seas set ablaze",
          "The moon turning into gold and rivers freezing over",
          "Cities expanding into endless forests",
          "The sky remaining unchanged while only deserts flood"
        ],
        "correctIndex": 0,
        "explanation": "Surah At-Takwir (81:1–6) opens with rapid, vivid clauses: the sun folded in darkness, stars falling, mountains moved, pregnant camels neglected, wild beasts gathered, and seas ignited."
      },
      {
        "id": "81-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Al-Qurtubi — Ayah 81:8–9",
        "prompt": "Why does Allah directly question the murdered infant girl ('For what sin was she killed?') rather than addressing her killer first in verses 81:8–9?",
        "options": [
          "As the ultimate judicial humiliation of the oppressor—ignoring the criminal while conferring honor and standing upon the innocent victim",
          "Because the father was unaware of what happened",
          "Because the infant girl committed a minor mistake",
          "Because witnesses were not present in the desert"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and Al-Qurtubi note this chilling legal subtlety: the Divine Judge turns directly to the innocent victim to vindicate her, leaving the oppressor terrified and condemned."
      },
      {
        "id": "81-q4",
        "label": "Quran",
        "sourceRef": "At-Takwir (81:19–25)",
        "prompt": "How does Surah At-Takwir defend the authenticity of the Qur'an against claims that it is from a madman or a devil?",
        "options": [
          "It affirms that the Qur'an is the word of a noble, trustworthy messenger (Jibril), and your companion (Muhammad) is not possessed",
          "It states that the Prophet wrote it from ancient scrolls",
          "It claims that poets in Makkah co-authored its chapters",
          "It advises hiding the message from the public"
        ],
        "correctIndex": 0,
        "explanation": "Verses 81:19–25 affirm the purity of revelation: conveyed by the noble, mighty, trustworthy angel Jibril to the Prophet (peace be upon him), who saw him on the clear horizon."
      },
      {
        "id": "81-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 81:26",
        "prompt": "What piercing question in verse 81:26 ('Fa-ayna tadh-habun' — 'So where are you going?') invites the reader to pause?",
        "options": [
          "If this Qur'an is a clear reminder for all worlds, what other path could possibly lead to truth and safety?",
          "Which trade route is most profitable during winter?",
          "How many miles separate Makkah from Jerusalem?",
          "When will the next solar eclipse occur?"
        ],
        "correctIndex": 0,
        "explanation": "'So where are you going?' calls every wandering heart to stop chasing illusions and return to the clear guidance of Allah."
      }
    ]
  },
  {
    "number": 82,
    "name": "Al-Infitar",
    "arabicName": "الانفطار",
    "volume": "Volume 05",
    "theme": "The Cleaving Sky, Divine Appeal & Noble Recording Angels",
    "questions": [
      {
        "id": "82-q1",
        "label": "Quran",
        "sourceRef": "Al-Infitar (82:6–7)",
        "prompt": "What penetrating moral question does Allah ask humanity in verse 82:6 after describing the sky breaking apart?",
        "options": [
          "'O mankind, what has deceived you concerning your Lord, the Generous, who created you, proportioned you, and balanced you?'",
          "'Why have you not built higher towers upon the earth?'",
          "'Who taught you to sail across the seas?'",
          "'How many stars can you count at midnight?'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 82:6–7 confronts human ingratitude with tender majesty: what deceived you into neglecting the Generous Lord who fashioned and balanced your very body?"
      },
      {
        "id": "82-q2",
        "label": "Tafsir",
        "sourceRef": "Al-Fudayl ibn 'Iyad & Ibn Kathir — Ayah 82:6",
        "prompt": "When Al-Fudayl ibn 'Iyad wept upon reading 'What has deceived you concerning your Lord, the Generous (Al-Karim)?', what answer did he whisper?",
        "options": [
          "'What deceived me? Your generous forbearance, O Lord!'",
          "'The beauty of gold and silver in the marketplace'",
          "'The strength of my own youth'",
          "'The advice of ancient kings'"
        ],
        "correctIndex": 0,
        "explanation": "Al-Fudayl wept and confessed that people often mistake Allah's Al-Karim (generous forbearance and covering of sins) for permission to continue disobeying Him."
      },
      {
        "id": "82-q3",
        "label": "Quran",
        "sourceRef": "Al-Infitar (82:10–12)",
        "prompt": "Who are 'Kiraman Katibin' mentioned in verses 82:10–12?",
        "options": [
          "Noble, honorable recording angels appointed over every person, who know and record whatever they do",
          "Ancient scribes who copied royal decrees in Babylon",
          "Earthly judges who preside over commercial courts",
          "Poets who memorized pre-Islamic odes"
        ],
        "correctIndex": 0,
        "explanation": "Verses 82:10–12 remind us that noble guardians and honorable scribes accompany us constantly, recording every deed."
      },
      {
        "id": "82-q4",
        "label": "Quran",
        "sourceRef": "Al-Infitar (82:19)",
        "prompt": "How does Surah Al-Infitar conclude its description of the Day of Recompense?",
        "options": [
          "A Day when no soul will possess anything for another soul, and the command that Day is entirely with Allah",
          "A Day when wealth can ransom any criminal from punishment",
          "A Day when earthly rulers negotiate treaties for their followers",
          "A Day when deeds are forgotten and erased"
        ],
        "correctIndex": 0,
        "explanation": "Verse 82:19 declares absolute divine sovereignty: on that Day, no soul has power to avail another, and all command belongs solely to Allah."
      },
      {
        "id": "82-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Kiramun Katibin",
        "prompt": "How should remembering the presence of the 'Kiraman Katibin' (noble recording angels) shape our private moments?",
        "options": [
          "It cultivates gentle mindfulness (muraqabah), knowing our hidden sincerity and private choices are seen and recorded",
          "It should make us perform good deeds only when crowds are watching",
          "It means we no longer need to make tawbah for private slips",
          "It encourages constant anxiety without hope in Allah's mercy"
        ],
        "correctIndex": 0,
        "explanation": "Knowing we are accompanied by noble angelic witnesses turns solitude into a space of dignity, sincerity, and mindfulness of Allah."
      }
    ]
  },
  {
    "number": 83,
    "name": "Al-Mutaffifin",
    "arabicName": "المطففين",
    "volume": "Volume 05",
    "theme": "Marketplace Justice, Sijjin & 'Illiyyun, and Vindication",
    "questions": [
      {
        "id": "83-q1",
        "label": "Quran",
        "sourceRef": "Al-Mutaffifin (83:1–3)",
        "prompt": "Who are 'Al-Mutaffifin' against whom the Surah opens with 'Wayl' (woe/destruction)?",
        "options": [
          "Those who demand full measure when buying from others, but cheat and give short measure when selling",
          "Those who travel across borders to trade spices",
          "Those who give away half their harvest in charity",
          "Those who keep written ledgers of their debts"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Mutaffifin (83:1–3) condemns double standards in weights and measures—linking everyday marketplace dishonesty to forgetting the Resurrection (83:4–5)."
      },
      {
        "id": "83-q2",
        "label": "Quran",
        "sourceRef": "Al-Mutaffifin (83:7 & 83:18)",
        "prompt": "What are 'Sijjin' and ''Illiyyun' in Surah Al-Mutaffifin?",
        "options": [
          "The inscribed register of the wicked in the lowest depths (Sijjin) and the elevated register of the righteous witnessed by the nearest angels ('Illiyyun)",
          "Two ancient cities in southern Arabia",
          "Two types of silver coins used in Makkah",
          "Two seasonal winds that blow across the Red Sea"
        ],
        "correctIndex": 0,
        "explanation": "The Surah contrasts Sijjin—the constricted, low register of the wicked—with 'Illiyyun, the exalted, honored register of the righteous."
      },
      {
        "id": "83-q3",
        "label": "Tafsir",
        "sourceRef": "Imam Ash-Shafi'i — Ayah 83:15",
        "prompt": "What profound theological conclusion did Imam Ash-Shafi'i derive from verse 83:15 ('Nay! Surely from their Lord, that Day, they will be veiled')?",
        "options": [
          "Since the wicked are punished by being veiled from Allah, the righteous will be honored with gazing upon their Lord in love and joy",
          "That no human being will ever be resurrected",
          "That angels cannot see the heavens",
          "That Paradise has no rivers or gardens"
        ],
        "correctIndex": 0,
        "explanation": "Imam Ash-Shafi'i reasoned that veiling the wicked from seeing Allah in wrath proves that the believers will be blessed with the Beatific Vision of their Lord."
      },
      {
        "id": "83-q4",
        "label": "Quran",
        "sourceRef": "Al-Mutaffifin (83:25–26 & 29–34)",
        "prompt": "What reversal of roles occurs at the end of Surah Al-Mutaffifin between the criminals and the believers?",
        "options": [
          "In this world the criminals laughed at the believers; in the Hereafter the believers on raised couches will look on and laugh",
          "The believers will forget Paradise and return to Makkah",
          "The criminals will be appointed judges over the righteous",
          "Both groups will remain silent forever"
        ],
        "correctIndex": 0,
        "explanation": "Verses 83:29–34 show the ultimate reversal: those who mocked believers in worldly life will see the believers seated on adorned couches in joy."
      },
      {
        "id": "83-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 83:1–6",
        "prompt": "How does Surah Al-Mutaffifin broaden our understanding of honesty beyond physical scales?",
        "options": [
          "Giving full measure applies to time at work, promises, grading, digital fairness, and fulfilling others' rights as eagerly as we claim our own",
          "Honesty only matters when weighing grain in a market",
          "Small discrepancies are acceptable if no one notices",
          "Economic ethics are unrelated to belief in the Hereafter"
        ],
        "correctIndex": 0,
        "explanation": "Whenever we demand 100% from others (employees, teachers, sellers) while giving 80% in return, we fall into the spirit of tatfif."
      }
    ]
  },
  {
    "number": 84,
    "name": "Al-Inshiqaq",
    "arabicName": "الانشقاق",
    "volume": "Volume 05",
    "theme": "Cosmic Surrender, Human Labor (Kadh) & Stages of Life",
    "questions": [
      {
        "id": "84-q1",
        "label": "Quran",
        "sourceRef": "Al-Inshiqaq (84:6)",
        "prompt": "What universal truth about human existence does Allah state in verse 84:6 ('Innaka kadihun ila Rabbika kadhan famulaqih')?",
        "options": [
          "Every human being is laboring toward their Lord with painstaking exertion and will inevitably meet Him",
          "Human life is meant to be effortless leisure without purpose",
          "Only prophets experience struggle in this world",
          "Death ends all connection between the soul and its Creator"
        ],
        "correctIndex": 0,
        "explanation": "Verse 84:6 reminds us that whether we strive for righteousness or worldly illusions, we are all marching through toil toward an inevitable meeting with Allah."
      },
      {
        "id": "84-q2",
        "label": "Hadith",
        "sourceRef": "Aisha (RA) & The Prophet ﷺ — Ayah 84:8",
        "prompt": "When Aisha (RA) asked how 'an easy reckoning' (Hisaban yasira) fits with the warning that whoever's account is interrogated is destroyed, how did the Prophet (peace be upon him) explain it?",
        "options": [
          "The easy reckoning is merely the Presentation (Al-'Ard), where deeds are displayed without harsh cross-examination",
          "It means no records are kept for believers at all",
          "It applies only to those who never made a single mistake",
          "It means angels skip reading the left-hand register"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet (peace be upon him) clarified that Hisaban yasira is Al-'Ard—a merciful presentation of deeds, whereas detailed interrogation leads to ruin."
      },
      {
        "id": "84-q3",
        "label": "Quran",
        "sourceRef": "Al-Inshiqaq (84:7–12)",
        "prompt": "How are the two groups of people contrasted when receiving their book of deeds in Surah Al-Inshiqaq?",
        "options": [
          "One receives it in his right hand and returns to his people in joy; the other receives it behind his back and cries out for destruction",
          "One receives a scroll of gold and the other receives a scroll of silver",
          "Both receive their records in silence and walk away",
          "One reads his record aloud while the other burns his"
        ],
        "correctIndex": 0,
        "explanation": "Verses 84:7–12 contrast the joyful believer receiving his record in his right hand with the heedless denier receiving his behind his back."
      },
      {
        "id": "84-q4",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas & Mujahid — Ayah 84:19",
        "prompt": "What does the oath 'Latarkabunna tabaqan 'an tabaq' (You will surely embark upon stage after stage) signify in classical tafsir?",
        "options": [
          "The continuous transitions of human existence—from womb to birth, youth to old age, death to resurrection and judgment",
          "Building multi-story stone houses in the desert",
          "Climbing mountain peaks during winter migrations",
          "Learning seven different languages in one lifetime"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas (RA) and Mujahid explain that humanity rides from state to state—never remaining static—moving inexorably through life's stages toward the Hereafter."
      },
      {
        "id": "84-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 84:6",
        "prompt": "Since every human life involves 'Kadh' (strenuous toil), what is the wisest way to direct our daily exertion?",
        "options": [
          "Channel our sweat and energy into what pleases Allah, so our labor ends in joy at meeting Him rather than regret",
          "Avoid all difficult work and wait passively for fate",
          "Spend our strength solely on impressing peers",
          "Assume that worldly exhaustion guarantees spiritual reward without faith"
        ],
        "correctIndex": 0,
        "explanation": "Everyone works hard in this world; the believer aligns that inevitable toil with faith and righteousness so the meeting with Allah is one of relief and joy."
      }
    ]
  },
  {
    "number": 85,
    "name": "Al-Buruj",
    "arabicName": "البروج",
    "volume": "Volume 05",
    "theme": "Faith Under Persecution, Al-Wadud & The Preserved Tablet",
    "questions": [
      {
        "id": "85-q1",
        "label": "Quran",
        "sourceRef": "Al-Buruj (85:4–8)",
        "prompt": "Who were 'Ashab al-Ukhdud' (the Companions of the Trench) mentioned in Surah Al-Buruj?",
        "options": [
          "Tyrants who dug blazing trenches of fire and sat watching as believers were burned alive solely for believing in Allah",
          "Farmers who dug irrigation canals in Yemen",
          "Builders who fortified the walls of Makkah",
          "Travelers who sheltered in a mountain cave"
        ],
        "correctIndex": 0,
        "explanation": "Verses 85:4–8 recount how tyrants burned steadfast believers in a fuel-filled trench, resenting them for nothing except their faith in Allah, the Almighty, the Praiseworthy."
      },
      {
        "id": "85-q2",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 02 — Ayah 85:11",
        "prompt": "In worldly terms the believers in the trench were killed, yet verse 85:11 calls their fate 'Dhalikal-fawzul-kabir' (the Great Triumph). Why?",
        "options": [
          "Because true victory is dying upon uncompromised Tawhid and entering eternal Paradise, not mere physical survival",
          "Because they escaped the fire without any harm",
          "Because they captured the tyrant's treasury",
          "Because history forgot their sacrifice"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Buruj redefines victory: earthly defeat while holding firm to faith is the Supreme Triumph, whereas worldly power built on tyranny ends in ruin."
      },
      {
        "id": "85-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn al-Qayyim — Al-Ghafur Al-Wadud (85:14)",
        "prompt": "How does Imam Ibn al-Qayyim explain the pairing of Allah's names 'Al-Ghafur Al-Wadud' in verse 85:14?",
        "options": [
          "Allah is not only Al-Ghafur (who forgives and erases sin), but also Al-Wadud (who loves the repentant servant with warm affection)",
          "They mean Allah ignores repentance after a major sin",
          "They apply only to angels and not human beings",
          "They indicate that forgiveness removes love"
        ],
        "correctIndex": 0,
        "explanation": "Ibn al-Qayyim highlights the beauty of Al-Ghafur Al-Wadud: when a servant repents—even after grave wrong—Allah both pardons them and embraces them with loving care."
      },
      {
        "id": "85-q4",
        "label": "Quran",
        "sourceRef": "Al-Buruj (85:21–22)",
        "prompt": "Where does Surah Al-Buruj conclude that this honored Qur'an is preserved?",
        "options": [
          "In a Preserved Tablet (Lawh Mahfuz), protected from all alteration and distortion",
          "In a wooden chest buried beneath the sea",
          "In the oral poetry of a single desert tribe",
          "In royal archives that were later lost"
        ],
        "correctIndex": 0,
        "explanation": "Verses 85:21–22 affirm: 'Rather, this is an honored Qur'an, in a Preserved Tablet (Lawh Mahfuz)'—guaranteeing its eternal integrity."
      },
      {
        "id": "85-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 85:12–14",
        "prompt": "What comfort does pairing 'Indeed, the vengeance of your Lord is severe' with 'He is the Forgiving, the Loving' offer a believer?",
        "options": [
          "It assures the oppressed that no tyrant escapes justice, while keeping the door of loving repentance open to anyone who turns back",
          "It suggests that tyrants are never held accountable",
          "It means believers should seek personal revenge in anger",
          "It discourages making du'a for guidance"
        ],
        "correctIndex": 0,
        "explanation": "Divine justice is stern against unrepentant cruelty, yet divine mercy remains warmly open to every soul that repents."
      }
    ]
  },
  {
    "number": 86,
    "name": "At-Tariq",
    "arabicName": "الطارق",
    "volume": "Volume 05",
    "theme": "The Piercing Star, Embryonic Origins & Tested Secrets",
    "questions": [
      {
        "id": "86-q1",
        "label": "Quran",
        "sourceRef": "At-Tariq (86:1–4)",
        "prompt": "After swearing by the sky and 'At-Tariq' (the Piercing Star), what truth does Allah declare in verse 86:4?",
        "options": [
          "There is no soul except that it has over it a guardian protector (angel)",
          "Stars control human destiny without divine command",
          "Only rulers are watched by angels",
          "The night sky has no order or purpose"
        ],
        "correctIndex": 0,
        "explanation": "Verses 86:1–4 swear by the sky and the piercing star to affirm that every single human soul has a divinely appointed guardian watching over it."
      },
      {
        "id": "86-q2",
        "label": "Quran",
        "sourceRef": "At-Tariq (86:5–8)",
        "prompt": "Why does Surah At-Tariq command man to observe from what he was created (an ejected fluid)?",
        "options": [
          "To humble human arrogance and prove that the Creator who originated life from a drop of fluid is fully able to resurrect him",
          "To argue that human beings are superior to angels by birth",
          "To discourage studying biology and medicine",
          "To claim that life came about by random chance"
        ],
        "correctIndex": 0,
        "explanation": "Verses 86:5–8 point to our humble biological origin as irrefutable proof that Allah's power to bring us back to life is effortless."
      },
      {
        "id": "86-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Umar & Ibn Kathir — Ayah 86:9",
        "prompt": "What happens on 'Yawma tubla as-sara'ir' (the Day when secrets are put to the test) in verse 86:9?",
        "options": [
          "The deeply concealed intentions, hidden grudges, and private realities of every heart are exposed and examined",
          "Only spoken words in public courts are reviewed",
          "All hidden sins are permanently ignored without repentance",
          "People are judged solely by their family lineage"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Umar and Ibn Kathir explain that As-Sara'ir are the hidden secrets of the chest—intentions behind worship and private character—which become fully manifest on that Day."
      },
      {
        "id": "86-q4",
        "label": "Quran",
        "sourceRef": "At-Tariq (86:11–14)",
        "prompt": "By the sky that returns rain and the earth that cracks open with growth, how does Allah describe the Qur'an in verses 86:13–14?",
        "options": [
          "It is a decisive statement (Qawlun fasl) and not amusement or jest",
          "It is a collection of seasonal proverbs for entertainment",
          "It is an optional poem for festive gatherings",
          "It is a riddle with no clear meaning"
        ],
        "correctIndex": 0,
        "explanation": "Verses 86:13–14 declare that the Qur'an is a decisive, truth-separating word—never idle amusement."
      },
      {
        "id": "86-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 86:9",
        "prompt": "How should the reality of 'Tubla as-sara'ir' (the testing of inner secrets) guide our daily spiritual life?",
        "options": [
          "It calls us to purify our hidden intentions and private habits, not just polish our outward image before people",
          "It means outward good deeds have no value",
          "It encourages hiding faults from Allah in prayer",
          "It suggests people should judge others' secret motives"
        ],
        "correctIndex": 0,
        "explanation": "Since inner secrets will be tested on the Last Day, true spiritual work begins with purifying the heart's intentions and private conduct."
      }
    ]
  },
  {
    "number": 87,
    "name": "Al-A'la",
    "arabicName": "الأعلى",
    "volume": "Volume 05",
    "theme": "Exalting the Most High, Revelation & Success Through Purification",
    "questions": [
      {
        "id": "87-q1",
        "label": "Hadith",
        "sourceRef": "'Uqbah ibn 'Amir (RA) — Ayah 87:1",
        "prompt": "When 'Sabbihisma Rabbikal-A'la' (87:1) was revealed, where did the Prophet (peace be upon him) instruct the believers to place it in prayer?",
        "options": [
          "In their prostration (Sujud): 'Subhana Rabbiyal-A'la'",
          "Only during the silent pause after Tashahhud",
          "Exclusively before entering the masjid",
          "Only once a year during Eid"
        ],
        "correctIndex": 0,
        "explanation": "As narrated by 'Uqbah ibn 'Amir (RA), the Prophet (peace be upon him) instructed: 'Place it in your Sujud'—giving us the tasbih of prostration."
      },
      {
        "id": "87-q2",
        "label": "Quran",
        "sourceRef": "Al-A'la (87:6)",
        "prompt": "What comforting promise did Allah give the Prophet (peace be upon him) regarding memorizing the Qur'an in verse 87:6?",
        "options": [
          "'We will make you recite, and you will not forget (except what Allah wills)'",
          "'You must write every verse yourself before dawn'",
          "'Only three chapters will remain in memory'",
          "'You will forget each verse after reciting it once'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 87:6 ('Sanuqri'uka fala tansa') reassured the Prophet (peace be upon him) that Allah Himself would preserve revelation in his heart."
      },
      {
        "id": "87-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas & 'Umar ibn 'Abdul-'Aziz — Ayah 87:14–15",
        "prompt": "In classical tafsir, what two dimensions are encompassed by 'Qad aflaha man tazakka' (He has succeeded who purifies himself)?",
        "options": [
          "Purifying the soul from shirk and sin, and purifying wealth (including Zakat al-Fitr before Eid prayer), paired with remembering Allah and praying",
          "Washing one's garments only on Fridays",
          "Retreating from society to live in total silence",
          "Accumulating silver without spending it"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas and 'Umar ibn 'Abdul-'Aziz explained that Tazakka unites inner purification of the heart with charitable purification (such as Zakat al-Fitr), followed by dhikr and salah."
      },
      {
        "id": "87-q4",
        "label": "Quran",
        "sourceRef": "Al-A'la (87:16–19)",
        "prompt": "What contrast does verse 87:16–17 highlight, noting it was also in the earlier scriptures of Ibrahim and Musa?",
        "options": [
          "'But you prefer the worldly life, while the Hereafter is better and more enduring'",
          "'Worldly life is eternal, while the Hereafter is temporary'",
          "'Previous prophets never spoke about the Hereafter'",
          "'Only the people of Makkah are tested with wealth'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 87:16–19 remind us of the timeless prophetic truth: preferring the fleeting world over the enduring Hereafter is the root of human heedlessness."
      },
      {
        "id": "87-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 87:9–10",
        "prompt": "Who truly benefits from reminders according to verses 87:10–11?",
        "options": [
          "The one who has reverential awe (khashyah) of Allah, whereas the wretched one turns away",
          "Only those who already know every legal ruling by heart",
          "Those who seek reminders purely for argument",
          "Nobody benefits unless forced by authority"
        ],
        "correctIndex": 0,
        "explanation": "A reminder transforms the heart that carries reverence for Allah; without humility, even the clearest warning is brushed aside."
      }
    ]
  },
  {
    "number": 88,
    "name": "Al-Ghashiyah",
    "arabicName": "الغاشية",
    "volume": "Volume 05",
    "theme": "The Overwhelming Day, Natural Signs & Limits of Da'wah",
    "questions": [
      {
        "id": "88-q1",
        "label": "Quran",
        "sourceRef": "Al-Ghashiyah (88:1–11)",
        "prompt": "What two contrasting portraits of human faces does Surah Al-Ghashiyah paint on the Overwhelming Day?",
        "options": [
          "Humbled, exhausted, scorched faces of the condemned versus joyful, satisfied faces in an elevated Garden",
          "Faces of kings versus faces of merchants",
          "Sleeping faces versus waking faces",
          "Silent faces versus singing faces"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Ghashiyah contrasts those who laboured in vain and face humiliation with the joyful believers satisfied with their effort in Jannah."
      },
      {
        "id": "88-q2",
        "label": "Quran",
        "sourceRef": "Al-Ghashiyah (88:17–20)",
        "prompt": "Which four empirical signs of creation does Allah invite skeptics to observe in verses 88:17–20?",
        "options": [
          "The camels (how they are created), the sky (how it is raised), the mountains (how they are erected), and the earth (how it is spread out)",
          "The oceans, the forests, the comets, and the wind",
          "Gold mines, coral reefs, waterfalls, and caves",
          "Horses, falcons, palm trees, and rivers"
        ],
        "correctIndex": 0,
        "explanation": "Verses 88:17–20 direct the desert traveler's gaze to four everyday wonders right before their eyes: camels, sky, mountains, and earth."
      },
      {
        "id": "88-q3",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 02 — Ayah 88:17 (Al-Ibil)",
        "prompt": "Why does Allah mention the camel (Al-Ibil) first among these four natural signs?",
        "options": [
          "Because the camel is uniquely engineered for extreme desert survival—storing energy, enduring heat, and crossing dunes with cushioned hooves—right before the Arab observer's eyes",
          "Because camels were the rarest animals in Arabia",
          "Because camels cannot survive without daily river baths",
          "Because camels were only used for royal parades"
        ],
        "correctIndex": 0,
        "explanation": "Classical commentators note that the camel's extraordinary anatomy and serviceability in harsh deserts was a living miracle of design familiar to every listener."
      },
      {
        "id": "88-q4",
        "label": "Quran",
        "sourceRef": "Al-Ghashiyah (88:21–22)",
        "prompt": "How does Allah define the Prophet's role toward those who turn away in verses 88:21–22?",
        "options": [
          "'So remind; you are only a reminder. You are not over them a controller (musaytir)'",
          "'Force every tribe to accept faith by decree'",
          "'Stop speaking to anyone who disagrees'",
          "'Argue with them until they concede'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 88:21–26 establish a foundational principle of da'wah: our duty is sincere, clear reminding—hearts and final judgment belong to Allah alone."
      },
      {
        "id": "88-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 88:21–26",
        "prompt": "What peace does 'You are not over them a controller' bring to anyone sharing faith or advising family?",
        "options": [
          "It frees us from the burden of forcing outcomes—our responsibility is sincere, gentle delivery, while guidance rests with Allah",
          "It means we should never advise anyone at all",
          "It implies truth does not need to be shared clearly",
          "It encourages harshness when people hesitate"
        ],
        "correctIndex": 0,
        "explanation": "Remembering that we are reminders—not controllers of hearts—protects us from burnout, bitterness, and coercion."
      }
    ]
  },
  {
    "number": 89,
    "name": "Al-Fajr",
    "arabicName": "الفجر",
    "volume": "Volume 05",
    "theme": "Sacred Oaths, Fallen Superpowers & The Tranquil Soul",
    "questions": [
      {
        "id": "89-q1",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas & Ibn Kathir — Ayah 89:2 (Layalin 'Ashr)",
        "prompt": "According to Ibn 'Abbas (RA), Ibn Kathir, and the majority of scholars, what do 'the Ten Nights' (Wa layalin 'ashr) in verse 89:2 refer to?",
        "options": [
          "The first ten days/nights of Dhul-Hijjah",
          "The first ten nights of Muharram",
          "The middle ten nights of Sha'ban",
          "The last ten nights of Safar"
        ],
        "correctIndex": 0,
        "explanation": "Scholarly consensus identifies 'Layalin 'Ashr' with the blessed first ten days of Dhul-Hijjah, culminating in the Day of 'Arafah and Eid al-Adha."
      },
      {
        "id": "89-q2",
        "label": "Quran",
        "sourceRef": "Al-Fajr (89:6–14)",
        "prompt": "Which three mighty civilizations are cited in Surah Al-Fajr as examples of arrogance crushed by Allah's watchfulness?",
        "options": [
          "'Ad (Iram of lofty pillars), Thamud (who carved rock in the valley), and Pharaoh (of the stakes)",
          "Rome, Persia, and China",
          "Saba', Madyan, and Nineveh",
          "Athens, Carthage, and Tyre"
        ],
        "correctIndex": 0,
        "explanation": "Verses 89:6–14 recount 'Ad, Thamud, and Pharaoh—each unmatched in architectural or military might, yet swept away when they spread corruption."
      },
      {
        "id": "89-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir — Ayah 89:15–16",
        "prompt": "What common human delusion about wealth and poverty does Allah refute in verses 89:15–17?",
        "options": [
          "Assuming wealth means Allah has honored you and restricted provision means He has humiliated you—when both are actually tests (ibtila')",
          "Assuming wealth is forbidden for believers",
          "Assuming poverty is a permanent punishment",
          "Assuming provision depends solely on luck"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir explains that neither abundance nor scarcity is a measure of Allah's love or displeasure; honor lies in obedience and compassion (honoring the orphan and feeding the poor)."
      },
      {
        "id": "89-q4",
        "label": "Quran",
        "sourceRef": "Al-Fajr (89:27–30)",
        "prompt": "What tender invitation closes Surah Al-Fajr for 'An-Nafs al-Mutma'innah' (the reassured, tranquil soul)?",
        "options": [
          "'Return to your Lord, well-pleased and pleasing [to Him], and enter among My [righteous] servants, and enter My Paradise'",
          "'Wait outside the gates until the stars fade'",
          "'Return to the earth to rebuild your cities'",
          "'Keep your wealth as proof of your rank'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 89:27–30 offer one of the Qur'an's sweetest endings—the tranquil soul welcomed back to its Lord, pleased and pleasing, entering Paradise."
      },
      {
        "id": "89-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 89:15–20",
        "prompt": "Instead of measuring divine favor by bank balances, what moral test does Surah Al-Fajr highlight immediately after verses 15–16?",
        "options": [
          "How we treat the orphan, whether we encourage feeding the poor, and whether we resist greedy attachment to wealth",
          "How many monuments we can build in our lifetime",
          "Whether we avoid all commercial trade",
          "How loudly we boast about our generosity"
        ],
        "correctIndex": 0,
        "explanation": "Verses 89:17–20 expose the real measure: true honor is shown in mercy toward the vulnerable and detachment from greed."
      }
    ]
  },
  {
    "number": 90,
    "name": "Al-Balad",
    "arabicName": "البلد",
    "volume": "Volume 05",
    "theme": "Human Struggle (Kabad) & Scaling the Steep Pass of Mercy",
    "questions": [
      {
        "id": "90-q1",
        "label": "Quran",
        "sourceRef": "Al-Balad (90:1–4)",
        "prompt": "After swearing by the sacred city of Makkah and by parent and child, what fundamental law of earthly life does Allah declare in verse 90:4?",
        "options": [
          "'We have certainly created man into hardship and struggle (kabad)'",
          "'We have created man solely for effortless comfort'",
          "'Only travelers experience fatigue in this world'",
          "'Wealth removes every human trial'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 90:4 ('Laqad khalaqnal-insana fi kabad') teaches that toil, testing, and moral struggle are built into earthly existence."
      },
      {
        "id": "90-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas & Al-Hasan al-Basri — Ayah 90:4",
        "prompt": "How do Ibn 'Abbas (RA) and Al-Hasan al-Basri explain the word 'Kabad' in Surah Al-Balad?",
        "options": [
          "Continuous struggle, strain, and toil from birth through earning a livelihood, illness, old age, and death—for true ease exists only in Paradise",
          "A brief afternoon nap after work",
          "A specific festival celebrated in Makkah",
          "A type of desert stone used for building"
        ],
        "correctIndex": 0,
        "explanation": "Classical scholars explain that kabad captures the relentless moral and physical exertion of life, reminding believers not to expect uninterrupted ease before Jannah."
      },
      {
        "id": "90-q3",
        "label": "Quran",
        "sourceRef": "Al-Balad (90:11–16)",
        "prompt": "What does Surah Al-Balad define as breaking through 'Al-'Aqabah' (the steep uphill pass)?",
        "options": [
          "Freeing a captive/slave, or feeding on a day of severe hunger an orphan of near relation or a destitute person in misery",
          "Climbing Mount Uhud without water",
          "Hoarding gold for future generations",
          "Winning an argument in the city square"
        ],
        "correctIndex": 0,
        "explanation": "Verses 90:11–16 define the steep moral climb as liberating the oppressed and feeding the vulnerable during times of scarcity."
      },
      {
        "id": "90-q4",
        "label": "Quran",
        "sourceRef": "Al-Balad (90:17–18)",
        "prompt": "Alongside faith, what two qualities do the 'Companions of the Right' (Ashab al-Maymanah) mutually advise one another toward in verse 90:17?",
        "options": [
          "Patience (sabr) and compassion/mercy (marhamah)",
          "Silence and solitude",
          "Rivalry and pride",
          "Secrecy and suspicion"
        ],
        "correctIndex": 0,
        "explanation": "Verse 90:17 pairs faith with mutual counsel to patience and compassion—making mercy a communal standard."
      },
      {
        "id": "90-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 90:11–17",
        "prompt": "Why does Surah Al-Balad describe social justice and charity as a 'steep uphill pass' (Al-'Aqabah)?",
        "options": [
          "Because generosity and defending the vulnerable require conquering the ego's natural greed and comfort",
          "Because charity is only valid if performed on a mountain",
          "Because helping others is meant to be impossible",
          "Because only wealthy rulers can climb it"
        ],
        "correctIndex": 0,
        "explanation": "Scaling Al-'Aqabah means pushing past selfishness to lift someone else's burden—the hardest yet most rewarding climb of the soul."
      }
    ]
  },
  {
    "number": 91,
    "name": "Ash-Shams",
    "arabicName": "الشمس",
    "volume": "Volume 05",
    "theme": "Eleven Cosmic Oaths & Purification of the Soul (Tazkiyah)",
    "questions": [
      {
        "id": "91-q1",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Al-Qurtubi — Ayah 91:1–7",
        "prompt": "What structural distinction makes the opening of Surah Ash-Shams unique in the entire Qur'an?",
        "options": [
          "It contains eleven consecutive divine oaths (sun, moon, day, night, sky, earth, soul, etc.) leading to one central verdict on the human soul",
          "It is the longest Surah in Juz 'Amma",
          "It contains no oaths at all",
          "It was revealed entirely after the Hijrah"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and Al-Qurtubi highlight that nowhere else in the Qur'an do eleven consecutive cosmic oaths converge on a single declaration about purifying the soul."
      },
      {
        "id": "91-q2",
        "label": "Quran",
        "sourceRef": "Ash-Shams (91:7–10)",
        "prompt": "What monumental verdict does Allah deliver in verses 91:9–10 after swearing by the soul and its moral discernment?",
        "options": [
          "'He has certainly succeeded who purifies it (zakkaha), and he has failed who corrupts/buries it (dassaha)'",
          "'Success belongs only to those who conquer empires'",
          "'The soul has no capacity to distinguish right from wrong'",
          "'Good and evil are identical in outcome'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 91:7–10 affirm that Allah inspired the soul with awareness of both wickedness and righteousness, and eternal success rests on purifying it."
      },
      {
        "id": "91-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas (RA) — Ayah 91:9–10",
        "prompt": "How does Ibn 'Abbas (RA) explain the contrast between 'Zakkaha' and 'Dassaha'?",
        "options": [
          "Zakkaha means elevating and purifying the soul through obedience and virtue, while Dassaha comes from burying—like burying one's conscience beneath sin",
          "Zakkaha means hiding wealth, while Dassaha means spending it",
          "Both words mean the exact same action",
          "They refer exclusively to agricultural irrigation"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas (RA) notes that dassaha evokes burying something in the dirt—the tragedy of a person who smothers their own innate conscience under sin."
      },
      {
        "id": "91-q4",
        "label": "Quran",
        "sourceRef": "Ash-Shams (91:11–15)",
        "prompt": "Which ancient people serve as the cautionary example of soul-corruption at the end of Surah Ash-Shams?",
        "options": [
          "Thamud, who transgressed, rejected their messenger Salih, and hamstrung the sacred She-Camel",
          "The people of Saba', who built the Marib dam",
          "The companions of the Cave",
          "The residents of Yathrib before Islam"
        ],
        "correctIndex": 0,
        "explanation": "Verses 91:11–15 recount how Thamud's arrogance led them to hamstring Allah's She-Camel, resulting in their total destruction."
      },
      {
        "id": "91-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 91:9–10",
        "prompt": "Why is the real battle of human success located 'within your own breast' in Surah Ash-Shams?",
        "options": [
          "Because external circumstances cannot ruin a purified soul, whereas unchecked inner corruption destroys a person from within",
          "Because external actions have no connection to the heart",
          "Because nobody can ever change their habits",
          "Because society is solely responsible for personal choices"
        ],
        "correctIndex": 0,
        "explanation": "True success is inner cultivation (tazkiyah)—tending the garden of the heart daily through repentance, dhikr, and obedience."
      }
    ]
  },
  {
    "number": 92,
    "name": "Al-Layl",
    "arabicName": "الليل",
    "volume": "Volume 05",
    "theme": "Diverse Human Strivings, Ease vs. Hardship & Pure Sincerity",
    "questions": [
      {
        "id": "92-q1",
        "label": "Quran",
        "sourceRef": "Al-Layl (92:4)",
        "prompt": "After swearing by the enveloping night, the shining day, and the creation of male and female, what does Allah declare in verse 92:4?",
        "options": [
          "'Indeed, your efforts are diverse (Inna sa'yakum lashatta)'",
          "'All human beings pursue the exact same goal'",
          "'Human effort has no effect on destiny'",
          "'Only daytime work is counted'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 92:4 observes that humanity strives in sharply contrasting directions—some toward Paradise, others toward ruin."
      },
      {
        "id": "92-q2",
        "label": "Quran",
        "sourceRef": "Al-Layl (92:5–10)",
        "prompt": "What three traits lead Allah to 'ease a person toward ease' (Fasanuyassiruhu lil-yusra) in verses 92:5–7?",
        "options": [
          "Giving generously, fearing Allah (taqwa), and affirming the best reward (Al-Husna)",
          "Withholding charity, boasting of self-sufficiency, and denying the best",
          "Traveling alone, avoiding family, and remaining silent",
          "Collecting titles, debating rivals, and hoarding gold"
        ],
        "correctIndex": 0,
        "explanation": "Verses 92:5–10 contrast the generous, God-conscious believer whose path to goodness is eased with the stingy, arrogant denier whose path to hardship is eased."
      },
      {
        "id": "92-q3",
        "label": "Tafsir",
        "sourceRef": "Classical Mufassirun — Ayah 92:17–21 (Al-Atqa)",
        "prompt": "Who do classical commentators unanimously identify as the prime embodiment of 'Al-Atqa' (the most pious) in verses 92:17–21?",
        "options": [
          "Abu Bakr as-Siddiq (RA), who spent his wealth freeing tortured slaves solely seeking the Countenance of his Lord",
          "Qarun, who displayed his treasures before his people",
          "Abraha, who marched toward Makkah",
          "A poet from the tribe of Thamud"
        ],
        "correctIndex": 0,
        "explanation": "Classical mufassirun agree that Abu Bakr (RA) exemplifies these verses—giving purely to purify himself and seeking Allah's Face without expecting any worldly return."
      },
      {
        "id": "92-q4",
        "label": "Quran",
        "sourceRef": "Al-Layl (92:20–21)",
        "prompt": "What motive defines the truly righteous giver in verse 92:20, and what is Allah's promise to him in verse 92:21?",
        "options": [
          "Seeking only the Countenance of his Lord, the Most High—and he will surely be well pleased (walasawfa yarda)",
          "Seeking public praise and repayment from the recipients",
          "Seeking political office in Makkah",
          "Seeking to cancel old business debts"
        ],
        "correctIndex": 0,
        "explanation": "Verses 92:19–21 highlight pure sincerity: giving not to repay a favor, but solely for Allah's Face—ending with the promise of complete satisfaction."
      },
      {
        "id": "92-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 92:5–7",
        "prompt": "How does Surah Al-Layl's 'equation of ease' encourage us when we feel stuck in spiritual struggle?",
        "options": [
          "When we take sincere steps of generosity, taqwa, and faith, Allah Himself opens and smooths the path toward lasting peace",
          "Ease only comes when we stop giving charity",
          "Spiritual ease requires zero personal effort",
          "Only wealthy donors can experience Allah's help"
        ],
        "correctIndex": 0,
        "explanation": "Generosity and God-consciousness unlock divine facilitation—making righteousness feel lighter and sweeter over time."
      }
    ]
  },
  {
    "number": 93,
    "name": "Ad-Duha",
    "arabicName": "الضحى",
    "volume": "Volume 05",
    "theme": "Divine Reassurance in Darkness & Care for the Vulnerable",
    "questions": [
      {
        "id": "93-q1",
        "label": "Quran",
        "sourceRef": "Ad-Duha (93:1–3)",
        "prompt": "When a pause in revelation led mockers to claim the Prophet (peace be upon him) had been forsaken, what did Allah swear in verses 93:1–3?",
        "options": [
          "'By the morning brightness, and by the night when it grows still: your Lord has not taken leave of you, nor has He detested you'",
          "'By the desert wind: you must leave Makkah tonight'",
          "'By the mountains: revelation has ended forever'",
          "'By the sea: no more verses will come'"
        ],
        "correctIndex": 0,
        "explanation": "Surah Ad-Duha (93:1–3) is an intimate, healing reassurance: silence is not abandonment."
      },
      {
        "id": "93-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Classical Mufassirun — Ayah 93:1–2",
        "prompt": "Why does Allah pair the radiant morning sun (Ad-Duha) with the still, quiet night (Al-Layli idha saja) at the start of this Surah?",
        "options": [
          "Just as night gives the earth gentle rest before dawn, a quiet pause in revelation allows the soul to rest rather than signaling divine anger",
          "Because prayer is forbidden during daylight",
          "Because the night is always a sign of punishment",
          "Because the sun and night never alternate"
        ],
        "correctIndex": 0,
        "explanation": "Classical commentators note the psychological wisdom of pairing Ad-Duha with Al-Layl: both light and quiet stillness are part of Allah's caring design."
      },
      {
        "id": "93-q3",
        "label": "Quran",
        "sourceRef": "Ad-Duha (93:6–8)",
        "prompt": "Which three past blessings does Allah remind the Prophet (peace be upon him) of as proof of His unbroken care?",
        "options": [
          "Finding him an orphan and giving him refuge, finding him unaware/lost and guiding him, and finding him poor and enriching him",
          "Giving him a stone palace, a fleet of ships, and an army",
          "Making him a king of Persia, Rome, and Yemen",
          "Granting him exemption from all trials"
        ],
        "correctIndex": 0,
        "explanation": "Verses 93:6–8 anchor future hope in past mercy: the One who sheltered, guided, and enriched you before will never abandon you now."
      },
      {
        "id": "93-q4",
        "label": "Quran",
        "sourceRef": "Ad-Duha (93:9–11)",
        "prompt": "How does Surah Ad-Duha translate gratitude for past divine care into ethical action in verses 93:9–11?",
        "options": [
          "Do not oppress the orphan, do not repel the petitioner/asker, and proclaim the favor of your Lord",
          "Keep all blessings secret and avoid the poor",
          "Build high walls around your home",
          "Refuse to speak to travelers"
        ],
        "correctIndex": 0,
        "explanation": "Verses 93:9–11 link our own vulnerability (once orphaned, seeking, poor) to gentle, dignified compassion toward orphans and those in need."
      },
      {
        "id": "93-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 93:3–8",
        "prompt": "When a believer goes through a season of spiritual dryness or unanswered-feeling silence, what remedy does Surah Ad-Duha offer?",
        "options": [
          "Remember Allah's past rescues in your life and trust that the Hereafter—and what lies ahead—is better than what has passed",
          "Assume Allah is angry and stop praying",
          "Compare your life to worldly celebrities",
          "Wait passively without gratitude"
        ],
        "correctIndex": 0,
        "explanation": "Looking back at how Allah carried us through earlier storms restores certainty that He is still carrying us through the present night."
      }
    ]
  },
  {
    "number": 94,
    "name": "Ash-Sharh",
    "arabicName": "الشرح",
    "volume": "Volume 05",
    "theme": "Expansion of the Chest & The Infallible Formula of Relief",
    "questions": [
      {
        "id": "94-q1",
        "label": "Quran",
        "sourceRef": "Ash-Sharh (94:1–4)",
        "prompt": "What three personal favors does Allah recount to console the Prophet (peace be upon him) in verses 94:1–4?",
        "options": [
          "Expanding his breast (inshirah as-sadr), removing his heavy burden, and raising high his renown/mention",
          "Granting him silver mines, tall fortresses, and long life",
          "Removing all opposition in Makkah immediately",
          "Giving him wings to travel the heavens daily"
        ],
        "correctIndex": 0,
        "explanation": "Verses 94:1–4 remind the Prophet (peace be upon him) that Allah opened his heart to light, lifted crushing weight from his back, and elevated his name."
      },
      {
        "id": "94-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas (RA) — Ayah 94:5–6",
        "prompt": "What famous Arabic grammatical insight did Ibn 'Abbas (RA) draw from the repetition 'Inna ma'al-'usri yusra' (94:5–6)?",
        "options": [
          "Al-'Usr (hardship) is definite (with Al-) so both verses refer to the same single hardship, while Yusra (ease) is indefinite—meaning two eases accompany one hardship",
          "Both hardship and ease are indefinite and equal in number",
          "Ease only arrives fifty years after hardship ends",
          "The two verses contradict each other"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas (RA) famously declared: 'One hardship will never defeat two eases!'—pointing to the definite singular al-'usr versus the indefinite, doubled yusran."
      },
      {
        "id": "94-q3",
        "label": "Tafsir",
        "sourceRef": "Qatadah & Mujahid — Ayah 94:4",
        "prompt": "How did Qatadah and Mujahid illustrate Allah's promise 'And We raised high for you your renown' (Wa rafa'na laka dhikrak)?",
        "options": [
          "Whenever Allah is mentioned in the Shahadah, Adhan, or Khutbah across the world, His Messenger Muhammad (peace be upon him) is mentioned alongside Him",
          "Only historians in Madinah remembered his name",
          "His name was carved on desert cliffs",
          "It applied only during his lifetime"
        ],
        "correctIndex": 0,
        "explanation": "Five times a day across every continent, the Adhan and Shahadah proclaim Allah's Oneness alongside the prophethood of Muhammad (peace be upon him)."
      },
      {
        "id": "94-q4",
        "label": "Quran",
        "sourceRef": "Ash-Sharh (94:7–8)",
        "prompt": "What does Allah instruct the believer to do in verses 94:7–8 once daily duties are completed?",
        "options": [
          "'So when you have finished [your duties], then stand up [for worship/striving], and to your Lord direct your longing'",
          "'Retire completely from worship once your work is done'",
          "'Seek praise from neighbors for your efforts'",
          "'Spend the rest of the night counting your gains'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 94:7–8 teach continuous spiritual momentum: when one duty ends, turn to worship and direct all longing solely toward Allah."
      },
      {
        "id": "94-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 94:5–6",
        "prompt": "Why is it significant that the Qur'an says 'WITH hardship is ease' (ma'al-'usr) rather than merely 'after hardship'?",
        "options": [
          "Divine relief, strength, and hidden mercy accompany the believer right inside the trial, not only after it finishes",
          "Hardship is just an illusion that doesn't exist",
          "Believers should never feel sorrow during trials",
          "Ease means avoiding all responsibility"
        ],
        "correctIndex": 0,
        "explanation": "'Ma'a' (with) means Allah's sustaining ease is already woven into the middle of the storm."
      }
    ]
  },
  {
    "number": 95,
    "name": "At-Tin",
    "arabicName": "التين",
    "volume": "Volume 05",
    "theme": "Sacred Prophetic Geographies, Ahsan Taqwim & Divine Justice",
    "questions": [
      {
        "id": "95-q1",
        "label": "Tafsir",
        "sourceRef": "Ibn 'Abbas & Ibn Kathir — Ayah 95:1–3",
        "prompt": "What three centers of monotheistic revelation are represented by the oaths 'By the fig and the olive, Mount Sinai, and this secure city'?",
        "options": [
          "The Levant/Jerusalem (Isa), Mount Sinai (Musa), and Makkah (Muhammad, peace be upon them all)",
          "Egypt, Persia, and India",
          "Yemen, Oman, and Bahrain",
          "Athens, Rome, and Alexandria"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas and Ibn Kathir explain that the fig/olive land, Tur Sinin, and Al-Balad al-Amin evoke the three great abodes of prophetic revelation."
      },
      {
        "id": "95-q2",
        "label": "Quran",
        "sourceRef": "At-Tin (95:4–6)",
        "prompt": "In what state did Allah create humanity (95:4), and what preserves a person from falling to 'the lowest of the low' (95:5–6)?",
        "options": [
          "Created in the best of molds (ahsani taqwim); preserved only by faith and righteous deeds, which bring an uninterrupted reward",
          "Created in weakness; preserved by wealth and status",
          "Created without intellect; preserved by physical strength",
          "Created equal to stones; preserved by lineage"
        ],
        "correctIndex": 0,
        "explanation": "Verses 95:4–6 declare human nobility in creation (ahsan taqwim), warning that rejecting faith degrades us unless we hold fast to Iman and righteous action."
      },
      {
        "id": "95-q3",
        "label": "Tafsir",
        "sourceRef": "Mujahid & Classical Scholars — Ayah 95:4",
        "prompt": "What does 'Ahsani Taqwim' encompass according to Mujahid and classical exegetes?",
        "options": [
          "Upright stature, balanced beauty, intellect, conscience, and the spiritual capacity to know and worship Allah",
          "Only physical height and speed",
          "The ability to fly across oceans",
          "Immunity from aging or illness"
        ],
        "correctIndex": 0,
        "explanation": "Humanity's 'best of molds' unites physical proportion with moral reason and spiritual receptivity to divine guidance."
      },
      {
        "id": "95-q4",
        "label": "Quran",
        "sourceRef": "At-Tin (95:7–8)",
        "prompt": "What rhetorical question closes Surah At-Tin in verse 95:8?",
        "options": [
          "'Is not Allah the most just of judges (Ahkam al-Hakimin)?'",
          "'Who will rule the markets of Makkah?'",
          "'How many olives grow on a single tree?'",
          "'Why do seasons change every year?'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 95:8 affirms absolute divine justice: because Allah is the Most Just of Judges, accountability on the Day of Judgment is both necessary and perfect."
      },
      {
        "id": "95-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 95:4–6",
        "prompt": "What does Surah At-Tin teach us about human dignity and self-worth?",
        "options": [
          "Our dignity is a sacred gift from Allah that rises through faith and good character, and falls only when we surrender to base desires",
          "Human worth is determined by social media popularity",
          "Once someone makes a mistake, they can never rise again",
          "Intellect alone guarantees moral excellence without faith"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing that Allah fashioned us in ahsani taqwim inspires both gratitude and moral responsibility."
      }
    ]
  },
  {
    "number": 96,
    "name": "Al-'Alaq",
    "arabicName": "العلق",
    "volume": "Volume 05",
    "theme": "First Revelation (Iqra'), Knowledge in Allah's Name & Sujud",
    "questions": [
      {
        "id": "96-q1",
        "label": "Quran",
        "sourceRef": "Al-'Alaq (96:1–5)",
        "prompt": "What were the very first verses revealed to the Prophet Muhammad (peace be upon him) in Cave Hira?",
        "options": [
          "'Read in the name of your Lord who created—created man from a clinging substance ('alaq). Read, and your Lord is the Most Generous, who taught by the pen'",
          "'Stand up at night and pray until dawn'",
          "'Travel to Madinah before winter arrives'",
          "'By time, indeed mankind is in loss'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 96:1–5 mark the historic opening of revelation—anchoring literacy, learning, and the pen in the name of the Creator."
      },
      {
        "id": "96-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & As-Sa'di — Ayah 96:1",
        "prompt": "Why is it crucial that the command 'Iqra'!' (Read!) is immediately followed by 'Bismi Rabbika' (In the name of your Lord)?",
        "options": [
          "Because knowledge detached from reverence for Allah can breed arrogance, whereas knowledge pursued in His name refines conscience and serves humanity",
          "Because only religious scholars are allowed to read",
          "Because secular literacy is forbidden",
          "Because reading should only happen in caves"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and As-Sa'di emphasize that 'Bismi Rabbika' tethers intellect to humility and moral purpose."
      },
      {
        "id": "96-q3",
        "label": "Quran",
        "sourceRef": "Al-'Alaq (96:6–8)",
        "prompt": "According to verse 96:6–7, what causes a human being to transgress bounds?",
        "options": [
          "Seeing himself as self-sufficient (istighna') and forgetting that to Allah is the return",
          "Asking too many questions about science",
          "Living in poverty without wealth",
          "Traveling across the desert"
        ],
        "correctIndex": 0,
        "explanation": "Verses 96:6–8 diagnose human tyranny: the illusion of self-sufficiency makes the ego forget its Creator and its inevitable return to Him."
      },
      {
        "id": "96-q4",
        "label": "Quran",
        "sourceRef": "Al-'Alaq (96:19)",
        "prompt": "How does Surah Al-'Alaq command the believer to respond to the arrogant oppressor who tries to forbid prayer?",
        "options": [
          "'No! Do not obey him. But prostrate and draw near [to Allah] (wasjud waqtarib)'",
          "'Stop praying in public permanently'",
          "'Negotiate a compromise with the oppressor'",
          "'Respond with insults in the streets'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 96:19 concludes with a timeless prescription for spiritual resilience: refuse to obey tyranny, bow your forehead in Sujud, and draw near to Allah."
      },
      {
        "id": "96-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 96:19",
        "prompt": "What paradox of closeness to Allah does 'Prostrate and draw near' reveal?",
        "options": [
          "The lower the believer bows in humble prostration on the ground, the higher the soul rises in nearness to Allah",
          "Closeness to Allah is achieved by standing taller than others",
          "Prostration is only symbolic and not physical",
          "Drawing near to Allah requires leaving all daily duties"
        ],
        "correctIndex": 0,
        "explanation": "In Sujud, the seat of human pride (the forehead) touches the earth—and precisely there, the servant is closest to the Most High."
      }
    ]
  },
  {
    "number": 97,
    "name": "Al-Qadr",
    "arabicName": "القدر",
    "volume": "Volume 05",
    "theme": "The Night of Decree, Descent of Angels & Crystalline Peace",
    "questions": [
      {
        "id": "97-q1",
        "label": "Quran",
        "sourceRef": "Al-Qadr (97:1–3)",
        "prompt": "What two monumental truths about 'Laylat al-Qadr' (the Night of Decree) are stated in verses 97:1–3?",
        "options": [
          "The Qur'an was sent down during it, and that single night is better than a thousand months",
          "It occurs only once every century and lasts for three days",
          "Fasting is forbidden during that night",
          "Only prophets are permitted to stay awake in it"
        ],
        "correctIndex": 0,
        "explanation": "Verses 97:1–3 reveal that the Qur'an descended on Laylat al-Qadr and that worship on this one night outweighs a thousand months (over 83 years)."
      },
      {
        "id": "97-q2",
        "label": "Quran",
        "sourceRef": "Al-Qadr (97:4–5)",
        "prompt": "Who descends during Laylat al-Qadr by permission of their Lord, and what atmosphere endures until dawn?",
        "options": [
          "The angels and the Spirit (Jibril) descend for every matter, and it is pure Peace (Salam) until the emergence of dawn",
          "Storm clouds and thunderbolts descend without pause",
          "Only earthly travelers walk the streets",
          "The stars vanish before midnight"
        ],
        "correctIndex": 0,
        "explanation": "Verses 97:4–5 describe heaven opening as angels and Jibril (Ar-Ruh) descend, enveloping the earth in spiritual peace until Fajr."
      },
      {
        "id": "97-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Az-Zajjaj — Meaning of Al-Qadr",
        "prompt": "Which dimensions of meaning do classical scholars like Ibn Kathir and Az-Zajjaj note in the word 'Qadr'?",
        "options": [
          "Honor/High Stature (Sharaf) and Decree/Destiny (Taqdir), as annual decrees are assigned and worshipers gain immense nobility",
          "Only physical weight and measurement",
          "Only financial debt",
          "A type of desert rainfall"
        ],
        "correctIndex": 0,
        "explanation": "Classical mufassirun highlight both meanings: it is a night of supreme honor and a night when divine decrees for the coming year are entrusted to the angels."
      },
      {
        "id": "97-q4",
        "label": "Tafsir",
        "sourceRef": "As-Sa'di — Ayah 97:3",
        "prompt": "How does Imam As-Sa'di explain 'better than a thousand months' in practical terms?",
        "options": [
          "Sincere deeds—prayer, charity, Qur'an recitation, and repentance—on this single night outweigh equivalent deeds over 83 years and 4 months without it",
          "It means a person ages 83 years in one night",
          "It means prayers on other nights are not accepted",
          "It applies only to daytime work"
        ],
        "correctIndex": 0,
        "explanation": "As-Sa'di explains that Allah multiplies the spiritual weight of worship on Laylat al-Qadr beyond an entire lifetime of ordinary months."
      },
      {
        "id": "97-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 97:5",
        "prompt": "How can a seeker prepare their heart to receive the 'Peace until dawn' (Salam) of Laylat al-Qadr?",
        "options": [
          "By clearing away grudges, slowing down distractions, and spending the night in sincere prayer, Qur'an, and heartfelt du'a",
          "By waiting for a physical sign before starting any worship",
          "By arguing over the exact calendar date instead of worshipping",
          "By sleeping through the last ten nights"
        ],
        "correctIndex": 0,
        "explanation": "The peace of Laylat al-Qadr is tasted by hearts that empty themselves of noise and turn sincerely to Allah throughout the last ten nights."
      }
    ]
  },
  {
    "number": 98,
    "name": "Al-Bayyinah",
    "arabicName": "البينة",
    "volume": "Volume 05",
    "theme": "Clear Evidence, Pure Sincerity (Ikhlas) & Best of Creation",
    "questions": [
      {
        "id": "98-q1",
        "label": "Quran",
        "sourceRef": "Al-Bayyinah (98:1–3)",
        "prompt": "What is 'Al-Bayyinah' (the Clear Evidence) sent by Allah to resolve the confusion of both the People of the Scripture and the polytheists?",
        "options": [
          "A Messenger from Allah (Muhammad, peace be upon him) reciting purified scriptures containing upright, just laws",
          "A golden tablet discovered in a cave",
          "A lunar eclipse lasting seven nights",
          "A treaty signed by desert merchants"
        ],
        "correctIndex": 0,
        "explanation": "Verses 98:1–3 define the Clear Proof as the Messenger of Allah reciting purified pages (suhufan mutahharah) free of corruption and falsehood."
      },
      {
        "id": "98-q2",
        "label": "Quran",
        "sourceRef": "Al-Bayyinah (98:5)",
        "prompt": "Into what three core commands does verse 98:5 distill the eternal essence of true religion?",
        "options": [
          "Worshipping Allah with pure sincerity (ikhlas) inclining to truth, establishing the prayer, and giving Zakah",
          "Accumulating wealth, building monuments, and fasting once a year",
          "Debating theology, isolating from family, and traveling",
          "Memorizing poetry, trading spices, and wearing white"
        ],
        "correctIndex": 0,
        "explanation": "Verse 98:5 summarizes the straight religion (Din al-Qayyimah): sincere monotheistic worship, consistent prayer, and purifying charity."
      },
      {
        "id": "98-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir — Ayah 98:2–3",
        "prompt": "How does Imam Ibn Kathir explain 'Suhufan Mutahharah' (purified scriptures) and 'Kutubun Qayyimah'?",
        "options": [
          "Scriptures elevated above falsehood, doubt, and distortion, containing upright, balanced laws that preserve human dignity and justice",
          "Scrolls washed with rainwater before reading",
          "Books locked away from ordinary believers",
          "Temporary notes meant for a single tribe"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir notes that both the revelation's purity (mutahharah) and its upright, just guidance (qayyimah) leave no excuse for division."
      },
      {
        "id": "98-q4",
        "label": "Quran",
        "sourceRef": "Al-Bayyinah (98:7–8)",
        "prompt": "How does Allah describe those who believe and do righteous deeds in verses 98:7–8?",
        "options": [
          "They are 'the best of creation' (Khayr al-Bariyyah), rewarded with Gardens of perpetual residence—Allah pleased with them and they with Him",
          "They are merely spared punishment without any reward",
          "They are honored only in earthly history books",
          "They are tested forever without peace"
        ],
        "correctIndex": 0,
        "explanation": "Verses 98:7–8 contrast the worst of creation with 'Khayr al-Bariyyah'—believers of righteous action who attain mutual pleasure with Allah."
      },
      {
        "id": "98-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 98:5",
        "prompt": "Why does Surah Al-Bayyinah place 'sincerity to Allah in religion' (mukhlishina lahud-din) before prayer and Zakah?",
        "options": [
          "Because sincerity is the soul of every act of worship—without it, outward rituals lose their spiritual weight",
          "Because sincerity replaces the need to pray",
          "Because Zakah is only for scholars",
          "Because outward actions do not matter at all"
        ],
        "correctIndex": 0,
        "explanation": "Ikhlas is the root; prayer and charity are its living branches. Both inward purity and outward obedience belong together."
      }
    ]
  },
  {
    "number": 99,
    "name": "Az-Zalzalah",
    "arabicName": "الزلزلة",
    "volume": "Volume 05",
    "theme": "The Terminal Earthquake, Earth's Testimony & Atom-Weight Justice",
    "questions": [
      {
        "id": "99-q1",
        "label": "Quran",
        "sourceRef": "Az-Zalzalah (99:1–5)",
        "prompt": "What astonishing role will the earth itself play on the Day of its final earthquake according to verses 99:4–5?",
        "options": [
          "It will report its news (tuhaddithu akhbaraha)—testifying to everything done upon its surface by Allah's command",
          "It will remain completely silent while angels speak",
          "It will turn into water and vanish before any reckoning",
          "It will testify only about kings and generals"
        ],
        "correctIndex": 0,
        "explanation": "Verses 99:4–5 reveal that the very ground beneath our feet will become a vocal witness, reporting every deed committed upon it."
      },
      {
        "id": "99-q2",
        "label": "Hadith",
        "sourceRef": "Ibn Kathir — Prophetic Explanation of Ayah 99:4",
        "prompt": "When the Prophet (peace be upon him) asked, 'Do you know what its news is?' regarding verse 99:4, how did he explain it?",
        "options": [
          "'Its news is that it will bear witness against every servant, male or female, about what they did on its surface: You did such-and-such on such-and-such a day'",
          "'Its news is the depth of its oceans'",
          "'Its news is the number of mountains'",
          "'Its news is hidden even from the Day of Judgment'"
        ],
        "correctIndex": 0,
        "explanation": "As quoted by Ibn Kathir, the Prophet (peace be upon him) explained that the earth will testify with exact dates and details of human deeds."
      },
      {
        "id": "99-q3",
        "label": "Quran",
        "sourceRef": "Az-Zalzalah (99:7–8)",
        "prompt": "What standard of precision in divine accounting is declared in the closing two verses of Surah Az-Zalzalah?",
        "options": [
          "Whoever does an atom's weight (mithqala dharrah) of good will see it, and whoever does an atom's weight of evil will see it",
          "Only major deeds are weighed; small acts are ignored",
          "Good deeds are counted only in public",
          "Small sins never appear in the record"
        ],
        "correctIndex": 0,
        "explanation": "Verses 99:7–8 establish absolute, microscopic justice: not even an atom's weight of kindness or harm is overlooked."
      },
      {
        "id": "99-q4",
        "label": "Tafsir",
        "sourceRef": "Sa'id ibn Jubayr — Al-Jami'ah (99:7–8)",
        "prompt": "Why did scholars call verses 99:7–8 'Al-Jami'ah' (the Comprehensive), as noted by Sa'id ibn Jubayr?",
        "options": [
          "Because they taught believers never to belittle any small act of good or tolerate any minor sin",
          "Because they summarize all rules of inheritance",
          "Because they list every prophet by name",
          "Because they were recited only at Friday gatherings"
        ],
        "correctIndex": 0,
        "explanation": "Sa'id ibn Jubayr noted that these two verses gather all ethical accountability into one unforgettable rule: every small deed counts."
      },
      {
        "id": "99-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 99:4–8",
        "prompt": "How does knowing the earth itself will testify about what we did upon it change how we walk through daily spaces?",
        "options": [
          "It inspires us to fill every room, street, and prayer mat with acts of kindness, dhikr, and integrity—never belittling a small good deed",
          "It makes us afraid to ever leave our homes",
          "It means only actions done inside a masjid matter",
          "It suggests small kindnesses are too tiny to bother with"
        ],
        "correctIndex": 0,
        "explanation": "Every place we step can become a witness for us tomorrow—a smile, a quiet charity, a sincere prayer."
      }
    ]
  },
  {
    "number": 100,
    "name": "Al-'Adiyat",
    "arabicName": "العاديات",
    "volume": "Volume 05",
    "theme": "Loyalty of War Horses vs. Human Ingratitude & Heart Secrets",
    "questions": [
      {
        "id": "100-q1",
        "label": "Quran",
        "sourceRef": "Al-'Adiyat (100:1–6)",
        "prompt": "Why does Surah Al-'Adiyat open by swearing by panting war horses charging at dawn before rebuking mankind?",
        "options": [
          "To contrast the selfless loyalty of animals charging into danger for a human master with human ingratitude (kanud) toward the Creator who showers endless blessings",
          "To teach cavalry tactics for desert warfare",
          "To praise horses above human intellect",
          "To forbid owning animals in cities"
        ],
        "correctIndex": 0,
        "explanation": "Verses 100:1–6 jolt the conscience: a horse risks its life for a handful of grain, while man forgets the Lord who sustains his every breath."
      },
      {
        "id": "100-q2",
        "label": "Quran",
        "sourceRef": "Al-'Adiyat (100:6–8)",
        "prompt": "Which two spiritual flaws of unguided human nature does Surah Al-'Adiyat diagnose in verses 100:6–8?",
        "options": [
          "Being ungrateful to one's Lord (kanud) and intense, compulsive love of wealth",
          "Excessive generosity and humility",
          "Too much silence and reflection",
          "Over-eagerness to give charity"
        ],
        "correctIndex": 0,
        "explanation": "Verses 100:6–8 state plainly: 'Indeed mankind, to his Lord, is ungrateful... and indeed he is, in love of wealth, intense.'"
      },
      {
        "id": "100-q3",
        "label": "Tafsir",
        "sourceRef": "As-Sa'di — Ayah 100:10 (Hussila ma fis-sudur)",
        "prompt": "How does Imam As-Sa'di explain 'And that within the breasts is made apparent (hussila ma fis-sudur)' in verse 100:10?",
        "options": [
          "Everything concealed in the heart—sincerity, faith, hypocrisy, envy, or greed—is extracted, separated, and laid open as visible reality",
          "Only physical treasures buried in chests are counted",
          "People's hearts are replaced with stone",
          "Hidden intentions remain secret forever"
        ],
        "correctIndex": 0,
        "explanation": "As-Sa'di explains that hussila means to extract and expose what was inside the chest—stripping away all outward pretenses."
      },
      {
        "id": "100-q4",
        "label": "Quran",
        "sourceRef": "Al-'Adiyat (100:11)",
        "prompt": "How does verse 100:11 conclude the Surah after warning that graves will be scattered and hearts exposed?",
        "options": [
          "'Indeed, their Lord with them, that Day, is [fully] Acquainted (Khabir)'",
          "'No one will know what happened in the past'",
          "'Wealth will ransom every heart'",
          "'Only spoken promises will be judged'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 100:11 reminds us that Allah is Khabir—intimately aware of every hidden motive and secret state."
      },
      {
        "id": "100-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 100:6–10",
        "prompt": "What daily self-check does Surah Al-'Adiyat invite regarding gratitude and wealth?",
        "options": [
          "Notice how quickly we complain over small inconveniences while forgetting vast blessings, and purify our hearts from letting love of wealth rule our loyalty to Allah",
          "Give away every possession so you cannot feed your family",
          "Stop working altogether",
          "Assume gratitude only means saying 'thank you' once a year"
        ],
        "correctIndex": 0,
        "explanation": "Counting Allah's daily favors and holding wealth in our hands rather than our hearts cures the disease of kanud."
      }
    ]
  },
  {
    "number": 101,
    "name": "Al-Qari'ah",
    "arabicName": "القارعة",
    "volume": "Volume 05",
    "theme": "The Striking Calamity, Weightless Mountains & The Divine Scales",
    "questions": [
      {
        "id": "101-q1",
        "label": "Quran",
        "sourceRef": "Al-Qari'ah (101:1–5)",
        "prompt": "To what two vivid images does Surah Al-Qari'ah compare people and mountains on the Day of 'The Striking Calamity'?",
        "options": [
          "People like scattered moths (farash mabthuth) and mountains like carded, fluffed-up wool ('ihn manfush)",
          "People like marching soldiers and mountains like iron walls",
          "People like sleeping birds and mountains like calm lakes",
          "People like tall trees and mountains like sand dunes"
        ],
        "correctIndex": 0,
        "explanation": "Verses 101:4–5 depict total cosmic and human disorientation: mighty mountains reduced to weightless wool and panicked crowds like scattered moths."
      },
      {
        "id": "101-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Al-Qurtubi — Ayah 101:4",
        "prompt": "Why did the Qur'an compare resurrected humanity to 'scattered moths' rather than locusts in verse 101:4?",
        "options": [
          "Because unlike locusts that move in coordinated swarms, moths fly erratically in blinding confusion—capturing humanity's utter bewilderment",
          "Because moths live longer than locusts",
          "Because locusts cannot fly at night",
          "Because moths symbolize royal dignity"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and Al-Qurtubi point out that moths dart helplessly in every direction—a chilling portrait of panic without worldly anchors."
      },
      {
        "id": "101-q3",
        "label": "Quran",
        "sourceRef": "Al-Qadr / Al-Qari'ah (101:6–9)",
        "prompt": "What single metric determines eternal destiny in verses 101:6–9?",
        "options": [
          "Whether one's scales (mawazin) of good deeds are heavy—leading to a pleasant life—or light, leading to Hawiyah (the abyss)",
          "The size of one's earthly inheritance",
          "The number of followers one had in life",
          "Physical strength and speed"
        ],
        "correctIndex": 0,
        "explanation": "Verses 101:6–9 reduce all earthly distinctions to one decisive question: what weighs heavy on the Divine Scales?"
      },
      {
        "id": "101-q4",
        "label": "Quran",
        "sourceRef": "Al-Qari'ah (101:10–11)",
        "prompt": "How does Surah Al-Qari'ah answer its final question, 'And what can make you know what [Hawiyah] is?'",
        "options": [
          "'It is a Fire, intensely hot (Narun hamiyah)'",
          "'It is a cold, dark ocean'",
          "'It is a temporary waiting room'",
          "'It is a silent desert'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 101:10–11 end with stark clarity—warning the soul to turn back to Allah while the door of mercy is still open."
      },
      {
        "id": "101-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 101:6–9",
        "prompt": "What carries true 'gravity' on the Divine Scales when mountains themselves become weightless like fluffed wool?",
        "options": [
          "Sincere faith, humble worship, and righteous deeds done for Allah's sake",
          "Titles, applause, and material possessions",
          "Empty promises without action",
          "Worldly fame"
        ],
        "correctIndex": 0,
        "explanation": "When everything material dissolves, only sincere obedience and character remain heavy on the Scale."
      }
    ]
  },
  {
    "number": 102,
    "name": "At-Takathur",
    "arabicName": "التكاثر",
    "volume": "Volume 05",
    "theme": "Rivalry in Accumulation, Stages of Certainty & Accountability for Blessings",
    "questions": [
      {
        "id": "102-q1",
        "label": "Quran",
        "sourceRef": "At-Takathur (102:1–2)",
        "prompt": "What universal human distraction does Surah At-Takathur expose in its opening two verses?",
        "options": [
          "'Competition in [worldly] increase (at-takathur) diverts you, until you visit the graveyards'",
          "'Traveling for knowledge distracts you from trade'",
          "'Sleeping too long prevents you from building cities'",
          "'Charity reduces your standing in society'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 102:1–2 diagnose the endless race for 'more'—more wealth, status, and numbers—that keeps people distracted until death."
      },
      {
        "id": "102-q2",
        "label": "Quran",
        "sourceRef": "At-Takathur (102:5–7)",
        "prompt": "Which two epistemological levels of certainty are named in verses 102:5 and 102:7?",
        "options": [
          "Knowledge of certainty ('Ilm al-Yaqin) and Eye of certainty ('Ayn al-Yaqin)",
          "Rumors of certainty and dreams of certainty",
          "Doubt of certainty and silence of certainty",
          "Guesswork and debate"
        ],
        "correctIndex": 0,
        "explanation": "The Surah warns that if people truly knew with 'Ilm al-Yaqin now, they wouldn't wait until they see Hellfire with 'Ayn al-Yaqin."
      },
      {
        "id": "102-q3",
        "label": "Quran",
        "sourceRef": "At-Takathur (102:8)",
        "prompt": "With what sobering reminder does Surah At-Takathur conclude in verse 102:8?",
        "options": [
          "'Then you will surely be asked that Day about pleasure/blessings (an-na'im)'",
          "'On that Day no questions will be asked about earthly life'",
          "'Only kings will be questioned about their palaces'",
          "'Blessings are yours to use without gratitude'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 102:8 reminds us that every comfort—food, health, security, time—is a trust we will be asked about."
      },
      {
        "id": "102-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — At-Takathur",
        "prompt": "What does the phrase 'until you visit the graveyards' (hatta zurtumul-maqabir) signify?",
        "options": [
          "People stay distracted by competing for more until death suddenly arrives—and even graves are only a temporary 'visit' before Resurrection",
          "People should visit cemeteries only to count ancestors",
          "Death is the final end with no resurrection",
          "Living near a cemetery cures greed automatically"
        ],
        "correctIndex": 0,
        "explanation": "Calling the grave a 'visit' (zurtum) subtly reminds us that the grave itself is not our final stop—Resurrection follows."
      },
      {
        "id": "102-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 102:1 & 102:8",
        "prompt": "How does Surah At-Takathur speak directly to modern digital life and everyday blessings?",
        "options": [
          "It warns against chasing endless metrics (likes, followers, lifestyle comparison) and reminds us to thank Allah even for a glass of cold water",
          "It forbids using any modern technology",
          "It means we should never enjoy good food or water",
          "It encourages competing harder for luxury"
        ],
        "correctIndex": 0,
        "explanation": "Trading the rat-race of takathur for mindful gratitude turns even a simple sip of cold water into an act of worship."
      }
    ]
  },
  {
    "number": 103,
    "name": "Al-Asr",
    "arabicName": "العصر",
    "volume": "Volume 05",
    "theme": "Time, Human Loss & The Four Pillars of Salvation",
    "questions": [
      {
        "id": "103-q1",
        "label": "Quran",
        "sourceRef": "Al-Asr (103:1–2)",
        "prompt": "What universal diagnosis does Surah Al-Asr deliver right after swearing by Time (Al-Asr)?",
        "options": [
          "Indeed, mankind is in loss",
          "Indeed, mankind is already guaranteed success",
          "Only scholars are subject to accountability",
          "Time will stand still for those who travel"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Asr (103:1–2) opens with: 'By time, Indeed, mankind is in loss'—warning that without guidance, human lifespan slips into ruin."
      },
      {
        "id": "103-q2",
        "label": "Quran",
        "sourceRef": "Al-Asr (103:3)",
        "prompt": "Which four conditions does Ayah 103:3 name as the exception to human loss?",
        "options": [
          "Faith (Iman), righteous deeds, advising one another to truth, and advising one another to patience",
          "Wealth, lineage, long life, and public praise",
          "Solitude, silence, travel, and fasting alone",
          "Debate, memorization, trade, and leadership"
        ],
        "correctIndex": 0,
        "explanation": "Ayah 103:3 exempts 'those who have believed and done righteous deeds and advised one another to truth and advised one another to patience.'"
      },
      {
        "id": "103-q3",
        "label": "Tafsir",
        "sourceRef": "Imam Ash-Shafi'i",
        "prompt": "What did Imam Ash-Shafi'i famously remark about Surah Al-Asr?",
        "options": [
          "'If people were to reflect upon this Surah alone, it would suffice them'",
          "'This Surah should only be studied after memorizing the longer chapters'",
          "'Its verses apply exclusively to merchants'",
          "'It contains only historical parables'"
        ],
        "correctIndex": 0,
        "explanation": "Imam Ash-Shafi'i remarked that if people were to reflect deeply upon Surah Al-Asr alone, it would suffice them because it summarizes both personal faith/action and communal responsibility."
      },
      {
        "id": "103-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — Al-Asr",
        "prompt": "Why does the Surah use the mutual form 'Tawasi' (advising one another) for truth and patience?",
        "options": [
          "Salvation is not purely solitary—believers strengthen one another through shared counsel to truth and perseverance",
          "It means advice should only be given to strangers",
          "It restricts patience to times of financial gain",
          "It replaces individual prayer with group discussion"
        ],
        "correctIndex": 0,
        "explanation": "Tawasi bil-Haqq and Tawasi bis-Sabr highlight mutual stewardship: steadfastness on truth requires a supportive community reminding one another with wisdom and patience."
      },
      {
        "id": "103-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 103:1",
        "prompt": "How does viewing time as 'diminishing capital' reshape daily priorities?",
        "options": [
          "Every setting sun spends a non-renewable portion of life, calling us to invest each day in faith, good deeds, and sincere counsel",
          "It encourages rushing through worship to save minutes",
          "It suggests that planning for the future is pointless",
          "It means past mistakes can never be repaired"
        ],
        "correctIndex": 0,
        "explanation": "Time is non-renewable capital; each passing day is only truly preserved when invested in the four pillars named in Ayah 103:3."
      }
    ]
  },
  {
    "number": 104,
    "name": "Al-Humazah",
    "arabicName": "الهمزة",
    "volume": "Volume 05",
    "theme": "Condemnation of Slander, Wealth-Obsession & Al-Hutamah",
    "questions": [
      {
        "id": "104-q1",
        "label": "Quran",
        "sourceRef": "Al-Humazah (104:1–3)",
        "prompt": "Which twin spiritual diseases does Surah Al-Humazah condemn in its opening verses?",
        "options": [
          "Mocking/slandering people (humazah, lumazah) and hoarding wealth while deluding oneself that wealth grants immortality",
          "Traveling for trade and building bridges",
          "Asking questions in study circles",
          "Working in agriculture and weaving"
        ],
        "correctIndex": 0,
        "explanation": "Verses 104:1–3 warn against character assassination and the delusion that amassed wealth can shield a person from death and accountability."
      },
      {
        "id": "104-q2",
        "label": "Quran",
        "sourceRef": "Al-Humazah (104:4–7)",
        "prompt": "What is 'Al-Hutamah' (the Crusher) and where does its fire mount according to verse 104:7?",
        "options": [
          "The kindled fire of Allah that mounts directly to the hearts (al-af'idah)—the seats of arrogance",
          "A cold mountain valley outside Makkah",
          "A seasonal desert storm",
          "An earthly prison built by kings"
        ],
        "correctIndex": 0,
        "explanation": "Verses 104:4–7 describe Al-Hutamah as Allah's ignited fire reaching directly into the hearts where pride and malice were harbored."
      },
      {
        "id": "104-q3",
        "label": "Quran",
        "sourceRef": "Al-Humazah (104:8–9)",
        "prompt": "How does verse 104:8–9 describe the enclosure of Al-Hutamah over the condemned?",
        "options": [
          "It is closed/vaulted over them in towering, extended columns",
          "Its gates remain wide open for easy escape",
          "It lasts only for a single afternoon",
          "It cools down when wealth is offered"
        ],
        "correctIndex": 0,
        "explanation": "Verses 104:8–9 emphasize complete confinement ('alayhim mu'sadah fi 'amadim-mumaddadah), shattering the illusion of worldly security."
      },
      {
        "id": "104-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — Humazah & Lumazah",
        "prompt": "What distinction do commentators draw between 'Humazah' and 'Lumazah'?",
        "options": [
          "Backbiting/assassinating reputations behind someone's back and sneering/mocking to their face with gestures or words",
          "Two types of charitable endowments",
          "Two stars in the winter sky",
          "Two ancient dialects of Arabic"
        ],
        "correctIndex": 0,
        "explanation": "Both terms capture toxic mockery—whether verbal slander behind backs or scornful gestures and taunts to people's faces."
      },
      {
        "id": "104-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 104:1",
        "prompt": "How can a believer guard against becoming a 'Humazah' or 'Lumazah' in modern life?",
        "options": [
          "By refusing to leave snarky comments, forward gossip, or mock others' flaws—and instead seeking honor in humility and charity",
          "By never speaking to anyone at all",
          "By criticizing people only anonymously online",
          "By hoarding wealth quietly without sharing"
        ],
        "correctIndex": 0,
        "explanation": "Guarding the tongue and fingertips from mocking others protects the heart from arrogance and cruelty."
      }
    ]
  },
  {
    "number": 105,
    "name": "Al-Fil",
    "arabicName": "الفيل",
    "volume": "Volume 05",
    "theme": "Divine Protection of the Ka'bah & Defeat of Imperial Arrogance",
    "questions": [
      {
        "id": "105-q1",
        "label": "Quran",
        "sourceRef": "Al-Fil (105:1–5)",
        "prompt": "How did Allah destroy the mighty army of the Elephant (Ashab al-Fil) that marched to demolish the Ka'bah?",
        "options": [
          "He sent flocks of birds (Tayran Ababil) pelting them with stones of baked clay (sijjil), leaving them like eaten, digested straw",
          "He sent a fleet of warships across the Red Sea",
          "He raised an army of desert knights from Madinah",
          "He negotiated a truce with Abraha"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Fil (105:1–5) recounts how Allah humbled an empire's war elephants using small birds carrying stones of baked clay."
      },
      {
        "id": "105-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir — Abraha's Lead Elephant (Mahmud)",
        "prompt": "What remarkable behavior of Abraha's lead elephant, Mahmud, does Imam Ibn Kathir recount?",
        "options": [
          "Whenever steered toward Makkah, the elephant knelt down and refused to advance, yet when turned toward Yemen or Syria it ran swiftly",
          "It swam across the Red Sea to Abyssinia",
          "It led the army straight through the Ka'bah's walls",
          "It disappeared into the desert before reaching Yemen"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir records that the lead elephant showed more reverence for Allah's Sacred House than the arrogant invader commanding it."
      },
      {
        "id": "105-q3",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — 'Abdul-Muttalib's Declaration",
        "prompt": "When human defense against Abraha's army seemed impossible, what did 'Abdul-Muttalib declare regarding the Ka'bah?",
        "options": [
          "'The House has a Lord who will protect it'",
          "'We must surrender the sanctuary to save our camels'",
          "'Let us rebuild the Ka'bah in another city'",
          "'Only walls of iron can save Makkah'"
        ],
        "correctIndex": 0,
        "explanation": "'Abdul-Muttalib entrusted the Sacred House to its True Sovereign—and Allah answered with unmistakable divine protection."
      },
      {
        "id": "105-q4",
        "label": "Quran",
        "sourceRef": "Al-Fil (105:2 & 105:5)",
        "prompt": "What did Allah turn the invaders' treacherous plan into, and what did they resemble at the end?",
        "options": [
          "Complete ruin/misguidance (tadlil), and they became like chewed, eaten straw ('asfim ma'kul)",
          "A lasting victory commemorated in Yemen",
          "A peaceful trade alliance with Quraysh",
          "Towering pillars of marble"
        ],
        "correctIndex": 0,
        "explanation": "Verses 105:2 and 105:5 emphasize how completely imperial arrogance was reduced to scattered, trampled chaff."
      },
      {
        "id": "105-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Surah Al-Fil",
        "prompt": "What enduring lesson of reliance on Allah (tawakkul) does Surah Al-Fil offer believers facing overwhelming odds?",
        "options": [
          "Allah can turn even the smallest, most unexpected creation into an instrument of deliverance—so never measure His power by human military might",
          "Believers should never take practical precautions",
          "Strength belongs solely to the largest army",
          "Birds only appear during wartime"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Fil anchors trust in Allah's guardianship: no earthly power can prevail against what Allah chooses to protect."
      }
    ]
  },
  {
    "number": 106,
    "name": "Quraysh",
    "arabicName": "قريش",
    "volume": "Volume 05",
    "theme": "Sustenance, Security & Gratitude to the Lord of the House",
    "questions": [
      {
        "id": "106-q1",
        "label": "Quran",
        "sourceRef": "Quraysh (106:1–2)",
        "prompt": "Which two seasonal journeys formed the economic lifeline of Makkah mentioned in Surah Quraysh?",
        "options": [
          "The winter caravan (to Yemen) and the summer caravan (to the Levant/Syria)",
          "The spring voyage to India and the autumn voyage to Spain",
          "The harvest festival in Ta'if and the mining expedition in Najd",
          "Weekly riverboats along the Euphrates"
        ],
        "correctIndex": 0,
        "explanation": "Verses 106:1–2 recall Allah's favor upon Quraysh: safe, accustomed passage for their winter and summer trade caravans."
      },
      {
        "id": "106-q2",
        "label": "Quran",
        "sourceRef": "Quraysh (106:3–4)",
        "prompt": "In response to being fed from hunger and made safe from fear, what does verse 106:3 command Quraysh to do?",
        "options": [
          "'Let them worship the Lord of this House (the Ka'bah)'",
          "'Let them build more idols around the sanctuary'",
          "'Let them double their caravan taxes'",
          "'Let them close Makkah to all pilgrims'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 106:3–4 tie material security directly to spiritual obligation: the only fitting gratitude for provision and safety is exclusive worship of Allah."
      },
      {
        "id": "106-q3",
        "label": "Tafsir",
        "sourceRef": "As-Sa'di — Ayah 106:4 (Food & Security)",
        "prompt": "According to Imam As-Sa'di, what two foundational pillars of human well-being does verse 106:4 name?",
        "options": [
          "Sustenance/food security (saving from hunger) and safety/political security (delivering from fear)",
          "Fame and architectural luxury",
          "Military conquest and silver hoards",
          "Solitude and silence"
        ],
        "correctIndex": 0,
        "explanation": "As-Sa'di observes that without food, starvation destroys life; without safety, constant fear paralyzes it—Allah granted both to Makkah."
      },
      {
        "id": "106-q4",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir — Pairing with Surah Al-Fil",
        "prompt": "How is Surah Quraysh thematically paired with Surah Al-Fil right before it?",
        "options": [
          "Al-Fil recounts Allah's protection from an external destroyer, while Quraysh recounts His positive blessings of prosperity and safe passage upon the city",
          "They describe two completely unrelated civilizations",
          "Quraysh was revealed first and Al-Fil explains its trade routes",
          "Both Surahs prohibit commercial travel"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and classical scholars note that together the two Surahs remind Makkah of both protective and nurturing mercy—calling them to pure Tawhid."
      },
      {
        "id": "106-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 106:4",
        "prompt": "Whenever we sit down to a peaceful meal in safety, what response does Surah Quraysh call forth from us?",
        "options": [
          "Deep gratitude to the Provider—recognizing that food on the table and safety in our home are direct gifts demanding sincere worship",
          "Taking comfort for granted as self-earned",
          "Worrying only about tomorrow's luxury",
          "Ignoring the hungry around us"
        ],
        "correctIndex": 0,
        "explanation": "Freedom from hunger and fear are immense blessings; true gratitude turns daily security into humble devotion to Allah."
      }
    ]
  },
  {
    "number": 107,
    "name": "Al-Ma'un",
    "arabicName": "الماعون",
    "volume": "Volume 05",
    "theme": "Faith & Compassion, Sincere Prayer & Neighborly Kindness",
    "questions": [
      {
        "id": "107-q1",
        "label": "Quran",
        "sourceRef": "Al-Ma'un (107:1–3)",
        "prompt": "How does Surah Al-Ma'un describe 'the one who denies the Recompense (Ad-Din)' in verses 107:2–3?",
        "options": [
          "He harshly repulses the orphan and does not encourage the feeding of the poor",
          "He debates philosophy in the marketplace",
          "He travels without a compass",
          "He forgets the names of ancient kings"
        ],
        "correctIndex": 0,
        "explanation": "Verses 107:1–3 expose the moral root of denying Judgment: social cruelty toward orphans and indifference toward the hungry."
      },
      {
        "id": "107-q2",
        "label": "Quran",
        "sourceRef": "Al-Ma'un (107:4–6)",
        "prompt": "Why does verse 107:4 pronounce 'Woe to those who pray'—and who is specifically meant in verses 107:5–6?",
        "options": [
          "Those who are heedless/neglectful of their prayer and who only make a public show (riya') of their deeds",
          "Those who pray silently at night",
          "Those who pray in congregation at the masjid",
          "Those who make short du'a after prayer"
        ],
        "correctIndex": 0,
        "explanation": "Verses 107:4–6 never condemn prayer itself; they condemn treating prayer carelessly and turning worship into hollow performance for applause."
      },
      {
        "id": "107-q3",
        "label": "Quran",
        "sourceRef": "Al-Ma'un (107:7)",
        "prompt": "What does 'Al-Ma'un' in the final verse ('and withhold small kindnesses') refer to?",
        "options": [
          "Everyday neighborly kindnesses and simple helpful items—like lending a pot, sharing water, or offering basic assistance",
          "Large royal treasuries",
          "Secret military treaties",
          "Expensive silk garments"
        ],
        "correctIndex": 0,
        "explanation": "Verse 107:7 shows that stinginess even in tiny, everyday neighborly favors reveals a hardened heart."
      },
      {
        "id": "107-q4",
        "label": "Tafsir",
        "sourceRef": "As-Sa'di — Ayah 107:1–7",
        "prompt": "According to Imam As-Sa'di, what two pillars of religion does the hypocrite fail to fulfill in Surah Al-Ma'un?",
        "options": [
          "The rights of the Creator (sincere prayer free of riya') and the rights of creation (mercy to orphans, feeding the poor, and neighborly kindness)",
          "Trade law and architectural design",
          "Poetry and lineage preservation",
          "Fasting and desert navigation"
        ],
        "correctIndex": 0,
        "explanation": "As-Sa'di summarizes the Surah beautifully: true faith unites sincere devotion to Allah with active compassion toward people."
      },
      {
        "id": "107-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 107:2–7",
        "prompt": "What is the practical test of a living prayer according to Surah Al-Ma'un?",
        "options": [
          "It softens our hearts toward orphans, the poor, and neighbors—making us more generous and sincere rather than performative",
          "It makes us feel superior to those who pray less",
          "It separates worship completely from how we treat people",
          "It focuses only on outward posture while ignoring character"
        ],
        "correctIndex": 0,
        "explanation": "Authentic salah flows outward into mercy; if our worship doesn't soften our hands and hearts, it calls for sincere renewal."
      }
    ]
  },
  {
    "number": 108,
    "name": "Al-Kawthar",
    "arabicName": "الكوثر",
    "volume": "Volume 05",
    "theme": "Boundless Abundance, Prayer & Sacrifice, and Prophetic Vindication",
    "questions": [
      {
        "id": "108-q1",
        "label": "Quran",
        "sourceRef": "Al-Kawthar (108:1)",
        "prompt": "What is 'Al-Kawthar' that Allah granted to the Prophet Muhammad (peace be upon him) in the opening verse?",
        "options": [
          "Abundant goodness—including the celestial River/Pool in Paradise, prophetic honor, and an enduring spiritual legacy",
          "A single oasis outside Madinah",
          "A silver crown from Persia",
          "Exemption from all earthly grief"
        ],
        "correctIndex": 0,
        "explanation": "Verse 108:1 ('Inna a'taynakal-Kawthar') consoles the Prophet (peace be upon him) with boundless spiritual abundance in both worlds and the River of Kawthar in Jannah."
      },
      {
        "id": "108-q2",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — Context of Revelation",
        "prompt": "What cruel taunt prompted the revelation of Surah Al-Kawthar?",
        "options": [
          "When the Prophet's infant sons passed away, mockers like Al-'As ibn Wa'il called him 'Abtar' (cut off with no legacy)—so Allah declared his enemy is the one cut off",
          "When Quraysh praised the Prophet's poetry",
          "When a trade caravan returned late",
          "When the Prophet built the masjid in Quba"
        ],
        "correctIndex": 0,
        "explanation": "Mockers gloated that his lineage would be forgotten; instead, his name is honored billions of times daily while his enemies vanished into obscurity."
      },
      {
        "id": "108-q3",
        "label": "Quran",
        "sourceRef": "Al-Kawthar (108:2)",
        "prompt": "How does verse 108:2 instruct the Prophet (peace be upon him) to respond to the gift of Al-Kawthar?",
        "options": [
          "'So pray to your Lord and sacrifice [to Him alone] (Fasalli li-Rabbika wanhar)'",
          "'Boast before your rivals in Makkah'",
          "'Withdraw from the city permanently'",
          "'Offer sacrifices to tribal idols for peace'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 108:2 pairs two supreme acts of exclusive worship: prayer (salah) and sacrifice (nahr) directed solely to Allah."
      },
      {
        "id": "108-q4",
        "label": "Quran",
        "sourceRef": "Al-Kawthar (108:3)",
        "prompt": "What verdict closes the shortest Surah of the Qur'an in verse 108:3?",
        "options": [
          "'Indeed, your enemy is the one cut off (al-abtar)'",
          "'Indeed, your enemy will rule forever'",
          "'Indeed, all nations will forget the Qur'an'",
          "'Indeed, sorrow lasts forever'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 108:3 reverses the insult completely: those who oppose Allah's Messenger are the ones truly severed from lasting good."
      },
      {
        "id": "108-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Surah Al-Kawthar",
        "prompt": "How does Surah Al-Kawthar comfort a believer experiencing painful loss or mockery?",
        "options": [
          "It reminds us that Allah heals broken hearts with eternal promises and calls us to respond with prayer, sacrifice, and sending Salawat upon His Messenger",
          "It tells us that earthly approval is all that matters",
          "It discourages grieving over loved ones",
          "It advises answering insults with cruelty"
        ],
        "correctIndex": 0,
        "explanation": "True abundance is measured by Allah's gift and nearness, not by the taunts of people."
      }
    ]
  },
  {
    "number": 109,
    "name": "Al-Kafirun",
    "arabicName": "الكافرون",
    "volume": "Volume 05",
    "theme": "Theological Integrity & Clear Boundaries Against Syncretism",
    "questions": [
      {
        "id": "109-q1",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — Occasion of Revelation",
        "prompt": "What compromise proposal from the pagan leaders of Makkah did Surah Al-Kafirun decisively reject?",
        "options": [
          "'Worship our gods for a year, and we will worship your God for a year'",
          "'Leave Makkah for three days during winter'",
          "'Share the profits of the summer caravan'",
          "'Translate the Qur'an into Greek'"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Kafirun drew an unbridgeable line against theological syncretism: Tawhid can never be blended or alternated with idolatry."
      },
      {
        "id": "109-q2",
        "label": "Quran",
        "sourceRef": "Al-Kafirun (109:1–6)",
        "prompt": "How does Surah Al-Kafirun conclude in verse 109:6?",
        "options": [
          "'For you is your religion, and for me is my religion (Lakum dinukum wa liya din)'",
          "'Let us merge our rituals next season'",
          "'Worship whatever brings the most wealth'",
          "'Keep your beliefs hidden from everyone'"
        ],
        "correctIndex": 0,
        "explanation": "Verse 109:6 establishes dignified clarity: complete disavowal of shirk without coercion or compromise."
      },
      {
        "id": "109-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Al-Baghawi — Ayah 109:2–5",
        "prompt": "Why does Surah Al-Kafirun repeat the negation of worship using both verbal ('I do not worship') and nominal ('Nor am I a worshipper') forms?",
        "options": [
          "To negate both the present act and any future or habitual state—permanently closing the door on theological dilution",
          "Because the verses were copied twice by mistake",
          "To refer to two different cities",
          "To express hesitation about the future"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir and Al-Baghawi note that combining present action with permanent disposition seals the disavowal of idolatry across all time."
      },
      {
        "id": "109-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 02 — Purification of Creed",
        "prompt": "Which core pillar of the Qur'an does Surah Al-Kafirun represent alongside Surah Al-Ikhlas?",
        "options": [
          "The complete purification of Creed ('Aqidah) from every trace of polytheism (shirk)",
          "Rules of commercial contracts",
          "Detailed chronicles of ancient kings",
          "Regulations of inheritance"
        ],
        "correctIndex": 0,
        "explanation": "While Al-Ikhlas affirms pure Tawhid positively, Al-Kafirun declares complete innocence (bara'ah) from all false worship."
      },
      {
        "id": "109-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 109:6",
        "prompt": "What does 'For you is your religion, and for me is my religion' model for living in a diverse world?",
        "options": [
          "Standing with dignified conviction in pure Tawhid without compromising core faith to please social pressure",
          "Hiding one's faith out of embarrassment",
          "Treating all beliefs as identical in truth",
          "Speaking harshly to neighbors"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Kafirun teaches calm, principled clarity: courteous coexistence never requires diluting one's devotion to Allah alone."
      }
    ]
  },
  {
    "number": 110,
    "name": "An-Nasr",
    "arabicName": "النصر",
    "volume": "Volume 05",
    "theme": "Humility in Victory, Tasbih & The Farewell Signal",
    "questions": [
      {
        "id": "110-q1",
        "label": "Quran",
        "sourceRef": "An-Nasr (110:1–3)",
        "prompt": "When Allah's victory, the conquest, and multitudes entering Islam arrive, what three acts does verse 110:3 command?",
        "options": [
          "Exalt with the praise of your Lord (tasbih & tahmid) and seek His forgiveness (istighfar)",
          "Hold victory parades and build monuments to yourself",
          "Retire from prayer and distribute trophies",
          "Boast of military superiority over neighboring tribes"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Nasr (110:1–3) teaches the Islamic etiquette of triumph: respond to success with humility, praise, and seeking forgiveness."
      },
      {
        "id": "110-q2",
        "label": "Hadith",
        "sourceRef": "Ibn 'Abbas & 'Umar (RA) — Tafsir An-Nasr",
        "prompt": "When 'Umar (RA) asked the elders and young Ibn 'Abbas (RA) about the deeper meaning of Surah An-Nasr, what did Ibn 'Abbas recognize?",
        "options": [
          "That it was the subtle announcement of the Prophet's (peace be upon him) approaching passing—the completion of his mission",
          "That it referred only to a battle in Yemen",
          "That it meant the Ka'bah would be relocated",
          "That it predicted a century of famine"
        ],
        "correctIndex": 0,
        "explanation": "Ibn 'Abbas (RA) perceived that when the mission was crowned with victory and crowds entering faith, it signaled the Prophet's imminent return to Allah—and 'Umar (RA) agreed."
      },
      {
        "id": "110-q3",
        "label": "Tafsir",
        "sourceRef": "As-Sa'di — Istighfar After Worship & Victory",
        "prompt": "Why does Allah command seeking forgiveness (Istighfar) at the moment of triumph in verse 110:3, according to Imam As-Sa'di?",
        "options": [
          "To guard against pride and self-satisfaction, acknowledging that our gratitude can never match Allah's infinite majesty",
          "Because winning a peaceful conquest is a sin",
          "Because people entering Islam is undesirable",
          "To erase the memory of Makkah"
        ],
        "correctIndex": 0,
        "explanation": "As-Sa'di notes that just as we say Astaghfirullah after prayer and Hajj, Istighfar after great achievement keeps the heart humble and free of ego."
      },
      {
        "id": "110-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — An-Nasr",
        "prompt": "What historical distinction belongs to Surah An-Nasr in the revelation of the Qur'an?",
        "options": [
          "It is the final complete Surah revealed in the Qur'anic canon",
          "It was the very first Surah revealed in Cave Hira",
          "It is the longest Madani Surah",
          "It was revealed before the Battle of Badr"
        ],
        "correctIndex": 0,
        "explanation": "Surah An-Nasr is the last complete Surah revealed, marking the triumphant completion of the 23-year prophetic mission."
      },
      {
        "id": "110-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 110:3",
        "prompt": "How should we apply Surah An-Nasr whenever we achieve a major milestone or breakthrough in life?",
        "options": [
          "Credit Allah immediately with Alhamdulillah and SubhanAllah, and seek forgiveness for any shortcomings—never letting success inflate the ego",
          "Attribute success solely to our own brilliance",
          "Look down on those still struggling",
          "Stop striving in worship once goals are met"
        ],
        "correctIndex": 0,
        "explanation": "True spiritual maturity shines in victory: bowing lower in gratitude and istighfar when doors open."
      }
    ]
  },
  {
    "number": 111,
    "name": "Al-Masad",
    "arabicName": "المسد",
    "volume": "Volume 05",
    "theme": "Impotence of Wealth & Status Against Truth, and Fulfilled Prophecy",
    "questions": [
      {
        "id": "111-q1",
        "label": "Quran",
        "sourceRef": "Al-Masad (111:1–2)",
        "prompt": "What does Surah Al-Masad declare about Abu Lahab's wealth and worldly gains when he set himself against Allah's Messenger?",
        "options": [
          "'His wealth will not avail him or that which he gained'",
          "'His wealth will ransom him on the Day of Judgment'",
          "'His family lineage will protect him from accountability'",
          "'His tribe will rescue him from the Fire'"
        ],
        "correctIndex": 0,
        "explanation": "Verses 111:1–2 establish that neither aristocratic bloodline nor accumulated fortune can shield anyone who wages war on divine truth."
      },
      {
        "id": "111-q2",
        "label": "Quran",
        "sourceRef": "Al-Masad (111:3–5)",
        "prompt": "How is Abu Lahab's wife (Umm Jamil) described in verses 111:4–5 for her active hostility and malice?",
        "options": [
          "As 'the carrier of firewood' (hammalatal-hatab), with a rope of twisted palm-fiber (masad) around her neck",
          "As a silent bystander who regretted her husband's words",
          "As a generous host to travelers",
          "As a scholar of ancient scriptures"
        ],
        "correctIndex": 0,
        "explanation": "Verses 111:4–5 portray how the very malice she carried—whether literal thorns strewn in the Prophet's path or the fire of slander—becomes her own humiliation."
      },
      {
        "id": "111-q3",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir & Ar-Razi — Miraculous Prophecy",
        "prompt": "Why do classical scholars like Ibn Kathir and Fakhr ad-Din ar-Razi cite Surah Al-Masad as an extraordinary proof of the Qur'an's divine origin?",
        "options": [
          "Revealed in early Makkah, it declared Abu Lahab would die in disbelief; he lived over ten more years and could have disproved it simply by uttering the Shahadah—yet he never did",
          "Because Abu Lahab accepted Islam a year later",
          "Because it was revealed after Abu Lahab's death",
          "Because it contains mathematical codes about stars"
        ],
        "correctIndex": 0,
        "explanation": "For over a decade after revelation, Abu Lahab had every opportunity to pretend to convert and falsify the verse—yet Allah's foreknowledge held true."
      },
      {
        "id": "111-q4",
        "label": "Tafsir",
        "sourceRef": "As-Sa'di — Ayah 111:1–2",
        "prompt": "What vital lesson does Imam As-Sa'di draw from the fact that Abu Lahab was the Prophet's own paternal uncle?",
        "options": [
          "Blood relation and noble tribal status carry zero weight without faith and obedience to Allah",
          "Relatives of prophets are automatically saved regardless of deeds",
          "Family ties are unimportant in Islam",
          "Wealthy uncles always support truth"
        ],
        "correctIndex": 0,
        "explanation": "As-Sa'di highlights that salvation in Islam is earned through faith and righteousness, never through genealogy or prestige."
      },
      {
        "id": "111-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Surah Al-Masad",
        "prompt": "What warning does Surah Al-Masad carry for our own tongues and actions?",
        "options": [
          "Guard against spreading 'firewood' of slander, hostility, or opposition to truth—for malice always burns its carrier first",
          "Rely on family name rather than personal deeds",
          "Assume wealth can buy peace of heart",
          "Ignore how our words hurt others"
        ],
        "correctIndex": 0,
        "explanation": "Whether through literal harm or gossip, carrying fuel against others only prepares ruin for oneself."
      }
    ]
  },
  {
    "number": 112,
    "name": "Al-Ikhlas",
    "arabicName": "الإخلاص",
    "volume": "Volume 05",
    "theme": "Pure Monotheism & Divine Transcendence",
    "questions": [
      {
        "id": "112-q1",
        "label": "Hadith",
        "sourceRef": "Prophetic Narration (Thuluth al-Qur'an)",
        "prompt": "To what proportion of the entire Qur'an did the Prophet (peace be upon him) equate reciting Surah Al-Ikhlas?",
        "options": [
          "One-third of the Qur'an",
          "One-tenth of the Qur'an",
          "Half of the Qur'an",
          "One-seventh of the Qur'an"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet (peace be upon him) declared that Surah Al-Ikhlas is equivalent to one-third of the Qur'an (Thuluth al-Qur'an), as it encapsulates pure Tawheed."
      },
      {
        "id": "112-q2",
        "label": "Tafsir",
        "sourceRef": "Ayah 112:2 — As-Samad",
        "prompt": "What does the Divine Name 'As-Samad' (the Eternal Refuge) signify in Ayah 112:2?",
        "options": [
          "The Self-Sufficient Master upon whom all creation depends, while He depends upon nothing",
          "A ruler who relies on advisors to sustain creation",
          "A distant creator who no longer hears supplications",
          "A seasonal blessing limited to specific places"
        ],
        "correctIndex": 0,
        "explanation": "As-Samad denotes absolute self-sufficiency and completeness: every creature turns to Allah in need, while Allah is free of all need."
      },
      {
        "id": "112-q3",
        "label": "Quran",
        "sourceRef": "Al-Ikhlas (112:3–4)",
        "prompt": "Which two negations in verses 3 and 4 safeguard the purity of Tawheed?",
        "options": [
          "He neither begets nor is born, and none is comparable unto Him",
          "He neither speaks nor reveals scripture",
          "He neither creates angels nor sends messengers",
          "He neither forgives sins nor accepts repentance"
        ],
        "correctIndex": 0,
        "explanation": "Verses 112:3–4 affirm: 'He neither begets nor is born, nor is there to Him any equivalent'—removing every trace of anthropomorphism or comparison."
      },
      {
        "id": "112-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — Core Theme",
        "prompt": "Which category of Islamic theology is the central focus of Surah Al-Ikhlas?",
        "options": [
          "The pure uniqueness, self-sufficiency, and transcendence of Allah (Tawheed al-Asma' was-Sifat)",
          "Rules of commercial contracts and inheritance",
          "Detailed chronicles of ancient nations",
          "Etiquettes of military treaties"
        ],
        "correctIndex": 0,
        "explanation": "Surah Al-Ikhlas is a 4-verse Makki surah centered on pure monotheism—the uniqueness, self-sufficiency, and transcendence of Allah."
      },
      {
        "id": "112-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 112:4",
        "prompt": "What inner peace does 'Nor is there to Him any equivalent' bring to a believer's heart?",
        "options": [
          "Knowing Allah is utterly beyond all created limits frees the heart from false dependencies and anchors it in the One",
          "It discourages making personal du'a in one's own words",
          "It means creation has no signs pointing to its Creator",
          "It implies we cannot know any of Allah's beautiful names"
        ],
        "correctIndex": 0,
        "explanation": "Recognizing that nothing resembles Allah frees the soul from relying on fragile worldly idols and returns it to its true sanctuary in the One."
      }
    ]
  },
  {
    "number": 113,
    "name": "Al-Falaq",
    "arabicName": "الفلق",
    "volume": "Volume 05",
    "theme": "Refuge in the Lord of Daybreak from External Harms & Envy",
    "questions": [
      {
        "id": "113-q1",
        "label": "Hadith",
        "sourceRef": "Prophetic Narration — Al-Mu'awwidhatayn",
        "prompt": "What did the Prophet (peace be upon him) say about Surah Al-Falaq and Surah An-Nas (Al-Mu'awwidhatayn)?",
        "options": [
          "'There have not been revealed the like of these two Surahs' (for seeking divine refuge)",
          "'They are only to be recited once a year'",
          "'They replace all other Surahs in prayer'",
          "'They were revealed only for travelers'"
        ],
        "correctIndex": 0,
        "explanation": "The Prophet (peace be upon him) taught that Al-Falaq and An-Nas are unmatched sanctuaries of protection—recited morning, evening, and before sleep."
      },
      {
        "id": "113-q2",
        "label": "Quran",
        "sourceRef": "Al-Falaq (113:1–5)",
        "prompt": "From which four categories of external harm does Surah Al-Falaq teach us to seek refuge with 'Rabb al-Falaq'?",
        "options": [
          "The evil of what He created, the evil of settling darkness (ghasiq), the evil of blowers in knots (sorcery), and the evil of an envier when he envies",
          "Rain, wind, sunlight, and ocean tides",
          "Poverty, hunger, old age, and travel",
          "Forgetfulness, sleep, silence, and solitude"
        ],
        "correctIndex": 0,
        "explanation": "Verses 113:1–5 seek shelter with the Lord of Daybreak from general created harm, night's perils, occult malice, and destructive envy."
      },
      {
        "id": "113-q3",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 01 — Rabb al-Falaq",
        "prompt": "Why is seeking refuge specifically in 'the Lord of the Splitting Daybreak' (Rabb al-Falaq) so fitting?",
        "options": [
          "Just as Allah effortlessly splits the blackest night with the light of dawn, He can shatter any darkness, fear, or harm threatening the believer",
          "Because danger only exists at noon",
          "Because dawn is the only time du'a is heard",
          "Because night has no creator"
        ],
        "correctIndex": 0,
        "explanation": "The imagery of Al-Falaq—cleaving darkness with dawn—assures the heart that no peril is too dark for Allah's light to break open."
      },
      {
        "id": "113-q4",
        "label": "Quran",
        "sourceRef": "Al-Falaq (113:5)",
        "prompt": "Why does verse 113:5 specify 'from the evil of an envier WHEN he envies' (idha hasad)?",
        "options": [
          "Because envy becomes actively harmful when the envier acts upon it or lets malicious jealousy loose—requiring Allah's shield",
          "Because envy is praiseworthy at other times",
          "Because only strangers can feel envy",
          "Because envy cannot be resisted"
        ],
        "correctIndex": 0,
        "explanation": "Seeking Allah's protection from active malice and the evil eye reminds us to rely on Allah rather than superstition."
      },
      {
        "id": "113-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Ayah 113:5",
        "prompt": "Before seeking refuge from others' envy, what inner check does the Atlas recommend when we see someone blessed with something good?",
        "options": [
          "Audit our own heart and immediately say 'Allahumma barik lahu' (O Allah, bless them in it) to uproot any spark of jealousy",
          "Compare our possessions resentfully",
          "Avoid congratulating neighbors",
          "Hide all our own blessings in fear"
        ],
        "correctIndex": 0,
        "explanation": "Praying for Allah to bless others kills envy inside our own hearts while walking in the protection of Rabb al-Falaq."
      }
    ]
  },
  {
    "number": 114,
    "name": "An-Nas",
    "arabicName": "الناس",
    "volume": "Volume 05",
    "theme": "Refuge Against Internal Whispers (Waswas) & Closing Seal of the Qur'an",
    "questions": [
      {
        "id": "114-q1",
        "label": "Quran",
        "sourceRef": "An-Nas (114:1–3)",
        "prompt": "Which three divine titles of authority and intimacy does Surah An-Nas invoke at the start?",
        "options": [
          "Lord of mankind (Rabb an-Nas), Sovereign of mankind (Malik an-Nas), and God of mankind (Ilah an-Nas)",
          "Creator of stars, Builder of seas, and Ruler of winds",
          "First, Last, and Hidden",
          "Provider, Judge, and Avenger"
        ],
        "correctIndex": 0,
        "explanation": "Verses 114:1–3 call upon Allah as our Nurturer (Rabb), King (Malik), and Sole Object of Worship (Ilah)—mirroring Al-Fatihah's opening."
      },
      {
        "id": "114-q2",
        "label": "Tafsir",
        "sourceRef": "Ibn Kathir — Comparing Al-Falaq & An-Nas",
        "prompt": "According to Imam Ibn Kathir, why does Al-Falaq invoke ONE divine attribute against four evils, whereas An-Nas invokes THREE divine attributes against ONE evil?",
        "options": [
          "Because internal spiritual corruption and whispering (waswasah) that poisons faith is far more dangerous to salvation than external physical harms",
          "Because external harms do not exist",
          "Because An-Nas is shorter than Al-Falaq",
          "Because three attributes are needed only at night"
        ],
        "correctIndex": 0,
        "explanation": "Ibn Kathir explains that guarding the heart against inner doubt and satanic whispers requires the deepest fortress of refuge."
      },
      {
        "id": "114-q3",
        "label": "Quran",
        "sourceRef": "An-Nas (114:4–6)",
        "prompt": "Who are the two sources of 'the retreating whisperer' (al-waswas al-khannas) named in verse 114:6?",
        "options": [
          "From among the jinn and mankind (minal-jinnati wan-nas)",
          "From angels and birds",
          "From mountains and seas",
          "From dreams and shadows only"
        ],
        "correctIndex": 0,
        "explanation": "Verse 114:6 warns that whispers come not only from unseen devils (jinn), but also from human voices—bad companions or cynical media—that normalize doubt and sin."
      },
      {
        "id": "114-q4",
        "label": "Tafsir",
        "sourceRef": "Atlas Plate 02 — Architectural Symmetry (Al-Fatihah to An-Nas)",
        "prompt": "What remarkable architectural symmetry connects Surah Al-Fatihah (Surah 1) and Surah An-Nas (Surah 114)?",
        "options": [
          "Al-Fatihah opens with Rabb, Malik, and exclusive worship asking for the Straight Path; An-Nas closes with Rabb, Malik, and Ilah seeking protection to stay on that Path",
          "Both Surahs have exactly 10 verses",
          "Both Surahs are Madani revelations",
          "Both Surahs mention the story of Musa"
        ],
        "correctIndex": 0,
        "explanation": "The Qur'an forms a complete sanctuary: beginning with praise of the Lord, King, and Deity for guidance, and ending with refuge in Him from all whispers."
      },
      {
        "id": "114-q5",
        "label": "Reflection",
        "sourceRef": "Atlas Reflection — Al-Waswas Al-Khannas",
        "prompt": "Why is the whisperer called 'Al-Khannas' (the one who retreats/shrinks back)?",
        "options": [
          "Because its insidious whispers wither and retreat the moment the heart remembers Allah (dhikr)",
          "Because it never whispers more than once",
          "Because it only appears in empty deserts",
          "Because it cannot be resisted by faith"
        ],
        "correctIndex": 0,
        "explanation": "Whenever a believer awakens to remembrance of Allah and seeks refuge in Him, the whisperer shrinks back—returning the heart to peace."
      }
    ]
  }
];
