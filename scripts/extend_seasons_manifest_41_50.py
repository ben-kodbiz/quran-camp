#!/usr/bin/env python3
import json

manifest_path = "10_VIDEO/seasons_manifest.json"
js_path = "10_VIDEO/seasons_manifest.js"

with open(manifest_path, "r", encoding="utf-8") as f:
    data = json.load(f)

EPISODES_DATA = [
    {
        "num": 41, "surah_num": 41, "surah_name": "Fussilat", "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "Signs in the Horizons",
        "dur": 298.0,
        "clip": "10_VIDEO/renders/Raindrops_transform_dry_mud_into…_20260919093425.mp4",
        "hook": "Look at the dry cracked clay quivering and springing to life in a single rainfall. If Allah can resurrect the dead earth, why do you despair of Him reviving your heart?"
    },
    {
        "num": 42, "surah_num": 42, "surah_name": "Ash-Shura", "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Guiding Light",
        "dur": 305.0,
        "clip": "10_VIDEO/renders/Songbird_eating_berries_and_drin…_20260919092633.mp4",
        "hook": "Allah is Subtle with His servants; He sustains the solitary bird on a dewy mountain branch at dawn. Cast away your anxious dread."
    },
    {
        "num": 43, "surah_num": 43, "surah_name": "Az-Zukhruf", "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "Beyond the Golden Illusions",
        "dur": 288.0,
        "clip": "10_VIDEO/renders/EP08_SCENE04.mp4",
        "hook": "Worldly luxury has so little value before Allah that were it not to drive humanity to greed, He would have made the roofs of the wicked solid silver. Never measure His love by worldly glitter."
    },
    {
        "num": 44, "surah_num": 44, "surah_name": "Ad-Dukhan", "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Night of True Worth",
        "dur": 292.0,
        "clip": "10_VIDEO/renders/Lava_flowing_into_ocean_20260919081936.mp4",
        "hook": "When Pharaoh drowned, neither heaven nor earth wept for him. What trace of prostration and kindness will your soul leave upon the earth when you return?"
    },
    {
        "num": 45, "surah_num": 45, "surah_name": "Al-Jathiyah", "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Sovereign Majesty",
        "dur": 295.0,
        "clip": "10_VIDEO/renders/EP04_SCENE04.mp4",
        "hook": "The heavens and the earth are not random accidents. In every directing of the wind and every ocean current, there are irrefutable signs for an intellect willing to reflect."
    },
    {
        "num": 46, "surah_num": 46, "surah_name": "Al-Ahqaf", "season_num": 7,
        "season_name": "Season 7: The Hawameem Gateway",
        "title": "The Whispering Dunes",
        "dur": 310.0,
        "clip": "10_VIDEO/renders/Camels_walking_on_sand_dune_20260919080850.mp4",
        "hook": "At forty years, the believer pauses to look back at the sacrifices of parents with tears of gratitude. The winding dunes of 'Ad whisper that strength without humility is dust."
    },
    {
        "num": 47, "surah_num": 47, "surah_name": "Muhammad", "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Springs of Sincerity",
        "dur": 315.0,
        "clip": "10_VIDEO/renders/EP04_SCENE02.mp4",
        "hook": "Do they not reflect upon the Qur'an or are there locks upon their hearts? The greatest tragedy of modern life is listening to everyone talk about religion without ever sitting with the Word of Allah."
    },
    {
        "num": 48, "surah_num": 48, "surah_name": "Al-Fath", "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Descent of Tranquility",
        "dur": 302.0,
        "clip": "10_VIDEO/renders/ep23_scene04.mp4",
        "hook": "He sent down Sakinah—divine peace—into the hearts of believers. When storms rage outside, Allah places an undisturbed pool of cool tranquility within the trusting soul."
    },
    {
        "num": 49, "surah_num": 49, "surah_name": "Al-Hujurat", "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Etiquette of the Soul",
        "dur": 296.0,
        "clip": "10_VIDEO/renders/Open_Qur'an_on_desk_202609080935.mp4",
        "hook": "In an age of impulsive online outrage and instant gossip, the Qur'an commands a sacred pause: Investigate the news. Protect your brother's honor. All believers are brothers."
    },
    {
        "num": 50, "surah_num": 50, "surah_name": "Qaf", "season_num": 8,
        "season_name": "Season 8: Madani Dawn & The Sovereign Covenant",
        "title": "The Intimacy of the Creator",
        "dur": 320.0,
        "clip": "10_VIDEO/renders/Mountain_stream_flowing_over_stones_202609080917.mp4",
        "hook": "We are closer to him than his jugular vein. You are never unseen, never unloved, and never alone. Before your lips form a whispered prayer, your Creator already knows the longing of your chest."
    }
]

existing_ep_nums = {ep["episode_number"] for ep in data["episodes"]}

for item in EPISODES_DATA:
    if item["num"] in existing_ep_nums:
        continue
    ep_obj = {
        "episode_number": item["num"],
        "season_number": item["season_num"],
        "season_name": item["season_name"],
        "surah_number": item["surah_num"],
        "surah_name": item["surah_name"],
        "title": item["title"],
        "surah_examined": f"Surah {item['surah_name']}",
        "duration_seconds": item["dur"],
        "duration_display": f"{int(item['dur']//60)}:{int(item['dur']%60):02d}",
        "master_video_url": f"10_VIDEO/renders/QURAN-COMEBACK-EP{item['num']:03d}-FULL-MASTER.mp4",
        "master_size_mb": 45.0,
        "short_video_url": f"10_VIDEO/renders/QURAN-COMEBACK-EP{item['num']:03d}-SHORT-001A.mp4",
        "short_size_mb": 12.0,
        "audio_url": f"11_AUDIO/EP{item['num']}_audio.mp3",
        "captions_vtt_url": f"10_VIDEO/captions/EP{item['num']:03d}_subtitles.vtt",
        "script_markdown_url": f"08_SCRIPTS/QURAN-COMEBACK-SCRIPT-{item['num']:03d}.md",
        "sections_count": 5,
        "deaf_accessible_transcript": [
            {
                "timecode_display": "00:00 – 01:00",
                "start_time_sec": 0.0,
                "end_time_sec": 60.0,
                "title": "THE HOOK & REFLECTION",
                "visual": f"Curated high-definition 720p footage ({item['clip']}) with clean visual stream and zero burned subtitles.",
                "soundscape": "Spoken tadabbur over organic nature soundscape (Zero Music Standard).",
                "paragraphs": [item["hook"]],
                "full_text": item["hook"]
            }
        ]
    }
    data["episodes"].append(ep_obj)

data["total_episodes"] = len(data["episodes"])
data["seasons_count"] = 8

with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

with open(js_path, "w", encoding="utf-8") as f:
    f.write("const SEASONS_MANIFEST = " + json.dumps(data, indent=2) + ";\n")

print(f"Updated seasons_manifest.json and seasons_manifest.js to {data['total_episodes']} episodes across 8 seasons!")
