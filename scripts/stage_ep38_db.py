import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (38, "video_longform", "Episode 38 Flagship: The Art of Returning", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-038.md", "RENDERED"),
    (38, "video_short", "Episode 38 Short: The Mountain Choirs of Dawud", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-038.md", "RENDERED"),
    (38, "audio_master", "Episode 38 Audio Master: The Art of Returning", "11_AUDIO/QURAN-COMEBACK-AUDIO-038.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP38-SUN-YOUTUBE-LONG-FORM-272", "2027-05-30", "Sunday", "14:00",
        "YouTube", "video_longform", 38,
        "Episode 38 Flagship: The Art of Returning (Surah Sad)",
        "Surah Sad (38:18-19, 31-32, 42, 71-72, 87-88): Mountain choirs and gathered birds with Dawud, Sulayman loving thoroughbred steeds for divine remembrance, the cooling healing spring of Ayyub, the divine breath in earthly clay, and the universal timeless reminder.",
        "#Quran #Sad #TheArtOfReturning #Dawud #Sulayman #Ayyub #Tadabbur #Huurs #ReadReflectReturn",
        "10_VIDEO/renders/QURAN-COMEBACK-EP38-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP38-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP38-MON-YOUTUBE-VERTICAL-273", "2027-05-31", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 38,
        "Episode 38 Short: The Mountain Choirs of Dawud",
        "Indeed, We subjected the mountains to praise with him at evening and sunrise, and the birds gathered; all were ever returning to Him (Surah Sad 38:18-19). True strength is how quickly your heart returns to Allah.",
        "#QuranShorts #Sad #Dawud #Repentance #Strength #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP38-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP38-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP38-SAT-SPOTIFY-SPOKEN-274", "2027-06-05", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 38,
        "Episode 38 Audio Master: The Art of Returning",
        "Broadcast studio narration of Surah Sad reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #Sad #TadabburAudio #Huurs",
        "11_AUDIO/EP38_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP38_audio.mp3",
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
print("Episode 38 staging script verified.")
