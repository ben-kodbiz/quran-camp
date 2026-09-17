import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (32, "video_longform", "Episode 32 Flagship: The Humility of Living Creation", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-032.md", "RENDERED"),
    (32, "video_short", "Episode 32 Short: Forsaking Beds in the Night", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-032.md", "RENDERED"),
    (32, "audio_master", "Episode 32 Audio Master: The Humility of Living Creation", "11_AUDIO/QURAN-COMEBACK-AUDIO-032.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP32-SUN-YOUTUBE-LONG-FORM-254", "2027-04-18", "Sunday", "14:00",
        "YouTube", "video_longform", 32,
        "Episode 32 Flagship: The Humility of Living Creation",
        "Surah As-Sajdah (32:7, 16, 17, 27, 15): The fashioning from clay, sides forsaking comfortable beds in devotion, secret delights reserved for the faithful, rain reviving barren soils, and falling prostrate without pride.",
        "#Quran #AsSajdah #Prostration #Tadabbur #Huurs #ReadReflectReturn #NightPrayer #Season5",
        "10_VIDEO/renders/QURAN-COMEBACK-EP32-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP32-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP32-MON-YOUTUBE-VERTICAL-255", "2027-04-19", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 32,
        "Episode 32 Short: Forsaking Beds in the Night",
        "Their sides shun their beds, calling upon their Lord in fear and hope (Surah As-Sajdah 32:16). A sacred sanctuary found in the stillness before dawn.",
        "#QuranShorts #AsSajdah #Tahajjud #NightPrayer #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP32-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP32-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP32-SAT-SPOTIFY-SPOKEN-256", "2027-04-24", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 32,
        "Episode 32 Audio Master: The Humility of Living Creation",
        "Broadcast studio narration of Surah As-Sajdah reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #AsSajdah #TadabburAudio #Huurs",
        "11_AUDIO/EP32_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP32_audio.mp3",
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
print("Episode 32 successfully staged in database.")
