#!/usr/bin/env python3
import csv
import datetime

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

start_sunday = datetime.date(2027, 6, 20)
rows = []

for i, (num, title, surah_name, verses) in enumerate(EPISODES):
    ep_str = f"{num:03d}"
    w_start = start_sunday + datetime.timedelta(weeks=i)
    
    # Sunday
    d_sun = w_start
    # Monday
    d_mon = w_start + datetime.timedelta(days=1)
    # Tuesday
    d_tue = w_start + datetime.timedelta(days=2)
    # Wednesday
    d_wed = w_start + datetime.timedelta(days=3)
    # Thursday
    d_thu = w_start + datetime.timedelta(days=4)
    # Friday
    d_fri = w_start + datetime.timedelta(days=5)
    # Saturday
    d_sat = w_start + datetime.timedelta(days=6)

    ep_rows = [
        [d_sun.strftime("%Y-%m-%d"), "Sunday", "09:00", "Community / WhatsApp / Telegram", "Broadcast Announcement", f"Episode {num}", f"Broadcast: {title}", f"Episode {num} is live: {title} ({verses}). Join our weekly contemplation journey.", "#Quran #Reflection", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#Community", "Read. Reflect. Return."],
        [d_sun.strftime("%Y-%m-%d"), "Sunday", "14:00", "YouTube", "Long-form Video (16:9)", f"Episode {num}", f"Episode {num}: {title}", f"Full 5-minute deep contemplation on {surah_name} ({verses}). Pure halal nature soundscapes, clean visual master, zero burned subtitles.", "#ComeBackToQuran #Tadabbur #HuursStudio", f"08_SCRIPTS/QURAN-COMEBACK-SCRIPT-{ep_str}.md", "Read. Reflect. Return."],
        [d_mon.strftime("%Y-%m-%d"), "Monday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Episode {num}", f"The Hook: {title}", f"Stop scrolling. Take a minute to listen to your Creator: {title} ({verses}).", "#QuranShorts #Tadabbur", f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md#Scene-1", "Read. Reflect. Return."],
        [d_tue.strftime("%Y-%m-%d"), "Tuesday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Episode {num}", f"Core Verse: {title}", f"Contemplate this ayah: {verses}. A moment of profound spiritual alignment.", "#DailyAyah #QuranTadabbur", f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md#Scene-2", "Read. Reflect. Return."],
        [d_tue.strftime("%Y-%m-%d"), "Tuesday", "19:00", "Community / WhatsApp / Telegram", "Text Card & Journal Prompt", f"Episode {num}", f"Daily Reflection: {title}", f"Pause and reflect on {surah_name}. How does this verse apply to your daily choices today?", "#DailyReflection", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#WhatsApp", "Read. Reflect. Return."],
        [d_wed.strftime("%Y-%m-%d"), "Wednesday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Episode {num}", f"Action Step: {title}", f"Actionable moral discipline from {surah_name} ({verses}).", "#QuranHabit #Consistency", f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md#Scene-3", "Read. Reflect. Return."],
        [d_wed.strftime("%Y-%m-%d"), "Wednesday", "16:00", "Instagram", "10-Slide Educational Carousel", f"Episode {num}", f"Instagram Carousel: {title}", f"{title}: Classical tafsir insights and guided contemplation prompts for Surah {surah_name}.", "#ComeBackToQuran #Tadabbur #HuursStudio", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#Instagram", "Read. Reflect. Return."],
        [d_thu.strftime("%Y-%m-%d"), "Thursday", "12:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Episode {num}", f"Deep Question: Episode {num}", f"An honest question for your soul today from Surah {surah_name} ({verses}).", "#DeepQuestion #HeartAudit", f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md#Scene-4", "Read. Reflect. Return."],
        [d_thu.strftime("%Y-%m-%d"), "Thursday", "17:00", "Email / Substack Newsletter", "Contemplation Essay & Weekly Check-in", f"Episode {num}", f"Weekly Broadcast: {title}", f"Weekly broadcast exploring {surah_name} ({verses}), classical tafsir, and guided journal prompts.", "#Newsletter #EmailBroadcast", "15_MARKETING/QURAN-COMEBACK-EMAIL-SERIES-001.md", "Read. Reflect. Return."],
        [d_fri.strftime("%Y-%m-%d"), "Friday", "07:00", "YouTube Shorts / Reels / TikTok", "Vertical Video (9:16)", f"Episode {num}", f"Jummah Reflection: {verses}", f"Jummah Mubarak. As you prepare for prayer, remember: {surah_name} ({verses}).", "#JummahMubarak #FridayReflection", f"08_SCRIPTS/QURAN-COMEBACK-SHORTS-{ep_str}.md#Scene-5", "Read. Reflect. Return."],
        [d_fri.strftime("%Y-%m-%d"), "Friday", "10:00", "Twitter / X", "10-Post Educational Thread", f"Episode {num}", f"Twitter Thread: {title}", f"1/10 Deep reflection on Surah {surah_name} ({verses}). A thread. 🧵", "#Quran #Islam #Tadabbur", f"14_SOCIAL/QURAN-COMEBACK-SOCIAL-{ep_str}.md#Twitter", "Read. Reflect. Return."],
        [d_sat.strftime("%Y-%m-%d"), "Saturday", "09:00", "Spotify / Apple Podcasts / Web", "Spoken Reflection (Acoustic Audio)", f"Episode {num}", f"Podcast: {title}", f"Unhurried spoken reflection over natural acoustic atmosphere (zero music). {title}.", "#IslamicPodcast #CalmReflection", f"11_AUDIO/QURAN-COMEBACK-AUDIO-{ep_str}.md", "Read. Reflect. Return."]
    ]
    rows.extend(ep_rows)

csv_path = "13_CAMPAIGNS/publishing_schedule_import.csv"
with open(csv_path, "a", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    for r in rows:
        writer.writerow(r)

print(f"Appended {len(rows)} rows for Episodes 41 to 50 into {csv_path}!")
