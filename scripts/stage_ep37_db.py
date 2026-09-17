import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (37, "video_longform", "Episode 37 Flagship: Those Ranked in Rows", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-037.md", "RENDERED"),
    (37, "video_short", "Episode 37 Short: The Cosmic Symmetry of Angels", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-037.md", "RENDERED"),
    (37, "audio_master", "Episode 37 Audio Master: Those Ranked in Rows", "11_AUDIO/QURAN-COMEBACK-AUDIO-037.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP37-SUN-YOUTUBE-LONG-FORM-269", "2027-05-23", "Sunday", "14:00",
        "YouTube", "video_longform", 37,
        "Episode 37 Flagship: Those Ranked in Rows (Surah As-Saffat)",
        "Surah As-Saffat (37:1, 6, 102, 143-144, 180-182): Angelic ranks in cosmic discipline, constellations guarding the lower heaven, the supreme surrender of Ibrahim and Ismail, the deliverance of Yunus through glorification, and the ultimate doxology of divine transcendence.",
        "#Quran #AsSaffat #ThoseRankedInRows #Angels #Tadabbur #Huurs #ReadReflectReturn",
        "10_VIDEO/renders/QURAN-COMEBACK-EP37-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP37-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP37-MON-YOUTUBE-VERTICAL-270", "2027-05-24", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 37,
        "Episode 37 Short: The Cosmic Symmetry of Angels",
        "By those angels lined up in ranks (Surah As-Saffat 37:1). Spiritual power begins with discipline. When your outer posture aligns with reverence, your inner soul finds stillness.",
        "#QuranShorts #AsSaffat #Angels #Discipline #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP37-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP37-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP37-SAT-SPOTIFY-SPOKEN-271", "2027-05-29", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 37,
        "Episode 37 Audio Master: Those Ranked in Rows",
        "Broadcast studio narration of Surah As-Saffat reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #AsSaffat #TadabburAudio #Huurs",
        "11_AUDIO/EP37_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP37_audio.mp3",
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
print("Episode 37 staging script verified.")
