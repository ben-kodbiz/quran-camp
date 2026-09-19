#!/usr/bin/env python3
import sqlite3
import datetime
import uuid

conn = sqlite3.connect("database/quran_campaign.db")
c = conn.cursor()

EPISODES = [
    (41, "Signs in the Horizons", "Fussilat", "Surah Fussilat (41:11, 34, 37, 39, 53)"),
    (42, "The Guiding Light", "Ash-Shura", "Surah Ash-Shura (42:11, 19, 28, 38, 52)"),
    (43, "Beyond the Golden Illusions", "Az-Zukhruf", "Surah Az-Zukhruf (43:11, 33-35, 67, 84)"),
    (44, "The Night of True Worth", "Ad-Dukhan", "Surah Ad-Dukhan (44:3, 10, 24, 29, 51-52)"),
    (45, "The Sovereign Majesty", "Al-Jathiyah", "Surah Al-Jathiyah (45:3-5, 12, 23, 28, 36)"),
    (46, "The Whispering Dunes", "Al-Ahqaf", "Surah Al-Ahqaf (46:15, 21, 27, 29, 35)"),
    (47, "The Springs of Sincerity", "Muhammad", "Surah Muhammad (47:2, 12, 15, 19, 24, 38)"),
    (48, "The Descent of Tranquility", "Al-Fath", "Surah Al-Fath (48:1, 4, 18, 29)"),
    (49, "The Etiquette of the Soul", "Al-Hujurat", "Surah Al-Hujurat (49:6, 10, 11-12, 13, 17)"),
    (50, "The Intimacy of the Creator", "Qaf", "Surah Qaf (50:6, 7-8, 9-11, 16, 39-40)")
]

# 1. Insert into content_assets
for num, title, surah_name, verses in EPISODES:
    ep_str = f"{num:03d}"
    assets = [
        (num, "video_longform", f"Episode {num} Flagship: {title}", f"08_SCRIPTS/QURAN-COMEBACK-SCRIPT-{ep_str}.md", "APPROVED"),
        (num, "video_short", f"Episode {num} Shorts Pack: {title}", f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md", "APPROVED"),
        (num, "audio_master", f"Episode {num} Audio Master: {title}", f"11_AUDIO/QURAN-COMEBACK-AUDIO-{ep_str}.md", "APPROVED"),
        (num, "social_pack", f"Episode {num} Social Pack: {title}", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md", "APPROVED"),
        (num, "video_storyboard", f"Episode {num} Video Storyboard: {title}", f"10_VIDEO/QURAN-COMEBACK-VIDEO-{ep_str}.md", "APPROVED")
    ]
    for surah_id, c_type, c_title, script_path, status in assets:
        c.execute("""
            INSERT INTO content_assets (surah_id, content_type, title, script_path, status)
            VALUES (?, ?, ?, ?, ?)
        """, (surah_id, c_type, c_title, script_path, status))

print("Inserted 50 asset records into content_assets.")

# 2. Insert into publishing_queue
start_sunday = datetime.date(2027, 6, 20)
queue_count = 0

for i, (num, title, surah_name, verses) in enumerate(EPISODES):
    ep_str = f"{num:03d}"
    w_start = start_sunday + datetime.timedelta(weeks=i)
    
    schedule = [
        (w_start, "Sunday", "09:00", "Community / WhatsApp", "Broadcast Announcement", f"Broadcast: {title}", f"Episode {num} is live: {title} ({verses}).", "#Quran #Reflection", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#Community"),
        (w_start, "Sunday", "14:00", "YouTube", "Long-form Video (16:9)", f"Episode {num}: {title}", f"Full 5-minute deep contemplation on {surah_name} ({verses}).", "#ComeBackToQuran #Tadabbur #HuursStudio", f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_str}-FULL-MASTER.mp4"),
        (w_start + datetime.timedelta(days=1), "Monday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"The Hook: {title}", f"Stop scrolling: {title} ({verses}).", "#QuranShorts #Tadabbur", f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_str}-SHORT-001A.mp4"),
        (w_start + datetime.timedelta(days=2), "Tuesday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Core Verse: {title}", f"Contemplate this ayah: {verses}.", "#DailyAyah #QuranTadabbur", f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_str}-SHORT-001B.mp4"),
        (w_start + datetime.timedelta(days=2), "Tuesday", "19:00", "Community / WhatsApp", "Text Card & Journal Prompt", f"Daily Reflection: {title}", f"Pause and reflect on {surah_name}.", "#DailyReflection", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#WhatsApp"),
        (w_start + datetime.timedelta(days=3), "Wednesday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Action Step: {title}", f"Actionable moral discipline from {surah_name} ({verses}).", "#QuranHabit #Consistency", f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_str}-SHORT-001C.mp4"),
        (w_start + datetime.timedelta(days=3), "Wednesday", "16:00", "Instagram", "10-Slide Educational Carousel", f"Instagram Carousel: {title}", f"{title}: Classical tafsir insights for Surah {surah_name}.", "#ComeBackToQuran #Tadabbur #HuursStudio", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#Instagram"),
        (w_start + datetime.timedelta(days=4), "Thursday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Deep Question: Episode {num}", f"An honest question for your soul today from Surah {surah_name}.", "#DeepQuestion #HeartAudit", f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_str}-SHORT-001D.mp4"),
        (w_start + datetime.timedelta(days=4), "Thursday", "17:00", "Email / Substack Newsletter", "Contemplation Essay", f"Weekly Broadcast: {title}", f"Weekly broadcast exploring {surah_name} ({verses}).", "#Newsletter #EmailBroadcast", "15_MARKETING/QURAN-COMEBACK-EMAIL-SERIES-001.md"),
        (w_start + datetime.timedelta(days=5), "Friday", "07:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Jummah Reflection: {verses}", f"Jummah Mubarak: {surah_name} ({verses}).", "#JummahMubarak #FridayReflection", f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_str}-SHORT-001E.mp4"),
        (w_start + datetime.timedelta(days=5), "Friday", "10:00", "Twitter / X", "10-Post Educational Thread", f"Twitter Thread: {title}", f"1/10 Deep reflection on Surah {surah_name} ({verses}). 🧵", "#Quran #Islam #Tadabbur", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#Twitter")
    ]

    for d, dow, t, plat, c_type, p_title, cap, tags, med in schedule:
        post_uid = f"POST-EP{ep_str}-{dow[:3].upper()}-{plat[:2].upper()}-{uuid.uuid4().hex[:6]}"
        c.execute("""
            INSERT INTO publishing_queue (
                post_uid, scheduled_date, day_of_week, time_utc, platform, content_type,
                episode_num, title, caption, hashtags, media_path, media_status, publish_status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'READY', 'PENDING')
        """, (post_uid, d.strftime("%Y-%m-%d"), dow, t, plat, c_type, num, p_title, cap, tags, med))
        queue_count += 1

conn.commit()
print(f"Inserted {queue_count} scheduled posts into publishing_queue for Episodes 41 to 50!")

c.execute("SELECT COUNT(*) FROM publishing_queue")
print(f"New total in publishing_queue: {c.fetchone()[0]}")
