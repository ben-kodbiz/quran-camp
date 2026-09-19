# -*- coding: utf-8 -*-
import os, sys, re, html

def compile_md_to_html(md_path, html_path, surah_title, surah_arabic, ep_num):
    with open(md_path, "r", encoding="utf-8") as f:
        md_text = f.read()

    # Parse plates
    # Plates start with ## Plate XX: TITLE
    plate_blocks = re.split(r'\n## Plate \d+:', md_text)
    header_raw = plate_blocks[0]
    plates_raw = plate_blocks[1:]

    plates_data = []
    pillar_colors = ["cyan", "purple", "emerald", "gold", "rose", "cyan", "purple", "emerald"]

    for idx, p_raw in enumerate(plates_raw):
        lines = p_raw.strip().split("\n")
        plate_title = lines[0].strip()
        plate_num = idx + 1
        color = pillar_colors[idx % len(pillar_colors)]

        # Extract Section and Focus if present
        sec_m = re.search(r'\*\*Section:\*\*\s*`([^`]+)`\s*\|\s*\*\*Focus:\*\*\s*(.+)', p_raw)
        section = sec_m.group(1) if sec_m else f"PLATE {plate_num:02d}"
        focus = sec_m.group(2) if sec_m else ""

        # Extract pillars
        pillar_blocks = re.split(r'\n### PILLAR \d+:', p_raw)
        pillars = []
        for p_idx, pil_raw in enumerate(pillar_blocks[1:]):
            pil_lines = pil_raw.strip().split("\n")
            pil_title_full = pil_lines[0].strip()
            # subtitle often in italics on next line
            pil_sub = ""
            if len(pil_lines) > 1 and pil_lines[1].strip().startswith("*") and pil_lines[1].strip().endswith("*"):
                pil_sub = pil_lines[1].strip("* ")

            # extract cards: #### [XX] Title
            card_blocks = re.split(r'\n#### \[\d+\]', pil_raw)
            cards = []
            # Find all card headers and bullets
            card_matches = list(re.finditer(r'#### \[(\d+)\]\s*([^\n]+)\n((?:[ \t]*- [^\n]+\n*)+)', pil_raw))
            for cm in card_matches:
                c_num = cm.group(1)
                c_title = cm.group(2).strip()
                c_body = cm.group(3).strip()
                bullets = []
                for b_line in c_body.split("\n"):
                    b_line = b_line.strip()
                    if b_line.startswith("- "):
                        bullets.append(b_line[2:].strip())

                cards.append({
                    "num": c_num,
                    "title": c_title,
                    "bullets": bullets
                })

            pillars.append({
                "title": pil_title_full,
                "sub": pil_sub,
                "cards": cards,
                "color": color
            })

        plates_data.append({
            "num": plate_num,
            "title": plate_title,
            "section": section,
            "focus": focus,
            "pillars": pillars
        })

    # Generate HTML
    html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Surah {surah_title} ({surah_arabic}): Master Mindmap Knowledge Architecture | Huurs Studio</title>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {{
      --navy-deep: #060A12;
      --navy-card: #0D1422;
      --navy-elevated: #141E32;
      --gold: #D4AF59;
      --gold-light: #E8D194;
      --gold-glow: rgba(212, 175, 89, 0.15);
      --cyan: #38BDF8;
      --purple: #A855F7;
      --emerald: #10B981;
      --rose: #F43F5E;
      --white: #F8FAFC;
      --text-muted: #94A3B8;
      --border-muted: #1E293B;
      --border-gold: rgba(212, 175, 89, 0.35);
    }}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      background-color: var(--navy-deep);
      color: var(--white);
      font-family: 'Plus Jakarta Sans', sans-serif;
      line-height: 1.6;
      padding: 32px 20px;
    }}
    .container {{
      max-width: 1400px;
      margin: 0 auto;
    }}
    header {{
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border-muted);
    }}
    .brand-badge {{
      display: inline-block;
      font-family: 'Cinzel', serif;
      font-size: 11px;
      letter-spacing: 3px;
      color: var(--gold);
      background: var(--gold-glow);
      border: 1px solid var(--border-gold);
      padding: 4px 16px;
      border-radius: 20px;
      margin-bottom: 12px;
    }}
    h1 {{
      font-family: 'Cinzel', serif;
      font-size: 34px;
      font-weight: 700;
      color: var(--white);
      letter-spacing: 1px;
      margin-bottom: 8px;
    }}
    .subtitle {{
      font-size: 15px;
      color: var(--text-muted);
      margin-bottom: 16px;
    }}
    .search-box {{
      max-width: 500px;
      margin: 20px auto 0;
    }}
    .search-box input {{
      width: 100%;
      padding: 12px 20px;
      background: var(--navy-card);
      border: 1px solid var(--border-muted);
      border-radius: 8px;
      color: var(--white);
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }}
    .search-box input:focus {{
      border-color: var(--gold);
    }}
    .plate-card {{
      background: var(--navy-card);
      border: 1px solid var(--border-muted);
      border-radius: 12px;
      margin-bottom: 36px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }}
    .plate-header {{
      background: var(--navy-elevated);
      padding: 18px 24px;
      border-bottom: 1px solid var(--border-muted);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }}
    .plate-title-group {{
      display: flex;
      align-items: center;
      gap: 14px;
    }}
    .plate-badge {{
      font-family: 'Cinzel', serif;
      font-weight: 700;
      font-size: 13px;
      background: var(--gold);
      color: var(--navy-deep);
      padding: 4px 12px;
      border-radius: 6px;
    }}
    .plate-title {{
      font-family: 'Cinzel', serif;
      font-size: 19px;
      font-weight: 600;
      color: var(--gold-light);
    }}
    .plate-focus {{
      font-size: 13px;
      color: var(--text-muted);
      max-width: 600px;
    }}
    .pillars-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(600px, 1fr));
      gap: 24px;
      padding: 24px;
    }}
    @media (max-width: 768px) {{
      .pillars-grid {{
        grid-template-columns: 1fr;
      }}
    }}
    .pillar-box {{
      background: rgba(13, 20, 34, 0.6);
      border: 1px solid var(--border-muted);
      border-radius: 10px;
      padding: 20px;
    }}
    .pillar-header {{
      margin-bottom: 18px;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }}
    .pillar-title {{
      font-family: 'Cinzel', serif;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }}
    .pillar-title.cyan {{ color: var(--cyan); }}
    .pillar-title.purple {{ color: var(--purple); }}
    .pillar-title.emerald {{ color: var(--emerald); }}
    .pillar-title.gold {{ color: var(--gold); }}
    .pillar-title.rose {{ color: var(--rose); }}
    .pillar-sub {{
      font-size: 12px;
      color: var(--text-muted);
      font-style: italic;
    }}
    .cards-list {{
      display: grid;
      gap: 14px;
    }}
    .node-card {{
      background: var(--navy-elevated);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      padding: 14px 16px;
      transition: transform 0.2s, border-color 0.2s;
    }}
    .node-card:hover {{
      transform: translateY(-2px);
      border-color: var(--border-gold);
    }}
    .node-title-row {{
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }}
    .node-badge {{
      background: rgba(212, 175, 89, 0.15);
      color: var(--gold-light);
      font-weight: 700;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 4px;
      border: 1px solid rgba(212, 175, 89, 0.3);
    }}
    .node-title {{
      font-weight: 600;
      font-size: 14px;
      color: var(--white);
    }}
    .node-bullets {{
      list-style: none;
      padding-left: 0;
    }}
    .node-bullets li {{
      font-size: 12.5px;
      color: #CBD5E1;
      line-height: 1.5;
      margin-bottom: 6px;
      position: relative;
      padding-left: 14px;
    }}
    .node-bullets li::before {{
      content: "•";
      color: var(--gold);
      position: absolute;
      left: 0;
      font-weight: bold;
    }}
    em {{ color: var(--gold-light); font-style: italic; }}
    footer {{
      text-align: center;
      margin-top: 50px;
      padding-top: 24px;
      border-top: 1px solid var(--border-muted);
      font-size: 12px;
      color: var(--text-muted);
    }}
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="brand-badge">HUURS STUDIO ARCHITECTURE • EPISODE {ep_num:02d}</div>
      <h1>Surah {surah_title} ({surah_arabic})</h1>
      <div class="subtitle">Master Mindmap Cartography • Dual-Engine Ultra-Deep Edition (Classical Sunni Exegesis + Audio Lecture Mining)</div>
      <div class="search-box">
        <input type="text" id="filterInput" placeholder="Search analytical cards, Arabic roots, tafsir commentary..." onkeyup="filterCards()">
      </div>
    </header>

    <main id="platesContainer">
"""

    for p in plates_data:
        p_html = f"""
      <section class="plate-card" data-plate="{p['num']}">
        <div class="plate-header">
          <div class="plate-title-group">
            <span class="plate-badge">PLATE {p['num']:02d}</span>
            <h2 class="plate-title">{html.escape(p['title'])}</h2>
          </div>
          <div class="plate-focus">{html.escape(p['focus'])}</div>
        </div>
        <div class="pillars-grid">
"""
        for pil in p["pillars"]:
            pil_color = pil.get("color", "gold")
            p_html += f"""
          <div class="pillar-box">
            <div class="pillar-header">
              <div class="pillar-title {pil_color}">{html.escape(pil['title'])}</div>
              <div class="pillar-sub">{html.escape(pil['sub'])}</div>
            </div>
            <div class="cards-list">
"""
            for card in pil["cards"]:
                search_text = html.escape((card['title'] + " " + " ".join(card['bullets'])).lower().replace('"', '&quot;'))
                p_html += f"""
              <div class="node-card" data-search="{search_text}">
                <div class="node-title-row">
                  <span class="node-badge">{card['num']}</span>
                  <span class="node-title">{html.escape(card['title'])}</span>
                </div>
                <ul class="node-bullets">
"""
                for b in card["bullets"]:
                    # simple bold / italic formatting for HTML
                    formatted_b = html.escape(b)
                    formatted_b = re.sub(r'\*([^\*]+)\*', r'<em>\1</em>', formatted_b)
                    formatted_b = re.sub(r'«([^»]+)»', r'<span style="color:#D4AF59">«\1»</span>', formatted_b)
                    p_html += f"                  <li>{formatted_b}</li>\n"

                p_html += """                </ul>
              </div>
"""
            p_html += """            </div>
          </div>
"""
        p_html += """        </div>
      </section>
"""
        html_content += p_html

    html_content += f"""
    </main>

    <footer>
      <p>Huurs Studio Master Mindmap Knowledge Architecture • Operating Philosophy: <strong>READ. REFLECT. RETURN.</strong></p>
      <p style="margin-top: 6px; color: var(--gold);">Certified Authentic Sunni Exegetical Synthesis (Mutawatir Qur'an, Classical Tafsir & Foundation Audio Mining)</p>
    </footer>
  </div>

  <script>
    function filterCards() {{
      const query = document.getElementById('filterInput').value.toLowerCase().trim();
      const cards = document.querySelectorAll('.node-card');
      cards.forEach(card => {{
        const searchData = card.getAttribute('data-search') || '';
        if (!query || searchData.includes(query)) {{
          card.style.display = '';
        }} else {{
          card.style.display = 'none';
        }}
      }});
    }}
  </script>
</body>
</html>
"""

    with open(html_path, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"Compiled {html_path} successfully.")

if __name__ == "__main__":
    compile_md_to_html("07_MINDMAP/AS_SAFFAT_MASTER_MINDMAP.md", "07_MINDMAP/AS_SAFFAT_MASTER_MINDMAP.html", "As-Saffat", "الصَّافَّات", 37)
    compile_md_to_html("07_MINDMAP/SAD_MASTER_MINDMAP.md", "07_MINDMAP/SAD_MASTER_MINDMAP.html", "Sad", "ص", 38)
    compile_md_to_html("07_MINDMAP/AZ_ZUMAR_MASTER_MINDMAP.md", "07_MINDMAP/AZ_ZUMAR_MASTER_MINDMAP.html", "Az-Zumar", "الزُّمَر", 39)
    compile_md_to_html("07_MINDMAP/GHAFIR_MASTER_MINDMAP.md", "07_MINDMAP/GHAFIR_MASTER_MINDMAP.html", "Ghafir", "غَافِر", 40)
