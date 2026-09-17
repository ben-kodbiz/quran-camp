import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (36, "video_longform", "Episode 36 Flagship: The Pulse of Resurrection", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-036.md", "RENDERED"),
    (36, "video_short", "Episode 36 Short: Signs of the Living Soil", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-036.md", "RENDERED"),
    (36, "audio_master", "Episode 36 Audio Master: The Pulse of Resurrection", "11_AUDIO/QURAN-COMEBACK-AUDIO-036.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP36-SUN-YOUTUBE-LONG-FORM-266", "2027-05-16", "Sunday", "14:00",
        "YouTube", "video_longform", 36,
        "Episode 36 Flagship: The Pulse of Resurrection (Season 6 Premiere)",
        "Surah Ya-Sin (36:33, 36, 38, 41, 82): Dead earth revived with grain, the sublime harmony of created pairs, the sun racing on its appointed orbit, ships bearing human generations, and the divine decree Kun Fa-Yakun.",
        "#Quran #YaSin #HeartOfTheQuran #Resurrection #Tadabbur #Huurs #ReadReflectReturn #Season6Premiere",
        "10_VIDEO/renders/QURAN-COMEBACK-EP36-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP36-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP36-MON-YOUTUBE-VERTICAL-267", "2027-05-17", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 36,
        "Episode 36 Short: Signs of the Living Soil",
        "And a sign for them is the dead earth. We have given it life and brought forth from it grain, and from it they eat (Surah Ya-Sin 36:33). Your resurrection is written upon the soil every spring.",
        "#QuranShorts #YaSin #Resurrection #SoilRevived #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP36-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP36-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP36-SAT-SPOTIFY-SPOKEN-268", "2027-05-22", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 36,
        "Episode 36 Audio Master: The Pulse of Resurrection",
        "Broadcast studio narration of Surah Ya-Sin reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #YaSin #TadabburAudio #Huurs",
        "11_AUDIO/EP36_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP36_audio.mp3",
        "audio/mpeg", "VERIFIED", "STAGED", now_str, now_str
    )
]

for row in queue_rows:
    c.execute("""
        INSERT INTO publishing_queue (
            post_uid, scheduled_date, day_of_week, time_utc,
            platform, content_type, episode_num, title,
            caption, hashtags, media_path, resolved_media_path,
            media_type, media_status, publish_status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, row)
    print(f"Inserted publishing_queue: {row[0]} (ID {c.lastrowid})")

conn.commit()
conn.close()
print("Episode 36 successfully staged in database.")
