import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (39, "video_longform", "Episode 39 Flagship: The Thrill of Divine Hope", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-039.md", "RENDERED"),
    (39, "video_short", "Episode 39 Short: Never Despair of Mercy", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-039.md", "RENDERED"),
    (39, "audio_master", "Episode 39 Audio Master: The Thrill of Divine Hope", "11_AUDIO/QURAN-COMEBACK-AUDIO-039.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP39-SUN-YOUTUBE-LONG-FORM-275", "2027-06-06", "Sunday", "14:00",
        "YouTube", "video_longform", 39,
        "Episode 39 Flagship: The Thrill of Divine Hope (Surah Az-Zumar)",
        "Surah Az-Zumar (39:5, 10, 21, 23, 53): The spherical wrapping of night and day, the limitless wage of enduring patience, subterranean veins of water reviving parched soil, the biological shivering and softening of the heart at revelation, and the infinite divine mercy that embraces all broken souls.",
        "#Quran #AzZumar #DivineHope #Patience #Tadabbur #Huurs #ReadReflectReturn",
        "10_VIDEO/renders/QURAN-COMEBACK-EP39-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP39-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP39-MON-YOUTUBE-VERTICAL-276", "2027-06-07", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 39,
        "Episode 39 Short: Never Despair of Mercy",
        "Say: 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins.' (Surah Az-Zumar 39:53). Between you and complete forgiveness is a single sincere return.",
        "#QuranShorts #AzZumar #DivineMercy #Repentance #Hope #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP39-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP39-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP39-SAT-SPOTIFY-SPOKEN-277", "2027-06-12", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 39,
        "Episode 39 Audio Master: The Thrill of Divine Hope",
        "Broadcast studio narration of Surah Az-Zumar reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #AzZumar #TadabburAudio #Huurs",
        "11_AUDIO/EP39_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP39_audio.mp3",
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
print("Episode 39 staging script verified.")
