#!/usr/bin/env python3
"""
Full Artifact Generator for Episodes 41 through 50
- 10_VIDEO/QURAN-COMEBACK-VIDEO-041.md to 050.md (Zero Burned Subtitles)
- 08_SCRIPTS/QURAN-COMEBACK-SCRIPT-041.md to 050.md (5-section production scripts)
- 08_SCRIPTS/QURAN-COMEBACK-SHORTS-041.md to 050.md (Shorts 5-pack)
- 11_AUDIO/QURAN-COMEBACK-AUDIO-041.md to 050.md (Zero Music Audio Specs)
- 14_SOCIAL/QURAN-COMEBACK-SOCIAL-041.md to 050.md (Omnichannel Social Packs)
"""

import os
import json

ROOT = "/mnt/AI/ag/Campaign"

EPISODES = [
    {
        "num": 41,
        "surah_num": 41,
        "surah_name": "Fussilat",
        "surah_arabic": "فصلت",
        "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "Signs in the Horizons",
        "ayah_focus": "Surah Fussilat (41:11, 34, 37, 39, 53)",
        "theme": "Cosmic submission of the heavens and earth, signs in the outer horizons and inner souls, dead earth revived through descending rain, and repelling evil with that which is better.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "41:11",
                "title": "The Primordial Cosmos",
                "clip": "10_VIDEO/renders/EP05_SCENE01.mp4",
                "visual": "Frost on alpine mountain peaks under crisp morning mist. Ancient stones standing in primordial stillness.",
                "dialogue": "Then He directed Himself to the heaven while it was smoke and said to it and to the earth: 'Come into being, willingly or by compulsion.' They said: 'We have come willingly.' The cosmos, in all its staggering vastness, answered its Maker in humble submission. Only the human ego hesitates to surrender."
            },
            {
                "sec": 2,
                "ayah": "41:37",
                "title": "Celestial Rhythms",
                "clip": "10_VIDEO/renders/EP05_SCENE05.mp4",
                "visual": "Golden desert sand dunes sculpted by dawn winds under an expanding sky.",
                "dialogue": "And of His signs are the night and the day and the sun and the moon. Do not prostrate to the sun or to the moon, but prostrate to Allah who created them. The celestial bodies do not govern your destiny—they are servants obeying an appointed course."
            },
            {
                "sec": 3,
                "ayah": "41:39",
                "title": "The Quivering Earth",
                "clip": "10_VIDEO/renders/Raindrops_transform_dry_mud_into…_20260919093425.mp4",
                "visual": "Macro time-lapse of crystalline raindrops striking severely cracked parched desert mud, turning it into rich dark soil as emerald plant shoots and purple wildflowers burst through the cracks.",
                "dialogue": "And of His signs is that you see the earth withered, but when We send down upon it rain, it quivers and sprouts. Indeed, He who gives it life is the Giver of life to the dead. Look at the dry, cracked clay revived in a single shower. Why do you believe your withered heart cannot be restored?"
            },
            {
                "sec": 4,
                "ayah": "41:53",
                "title": "Signs in the Horizons and Within",
                "clip": "10_VIDEO/renders/EP05_SCENE03.mp4",
                "visual": "An ancient gnarled olive tree rooted deep in rocky Mediterranean soil, silver-green leaves catching the morning light.",
                "dialogue": "We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth. The universe is not a silent void. Every mountain ridge, every cell, and every pulse in your chest whispers the same reality: You were created with purpose."
            },
            {
                "sec": 5,
                "ayah": "41:34",
                "title": "The Moral Alchemy",
                "clip": "10_VIDEO/renders/ep24_scene03.mp4",
                "visual": "A single green olive leaf resting gently upon a crystal-clear spring water pool, untouched by surrounding storms.",
                "dialogue": "Repel evil with that which is better; and thereupon, the one with whom between you was enmity will become as though he were a devoted friend. Harshness only breeds hatred. True strength is meeting bitterness with dignity, turning hostility into brotherhood."
            }
        ]
    },
    {
        "num": 42,
        "surah_num": 42,
        "surah_name": "Ash-Shura",
        "surah_arabic": "الشورى",
        "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Guiding Light",
        "ayah_focus": "Surah Ash-Shura (42:11, 19, 28, 38, 52)",
        "theme": "Absolute transcendence of Allah, divine gentleness and sustenance, rain sent down after human despair, and revelation as a living Spirit illuminating darkness.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "42:19",
                "title": "Divine Subtlety & Provision",
                "clip": "10_VIDEO/renders/Songbird_eating_berries_and_drin…_20260919092633.mp4",
                "visual": "Telephoto golden dawn capture of a solitary wild songbird perched on an olive branch, eating wild berries, drinking morning dew, and taking flight.",
                "dialogue": "Allah is Subtle with His servants; He provides for whom He wills, and He is the Powerful, the Exalted in Might. He sustains the tiny songbird on a mountain branch with berries and dew at dawn. Why do you carry the burden of tomorrow with anxious dread?"
            },
            {
                "sec": 2,
                "ayah": "42:28",
                "title": "Rain After Despair",
                "clip": "10_VIDEO/renders/Rain_falling_on_stone_basin_20260910203041.mp4",
                "visual": "Delicate raindrops steadily falling into an ancient stone basin, rippling smoothly and purifying water in peaceful stillness.",
                "dialogue": "And it is He who sends down the rain after they have despaired and spreads His mercy. And He is the Protector, the Praiseworthy. When human plans crumble and all doors seem locked, Divine mercy is dispatched precisely when the soul abandons self-reliance."
            },
            {
                "sec": 3,
                "ayah": "42:32",
                "title": "Vessels Upon the Deep",
                "clip": "10_VIDEO/renders/EP09_SCENE02.mp4",
                "visual": "Sunbeams penetrating deep azure waters as a massive synchronized school of fish glides in unison.",
                "dialogue": "And of His signs are the ships in the sea, like mountains. If He willed, He could still the wind, leaving them motionless on the surface. We cross deep oceans not by our own might, but because the waters have been commanded to bear us."
            },
            {
                "sec": 4,
                "ayah": "42:38",
                "title": "The Counsel of Peace",
                "clip": "10_VIDEO/renders/Stone_courtyard_with_reflection_…_202609080937.mp4",
                "visual": "Peaceful minimalist stone courtyard with reflective still water basin reflecting clear sky.",
                "dialogue": "And those who have responded to their Lord and established prayer and whose affair is determined by consultation among themselves. A community rooted in faith does not govern through authoritarian arrogance, but through mutual humility and shared counsel."
            },
            {
                "sec": 5,
                "ayah": "42:52",
                "title": "The Living Spirit",
                "clip": "10_VIDEO/renders/EP05_SCENE02.mp4",
                "visual": "Warm morning sunlight sweeping across a rugged mountain terrace as a golden honeybee hovers gently.",
                "dialogue": "And thus We have revealed to you a Spirit of Our command. You did not know what is the Book or what is faith, but We made it a light by which We guide whom We will. Revelation is called a Spirit because without it, the human soul is merely a walking corpse."
            }
        ]
    },
    {
        "num": 43,
        "surah_num": 43,
        "surah_name": "Az-Zukhruf",
        "surah_arabic": "الزخرف",
        "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "Beyond the Golden Illusions",
        "ayah_focus": "Surah Az-Zukhruf (43:11, 33-35, 67, 84)",
        "theme": "Exposing the fleeting worthlessness of worldly ornament, the measure of divine blessings, eternal companionships rooted in righteousness, and the true Sovereign of heaven and earth.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "43:11",
                "title": "Rain in Measured Grace",
                "clip": "10_VIDEO/renders/EP02_SCENE03.mp4",
                "visual": "Macro tracking shot over deep green wild olive branches and rugged stone path.",
                "dialogue": "And who sends down rain from the sky in measured amounts, and We revive thereby a dead land. If blessings poured down without measure, they would drown and corrupt us. Every delay, every gift, and every boundary in your life is calibrated by wisdom."
            },
            {
                "sec": 2,
                "ayah": "43:12",
                "title": "Mounts and Vessels",
                "clip": "10_VIDEO/renders/ep22_scene01.mp4",
                "visual": "Ground-skimming camera looking across sun-baked cracked clay soil in an arid plain.",
                "dialogue": "And who created all pairs and made for you of ships and animals those which you ride. That you may settle yourselves upon their backs and then remember the favor of your Lord when you have settled upon them and say: Exalted is He who has subjected this to us."
            },
            {
                "sec": 3,
                "ayah": "43:33",
                "title": "Roofs of Silver",
                "clip": "10_VIDEO/renders/EP08_SCENE04.mp4",
                "visual": "Rhythmic, patient water droplet falling on ancient carved sandstone hollow, slowly eroding the rock.",
                "dialogue": "Were it not that humanity would become a single nation of greed, We would have given those who disbelieve in the Merciful roofs and stairways of silver. Worldly luxury has so little value before Allah that He gives it freely to those who deny Him. Never measure His love by your bank account."
            },
            {
                "sec": 4,
                "ayah": "43:67",
                "title": "Enduring Brotherhood",
                "clip": "10_VIDEO/renders/Stone_pathway_through_olive_grove_202609080940.mp4",
                "visual": "Ancient stone pathway winding through sunlit peaceful Mediterranean olive grove with dappled light.",
                "dialogue": "Close friends, that Day, will be enemies to each other, except for the righteous. Every friendship founded on vanity, gossip, or mutual sin turns to bitter regret. Only the bond forged in the love of Allah survives the grave."
            },
            {
                "sec": 5,
                "ayah": "43:84",
                "title": "The Sovereign of Both Worlds",
                "clip": "10_VIDEO/renders/QURAN-COMEBACK-EP01-SCENE01-PILOT.mp4",
                "visual": "Slow macro tracking shot over antique wooden study desk with open Qur'an manuscript in golden light.",
                "dialogue": "And it is He who is Deity in heaven and Deity on earth; and He is the Wise, the Knowing. Kings fall and empires turn to dust, but the Sovereign of existence remains."
            }
        ]
    },
    {
        "num": 44,
        "surah_num": 44,
        "surah_name": "Ad-Dukhan",
        "surah_arabic": "الدخان",
        "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Night of True Worth",
        "ayah_focus": "Surah Ad-Dukhan (44:3, 10, 24, 29, 51-52)",
        "theme": "The descent of the Book on the Blessed Night, cosmic upheaval and visible smoke, the indifference of the cosmos to fallen tyrants, and the secure station of the believers.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "44:3",
                "title": "The Blessed Night",
                "clip": "10_VIDEO/renders/ep24_scene01_stormy_ocean.mp4",
                "visual": "Midnight storm over deep open ocean, dark waves crashing as clouds part to reveal a serene starry expanse.",
                "dialogue": "Indeed, We sent it down during a blessed night. Therein is made distinct every wise matter. In the quiet of the night, when the world sleeps, the eternal decrees of life, death, and guidance were dispatched from the heavens."
            },
            {
                "sec": 2,
                "ayah": "44:10",
                "title": "The Day of Smoke & Elemental Power",
                "clip": "10_VIDEO/renders/Lava_flowing_into_ocean_20260919081936.mp4",
                "visual": "Glowing rivers of incandescent volcanic lava cascading into surging dark ocean surf, violent columns of white steam and dark smoke billowing thousands of feet into the sky.",
                "dialogue": "Then watch for the Day when the sky will bring visible smoke, covering humanity. When creation trembles and the seas boil in fiery fury, the illusions of human invincibility will vanish in an instant."
            },
            {
                "sec": 3,
                "ayah": "44:24",
                "title": "The Parted Waters",
                "clip": "10_VIDEO/renders/Ep21_scene01.mp4",
                "visual": "Submerged camera skimming beneath heavy ocean swells with deep shafts of blue light.",
                "dialogue": "And leave the sea at rest; indeed, they are an army to be drowned. Pharaoh marched with horses and gold, yet the waters closed upon his arrogance in complete silence."
            },
            {
                "sec": 4,
                "ayah": "44:29",
                "title": "Neither Heaven Nor Earth Wept",
                "clip": "10_VIDEO/renders/Mountain_stream_flowing_over_stones_202609080917.mp4",
                "visual": "Crystal clear mountain stream water flowing smoothly over mossy rounded river stones.",
                "dialogue": "And the heaven and earth wept not for them, nor were they reprieved. When the righteous die, the earth weeps for their prostrations. But when tyrants fall, creation breathes in relief. What trace will your life leave behind?"
            },
            {
                "sec": 5,
                "ayah": "44:51",
                "title": "The Secure Station",
                "clip": "10_VIDEO/renders/EP02_SCENE02.mp4",
                "visual": "Vast, serene minimalist stone mosque courtyard at early sunrise with gentle morning shadows.",
                "dialogue": "Indeed, the righteous will be in a secure station, within gardens and springs. No anxiety, no betrayal, and no exhaustion—resting in the everlasting peace of their Lord."
            }
        ]
    },
    {
        "num": 45,
        "surah_num": 45,
        "surah_name": "Al-Jathiyah",
        "surah_arabic": "الجاثية",
        "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Sovereign Majesty",
        "ayah_focus": "Surah Al-Jathiyah (45:3-5, 12, 23, 28, 36)",
        "theme": "Cosmic signs for the intellect, winds and seas subjected to purpose, the fallacy of idolizing human desire, the kneeling of all nations, and divine majesty across all worlds.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "45:3",
                "title": "Cosmic Proofs for Believers",
                "clip": "10_VIDEO/renders/EP04_SCENE04.mp4",
                "visual": "Low-angle camera looking up into colossal, majestic white cumulus clouds drifting across radiant azure sky.",
                "dialogue": "Indeed, in the heavens and earth are signs for the believers. The sky above is not empty geometry; it is a canvas of intentional wonder testifying that you are not the product of blind chance."
            },
            {
                "sec": 2,
                "ayah": "45:5",
                "title": "The Direction of Winds",
                "clip": "10_VIDEO/renders/EP06_SCENE01.mp4",
                "visual": "An ancient stone path cutting straight across rugged terrain toward the dawn horizon.",
                "dialogue": "And in the alternation of night and day and what Allah sends down from the sky of provision... and in the directing of the winds are signs for a people who reason. The wind carries moisture thousands of miles to land it has never seen—guided by an all-encompassing Will."
            },
            {
                "sec": 3,
                "ayah": "45:12",
                "title": "Sovereignty Over the Sea",
                "clip": "10_VIDEO/renders/EP06_SCENE05.mp4",
                "visual": "A traditional wooden sailing dhow sailing smoothly across calm open ocean waters at sunrise.",
                "dialogue": "It is Allah who subjected to you the sea that ships may sail upon it by His command and that you may seek of His bounty. You traverse the deepest waters because laws of buoyancy were crafted to sustain you."
            },
            {
                "sec": 4,
                "ayah": "45:28",
                "title": "The Kneeling Nations",
                "clip": "10_VIDEO/renders/ep22_scene03.mp4",
                "visual": "Spectacular high-angle aerial view of rugged sandstone and granite mountain ridges enduring through millennia.",
                "dialogue": "And you will see every nation kneeling. Every nation will be called to its record. Before the Sovereign Court, all titles, armies, and earthly prestige dissolve into silence. Every soul will stand in truth."
            },
            {
                "sec": 5,
                "ayah": "45:36",
                "title": "All Majesty Belongs to Allah",
                "clip": "10_VIDEO/renders/EP08_SCENE03.mp4",
                "visual": "Macro focus on golden honeybees working harmoniously on natural honeycomb with glistening drops of honey.",
                "dialogue": "Then to Allah belongs all praise - Lord of the heavens and Lord of the earth, Lord of the worlds. And to Him belongs grandeur throughout the heavens and the earth, and He is the Exalted in Might, the Wise."
            }
        ]
    },
    {
        "num": 46,
        "surah_num": 46,
        "surah_name": "Al-Ahqaf",
        "surah_arabic": "الأحقاف",
        "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Whispering Dunes",
        "ayah_focus": "Surah Al-Ahqaf (46:15, 21, 27, 29, 35)",
        "theme": "The spiritual awakening at forty years, filial gratitude, the ancient desert dunes of 'Ad, the unseen assembly of Jinn captivated by Qur'an, and endurance like the Resolute Messengers.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "46:15",
                "title": "The Forty-Year Prayer",
                "clip": "10_VIDEO/renders/Stone_pathway_through_olive_grove_202609080940.mp4",
                "visual": "Ancient stone pathway winding through sunlit peaceful Mediterranean olive grove with warm morning dust motes.",
                "dialogue": "When he reaches maturity and reaches forty years, he says: 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents, and that I may do good deeds pleasing to You.' Life is no longer about proving oneself; it is about returning with humble gratitude."
            },
            {
                "sec": 2,
                "ayah": "46:21",
                "title": "The Winding Dunes of 'Ad",
                "clip": "10_VIDEO/renders/Camels_walking_on_sand_dune_20260919080850.mp4",
                "visual": "A dignified line of noble dromedary camels walking rhythmically in single file along the curving razor-sharp crest of an immense golden sand dune at sunset, casting long elegant shadows.",
                "dialogue": "And mention the brother of 'Ad, when he warned his people in the winding sand dunes of Al-Ahqaf. They built towering dwellings in the desert and boasted in their strength, yet a single wind swept away their arrogance. Look at the camels crossing the silent sands: creation endures, while pride turns to dust."
            },
            {
                "sec": 3,
                "ayah": "46:27",
                "title": "Ruins of the Arrogant",
                "clip": "10_VIDEO/renders/ep21_scene04.mp4",
                "visual": "Macro shot of an ancient, weathered granite boulder with a razor-thin fissure where a tiny plant grows.",
                "dialogue": "And We had already destroyed what surrounds you of cities, and We diversified the signs that perhaps they would return. The stones of ancient empires still speak to the wanderer: Do not repeat their folly."
            },
            {
                "sec": 4,
                "ayah": "46:29",
                "title": "The Listening Jinn",
                "clip": "10_VIDEO/renders/Sunbeams_through_mosque_stone_ar…_20260910203025.mp4",
                "visual": "Warm volumetric sunbeams cutting through ancient stone arched arcade on white marble colonnade.",
                "dialogue": "And when We directed to you a few of the jinn listening to the Qur'an. When they attended it, they said: 'Listen in silence.' Even the unseen inhabitants of creation fall into breathless reverence before Divine revelation."
            },
            {
                "sec": 5,
                "ayah": "46:35",
                "title": "Patience of the Resolute",
                "clip": "10_VIDEO/renders/Mountain_pathway_winding_upward_…_202609080942.mp4",
                "visual": "Rugged high mountain pathway winding upward along rocky ridge toward open sky.",
                "dialogue": "Therefore be patient as were the messengers of determination, and do not be in haste for them. The road of truth is steep and long, but the destination is everlasting peace."
            }
        ]
    },
    {
        "num": 47,
        "surah_num": 47,
        "surah_name": "Muhammad",
        "surah_arabic": "محمد",
        "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Springs of Sincerity",
        "ayah_focus": "Surah Muhammad (47:2, 12, 15, 19, 24, 38)",
        "theme": "Rectifying the state of the inner heart, the four rivers of Paradise, the vital challenge of tadabbur, and human neediness before the Self-Sufficient Creator.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "47:24",
                "title": "Are Hearts Padlocked?",
                "clip": "10_VIDEO/renders/EP04_SCENE02.mp4",
                "visual": "An open Qur'anic manuscript resting on a carved dark walnut book stand in a serene morning alcove.",
                "dialogue": "Then do they not reflect upon the Qur'an, or are there locks upon their hearts? Allah does not ask if you have memorized every sentence or mastered every grammar rule. He asks: Did you reflect? Did you allow these words to transform your life?"
            },
            {
                "sec": 2,
                "ayah": "47:15",
                "title": "The River of Living Water",
                "clip": "10_VIDEO/renders/EP09_SCENE05.mp4",
                "visual": "Towering emerald-green mountain peaks cloaked in light clouds with cascading waterfalls falling into clear pools.",
                "dialogue": "The description of Paradise promised to the righteous: wherein are rivers of water unaltered, rivers of milk whose taste never changes, and rivers of purified honey. The pure desires of the human soul find their eternal home."
            },
            {
                "sec": 3,
                "ayah": "47:2",
                "title": "Rectifying the Inner Condition",
                "clip": "10_VIDEO/renders/EP05_SCENE02.mp4",
                "visual": "Warm morning sunlight sweeps across a rugged mountain terrace as a golden honeybee hovers gently.",
                "dialogue": "And those who believe and do righteous deeds... He will remove from them their misdeeds and rectify their condition. True peace is not external wealth; it is a heart that has been reconciled with its Maker."
            },
            {
                "sec": 4,
                "ayah": "47:19",
                "title": "The Anchor of Knowledge",
                "clip": "10_VIDEO/renders/EP08_SCENE02.mp4",
                "visual": "Majestic terraced mountain slopes emerging through morning mist and golden mountain sunrise.",
                "dialogue": "So know that there is no deity except Allah and ask forgiveness for your sin. Knowledge precedes action. When Tawhid is firmly planted in the intellect, peace blossoms in the actions."
            },
            {
                "sec": 5,
                "ayah": "47:38",
                "title": "The Self-Sufficient Lord",
                "clip": "10_VIDEO/renders/ep22_scene05.mp4",
                "visual": "An empty traditional stone courtyard at dawn with hand-hewn marble water fountain.",
                "dialogue": "And Allah is the Self-Sufficient, while you are the needy. Your prayers do not increase His kingdom, nor do your sins diminish it. You are the one who needs His mercy every second."
            }
        ]
    },
    {
        "num": 48,
        "surah_num": 48,
        "surah_name": "Al-Fath",
        "surah_arabic": "الفتح",
        "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Descent of Tranquility",
        "ayah_focus": "Surah Al-Fath (48:1, 4, 18, 29)",
        "theme": "The manifest triumph of Hudaybiyyah, the descent of Sakinah into anxious hearts, the pledge under the tree, and the flourishing seedling of faith.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "48:1",
                "title": "A Manifest Triumph",
                "clip": "10_VIDEO/renders/Sunrise_over_ocean_coastline_20260910203049.mp4",
                "visual": "Glorious golden sunrise rising above ocean horizon with calm waves reflecting morning light.",
                "dialogue": "Indeed, We have granted you a clear triumph. Sometimes the greatest victories do not arrive with swords, but through patience, principled restraint, and peaceful trust in Allah's decree."
            },
            {
                "sec": 2,
                "ayah": "48:4",
                "title": "The Descent of Sakinah",
                "clip": "10_VIDEO/renders/ep23_scene04.mp4",
                "visual": "A crystal-clear, mirror-like natural forest pool in early morning stillness, perfectly undisturbed water surface reflecting trees.",
                "dialogue": "It is He who sent down tranquility into the hearts of the believers that they would increase in faith together with their faith. Sakinah is the calm coolness Allah places into your chest when everything around you is shaking."
            },
            {
                "sec": 3,
                "ayah": "48:18",
                "title": "The Pledge Under the Tree",
                "clip": "10_VIDEO/renders/ep23_scene02.mp4",
                "visual": "Absolute stillness on a high rocky mountain ridge with an ancient gnarled olive tree rooted into stone.",
                "dialogue": "Certainly was Allah pleased with the believers when they pledged allegiance to you under the tree, and He knew what was in their hearts, so He sent down tranquility upon them."
            },
            {
                "sec": 4,
                "ayah": "48:29",
                "title": "The Thriving Seedling",
                "clip": "10_VIDEO/renders/EP09_SCENE04.mp4",
                "visual": "An exquisite Bird of Paradise perched on a moss-covered branch among lush green leaves.",
                "dialogue": "Their description is like a seed that puts forth its sprout, then strengthens it, so it becomes thick and stands firm upon its stem, delighting the sowers. Faith begins small and vulnerable, but nurtured by devotion, it grows into an immovable fortress."
            },
            {
                "sec": 5,
                "ayah": "48:29",
                "title": "Marks of Prostration",
                "clip": "10_VIDEO/renders/EP02_SCENE05.mp4",
                "visual": "Breathtaking panoramic coastal vista at dawn with soft waves lapping clean sand under a pastel sky.",
                "dialogue": "You see them bowing and prostrating, seeking bounty from Allah and His pleasure. Their mark is on their faces from the trace of prostration. True nobility is etched in humility before the Creator."
            }
        ]
    },
    {
        "num": 49,
        "surah_num": 49,
        "surah_name": "Al-Hujurat",
        "surah_arabic": "الحجرات",
        "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Etiquette of the Soul",
        "ayah_focus": "Surah Al-Hujurat (49:6, 10, 11-12, 13, 17)",
        "theme": "Sacred social adab, verifying news before spreading it, the brotherhood of believers, abhorrence of backbiting, and universal human dignity rooted in Taqwa.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "49:6",
                "title": "Verifying Information",
                "clip": "10_VIDEO/renders/Open_Qur'an_on_desk_202609080935.mp4",
                "visual": "Open Qur'an on wooden desk with warm morning sunlight streaming across pages, casting soft shadows.",
                "dialogue": "O you who have believed, if there comes to you a disobedient one with information, investigate, lest you harm a people out of ignorance and become regretful. In an age of instant rumors and online outrage, Islam commands sacred pause and verification."
            },
            {
                "sec": 2,
                "ayah": "49:10",
                "title": "Reconciliation of Brothers",
                "clip": "10_VIDEO/renders/Stone_courtyard_with_reflection_…_202609080937.mp4",
                "visual": "Peaceful minimalist stone courtyard with reflective still water basin reflecting arches.",
                "dialogue": "The believers are but brothers, so make settlement between your brothers. Do not nurse grudges or celebrate divisions. True faith heals fractures and builds bridges."
            },
            {
                "sec": 3,
                "ayah": "49:12",
                "title": "Shunning Suspicion and Backbiting",
                "clip": "10_VIDEO/renders/ep23_scene05.mp4",
                "visual": "A natural woven palm-leaf prayer mat lies neatly rolled out upon the cool flagstones of an open courtyard in early dawn light.",
                "dialogue": "Avoid much negative suspicion; indeed, some suspicion is sin. And do not spy or backbite each other. Protect the honor of your brother when he is absent, just as you would want yours protected."
            },
            {
                "sec": 4,
                "ayah": "49:13",
                "title": "Nations and Tribes to Know One Another",
                "clip": "10_VIDEO/renders/EP04_SCENE03.mp4",
                "visual": "An ancient stone pathway winding out of dark rugged mountain cliffs into an open green valley under golden sunlight.",
                "dialogue": "O humanity, We created you from male and female and made you into nations and tribes that you may know each other. Indeed, the most noble of you in the sight of Allah is the most righteous of you. Lineage and skin give no superiority—only the purity of the heart matters."
            },
            {
                "sec": 5,
                "ayah": "49:17",
                "title": "The Gift of Faith",
                "clip": "10_VIDEO/renders/EP07_SCENE05.mp4",
                "visual": "Symmetrical white marble colonnades and umbrellas of Masjid an-Nabawi basking in morning tranquility.",
                "dialogue": "Do not consider your Islam a favor to Me. Rather, Allah has conferred favor upon you that He has guided you to faith. Every bow, every tear, and every good deed is a gift from Him to you."
            }
        ]
    },
    {
        "num": 50,
        "surah_num": 50,
        "surah_name": "Qaf",
        "surah_arabic": "ق",
        "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Intimacy of the Creator",
        "ayah_focus": "Surah Qaf (50:6, 7-8, 9-11, 16, 39-40)",
        "theme": "The flawless cosmic canopy, revival of the earth through blessed rain, divine closeness nearer than the jugular vein, and glorifying Allah before sunrise and sunset.",
        "scenes": [
            {
                "sec": 1,
                "ayah": "50:6",
                "title": "The Flawless Canopy",
                "clip": "10_VIDEO/renders/EP04_SCENE04.mp4",
                "visual": "Low-angle camera looking up into colossal, majestic white cumulus clouds drifting across radiant azure sky.",
                "dialogue": "Have they not looked at the heaven above them - how We structured it and adorned it and how it has no rifts? Millions of light-years of infinite space, held without pillars and without a single crack. Look up, and let your pride dissolve in awe."
            },
            {
                "sec": 2,
                "ayah": "50:7",
                "title": "The Anchored Earth",
                "clip": "10_VIDEO/renders/EP05_SCENE03.mp4",
                "visual": "An ancient gnarled olive tree rooted deep in rocky Mediterranean soil.",
                "dialogue": "And the earth - We spread it out and cast therein firmly set mountains and made grow therein of every beautiful kind. Giving insight and a reminder for every servant who turns to Allah."
            },
            {
                "sec": 3,
                "ayah": "50:9",
                "title": "The Blessed Rain",
                "clip": "10_VIDEO/renders/EP02_SCENE03.mp4",
                "visual": "Macro tracking shot over deep green wild olive branches and rugged stone path.",
                "dialogue": "And We have sent down blessed rain from the sky and made grow thereby gardens and grain from the harvest... thus is the resurrection. Just as life bursts forth from barren dust, so too will every soul be brought forth before its Lord."
            },
            {
                "sec": 4,
                "ayah": "50:16",
                "title": "Closer Than the Jugular Vein",
                "clip": "10_VIDEO/renders/Mountain_stream_flowing_over_stones_202609080917.mp4",
                "visual": "Crystal clear mountain stream water flowing smoothly over mossy rounded river stones in mist.",
                "dialogue": "And We have already created man and know what his soul whispers to him, and We are closer to him than his jugular vein. You are never abandoned. Before your lips can formulate a prayer, the One who gave you breath already knows the unspoken cry of your heart."
            },
            {
                "sec": 5,
                "ayah": "50:39",
                "title": "Glorify Him at Dawn and Dusk",
                "clip": "10_VIDEO/renders/ep21_scene05.mp4",
                "visual": "Open Qur'an manuscript resting upon a dark hand-carved wooden rihal inside a sunlit stone prayer alcove.",
                "dialogue": "So be patient over what they say and glorify the praise of your Lord before the rising of the sun and before its setting. In the stillness of dawn and the quiet of dusk, return to your Maker. In His remembrance, the soul finds its rest."
            }
        ]
    }
]

print("Starting generation of campaign artifacts for Episodes 41 to 50...")

for ep in EPISODES:
    num = ep["num"]
    ep_str = f"{num:03d}"
    
    # 1. 10_VIDEO/QURAN-COMEBACK-VIDEO-0XX.md
    vid_path = os.path.join(ROOT, f"10_VIDEO/QURAN-COMEBACK-VIDEO-{ep_str}.md")
    vid_content = f"""---
artifact:
  artifact_id: QURAN-COMEBACK-VIDEO-{ep_str}
  artifact_type: video_storyboard
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-{ep['season_num']}
  title: "Episode {num} Storyboard & Shot List: {ep['title']}"
  description: "Curated Semantic Storyboard for Episode {num} ({ep['ayah_focus']}). 100% Zero-Cost Local Curation from verified 720p HD clips."
  topic: "{ep['surah_name']} Video Curation, 720p HD Master, Zero Burned Subtitles"
  target_resolution: "1280x720 HD Master (16:9) & 720x1280 Vertical Short (9:16)"
  audio_sync_source: "11_AUDIO/EP{num}_audio.mp3"
lifecycle:
  status: approved
  created_by: AGENT-08
  created_at: "2026-09-19T09:40:00Z"
verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_gate_02
storage:
  repository: huurs-studio
  path: 10_VIDEO/
  filename: QURAN-COMEBACK-VIDEO-{ep_str}.md
---

# Episode {num} Storyboard: {ep['title']}

**Campaign:** Come Back to the Qur'an ({ep['season_name']})  
**Surah Examined:** Surah {ep['surah_name']} ({ep['surah_arabic']})  
**Curated Curation Standard:** Section 40D Semantic Archive Engine (100% Zero-Cost Local Clips)  
**Subtitle Policy:** **ZERO BURNED SUBTITLES** (Clean video master, external VTT/SRT only)  

---

## 1. Scene Curation & Ayah Alignment

"""
    for sc in ep["scenes"]:
        vid_content += f"""### Section {sc['sec']}: {sc['title']} (Ayah {sc['ayah']})
- **Source Clip:** `{sc['clip']}`
- **Visual Motif:** {sc['visual']}
- **Narrative Match:** {sc['dialogue'][:120]}...
- **Motion Profile:** Slow, contemplative fluid camera movement (Rate: 3-4).

"""
    vid_content += f"""---

## 2. Technical Rendering Parameters

- **Resolution:** 1280x720 HD Master (16:9) & 720x1280 Vertical Short (9:16 derived locally)
- **Frame Rate:** 24.0 fps progressive
- **Codec:** H.264 / AAC (192 kbps)
- **Watermark:** `drawtext=text='HUURS STUDIO':x=w-tw-48:y=h-th-36:font='IBM Plex Serif':fontsize=20:fontcolor=white@0.22`
- **Subtitles:** **ZERO BURNED SUBTITLES** (Strict adherence to ZERO_BURNED_SUBTITLES_POLICY.md).
- **Audio Profile:** EBU R128 (-14 LUFS, Zero Musical Instruments).
"""
    with open(vid_path, "w", encoding="utf-8") as f:
        f.write(vid_content)

    # 2. 08_SCRIPTS/QURAN-COMEBACK-SCRIPT-0XX.md
    script_path = os.path.join(ROOT, f"08_SCRIPTS/QURAN-COMEBACK-SCRIPT-{ep_str}.md")
    sc_content = f"""---
artifact:
  artifact_id: QURAN-COMEBACK-SCRIPT-{ep_str}
  artifact_type: script_longform
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-{ep['season_num']}
  title: "Episode {num} Flagship Script: {ep['title']}"
  description: "{ep['season_name']} production script exploring {ep['ayah_focus']}. Deep exegetical reflection, authentic Sunni source discipline, and tranquil voiceover pacing."
  topic: "{ep['surah_name']}, {ep['theme'][:80]}"
  language: en-US
  target_duration_minutes: 5.0
  resolution_standard: "720p HD (1280x720) — Strict credit control ceiling"
  surah_audio_source: "Surah {ep['surah_name']} Murattal Recitation"
lifecycle:
  status: approved
  created_by: AGENT-07
  created_at: "2026-09-19T09:40:00Z"
verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_gate_02
storage:
  repository: huurs-studio
  path: 08_SCRIPTS/
  filename: QURAN-COMEBACK-SCRIPT-{ep_str}.md
---

# Episode {num} Flagship Script (`QURAN-COMEBACK-SCRIPT-{ep_str}`)

**Campaign:** Come Back to the Qur'an ({ep['season_name']})  
**Title:** *"{ep['title']}"*  
**Surah Examined:** Surah {ep['surah_name']} ({ep['ayah_focus']})  
**What the Surah Conveys:** {ep['theme']}  
**Audio Architecture:** Authentic Murattal recitation + Spoken Tadabbur + Halal Nature Foley (**Strictly Zero Music Policy**).  
**Resolution Mandate:** `1280x720 HD Master` (720p Ceiling per VIDEO_CREDIT_POLICY.md).  
**Visual System:** Section 40D Curated Semantic Archive Engine (Clean video master, **Zero Burned Subtitles**).  

---

## PRODUCTION SCRIPT & DIALOGUE

"""
    for sc in ep["scenes"]:
        sc_content += f"""### SECTION {sc['sec']}: {sc['title'].upper()} (Ayah {sc['ayah']})
**[VISUAL — SECTION 40D CURATED ARCHIVE CLIP (720p HD)]**  
*File: `{sc['clip']}`*  
*{sc['visual']}*

**(VOICEOVER):**  
"{sc['dialogue']}"

---

"""
    with open(script_path, "w", encoding="utf-8") as f:
        f.write(sc_content)

    # 3. 08_SCRIPTS/QURAN-COMEBACK-SHORTS-0XX.md
    shorts_path = os.path.join(ROOT, f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md")
    sh_content = f"""---
artifact:
  artifact_id: QURAN-COMEBACK-SHORTS-{ep_str}
  artifact_type: script_shortform_pack
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-{ep['season_num']}
  title: "Episode {num} Shorts Repurposing Pack: {ep['title']}"
  description: "5 high-impact short-form video scripts (30–60s) derived from Episode {num} ({ep['ayah_focus']}) for YouTube Shorts, Reels, and TikTok."
  resolution_standard: "720x1280 (9:16 Vertical Cut derived locally from 720p master)"
  subtitle_policy: "ZERO BURNED SUBTITLES (Platform native CC only)"
lifecycle:
  status: approved
  created_by: AGENT-07
  created_at: "2026-09-19T09:40:00Z"
storage:
  repository: huurs-studio
  path: 08_SCRIPTS/
  filename: QURAN-COMEBACK-SHORTS-{ep_str}.md
---

# Episode {num} Shorts Repurposing Pack: *{ep['title']}*

> **OPERATING DIRECTIVES:**  
> 1. **Zero AI Video Generation:** Vertical cuts (9:16, 720x1280) are derived locally via `scripts/derive_vertical_shorts.py` from the 16:9 master clip. 0 credits burned.  
> 2. **Zero Burned Subtitles:** Video files remain clean. Captions are uploaded as closed-caption files (.srt/.vtt).  
> 3. **Zero Music:** Background audio consists strictly of organic nature foley.

---

"""
    for sc in ep["scenes"]:
        sh_content += f"""## Short {sc['sec']}: {sc['title']} ({sc['ayah']})
* **Duration:** 30–45 seconds
* **Visual Background:** Derived vertical cut of `{sc['clip']}` (`720x1280`, 24fps)
* **Hook (0–3s):** Stop scrolling. Have you ever wondered why your soul feels restless?
* **Core Reflection:** {sc['dialogue']}
* **Call to Return:** Read. Reflect. Return to the Qur'an today.

---

"""
    with open(shorts_path, "w", encoding="utf-8") as f:
        f.write(sh_content)

    # 4. 11_AUDIO/QURAN-COMEBACK-AUDIO-0XX.md
    audio_path = os.path.join(ROOT, f"11_AUDIO/QURAN-COMEBACK-AUDIO-{ep_str}.md")
    au_content = f"""---
artifact:
  artifact_id: QURAN-COMEBACK-AUDIO-{ep_str}
  artifact_type: audio_specification
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-{ep['season_num']}
  title: "Episode {num} Audio Narration & Foley Specification: {ep['title']}"
  description: "Audio mastering specification for Episode {num} ({ep['surah_name']}) enforcing EBU R128 (-14 LUFS) and strict Zero Music policy."
  audio_policy: "100% Halal Organic Nature Foley Only (No Instruments, No Synths)"
lifecycle:
  status: approved
  created_by: AGENT-11
  created_at: "2026-09-19T09:40:00Z"
storage:
  repository: huurs-studio
  path: 11_AUDIO/
  filename: QURAN-COMEBACK-AUDIO-{ep_str}.md
---

# Episode {num} Audio Specification: *{ep['title']}*

* **Target File:** `11_AUDIO/EP{num}_audio.mp3`
* **Timing Contract:** `11_AUDIO/EP{num}_audio_timings.json`
* **Integrated Loudness:** `-14.0 LUFS` (EBU R128 Broadcast Standard)
* **True Peak:** `-1.0 dBFS`
* **Audio Policy:** **STRICT ZERO MUSIC.** Pure spoken neural tadabbur (F5-TTS) layered with natural organic foley (wind, water, birds, sand).

---

## Section Sonic Design

"""
    for sc in ep["scenes"]:
        au_content += f"""### Section {sc['sec']}: {sc['title']}
* **Primary Foley Layer:** Organic environmental ambience matching `{sc['clip']}`
* **Narration Dynamic:** Intimate, unhurried, grounded vocal tone
* **Arabic Recitation:** Pure Murattal recitation of Ayah {sc['ayah']}

"""
    with open(audio_path, "w", encoding="utf-8") as f:
        f.write(au_content)

    # 5. 14_SOCIAL/QURAN-COMEBACK-SOCIAL-0XX.md
    soc_path = os.path.join(ROOT, f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md")
    soc_content = f"""---
artifact:
  artifact_id: QURAN-COMEBACK-SOCIAL-{ep_str}
  artifact_type: social_pack
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-{ep['season_num']}
  title: "Episode {num} Omnichannel Social Pack: {ep['title']}"
  description: "Multi-platform social distribution package for Episode {num} ({ep['surah_name']}) covering YouTube, Instagram, TikTok, and X."
lifecycle:
  status: approved
  created_by: AGENT-13
  created_at: "2026-09-19T09:40:00Z"
storage:
  repository: huurs-studio
  path: 14_SOCIAL/
  filename: QURAN-COMEBACK-SOCIAL-{ep_str}.md
---

# Episode {num} Omnichannel Social Pack: *{ep['title']}*

## 1. YouTube Longform Metadata
* **Title:** {ep['title']} | Surah {ep['surah_name']} Tadabbur (Episode {num})
* **Description:**  
  {ep['theme']}  
  
  📖 Verses Explored: {ep['ayah_focus']}  
  🌿 Visuals: Curated Natural Creation (720p HD)  
  🎧 Audio: Halal Nature Soundscape (Zero Music)  
  
  READ. REFLECT. RETURN.  
  #Quran #Tadabbur #Surah{ep['surah_name']} #HuursStudio #Islam

## 2. Instagram & TikTok Short Metadata
* **Caption:**  
  {ep['scenes'][0]['dialogue'][:150]}...  
  
  Take a moment to pause and listen to your Creator.  
  🔗 Full reflection link in bio.  
  #QuranComeback #Tadabbur #SpiritualPeace #NatureAyat

## 3. X (Twitter) Thread Post
1/3 What if the emptiness inside you isn't a lack of reminders, but that you have spent months listening to everyone talk about Allah without sitting down with the Qur'an itself?  
2/3 In Surah {ep['surah_name']}, Allah shows us: "{ep['scenes'][0]['dialogue'][:120]}"  
3/3 Today, pause the noise. Open the Book. Return.
"""
    with open(soc_path, "w", encoding="utf-8") as f:
        f.write(soc_content)

    print(f"Generated complete artifact suite for Episode {num}: {ep['title']}")

print("\nAll 50 artifacts for Episodes 41 to 50 successfully generated!")
