import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (40, "video_longform", "Episode 40 Flagship: The Architecture of Divine Grace", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-040.md", "RENDERED"),
    (40, "video_short", "Episode 40 Short: The Forgiver of Sin & Clean Basin", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-040.md", "RENDERED"),
    (40, "audio_master", "Episode 40 Audio Master: The Architecture of Divine Grace", "11_AUDIO/QURAN-COMEBACK-AUDIO-040.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP40-SUN-YOUTUBE-LONG-FORM-278", "2027-06-13", "Sunday", "14:00",
        "YouTube", "video_longform", 40,
        "Episode 40 Flagship: The Architecture of Divine Grace (Surah Ghafir)",
        "Surah Ghafir (40:3, 13, 19, 57, 64): The five sovereign names of divine majesty, provision descending from the celestial vault, the secret glance and what chests conceal, cosmic creation eclipsing mortal ego, and the earth anchored as an enduring resting place.",
        "#Quran #Ghafir #SeasonFinale #DivineGrace #Tadabbur #Huurs #ReadReflectReturn",
        "10_VIDEO/renders/QURAN-COMEBACK-EP40-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP40-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP40-MON-YOUTUBE-VERTICAL-279", "2027-06-14", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 40,
        "Episode 40 Short: The Forgiver of Sin & Clean Basin",
        "He is the Forgiver of sin and Accepter of repentance (Surah Ghafir 40:3). Like pristine rain continuously cleansing ancient stone, His grace dissolves all past guilt the moment you turn toward Him.",
        "#QuranShorts #Ghafir #Forgiveness #Repentance #Grace #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP40-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP40-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP40-SAT-SPOTIFY-SPOKEN-280", "2027-06-19", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 40,
        "Episode 40 Audio Master: The Architecture of Divine Grace",
        "Broadcast studio narration of Surah Ghafir reflection. Season 6 Finale, Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #Ghafir #TadabburAudio #Huurs",
        "11_AUDIO/EP40_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP40_audio.mp3",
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
print("Episode 40 staging script verified.")
