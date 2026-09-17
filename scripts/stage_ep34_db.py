import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (34, "video_longform", "Episode 34 Flagship: The Philosophy of Gratitude", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-034.md", "RENDERED"),
    (34, "video_short", "Episode 34 Short: The Mountain Choirs of Dawud", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-034.md", "RENDERED"),
    (34, "audio_master", "Episode 34 Audio Master: The Philosophy of Gratitude", "11_AUDIO/QURAN-COMEBACK-AUDIO-034.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP34-SUN-YOUTUBE-LONG-FORM-260", "2027-05-02", "Sunday", "14:00",
        "YouTube", "video_longform", 34,
        "Episode 34 Flagship: The Philosophy of Gratitude",
        "Surah Saba (34:10, 12, 15, 16, 39): Dawud echoing praises with mountains and birds, Sulayman and the obedient winds, the lush twin gardens of Saba, the collapse of ingratitude in the flood of the dam, and the divine guarantee of replaced wealth.",
        "#Quran #Saba #Gratitude #ProphetDawud #ProphetSulayman #Tadabbur #Huurs #ReadReflectReturn #Season5",
        "10_VIDEO/renders/QURAN-COMEBACK-EP34-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP34-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP34-MON-YOUTUBE-VERTICAL-261", "2027-05-03", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 34,
        "Episode 34 Short: The Mountain Choirs of Dawud",
        "O mountains, repeat praises with him, and the birds as well. And We made pliable for him iron (Surah Saba 34:10). When the heart softens before Allah, the world softens before you.",
        "#QuranShorts #Saba #Dawud #Praise #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP34-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP34-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP34-SAT-SPOTIFY-SPOKEN-262", "2027-05-08", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 34,
        "Episode 34 Audio Master: The Philosophy of Gratitude",
        "Broadcast studio narration of Surah Saba reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #Saba #TadabburAudio #Huurs",
        "11_AUDIO/EP34_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP34_audio.mp3",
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
print("Episode 34 successfully staged in database.")
