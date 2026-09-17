import sqlite3
import datetime

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()
now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

assets = [
    (35, "video_longform", "Episode 35 Flagship: The Architecture of Creation", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-035.md", "RENDERED"),
    (35, "video_short", "Episode 35 Short: The Winds of Resurrection", "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-035.md", "RENDERED"),
    (35, "audio_master", "Episode 35 Audio Master: The Architecture of Creation", "11_AUDIO/QURAN-COMEBACK-AUDIO-035.md", "MASTERED"),
]

for surah_id, ctype, title, script_path, status in assets:
    c.execute("""
        INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
        VALUES (?, ?, ?, ?, ?)
    """, (surah_id, ctype, title, script_path, status))
    print(f"Inserted content_asset: {title} (ID {c.lastrowid})")

queue_rows = [
    (
        "EP35-SUN-YOUTUBE-LONG-FORM-263", "2027-05-09", "Sunday", "14:00",
        "YouTube", "video_longform", 35,
        "Episode 35 Flagship: The Architecture of Creation (Season 5 Finale)",
        "Surah Fatir (35:9, 10, 12, 27-28, 34-35): Winds guiding clouds to awaken dead soil, pure speech ascending aloft with righteous deeds, the two contrasting seas, multicolored mountain strata, and the eternal garden where fatigue is extinguished forever.",
        "#Quran #Fatir #TheOriginator #Creation #Tadabbur #Huurs #ReadReflectReturn #Season5Finale",
        "10_VIDEO/renders/QURAN-COMEBACK-EP35-FULL-MASTER.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP35-FULL-MASTER.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP35-MON-YOUTUBE-VERTICAL-264", "2027-05-10", "Monday", "16:00",
        "YouTube Shorts / Reels / TikTok", "video_short", 35,
        "Episode 35 Short: The Winds of Resurrection",
        "And it is Allah who sends the winds, and they stir the clouds, and We drive them to a dead land and give life thereby to the earth after its lifelessness (Surah Fatir 35:9). If Allah can revive the dead desert, He can revive your tired soul.",
        "#QuranShorts #Fatir #Resurrection #Hope #HuursStudio",
        "10_VIDEO/renders/QURAN-COMEBACK-EP35-SHORT-001A.mp4",
        "/mnt/AI/ag/Campaign/10_VIDEO/renders/QURAN-COMEBACK-EP35-SHORT-001A.mp4",
        "video/mp4", "VERIFIED", "STAGED", now_str, now_str
    ),
    (
        "EP35-SAT-SPOTIFY-SPOKEN-265", "2027-05-15", "Saturday", "08:00",
        "Spotify / Apple Podcasts / Web", "audio_master", 35,
        "Episode 35 Audio Master: The Architecture of Creation",
        "Broadcast studio narration of Surah Fatir reflection. Mastered to -14 LUFS, Zero Music Policy.",
        "#QuranPodcast #Fatir #TadabburAudio #Huurs",
        "11_AUDIO/EP35_audio.mp3",
        "/mnt/AI/ag/Campaign/11_AUDIO/EP35_audio.mp3",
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
print("Episode 35 successfully staged in database.")
