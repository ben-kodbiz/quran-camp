#!/usr/bin/env python3
"""
scripts/sync_paid_package.py
Synchronizes index.html into paid_userlocal_package/START_HERE.html and
paid_userlocal_package/index.html while applying paid-tier all-access modifications.
"""

import os

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(ROOT_DIR, "index.html")
PAID_DIR = os.path.join(ROOT_DIR, "paid_userlocal_package")
PAID_INDEX_PATH = os.path.join(PAID_DIR, "index.html")
PAID_START_PATH = os.path.join(PAID_DIR, "START_HERE.html")

def sync_paid_package():
    with open(INDEX_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    # 1. Update header navigation with Paid License badge & Studio Profile
    header_needle = """      <div class="header-links">
        <button id="pwaInstallBtn" class="btn btn-portal btn-sm" style="display:none;" onclick="triggerPwaInstall()">
          <span>📲</span> Install App
        </button>
        <a href="theater.html" class="btn btn-outline btn-sm" style="border-color: rgba(56, 189, 248, 0.45); color: #38bdf8;" title="Open Dedicated Cinematic Video Theater & Deaf Accessibility Suite">
          <span>🎬</span> Video Theater (40)
        </a>
        <a href="12_PRODUCTS/SACRED_CONCEPTS_EXPLAINED.html" target="_blank" class="btn btn-outline btn-sm" style="border-color: rgba(16, 185, 129, 0.4); color: #34d399;">
          <span>🌿</span> Ayāt al-Kawn & Terms
        </a>
        <a href="12_PRODUCTS/reader.html" target="_blank" class="btn btn-outline btn-sm">114 Surahs Reader</a>
        <a href="Portfolio/index.html" target="_blank" class="btn btn-outline btn-sm">Executive Proposal</a>
        <a href="#packagesDownloadCenter" class="btn btn-gold btn-sm">Download Bundles</a>
        <button class="btn btn-gold btn-sm" onclick="openOfflineHelpModal()">Quick Start Guide</button>
      </div>"""

    paid_header = """      <div class="header-links">
        <span class="badge-pill" style="background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4); color: #34d399; font-size: 0.72rem; padding: 6px 12px; border-radius: 999px; margin: 0; display: inline-flex; align-items: center; gap: 6px;">
          👑 ALL-ACCESS PAID LICENSE
        </span>
        <button id="pwaInstallBtn" class="btn btn-portal btn-sm" style="display:none;" onclick="triggerPwaInstall()">
          <span>📲</span> Install App
        </button>
        <a href="theater.html" class="btn btn-outline btn-sm" style="border-color: rgba(56, 189, 248, 0.45); color: #38bdf8;" title="Open Dedicated Cinematic Video Theater & Deaf Accessibility Suite">
          <span>🎬</span> Video Theater (40)
        </a>
        <a href="12_PRODUCTS/SACRED_CONCEPTS_EXPLAINED.html" target="_blank" class="btn btn-outline btn-sm" style="border-color: rgba(16, 185, 129, 0.4); color: #34d399;">
          <span>🌿</span> Ayāt al-Kawn & Terms
        </a>
        <a href="12_PRODUCTS/reader.html" target="_blank" class="btn btn-outline btn-sm">114 Surahs Reader</a>
        <a href="Portfolio/index.html" target="_blank" class="btn btn-outline btn-sm">Studio Profile</a>
        <button class="btn btn-gold btn-sm" onclick="openOfflineHelpModal()">Quick Start Guide</button>
      </div>"""

    if header_needle in html:
        html = html.replace(header_needle, paid_header)
        print("✓ Applied paid header")
    else:
        print("Warning: header_needle not matched exactly")

    # 2. Update card actions to Unlocked All-Access
    card_actions_needle = """                <div class="card-actions-primary">
                  ${s.price === 0 ? `
                    <a href="${s.suite}" target="_blank" class="btn btn-gold btn-sm">
                      <span>⚡</span> Free Suite
                    </a>
                    <a href="${s.compendium}" target="_blank" class="btn btn-outline btn-sm">
                      <span>📄</span> Free PDF
                    </a>
                  ` : `
                    <button class="btn btn-gold btn-sm" onclick="openPurchaseModal('${s.name}', ${s.num}, ${s.price})">
                      <span>🔒</span> Unlock Suite ($${s.price.toFixed(2)})
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="openModal('${s.suite}', 'Surah ${s.name}', '${s.arabic}', 'Sample Preview (Watermarked)')">
                      <span>👁️</span> Preview Sample
                    </button>
                  `}
                </div>
                <button class="btn-pack-toggle ${selectedSurahIds.has(s.num) ? 'active' : ''}" onclick="toggleStudyPack(${s.num})">
                  ${selectedSurahIds.has(s.num) ? '✓ In Study Pack' : '+ Add to Study Pack'}
                </button>

                <div class="card-actions-secondary">
                  ${s.price === 0 ? `
                    <a href="${s.compendium}" target="_blank" class="btn btn-outline btn-sm" style="flex:1;">
                      <span>📄</span> Compendium PDF
                    </a>
                  ` : `
                    <button class="btn btn-outline btn-sm" style="flex:1;" onclick="openPurchaseModal('${s.name} Compendium PDF', ${s.num}, ${s.price})">
                      <span>🔒</span> Unlock PDF
                    </button>
                  `}
                  <a href="${s.mindmap_html}" target="_blank" class="btn btn-outline btn-sm" style="flex:1;">
                    <span>🗺️</span> Mindmap
                  </a>
                </div>"""

    paid_card_actions = """                <div class="card-actions-primary">
                  <a href="${s.suite}" target="_blank" class="btn btn-gold btn-sm">
                    <span>📖</span> Open Interactive Suite
                  </a>
                  <a href="${s.compendium}" target="_blank" class="btn btn-outline btn-sm">
                    <span>📄</span> Master PDF
                  </a>
                </div>
                <button class="btn-pack-toggle ${selectedSurahIds.has(s.num) ? 'active' : ''}" onclick="toggleStudyPack(${s.num})">
                  ${selectedSurahIds.has(s.num) ? '✓ In Study Bookmark' : '+ Add to Study Bookmark'}
                </button>

                <div class="card-actions-secondary">
                  <a href="${s.mindmap_html}" target="_blank" class="btn btn-outline btn-sm" style="flex:1;">
                    <span>🗺️</span> Interactive Mindmap
                  </a>
                  <a href="${s.mindmap_pdf}" target="_blank" class="btn btn-outline btn-sm" style="flex:1;">
                    <span>📐</span> Vector PDF
                  </a>
                </div>"""

    if card_actions_needle in html:
        html = html.replace(card_actions_needle, paid_card_actions)
        print("✓ Applied paid card actions")
    else:
        print("Warning: card_actions_needle not matched exactly")

    # 3. Update drawer vector PDF to unlocked
    drawer_locked_needle = """                    ${s.price === 0 ? `
                      <a href="${s.mindmap_pdf}" target="_blank" class="drawer-link">
                        <span>📐</span> Vector PDF
                      </a>
                    ` : `
                      <a href="javascript:void(0)" onclick="openPurchaseModal('${s.name} Vector Mindmap PDF', ${s.num}, ${s.price})" class="drawer-link" style="color:var(--gold);">
                        <span>🔒</span> Vector PDF (Locked)
                      </a>
                    `}"""

    paid_drawer_unlocked = """                    <a href="${s.mindmap_pdf}" target="_blank" class="drawer-link">
                      <span>📐</span> Vector Mindmap PDF
                    </a>"""

    if drawer_locked_needle in html:
        html = html.replace(drawer_locked_needle, paid_drawer_unlocked)
        print("✓ Applied paid drawer unlocked")
    else:
        print("Warning: drawer_locked_needle not matched exactly")

    # 4. Update file:// safety check in openModal
    modal_open_needle = """    function openModal(url, title, arabic, sub) {
      modalTitle.textContent = title;
      modalArabic.textContent = arabic;
      modalSub.textContent = sub;
      modalExt.href = url;
      modalFrame.src = url;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }"""

    paid_modal_open = """    function openModal(url, title, arabic, sub) {
      modalTitle.textContent = title;
      modalArabic.textContent = arabic;
      modalSub.textContent = sub;
      modalExt.href = url;

      // In file:// protocol, directly open in new tab to avoid cross-directory iframe sandboxing
      if (window.location.protocol === 'file:') {
        window.open(url, '_blank');
        return;
      }

      modalFrame.src = url;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }"""

    if modal_open_needle in html:
        html = html.replace(modal_open_needle, paid_modal_open)
        print("✓ Applied file:// protocol check in openModal")

    # 5. Update bundle download buttons in Packages section
    html = html.replace(
        '<button class="btn btn-gold btn-sm" onclick="openPurchaseModal(\'Juz Tabarak Master Suite (11 Surahs)\', \'PACKAGE_02\', 7.00)"><span>🔒</span> Unlock Juz 29 ZIP ($7.00)</button>',
        '<a href="12_PRODUCTS/bundles/PACKAGE_02_JUZ_TABARAK_MASTER_EDITION.zip" download class="btn btn-gold btn-sm">Download Juz 29 ZIP</a>'
    )
    html = html.replace(
        '<button class="btn btn-outline btn-sm" onclick="openPurchaseModal(\'Volume 06: Juz Tabarak Master Omnibus (112p)\', \'VOL_06_OMNIBUS\', 2.99)"><span>🔒</span> Unlock Vol 6 PDF (112p)</button>',
        '<a href="12_PRODUCTS/bundles/VOLUME_06_JUZ_TABARAK_OMNIBUS.pdf" target="_blank" class="btn btn-outline btn-sm">Open Vol 6 PDF (112p) ↗</a>'
    )
    html = html.replace(
        '<button class="btn btn-gold btn-sm" onclick="openPurchaseModal(\'Thematic Collections Bundle (6 Surahs)\', \'PACKAGE_03\', 6.00)"><span>🔒</span> Unlock Thematic ZIP ($6.00)</button>',
        '<a href="12_PRODUCTS/bundles/PACKAGE_03_THEMATIC_COLLECTIONS.zip" download class="btn btn-gold btn-sm">Download Thematic ZIP</a>'
    )
    html = html.replace(
        '<button class="btn btn-outline btn-sm" onclick="openPurchaseModal(\'Volume 04: Al-Hawameem Heart Omnibus (112p)\', \'VOL_04_OMNIBUS\', 2.99)"><span>🔒</span> Unlock Vol 4 PDF (112p)</button>',
        '<a href="12_PRODUCTS/bundles/VOLUME_04_HAWAMEEM_HEART_OMNIBUS.pdf" target="_blank" class="btn btn-outline btn-sm">Open Vol 4 PDF (112p) ↗</a>'
    )
    html = html.replace(
        '<button class="btn btn-gold btn-sm" onclick="openPurchaseModal(\'Thematic Anthology Master Suite (4 Volumes, 536p)\', \'PACKAGE_05\', 9.99)"><span>🔒</span> Unlock 4-Volume Suite ($9.99)</button>',
        '<a href="12_PRODUCTS/bundles/PACKAGE_05_THEMATIC_ANTHOLOGY_SUITE.zip" download class="btn btn-gold btn-sm">Download Thematic Suite</a>'
    )
    html = html.replace(
        '<button class="btn btn-outline btn-sm" onclick="openPurchaseModal(\'Volume 07: Thematic Anthologies Omnibus (40p)\', \'VOL_07_OMNIBUS\', 1.99)"><span>🔒</span> Unlock Vol 7 PDF (40p)</button>',
        '<a href="12_PRODUCTS/bundles/VOLUME_07_THEMATIC_ANTHOLOGIES_OMNIBUS.pdf" target="_blank" class="btn btn-outline btn-sm">Open Vol 7 PDF (40p) ↗</a>'
    )
    html = html.replace(
        '<button class="btn btn-gold btn-sm" onclick="openPurchaseModal(\'77-Surah Master Digital Vault (All 77 Surahs)\', \'PACKAGE_04\', 15.00)"><span>🔒</span> Unlock Master Vault ($15.00)</button>',
        '<a href="12_PRODUCTS/bundles/PACKAGE_04_77_SURAHS_MASTER_VAULT.zip" download class="btn btn-gold btn-sm">Download Master Vault ZIP</a>'
    )
    html = html.replace(
        '<button class="btn btn-outline btn-sm" onclick="openPurchaseModal(\'Master Digital Vault (77 Surahs, All Formats)\', \'PACKAGE_04\', 15.00)"><span>🔒</span> Unlock Everything ($15.00)</button>',
        '<a href="12_PRODUCTS/00_MASTER_PRODUCT_CATALOG.md" target="_blank" class="btn btn-outline btn-sm">View Full Catalog MD ↗</a>'
    )

    # Write to paid_userlocal_package/index.html and START_HERE.html
    with open(PAID_INDEX_PATH, "w", encoding="utf-8") as f:
        f.write(html)
    with open(PAID_START_PATH, "w", encoding="utf-8") as f:
        f.write(html)

    # Sync theater.html to paid package
    theater_src = os.path.join(ROOT_DIR, "theater.html")
    theater_dest = os.path.join(PAID_DIR, "theater.html")
    if os.path.exists(theater_src):
        with open(theater_src, "r", encoding="utf-8") as tf:
            theater_html = tf.read()
        with open(theater_dest, "w", encoding="utf-8") as tf:
            tf.write(theater_html)
        print(f"✅ Successfully synced {theater_dest}")

    print(f"✅ Successfully synced {PAID_INDEX_PATH}")
    print(f"✅ Successfully synced {PAID_START_PATH}")

if __name__ == "__main__":
    sync_paid_package()
