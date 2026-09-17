import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (33, "video_longform", "Episode 33 Flagship: The Cosmic Trust", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-033.md", "RENDERED"),
    (33, "video_short", "Episode 33 Short: The Unseen Armies of the Trench", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-033.md", "RENDERED"),
    (33, "audio_master", "Episode 33 Audio Master: The Cosmic Trust", "11_AUDIO/QURAN-COMEBACK-AUDIO-033.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP33-SUN-YOUTUBE-LONG-FORM-257", "2027-04-25", "Sunday", "14:00",
        "YouTube", "video_longform", 33,
        "Episode 33 Flagship: The Cosmic Trust",
        "Surah Al-Ahzab (33:9, 21, 41, 72, 46): The unseen hosts and freezing winds of the Trench, the Prophetic standard of courage, abundant morning and evening remembrance, the cosmic trust offered to the heavens and earth, and the illuminating radiant lamp.",
        "#Quran #AlAhzab #TheTrench #PropheticCharacter #Tadabbur #Huurs #ReadReflectReturn #Amanah #Season5",
        "10_VIDEO/renders/QURAN-COMEBACK-EP33-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP33-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP33-MON-YOUTUBE-VERTICAL-258", "2027-04-26", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 33,
        "Episode 33 Short: The Unseen Armies of the Trench",
        "Remember the favor of Allah upon you when armies came at you and We sent upon them a wind and armies you did not see (Surah Al-Ahzab 33:9). Divine assistance arrives when all material calculations fail.",
        "#QuranShorts #AlAhzab #UnseenArmies #Faith #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP33-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP33-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP33-SAT-SPOTIFY-SPOKEN-259", "2027-05-01", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 33,
        "Episode 33 Audio Master: The Cosmic Trust",
        "Broadcast studio narration of Surah Al-Ahzab reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #AlAhzab #TadabburAudio #Huurs",
        "11_AUDIO/EP33_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP33_audio.mp3",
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
print("Episode 33 successfully staged in database.")
