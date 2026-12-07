#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
π × ARCHITECT (Project-X) — Native Future Page Viral Upgrade + Free Cloudflare Deployment Setup
Zero external dependencies. Safe, idempotent, and creates automatic backups in Backup_pre_future/.
"""

import datetime as dt
import re
import shutil
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent

# ==============================================================================
# 1. NATIVE #view-future HTML (REPLACES OLD #view-future IN index.html)
# ==============================================================================
FUTURE_VIEW_HTML = r'''<div id="view-future" class="page-view" data-view="future">
      <section class="section page-section">
        <div class="wrap fut-stack">

          <!-- I. CLEAN EDITORIAL HERO + VIRAL TOOLBAR -->
          <div class="surface-card fut-hero-card">
            <div class="fut-hero-main">
              <div class="fut-hero-top-bar">
                <span class="kicker" style="margin-bottom:0;" data-fut-i18n="fut_hero_k">პროგნოზების რეალური არქივი // 1990–2035</span>
                <div class="fut-quick-pills">
                  <button type="button" id="futQuizOpenBtn" class="pill-btn fut-pill-sm">🧠 <span data-fut-i18n="fut_btn_quiz">ტესტი: ვის ჰგავხარ?</span></button>
                  <button type="button" id="futRoastToggleBtn" class="pill-btn fut-pill-sm">😇 <span id="futRoastBtnTxt">სერიოზული</span></button>
                  <button type="button" id="futAiStatusBtn" class="pill-btn fut-pill-sm">⚙️ <span id="futAiStatusTxt">AI Preview</span></button>
                </div>
              </div>

              <h1 class="section-title fut-hero-title" data-fut-i18n="fut_hero_t">ვინ იცნობს მომავალს ყველაზე ზუსტად — და ვის უნდა ენდო?</h1>
              <p class="section-desc" style="max-width:740px;" data-fut-i18n="fut_hero_d">ჩვენ შევაგროვეთ 8 ცნობილი მეცნიერისა და ინოვატორის რეალური წარსული და მომავალი პროგნოზები. რთული ტერმინების გარეშე ნახავ, რა იწინასწარმეტყველეს, რა გამოიცნეს და რა აცდათ — და შეგიძლია AI-სთან ერთად გადაამოწმო ნებისმიერი ხმაურიანი სათაური.</p>

              <div class="fut-cta-row">
                <a href="#futLeaderboardSec" class="btn-primary" data-fut-i18n="fut_cta_lb">🏆 ნდობის ლიდერბორდი</a>
                <a href="#futDetectorSec" class="btn-secondary" data-fut-i18n="fut_cta_bs">🕵️ შეამოწმე სიახლე AI-ით</a>
                <a href="#futDuelSec" class="btn-secondary" data-fut-i18n="fut_cta_duel">⚔ დუელის არენა</a>
              </div>
            </div>

            <aside class="fut-guide-box" aria-label="Viral Tools">
              <span class="fut-guide-k" data-fut-i18n="fut_guide_k">ვირუსული ხელსაწყოები</span>
              <div class="fut-guide-list">
                <div class="fut-guide-item"><span>🧾</span><span data-fut-i18n="fut_guide_1"><strong>ქვითრის გენერატორი:</strong> ჩამოტვირთე „გაარტყა / აცდა“ PNG ბარათი 1 კლიკით.</span></div>
                <div class="fut-guide-item"><span>💬</span><span data-fut-i18n="fut_guide_2"><strong>AI მესენჯერის ჩხუბი:</strong> აჩხუბე ორი გენიოსი Cloudflare AI-ს დახმარებით.</span></div>
                <div class="fut-guide-item"><span>💸</span><span data-fut-i18n="fut_guide_3"><strong>რომ დამეჯერებინა?:</strong> ნახე, რას დაკარგავდი ან მოიგებდი მათი რჩევით.</span></div>
              </div>
            </aside>
          </div>

          <!-- II. LIVE COUNTDOWNS + TRUST LEADERBOARD -->
          <div id="futLeaderboardSec" class="fut-block">
            <div class="section-header compact-header">
              <span class="kicker" data-fut-i18n="fut_lb_k">შემოწმებული შედეგების ლიდერბორდი</span>
              <h2 class="section-title" data-fut-i18n="fut_lb_t">ნდობის ლიდერბორდი &amp; განაჩენის დღის ტაიმერები</h2>
              <p class="section-desc" data-fut-i18n="fut_lb_d">მიეცი ხმა („👍 მჯერა / 👎 ზღაპარია“), გახსენი ფაქტები, ნახე წყაროები, გამოსცადე „რომ დამეჯერებინა?“ ან ჩამოტვირთე ქვითარი სურათად.</p>
            </div>

            <div id="futCountdownStrip" class="fut-countdown-strip"></div>

            <div class="hero-metrics fut-metrics-strip">
              <div class="hero-metric">
                <span class="hero-metric-val" id="futLbStatTotal">41</span>
                <span class="hero-metric-lbl" id="futLbStatTotalSub" data-fut-i18n="fut_stat_1">სულ პროგნოზები</span>
              </div>
              <div class="hero-metric">
                <span class="hero-metric-val" id="futLbStatAvg">74%</span>
                <span class="hero-metric-lbl" id="futLbStatAvgSub" data-fut-i18n="fut_stat_2">საშუალო სიზუსტე</span>
              </div>
              <div class="hero-metric">
                <span class="hero-metric-val" id="futLbStatTopName" style="font-size:18px;">Ilya Sutskever</span>
                <span class="hero-metric-lbl" id="futLbStatTopSub" data-fut-i18n="fut_stat_3">#1 სანდო ლიდერი</span>
              </div>
              <div class="hero-metric">
                <span class="hero-metric-val" id="futLbStatPending">4 / 7</span>
                <span class="hero-metric-lbl" id="futLbStatPendingSub" data-fut-i18n="fut_stat_4">უახლოესი / შორეული</span>
              </div>
            </div>

            <div class="surface-card proj-control-dock fut-controls-dock">
              <div class="fut-filter-row">
                <span class="fut-filter-lbl" data-fut-i18n="fut_dom_lbl">საკითხი:</span>
                <div class="filter-strip wrap-strip" id="futLbDomainStrip">
                  <button type="button" class="filter-pill active" data-lb-domain="all" data-fut-i18n="fut_dom_all">ყველა სფერო</button>
                  <button type="button" class="filter-pill" data-lb-domain="ai" data-fut-i18n="fut_dom_ai">🤖 AI &amp; ტექნოლოგია</button>
                  <button type="button" class="filter-pill" data-lb-domain="science" data-fut-i18n="fut_dom_sci">🔬 მეცნიერება &amp; მედიცინა</button>
                  <button type="button" class="filter-pill" data-lb-domain="safety" data-fut-i18n="fut_dom_safe">🛡 უსაფრთხოება &amp; რისკები</button>
                  <button type="button" class="filter-pill" data-lb-domain="robotics" data-fut-i18n="fut_dom_rob">🚀 კოსმოსი &amp; რობოტიკა</button>
                </div>
              </div>

              <div class="proj-subbar">
                <div class="fut-filter-row">
                  <span class="fut-filter-lbl" data-fut-i18n="fut_hor_lbl">ვადა:</span>
                  <div class="filter-strip wrap-strip" id="futLbHorizonStrip">
                    <button type="button" class="filter-pill active" data-lb-horizon="all" data-fut-i18n="fut_hor_all">ყველა</button>
                    <button type="button" class="filter-pill" data-lb-horizon="past" data-fut-i18n="fut_hor_past">✓ შემოწმებული</button>
                    <button type="button" class="filter-pill" data-lb-horizon="near" data-fut-i18n="fut_hor_near">⚡ უახლოესი (2026–2028)</button>
                    <button type="button" class="filter-pill" data-lb-horizon="far" data-fut-i18n="fut_hor_far">🔭 შორეული (2029+)</button>
                  </div>
                </div>

                <div class="fut-filter-row">
                  <span class="fut-filter-lbl" data-fut-i18n="fut_sort_lbl">დალაგება:</span>
                  <select id="futLbSortSelect" class="pred-stake-sel" aria-label="Sort leaderboard">
                    <option value="accuracy" data-fut-i18n="fut_sort_acc">სიზუსტის % (მაღლიდან)</option>
                    <option value="hits" data-fut-i18n="fut_sort_hits">გამოცნობილების რაოდენობა</option>
                    <option value="active" data-fut-i18n="fut_sort_active">მომავლის პროგნოზები</option>
                  </select>
                </div>
              </div>
            </div>

            <div id="futLbPodiumGrid" class="fut-podium-grid"></div>
            <div id="futLbRowsList" class="fut-lb-list"></div>
          </div>

          <!-- III. CLOUDFLARE AI BS & HYPE DETECTOR -->
          <div id="futDetectorSec" class="fut-block">
            <div class="section-header compact-header">
              <span class="kicker" data-fut-i18n="fut_bs_k">CLOUDFLARE WORKERS AI // HYPE CHECKER</span>
              <h2 class="section-title" data-fut-i18n="fut_bs_t">🕵️ „სუფთა ჰაერის დეტექტორი“ — შეამოწმე ნებისმიერი ხმაურიანი სათაური</h2>
              <p class="section-desc" data-fut-i18n="fut_bs_d">ჩააკოპირე ნებისმიერი სტატია, ტვიტი ან დაპირება. უფასო Cloudflare AI შეადარებს მას ექსპერტების რეალურ ისტორიას და გეტყვის: დაიჯერო თუ გაატარო.</p>
            </div>

            <div class="surface-card fut-bs-panel">
              <div class="fut-bs-input-row">
                <input type="text" id="futBsClaimInput" class="search-input fut-bs-input" data-fut-ph="fut_bs_ph" placeholder="მაგ: 2027 წელს AI ყველა პროგრამისტს უმუშევარს დატოვებს..." />
                <button type="button" id="futBsAnalyzeBtn" class="btn-primary">⚡ <span data-fut-i18n="fut_bs_btn">შეამოწმე AI-ით</span></button>
              </div>
              <div id="futBsPresetsStrip" class="fut-bs-presets"></div>
              <div id="futBsResultArea"></div>
            </div>
          </div>

          <!-- IV. HEAD-TO-HEAD DUEL + AI MESSENGER FIGHT + 8 THINKER CARDS -->
          <div id="futDuelSec" class="fut-block">
            <div class="section-header compact-header">
              <span class="kicker" data-fut-i18n="fut_arena_k">მარტივი ენით ახსნილი კამათები</span>
              <h2 class="section-title" data-fut-i18n="fut_arena_t">დუელის არენა &amp; მესენჯერის ჩხუბი</h2>
              <p class="section-desc" data-fut-i18n="fut_arena_d">შეადარე ორი მოაზროვნე გვერდიგვერდ და დააჭირე „დააწყებინე კამათი“, რომ Cloudflare AI-მ მათი სასაცილო და მწარე მესენჯერ-მიმოწერა დაგიგენერიროს!</p>
            </div>

            <div class="surface-card proj-control-dock" style="margin-bottom:20px;">
              <div class="filter-strip wrap-strip" id="thinkerTopicStrip">
                <button class="filter-pill active" type="button" data-fut-topic="agi" data-fut-i18n="fut_q_agi">⚡ როდის იქნება სუპერ-AI?</button>
                <button class="filter-pill" type="button" data-fut-topic="arch" data-fut-i18n="fut_q_arch">🧠 ჩატბოტები vs რეალური სამყარო</button>
                <button class="filter-pill" type="button" data-fut-topic="risk" data-fut-i18n="fut_q_risk">🛡 საფრთხეები &amp; კრიზისი</button>
                <button class="filter-pill" type="button" data-fut-topic="math" data-fut-i18n="fut_q_math">🔬 მეცნიერება &amp; მომავალი</button>
              </div>
            </div>

            <div class="surface-card duel-arena-card" id="futureDuelArena">
              <div class="duel-arena-top">
                <div class="duel-arena-badge">
                  <span class="pulse-dot"></span>
                  <span data-fut-i18n="fut_duel_k">აზრთა შეჯახება // პირისპირ შედარება</span>
                </div>
                <div class="duel-controls">
                  <select id="duelSelectA" class="pred-stake-sel" aria-label="Thinker A"></select>
                  <span class="duel-vs-mini">VS</span>
                  <select id="duelSelectB" class="pred-stake-sel" aria-label="Thinker B"></select>
                  <button type="button" id="duelRandomBtn" class="pill-btn thinker-filter-btn" data-fut-i18n="fut_duel_rand">🎲 შემთხვევითი დუელი</button>
                </div>
              </div>
              <div id="duelArenaBody" class="duel-arena-body"></div>

              <!-- AI Messenger Fight -->
              <div class="fut-messenger-box">
                <div class="fut-messenger-bar">
                  <div>
                    <strong style="font-size:15px;color:var(--text-main);" data-fut-i18n="fut_msg_t">💬 მესენჯერის ჩხუბი (AI Roast Battle)</strong>
                    <p style="font-size:12.5px;color:var(--text-muted);" data-fut-i18n="fut_msg_sub">ორივე იყენებს რეალურ ფაქტებს და ერთმანეთს წარსულ აცდენებს წამოაძახებს.</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" id="futRunMessengerBtn" class="btn-primary modal-btn">🔥 <span data-fut-i18n="fut_msg_btn">დააწყებინე კამათი (AI)</span></button>
                    <button type="button" id="futDownloadChatPngBtn" class="btn-secondary modal-btn" style="display:none;">📸 <span data-fut-i18n="fut_msg_png">ჩატის PNG</span></button>
                  </div>
                </div>
                <div id="futMessengerThreadArea"></div>
              </div>
            </div>

            <div class="section-header" style="margin-top:34px;">
              <span class="kicker" data-fut-i18n="fut_cards_k">რას ფიქრობენ სინამდვილეში // მარტივად</span>
              <h3 class="section-title" style="font-size:clamp(22px,3vw,32px);" data-fut-i18n="fut_cards_t">ვინ რას ფიქრობს სინამდვილეში — მარტივი ახსნა ყველასთვის</h3>
            </div>
            <div id="futureThinkersGrid" class="fut-thinkers-grid"></div>
          </div>

          <!-- V. COMMUNITY NOMINEES ("მოიწვიე ნებისმიერი") -->
          <div id="futNominateSec" class="fut-block">
            <div class="section-header compact-header">
              <span class="kicker" data-fut-i18n="fut_nom_k">GLOBAL &amp; GEORGIAN LEAGUE // OPEN SUBMISSIONS</span>
              <h2 class="section-title" data-fut-i18n="fut_nom_t">➕ მოიწვიე ნებისმიერი — დაამატე გლობალური ან ქართველი წინასწარმეტყველი</h2>
              <p class="section-desc" data-fut-i18n="fut_nom_d">გინდა შევამოწმოთ კონკრეტული ბიზნესმენის, კრიპტო-გურუს, პოლიტიკოსის ან ინფლუენსერის დაპირება? დაამატე აქ — AI მას მარტივ ენაზე თარგმნის და ხალხი ხმას მისცემს!</p>
            </div>

            <div class="surface-card fut-bs-panel">
              <form id="futNominateForm" class="future-form-grid">
                <div class="future-field">
                  <input type="text" id="futNomName" class="search-input" required data-fut-ph="fut_nom_p1" placeholder="სახელი და გვარი (მაგ: Sam Altman)" />
                </div>
                <div class="future-field">
                  <input type="text" id="futNomRole" class="search-input" required data-fut-ph="fut_nom_p2" placeholder="ვინ არის (მაგ: OpenAI-ს ხელმძღვანელი)" />
                </div>
                <div class="future-field">
                  <input type="text" id="futNomTarget" class="search-input" required data-fut-ph="fut_nom_p3" placeholder="ვადა (მაგ: 2028)" />
                </div>
                <div class="future-field full">
                  <input type="url" id="futNomUrl" class="search-input" data-fut-ph="fut_nom_p4" placeholder="წყაროს ლინკი (არასავალდებულო)" />
                </div>
                <div class="future-field full">
                  <input type="text" id="futNomQuote" class="search-input" required data-fut-ph="fut_nom_p5" placeholder="რა იწინასწარმეტყველა? (ჩააკოპირე ციტატა — AI გაამარტივებს)" />
                </div>
                <div class="future-field full" style="display:flex;justify-content:flex-end;">
                  <button type="submit" class="btn-primary">✨ <span data-fut-i18n="fut_nom_btn">დაამატე ლიგაში (AI გაამარტივებს)</span></button>
                </div>
              </form>
            </div>

            <div id="futNomineesGrid" class="fut-nominees-grid"></div>
          </div>

        </div>
      </section>
    </div>'''

# ==============================================================================
# 2. FUTURE MODALS HTML (USING NATIVE .modal-overlay / .modal-box FROM styles.css)
# ==============================================================================
FUTURE_MODALS_HTML = r'''<!-- FUTURE_VIRAL_MODALS_START -->
  <!-- RECEIPT PNG GENERATOR MODAL -->
  <div class="modal-overlay" id="futReceiptModal" role="dialog" aria-modal="true" aria-labelledby="futRecModalTitle">
    <div class="modal-box" style="width:min(640px,100%);">
      <div class="modal-header">
        <div>
          <div class="modal-badges"><span class="status-pill rnd">RECEIPT GENERATOR</span></div>
          <h3 id="futRecModalTitle" class="modal-title" data-fut-i18n="fut_rec_title">🧾 გასაზიარებელი ქვითარი (PNG)</h3>
        </div>
        <button type="button" class="modal-close" onclick="futCloseModal('futReceiptModal')" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <div class="fut-receipt-preview">
          <canvas id="futReceiptCanvas" width="1080" height="1350"></canvas>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" id="futCopyReceiptBtn" class="btn-secondary modal-btn"><i class="fa-solid fa-copy"></i><span data-fut-i18n="fut_rec_copy">ტექსტის კოპირება</span></button>
        <button type="button" id="futDownloadReceiptBtn" class="btn-primary modal-btn"><i class="fa-solid fa-download"></i><span data-fut-i18n="fut_rec_dl">ჩამოტვირთე PNG (IG / X / TikTok)</span></button>
      </div>
    </div>
  </div>

  <!-- WHAT IF I LISTENED? SIMULATOR MODAL -->
  <div class="modal-overlay" id="futWhatIfModal" role="dialog" aria-modal="true" aria-labelledby="futWhatIfTitle">
    <div class="modal-box" style="width:min(620px,100%);">
      <div class="modal-header">
        <div>
          <div class="modal-badges"><span class="status-pill active">CAREER &amp; MONEY SIMULATOR</span></div>
          <h3 id="futWhatIfTitle" class="modal-title">💸 რომ დამეჯერებინა?</h3>
        </div>
        <button type="button" class="modal-close" onclick="futCloseModal('futWhatIfModal')" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body" style="gap:14px;">
        <div id="futWhatIfStaticBody" class="modal-summary-box" style="font-weight:500;"></div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <label class="modal-detail-label" style="margin-bottom:0;" data-fut-i18n="fut_wif_lbl">გამოსცადე შენს პროფესიაზე (Cloudflare AI):</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" id="futWhatIfJobInput" class="search-input" style="flex:1;min-width:190px;padding:0 14px;" data-fut-ph="fut_wif_ph" placeholder="მაგ: ვარ დიზაინერი / მძღოლი / სტუდენტი..." />
            <button type="button" id="futWhatIfRunAiBtn" class="btn-primary modal-btn">⚡ <span data-fut-i18n="fut_wif_btn">დათვლა</span></button>
          </div>
        </div>
        <div id="futWhatIfAiOut" class="modal-detail-text"></div>
      </div>
    </div>
  </div>

  <!-- 1-MINUTE PERSONALITY QUIZ MODAL -->
  <div class="modal-overlay" id="futQuizModal" role="dialog" aria-modal="true" aria-labelledby="futQuizTitle">
    <div class="modal-box" style="width:min(580px,100%);">
      <div class="modal-header">
        <div>
          <div class="modal-badges"><span class="status-pill concept">1-MINUTE MATCH</span></div>
          <h3 id="futQuizTitle" class="modal-title" data-fut-i18n="fut_quiz_title">🧠 1-წუთიანი ტესტი: რომელ გენიოსს ჰგავხარ?</h3>
        </div>
        <button type="button" class="modal-close" onclick="futCloseModal('futQuizModal')" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body" id="futQuizBody" style="gap:14px;"></div>
    </div>
  </div>

  <!-- CLOUDFLARE WORKERS AI STATUS & MODEL MODAL -->
  <div class="modal-overlay" id="futAiConfigModal" role="dialog" aria-modal="true" aria-labelledby="futAiCfgTitle">
    <div class="modal-box" style="width:min(540px,100%);">
      <div class="modal-header">
        <div>
          <div class="modal-badges"><span class="status-pill active">CLOUDFLARE WORKERS AI</span></div>
          <h3 id="futAiCfgTitle" class="modal-title" data-fut-i18n="fut_ai_title">⚡ უფასო Cloudflare Workers AI</h3>
        </div>
        <button type="button" class="modal-close" onclick="futCloseModal('futAiConfigModal')" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body" style="gap:12px;">
        <p id="futCfgStatusText" class="skill-desc" style="font-size:13.5px;"></p>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label class="modal-detail-label" for="futCfgModel" style="margin-bottom:0;" data-fut-i18n="fut_ai_model_lbl">აირჩიე AI მოდელი (10,000 უფასო Neuron/დღეში)</label>
          <select id="futCfgModel" class="pred-stake-sel" style="width:100%;height:40px;border-radius:12px;padding:0 12px;">
            <option value="@cf/google/gemma-4-26b-a4b-it">Google Gemma 4 26B (საუკეთესო ქართული)</option>
            <option value="@cf/meta/llama-3.3-70b-instruct-fp8-fast">Meta Llama 3.3 70B Fast</option>
            <option value="@cf/zai-org/glm-4.7-flash">GLM 4.7 Flash (სუპერ ეკონომიური)</option>
            <option value="@cf/meta/llama-3.1-8b-instruct">Meta Llama 3.1 8B (სწრაფი)</option>
          </select>
        </div>
      </div>
      <div class="modal-footer" style="justify-content:flex-end;">
        <button type="button" id="futSaveModelBtn" class="btn-primary modal-btn" data-fut-i18n="fut_ai_save">მოდელის დამახსოვრება</button>
      </div>
    </div>
  </div>

  <div id="futToastBanner" class="fut-toast-banner" aria-live="polite"></div>
  <!-- FUTURE_VIRAL_MODALS_END -->'''

# ==============================================================================
# 3. THEME-ADAPTIVE SCOPED CSS FOR #view-future + BLURRY AMBIENT BACKGROUND
# ==============================================================================
FUTURE_CSS = r'''/* === FUTURE_VIRAL_STYLE_START === */
#bgCanvas {
  transition: filter 0.45s ease, transform 0.45s ease;
}

body[data-route-view="future"] #bgCanvas,
body:has(#view-future.active-view) #bgCanvas {
  filter: blur(15px) saturate(1.16);
  -webkit-filter: blur(15px) saturate(1.16);
  transform: scale(1.06);
}

#view-future .fut-stack {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

#view-future .fut-block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

#view-future .fut-hero-card {
  padding: 32px 34px;
  display: grid;
  grid-template-columns: 1.4fr 0.9fr;
  gap: 28px;
  align-items: center;
}

#view-future .fut-hero-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

#view-future .fut-quick-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

#view-future .fut-pill-sm {
  height: 31px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-subtle);
  color: var(--text-main);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: all 0.18s ease;
}

#view-future .fut-pill-sm:hover {
  border-color: var(--border-accent);
  background: var(--gold-tint);
}

#view-future .fut-pill-sm.is-roast {
  background: rgba(244, 63, 94, 0.16);
  border-color: rgba(244, 63, 94, 0.55);
  color: #fb7185;
}

#view-future .fut-pill-sm.ai-ready {
  background: var(--emerald-tint);
  border-color: color-mix(in srgb, var(--emerald) 45%, transparent);
  color: var(--emerald);
}

#view-future .fut-hero-title {
  font-size: clamp(26px, 3.4vw, 40px);
  margin-bottom: 12px;
}

#view-future .fut-cta-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 18px;
}

#view-future .fut-guide-box {
  background: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-lg);
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

#view-future .fut-guide-k {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gold);
}

#view-future .fut-guide-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

#view-future .fut-guide-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-soft);
}

/* Countdown Strip */
#view-future .fut-countdown-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

#view-future .fut-cd-card {
  padding: 15px 18px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  border-left: 3px solid var(--gold);
}

#view-future .fut-cd-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

#view-future .fut-cd-person {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--gold);
  text-transform: uppercase;
}

#view-future .fut-cd-badge {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(244, 63, 94, 0.14);
  color: #f43f5e;
}

#view-future .fut-cd-claim {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text-main);
  line-height: 1.35;
}

#view-future .fut-cd-clock {
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 800;
  color: var(--orange);
  letter-spacing: 0.03em;
}

/* Leaderboard Controls & Podium */
#view-future .fut-controls-dock {
  margin-bottom: 4px;
}

#view-future .fut-filter-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

#view-future .fut-filter-lbl {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-muted);
}

#view-future .fut-podium-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

#view-future .fut-podium-card {
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  cursor: pointer;
}

#view-future .fut-podium-card.rank-1 {
  border-color: var(--border-accent);
  box-shadow: var(--shadow-lg), 0 0 0 1px var(--border-accent);
}

#view-future .fut-podium-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

#view-future .fut-podium-person {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

#view-future .fut-avatar-sm {
  width: 50px;
  height: 50px;
  border-radius: 13px;
  overflow: hidden;
  border: 1.5px solid var(--border-accent);
  flex-shrink: 0;
  background: var(--bg-subtle);
}

#view-future .fut-avatar-sm img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
}

#view-future .fut-podium-rank {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  color: var(--gold);
  flex-shrink: 0;
}

#view-future .fut-podium-card.rank-1 .fut-podium-rank {
  background: var(--accent-btn-bg);
  color: var(--accent-btn-text);
  border-color: transparent;
}

#view-future .fut-meter-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: var(--bg-subtle);
  overflow: hidden;
  border: 1px solid var(--border-hairline);
}

#view-future .fut-meter-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--gold), var(--emerald));
  transition: width 0.45s ease;
}

/* Ranked Rows */
#view-future .fut-lb-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

#view-future .fut-lb-row.is-expanded {
  border-color: var(--border-accent);
}

#view-future .fut-lb-row-main {
  padding: 16px 20px;
  display: grid;
  grid-template-columns: 48px minmax(200px, 1.3fr) minmax(160px, 0.9fr) minmax(210px, 1.1fr) auto;
  gap: 14px;
  align-items: center;
  cursor: pointer;
}

#view-future .fut-lb-row-main:hover {
  background: var(--bg-subtle);
}

#view-future .fut-rank-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 800;
  color: var(--gold);
}

#view-future .fut-rank-box.top-1 {
  background: var(--accent-btn-bg);
  color: var(--accent-btn-text);
  border-color: transparent;
}

#view-future .fut-stat-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  padding: 3.5px 9px;
  border-radius: 999px;
  border: 1px solid transparent;
  white-space: nowrap;
}

#view-future .fut-stat-badge.hit { background: var(--emerald-tint); border-color: color-mix(in srgb, var(--emerald) 30%, transparent); color: var(--emerald); }
#view-future .fut-stat-badge.partial { background: var(--gold-tint); border-color: var(--border-accent); color: var(--gold); }
#view-future .fut-stat-badge.miss { background: rgba(244, 63, 94, 0.14); border-color: rgba(244, 63, 94, 0.3); color: #f43f5e; }
#view-future .fut-stat-badge.near { background: var(--blue-tint); border-color: color-mix(in srgb, var(--blue) 30%, transparent); color: var(--blue); }
#view-future .fut-stat-badge.far { background: var(--violet-tint); border-color: color-mix(in srgb, var(--violet) 30%, transparent); color: var(--violet); }

#view-future .fut-lb-drawer {
  border-top: 1px solid var(--border-hairline);
  background: var(--bg-subtle);
  padding: 18px 20px 20px;
  display: none;
}

#view-future .fut-lb-row.is-expanded .fut-lb-drawer {
  display: block;
}

#view-future .fut-preds-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

#view-future .fut-pred-item {
  background: var(--bg-card-solid);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 15px 16px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

#view-future .fut-pred-item.st-hit { border-left: 3.5px solid var(--emerald); }
#view-future .fut-pred-item.st-partial { border-left: 3.5px solid var(--gold); }
#view-future .fut-pred-item.st-miss { border-left: 3.5px solid #f43f5e; }
#view-future .fut-pred-item.st-pending { border-left: 3.5px solid var(--blue); }

#view-future .fut-crowd-poll {
  padding-top: 8px;
  border-top: 1px dashed var(--border-hairline);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

#view-future .fut-vote-btn {
  border: 1px solid var(--border-hairline);
  background: var(--bg-subtle);
  color: var(--text-main);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
}

#view-future .fut-vote-btn.agree:hover,
#view-future .fut-vote-btn.agree.voted {
  background: var(--emerald-tint);
  border-color: var(--emerald);
  color: var(--emerald);
}

#view-future .fut-vote-btn.bs:hover,
#view-future .fut-vote-btn.bs.voted {
  background: rgba(244, 63, 94, 0.14);
  border-color: #f43f5e;
  color: #f43f5e;
}

#view-future .fut-crowd-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(244, 63, 94, 0.25);
  overflow: hidden;
}

#view-future .fut-crowd-fill {
  height: 100%;
  background: var(--emerald);
  transition: width 0.3s ease;
}

#view-future .fut-mini-tool {
  border: 1px solid var(--border-hairline);
  background: var(--bg-subtle);
  color: var(--gold);
  font-family: var(--font-sans);
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  text-decoration: none;
}

#view-future .fut-mini-tool:hover {
  border-color: var(--border-accent);
  background: var(--gold-tint);
}

/* BS & Hype Detector */
#view-future .fut-bs-panel {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

#view-future .fut-bs-input-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

#view-future .fut-bs-input {
  flex: 1;
  min-width: 240px;
  border-radius: 14px;
  padding: 0 16px;
}

#view-future .fut-bs-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

#view-future .fut-bs-preset {
  border: 1px solid var(--border-hairline);
  background: var(--bg-subtle);
  color: var(--text-soft);
  font-size: 12px;
  font-weight: 500;
  padding: 5px 12px;
  border-radius: 999px;
  cursor: pointer;
}

#view-future .fut-bs-preset:hover {
  border-color: var(--border-accent);
  color: var(--text-main);
}

#view-future .fut-bs-result {
  background: var(--bg-subtle);
  border: 1px solid var(--border-accent);
  border-radius: var(--radius-md);
  padding: 18px;
  display: grid;
  grid-template-columns: 132px 1fr;
  gap: 18px;
  align-items: center;
}

#view-future .fut-bs-gauge {
  width: 114px;
  height: 114px;
  border-radius: 50%;
  margin: 0 auto;
  display: grid;
  place-items: center;
  text-align: center;
  background: radial-gradient(circle, var(--bg-card-solid) 60%, transparent 62%),
              conic-gradient(var(--gauge-clr, var(--gold)) calc(var(--pct, 50) * 1%), var(--bg-subtle) 0);
  font-family: var(--font-mono);
}

/* Messenger Roast Chat */
#view-future .fut-messenger-box {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px dashed var(--border-hairline);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

#view-future .fut-messenger-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

#view-future .fut-chat-thread {
  background: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

#view-future .fut-chat-row {
  display: flex;
  flex-direction: column;
  max-width: 80%;
}

#view-future .fut-chat-row.side-a { align-self: flex-start; }
#view-future .fut-chat-row.side-b { align-self: flex-end; align-items: flex-end; }

#view-future .fut-chat-bubble {
  padding: 10px 14px;
  border-radius: 15px;
  font-size: 13.5px;
  line-height: 1.55;
}

#view-future .fut-chat-row.side-a .fut-chat-bubble {
  background: var(--bg-card-solid);
  border: 1px solid var(--border-hairline);
  border-bottom-left-radius: 4px;
  color: var(--text-main);
}

#view-future .fut-chat-row.side-b .fut-chat-bubble {
  background: var(--accent-btn-bg);
  color: var(--accent-btn-text);
  border-bottom-right-radius: 4px;
}

/* Spacious 2-Column Thinker Cards */
#view-future .fut-thinkers-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

#view-future .fut-thinker-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

#view-future .fut-trust-badge {
  flex-shrink: 0;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
  background: var(--bg-subtle);
  border: 1px solid var(--border-accent);
  border-radius: 11px;
  padding: 5px 10px;
}

/* Nominees */
#view-future .fut-nominees-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

#view-future .fut-nom-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

#view-future .fut-upvote-btn {
  border: 1px solid var(--border-accent);
  background: var(--gold-tint);
  color: var(--gold);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 800;
  padding: 4px 11px;
  border-radius: 999px;
  cursor: pointer;
}

#view-future .fut-upvote-btn.voted {
  background: var(--accent-btn-bg);
  color: var(--accent-btn-text);
  border-color: transparent;
}

/* Future Modals Inner UI */
.fut-receipt-preview {
  display: flex;
  justify-content: center;
  padding: 12px;
  border-radius: 14px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
}

.fut-receipt-preview canvas {
  max-width: 100%;
  max-height: 410px;
  height: auto;
  border-radius: 10px;
}

.fut-quiz-opt {
  text-align: left;
  padding: 12px 15px;
  border-radius: 12px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-subtle);
  color: var(--text-main);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.fut-quiz-opt:hover {
  border-color: var(--border-accent);
  background: var(--gold-tint);
  transform: translateX(3px);
}

.fut-toast-banner {
  position: fixed;
  bottom: 22px;
  right: 22px;
  z-index: 400;
  padding: 10px 18px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-accent);
  color: var(--text-main);
  box-shadow: var(--shadow-lg);
  font-size: 13px;
  font-weight: 600;
  opacity: 0;
  transform: translateY(10px);
  pointer-events: none;
  transition: all 0.25s ease;
}

.fut-toast-banner.show {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 1040px) {
  #view-future .fut-hero-card,
  #view-future .fut-countdown-strip,
  #view-future .fut-podium-grid,
  #view-future .fut-thinkers-grid,
  #view-future .fut-nominees-grid {
    grid-template-columns: 1fr;
  }
  #view-future .fut-lb-row-main {
    grid-template-columns: 44px 1fr auto;
  }
  #view-future .fut-lb-acc-col,
  #view-future .fut-lb-counts-col {
    grid-column: 2 / -1;
  }
}

@media (max-width: 780px) {
  #view-future .fut-preds-grid,
  #view-future .fut-bs-result {
    grid-template-columns: 1fr;
  }
  #view-future .fut-hero-card {
    padding: 22px 18px;
  }
}

@media (max-width: 600px) {
  #view-future .fut-lb-row-main {
    grid-template-columns: 40px 1fr;
  }
  #view-future .fut-lb-expand {
    grid-column: 1 / -1;
    justify-content: center;
  }
}
/* === FUTURE_VIRAL_STYLE_END === */'''

# ==============================================================================
# 4. COLLISION-FREE NATIVE FUTURE JS (REPLACES OLD FUTURE_ORACLE_JS IN app.js)
# ==============================================================================
FUTURE_JS = r'''Object.assign(i18n.ge, {
  nav_future: "მომავალი",
  fut_hero_k: "პროგნოზების რეალური არქივი // 1990–2035",
  fut_hero_t: "ვინ იცნობს მომავალს ყველაზე ზუსტად — და ვის უნდა ენდო?",
  fut_hero_d: "ჩვენ შევაგროვეთ 8 ცნობილი მეცნიერისა და ინოვატორის რეალური წარსული და მომავალი პროგნოზები. რთული ტერმინების გარეშე ნახავ, რა იწინასწარმეტყველეს, რა გამოიცნეს და რა აცდათ — და შეგიძლია AI-სთან ერთად გადაამოწმო ნებისმიერი ხმაურიანი სათაური.",
  fut_btn_quiz: "ტესტი: ვის ჰგავხარ?",
  fut_cta_lb: "🏆 ნდობის ლიდერბორდი",
  fut_cta_bs: "🕵️ შეამოწმე სიახლე AI-ით",
  fut_cta_duel: "⚔ დუელის არენა",
  fut_guide_k: "ვირუსული ხელსაწყოები",
  fut_guide_1: "<strong>ქვითრის გენერატორი:</strong> ჩამოტვირთე „გაარტყა / აცდა“ PNG ბარათი 1 კლიკით.",
  fut_guide_2: "<strong>AI მესენჯერის ჩხუბი:</strong> აჩხუბე ორი გენიოსი Cloudflare AI-ს დახმარებით.",
  fut_guide_3: "<strong>რომ დამეჯერებინა?:</strong> ნახე, რას დაკარგავდი ან მოიგებდი მათი რჩევით.",
  fut_lb_k: "შემოწმებული შედეგების ლიდერბორდი",
  fut_lb_t: "ნდობის ლიდერბორდი & განაჩენის დღის ტაიმერები",
  fut_lb_d: "მიეცი ხმა („👍 მჯერა / 👎 ზღაპარია“), გახსენი ფაქტები, ნახე წყაროები, გამოსცადე „რომ დამეჯერებინა?“ ან ჩამოტვირთე ქვითარი სურათად.",
  fut_stat_1: "სულ პროგნოზები",
  fut_stat_2: "საშუალო სიზუსტე",
  fut_stat_3: "#1 სანდო ლიდერი",
  fut_stat_4: "უახლოესი / შორეული",
  fut_dom_lbl: "საკითხი:",
  fut_hor_lbl: "ვადა:",
  fut_sort_lbl: "დალაგება:",
  fut_dom_all: "ყველა სფერო",
  fut_dom_ai: "🤖 AI & ტექნოლოგია",
  fut_dom_sci: "🔬 მეცნიერება & მედიცინა",
  fut_dom_safe: "🛡 უსაფრთხოება & რისკები",
  fut_dom_rob: "🚀 კოსმოსი & რობოტიკა",
  fut_hor_all: "ყველა",
  fut_hor_past: "✓ შემოწმებული",
  fut_hor_near: "⚡ უახლოესი (2026–2028)",
  fut_hor_far: "🔭 შორეული (2029+)",
  fut_sort_acc: "სიზუსტის % (მაღლიდან)",
  fut_sort_hits: "გამოცნობილების რაოდენობა",
  fut_sort_active: "მომავლის პროგნოზები",
  fut_bs_k: "CLOUDFLARE WORKERS AI // HYPE CHECKER",
  fut_bs_t: "🕵️ „სუფთა ჰაერის დეტექტორი“ — შეამოწმე ნებისმიერი ხმაურიანი სათაური",
  fut_bs_d: "ჩააკოპირე ნებისმიერი სტატია, ტვიტი ან დაპირება. უფასო Cloudflare AI შეადარებს მას ექსპერტების რეალურ ისტორიას და გეტყვის: დაიჯერო თუ გაატარო.",
  fut_bs_ph: "მაგ: 2027 წელს AI ყველა პროგრამისტს უმუშევარს დატოვებს...",
  fut_bs_btn: "შეამოწმე AI-ით",
  fut_arena_k: "მარტივი ენით ახსნილი კამათები",
  fut_arena_t: "დუელის არენა & მესენჯერის ჩხუბი",
  fut_arena_d: "შეადარე ორი მოაზროვნე გვერდიგვერდ და დააჭირე „დააწყებინე კამათი“, რომ Cloudflare AI-მ მათი სასაცილო და მწარე მესენჯერ-მიმოწერა დაგიგენერიროს!",
  fut_q_agi: "⚡ როდის იქნება სუპერ-AI?",
  fut_q_arch: "🧠 ჩატბოტები vs რეალური სამყარო",
  fut_q_risk: "🛡 საფრთხეები & კრიზისი",
  fut_q_math: "🔬 მეცნიერება & მომავალი",
  fut_duel_k: "აზრთა შეჯახება // პირისპირ შედარება",
  fut_duel_rand: "🎲 შემთხვევითი დუელი",
  fut_msg_t: "💬 მესენჯერის ჩხუბი (AI Roast Battle)",
  fut_msg_sub: "ორივე იყენებს რეალურ ფაქტებს და ერთმანეთს წარსულ აცდენებს წამოაძახებს.",
  fut_msg_btn: "დააწყებინე კამათი (AI)",
  fut_msg_png: "ჩატის PNG",
  fut_cards_k: "რას ფიქრობენ სინამდვილეში // მარტივად",
  fut_cards_t: "ვინ რას ფიქრობს სინამდვილეში — მარტივი ახსნა ყველასთვის",
  fut_nom_k: "GLOBAL & GEORGIAN LEAGUE // OPEN SUBMISSIONS",
  fut_nom_t: "➕ მოიწვიე ნებისმიერი — დაამატე გლობალური ან ქართველი წინასწარმეტყველი",
  fut_nom_d: "გინდა შევამოწმოთ კონკრეტული ბიზნესმენის, კრიპტო-გურუს, პოლიტიკოსის ან ინფლუენსერის დაპირება? დაამატე აქ — AI მას მარტივ ენაზე თარგმნის და ხალხი ხმას მისცემს!",
  fut_nom_p1: "სახელი და გვარი (მაგ: Sam Altman)",
  fut_nom_p2: "ვინ არის (მაგ: OpenAI-ს ხელმძღვანელი)",
  fut_nom_p3: "ვადა (მაგ: 2028)",
  fut_nom_p4: "წყაროს ლინკი (არასავალდებულო)",
  fut_nom_p5: "რა იწინასწარმეტყველა? (ჩააკოპირე ციტატა — AI გაამარტივებს)",
  fut_nom_btn: "დაამატე ლიგაში (AI გაამარტივებს)",
  fut_rec_title: "🧾 გასაზიარებელი ქვითარი (PNG)",
  fut_rec_copy: "ტექსტის კოპირება",
  fut_rec_dl: "ჩამოტვირთე PNG (IG / X / TikTok)",
  fut_wif_lbl: "გამოსცადე შენს პროფესიაზე (Cloudflare AI):",
  fut_wif_ph: "მაგ: ვარ დიზაინერი / მძღოლი / სტუდენტი...",
  fut_wif_btn: "დათვლა",
  fut_quiz_title: "🧠 1-წუთიანი ტესტი: რომელ გენიოსს ჰგავხარ?",
  fut_ai_title: "⚡ უფასო Cloudflare Workers AI",
  fut_ai_model_lbl: "აირჩიე AI მოდელი (10,000 უფასო Neuron/დღეში)",
  fut_ai_save: "მოდელის დამახსოვრება"
});

Object.assign(i18n.en, {
  nav_future: "Future",
  fut_hero_k: "VERIFIED PREDICTION ARCHIVE // 1990–2035",
  fut_hero_t: "Who Predicts the Future Most Accurately — And Whom Should You Trust?",
  fut_hero_d: "We tracked the real past and future bets of 8 famous scientists and pioneers in plain everyday language. Check who nailed history, who missed, create viral receipt cards, and test any scary headline with free Cloudflare AI.",
  fut_btn_quiz: "Quiz: Who Are You?",
  fut_cta_lb: "🏆 Trust Leaderboard",
  fut_cta_bs: "🕵️ Check News with AI",
  fut_cta_duel: "⚔ Duel Arena",
  fut_guide_k: "VIRAL TOOLS BUILT IN",
  fut_guide_1: "<strong>Receipt Generator:</strong> Download clean 'Hit / Missed' PNG cards in 1 click.",
  fut_guide_2: "<strong>AI Messenger Fight:</strong> Watch any two geniuses roast each other live.",
  fut_guide_3: "<strong>What If I Listened?:</strong> See the real career & money impact of following them.",
  fut_lb_k: "VERIFIED FORESIGHT LEADERBOARD",
  fut_lb_t: "Trust Leaderboard & Live Judgment-Day Countdowns",
  fut_lb_d: "Vote on predictions ('👍 Believe / 👎 Hype'), inspect verified sources, simulate career impact, or export shareable PNG receipt cards.",
  fut_stat_1: "Tracked Bets",
  fut_stat_2: "Average Hit Rate",
  fut_stat_3: "#1 Trusted Leader",
  fut_stat_4: "Near / Far Active",
  fut_dom_lbl: "Topic:",
  fut_hor_lbl: "Timeline:",
  fut_sort_lbl: "Sort by:",
  fut_dom_all: "All Topics",
  fut_dom_ai: "🤖 AI & Tech",
  fut_dom_sci: "🔬 Science & Medicine",
  fut_dom_safe: "🛡 Safety & Risks",
  fut_dom_rob: "🚀 Space & Robotics",
  fut_hor_all: "All",
  fut_hor_past: "✓ Verified Past",
  fut_hor_near: "⚡ Near (2026–2028)",
  fut_hor_far: "🔭 Far (2029+)",
  fut_sort_acc: "Accuracy % (Highest)",
  fut_sort_hits: "Verified Hits",
  fut_sort_active: "Active Future Bets",
  fut_bs_k: "CLOUDFLARE WORKERS AI // HYPE CHECKER",
  fut_bs_t: "🕵️ Hype & BS Detector — Fact-Check Any Viral Headline",
  fut_bs_d: "Paste any scary AI headline, tweet, or bold promise. Free Cloudflare AI compares it against real historical hit rates and tells you whether to trust or skip it.",
  fut_bs_ph: "e.g. AI will replace all programmers by 2027...",
  fut_bs_btn: "Check with AI",
  fut_arena_k: "PLAIN-LANGUAGE DEBATE ARENA",
  fut_arena_t: "Duel Arena & AI Messenger Roast Fight",
  fut_arena_d: "Compare any two thinkers side by side, then click 'Start Argument' to let Cloudflare AI generate a witty Messenger roast using their real track records!",
  fut_q_agi: "⚡ When Does Human-Level AI Arrive?",
  fut_q_arch: "🧠 Chatbots vs. Real World",
  fut_q_risk: "🛡 Dangers & Crises",
  fut_q_math: "🔬 Science & The Future",
  fut_duel_k: "HEAD-TO-HEAD COMPARISON",
  fut_duel_rand: "🎲 Random Matchup",
  fut_msg_t: "💬 Messenger Fight (AI Roast Battle)",
  fut_msg_sub: "Both thinkers use real track-record receipts to roast each other's past misses.",
  fut_msg_btn: "Start Argument (AI)",
  fut_msg_png: "Chat PNG",
  fut_cards_k: "WHAT THEY REALLY THINK // PLAIN WORDS",
  fut_cards_t: "What Each Pioneer Really Believes — Explained Simply",
  fut_nom_k: "GLOBAL & GEORGIAN LEAGUE // OPEN SUBMISSIONS",
  fut_nom_t: "➕ Nominate Anyone — Add Global or Local Public Figures",
  fut_nom_d: "Want to track an investor, crypto guru, politician, or creator? Submit their quote—AI translates it into plain language and visitors vote on it!",
  fut_nom_p1: "Full Name (e.g. Sam Altman)",
  fut_nom_p2: "Role (e.g. OpenAI CEO)",
  fut_nom_p3: "Target Year (e.g. 2028)",
  fut_nom_p4: "Source URL (optional)",
  fut_nom_p5: "What did they predict? (Paste quote — AI simplifies it)",
  fut_nom_btn: "Add to League (AI Simplifies)",
  fut_rec_title: "🧾 Shareable Receipt Card (PNG)",
  fut_rec_copy: "Copy Caption",
  fut_rec_dl: "Download PNG (IG / X / TikTok)",
  fut_wif_lbl: "Test on your own career (Cloudflare AI):",
  fut_wif_ph: "e.g. Graphic designer / Driver / Student...",
  fut_wif_btn: "Simulate",
  fut_quiz_title: "🧠 1-Minute Quiz: Which Thinker Matches Your Brain?",
  fut_ai_title: "⚡ Free Cloudflare Workers AI",
  fut_ai_model_lbl: "Choose AI Model (10,000 Free Neurons/day)",
  fut_ai_save: "Save Model"
});

const FUT_DOMAIN_LABELS = {
  ai: { ge: "AI & ტექნოლოგია", en: "AI & Tech" },
  science: { ge: "მეცნიერება & მედიცინა", en: "Science & Medicine" },
  safety: { ge: "უსაფრთხოება & რისკები", en: "Safety & Risks" },
  robotics: { ge: "კოსმოსი & რობოტიკა", en: "Space & Robotics" }
};

const FAMOUS_THINKERS = [
  {
    id: "sutskever", crest: "IS", accent: "violet",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Ilya_Sutskever_and_Sam_Altman_in_TAU_%28cropped%29.jpg",
    name: "Ilya Sutskever",
    role: { ge: "OpenAI-ს თანადამფუძნებელი • SSI-ს შემქმნელი", en: "OpenAI Co-founder • SSI Founder" },
    trustDomain: { ge: "ენდე: AI განვითარების ეტაპები", en: "Trust on: AI Architecture & Limits" },
    roastNick: { ge: "ჩუმი სნაიპერი (ჯერ არ აუცდენია)", en: "The Quiet Sniper (0 Misses So Far)" },
    summaryNote: {
      ge: "სუცკევერმა ზუსტად იწინასწარმეტყველა თანამედროვე AI-ს სამივე დიდი ნახტომი: ნეიროქსელები, გიგანტური მოდელები და ტექსტის ამოწურვა.",
      en: "Sutskever nailed all three major waves of modern AI: deep neural nets, scaling laws, and peak training data."
    },
    quote: {
      ge: "„AI-მ მთელი ინტერნეტი უკვე წაიკითხა — მხოლოდ ზომის გაზრდა აღარ კმარა. ახლა მთავარია, კომპიუტერებმა ადამიანივით ნაბიჯ-ნაბიჯ ფიქრი ისწავლონ.“",
      en: "“AI has already read the whole internet—just making models bigger isn't enough. Now AI must learn to pause, think, and learn continuously like people.”"
    },
    stances: {
      agi: { ge: "როცა AI მუდმივ სწავლას ისწავლის", en: "When AI learns continuously" },
      bet: { ge: "მშვიდი ფიქრი & უსაფრთხოება", en: "Deep reasoning + safety" },
      risk: { ge: "ჯერ უსაფრთხოება, მერე გაშვება", en: "Align before mass release" },
      blind: { ge: "მოდელები ელემენტარულზე იჭრებიან", en: "Aces PhDs, fails easy tasks" }
    },
    answers: {
      agi: { ge: "დღევანდელი AI ერთხელ ისწავლის და ჩერდება. ნამდვილი გარღვევა მაშინ მოვა, როცა ის გამოყენების პროცესშიც გააგრძელებს სწავლას.", en: "Today's AI stops learning after training. The real leap comes when AI learns continuously on the job." },
      arch: { ge: "უბრალო დაზეპირების დრო მორჩა. ახლა იმარჯვებენ სისტემები, რომლებიც პასუხამდე ჩუმად ფიქრობენ.", en: "Memorizing text is over. Winning models pause to think step-by-step before answering." },
      risk: { ge: "მან კომპანია დატოვა, რომ შეექმნა ლაბორატორია ერთადერთი მიზნით: შექმნას კეთილგანწყობილი სუპერ-AI.", en: "Left commercial races to build one product: safe superintelligence." },
      math: { ge: "AI ოლიმპიადის ამოცანებს ხსნის, მაგრამ მარტივ ყოფით ლოგიკაში შეიძლება გაიჭედოს.", en: "AI solves Olympiad math yet trips over trivial common-sense tasks." }
    },
    predictions: [
      {
        pid: "sut_2012_alex", yearMade: 2012, target: "2015–2020", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ვიდეობარათებზე გაწვრთნილი ნეიროქსელები აჯობებენ ხელით დაწერილ პროგრამებს.", en: "Neural networks trained on GPUs will beat hand-coded software." },
        outcome: { ge: "სრულად გამართლდა (AlexNet).", en: "Fully hit (AlexNet sparked modern AI)." },
        roastOutcome: { ge: "ზუსტად გაარტყა! მაშინ დასცინოდნენ, დღეს მის იდეაზე მთელი მსოფლიო დგას.", en: "Nailed it while skeptics laughed." },
        whatIf: { ge: "2012-ში რომ დაგეჯერებინა და AI/GPU სფეროში შესულიყავი, დღეს საშუალო შემოსავალი ~4.5-ჯერ გაზრდილი გექნებოდა.", en: "Following this in 2012 put engineers & investors at the front of a 4.5x career/tech boom." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+AlexNet+2012",
        sourceLabel: "2012 AlexNet Paper & Talk"
      },
      {
        pid: "sut_2020_scale", yearMade: 2020, target: "2023–2024", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "მოდელებისთვის უფრო მეტი ტექსტის მიცემა მოულოდნელ ადამიანურ უნარებს გააჩენს.", en: "Scaling language models with huge compute will unlock surprising abilities." },
        outcome: { ge: "გამართლდა: ამ იდეამ მოიტანა GPT-4.", en: "Hit: produced GPT-4 and the ChatGPT boom." },
        roastOutcome: { ge: "100% გაარტყა — ChatGPT ზუსტად ამ ფსონის შედეგია.", en: "Bullseye—ChatGPT proved scaling laws right." },
        whatIf: { ge: "2020-ში ამის დაჯერება ნიშნავდა AI ბიზნესში 3 წლით ადრე შესვლას ყველა კონკურენტზე ადრე.", en: "Acting on this in 2020 gave startups a 3-year head start before ChatGPT hit mainstream." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+scaling+laws",
        sourceLabel: "OpenAI Scaling Laws 2020"
      },
      {
        pid: "sut_2024_peak", yearMade: 2024, target: "2025–2026", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ინტერნეტის ტექსტი ამოიწურება და AI გადაერთვება „ფიქრის“ მოდელებზე.", en: "Internet data will peak, shifting AI to step-by-step thinking models." },
        outcome: { ge: "გამართლდა 2025–2026 წლებში.", en: "Confirmed across 2025–2026 reasoning releases." },
        roastOutcome: { ge: "ისევ მოიგო — ზომის გაზრდამ დამუხრუჭება დაიწყო, ფიქრის მოდელები ავარდნენ.", en: "Sniped again: pre-training stalled, reasoning surged." },
        whatIf: { ge: "ვინც 2024-ში უბრალო ჩატბოტის აწყობა შეწყვიტა და Reasoning აგენტებზე გადავიდა, მოგებული დარჩა.", en: "Pivoting from simple wrappers to reasoning agents in 2024 saved entire AI startups." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+NeurIPS+2024+peak+data",
        sourceLabel: "NeurIPS Dec 2024 Keynote"
      },
      {
        pid: "sutskever_2029_cont", yearMade: 2025, target: "2029–2035", domain: "ai", horizon: "far", status: "pending",
        text: { ge: "ადამიანის დონის AI მიიღწევა მაშინ, როცა მანქანა რეალურ ცხოვრებაში სწავლას ისწავლის.", en: "Human-level AI requires machines that learn continuously on the job." },
        outcome: { ge: "მიმდინარე კვლევა (SSI).", en: "Active research at SSI." },
        roastOutcome: { ge: "ვნახოთ, გაიტანს თუ არა მეოთხე ზუსტ გასროლას!", en: "Can he go 4-for-4?" },
        whatIf: { ge: "თუ მართალია, 2029-მდე სკოლისა და ოფისის განათლება სრულად შეიცვლება პერსონალურ სწავლებაზე.", en: "If right, workplace training and software onboarding change completely by the 2030s." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ilya+Sutskever+Age+of+Research",
        sourceLabel: "2025 Research Thesis"
      }
    ]
  },
  {
    id: "hassabis", crest: "DH", accent: "emerald",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Demis_Hassabis_Royal_Society_%283x4_cropped%29.jpg",
    name: "Demis Hassabis",
    role: { ge: "Google DeepMind • ნობელის ლაურეატი 2024", en: "Google DeepMind CEO • Nobel '24" },
    trustDomain: { ge: "ენდე: მეცნიერება, ბიოლოგია & მედიცინა", en: "Trust on: Science, Biology & Medicine" },
    roastNick: { ge: "მედიცინის გენიოსი (წამლების ვადა ოდნავ გაეწელა)", en: "Science Wizard (Drug Dates Slightly Late)" },
    summaryNote: {
      ge: "ჰასაბისმა შეასრულა თითქმის ყველა დიდი სამეცნიერო დაპირება (Go ჩემპიონი, AlphaFold), თუმცა წამლების კლინიკური ტესტების ვადა ოდნავ გადაიდო.",
      en: "Hassabis delivered on AlphaGo and AlphaFold, though human clinical trial timelines for AI drugs slipped slightly."
    },
    quote: {
      ge: "„ადამიანის დონის ზოგადი AI 2028–2029 წლებში მოვა. ის ახალი წამლების შექმნას 10 წლიდან კვირებამდე შეამცირებს — მაგრამ 2 წელში უსაფრთხოების გამოცდაც გველის.“",
      en: "“Human-level AI is arriving around 2028–2029. It will shrink drug discovery from a decade to weeks—though we face a serious security test within ~2 years.”"
    },
    stances: {
      agi: { ge: "2028–2029 წლებში", en: "Around 2028–2029" },
      bet: { ge: "AI მეცნიერებისა და მედიცინისთვის", en: "AI curing diseases" },
      risk: { ge: "სერიოზული კიბერ-რისკი 2028-მდე", en: "Security scare by ~2028" },
      blind: { ge: "აკლია ნამდვილი კრეატიულობა", en: "Missing true invention spark" }
    },
    answers: {
      agi: { ge: "2026 წელს მან ვადა 2–3 წლამდე შეამოკლა (2028–2029).", en: "Pulled his timeline forward to 2–3 years (2028–2029)." },
      arch: { ge: "უნივერსალური AI ტვინი იძახებს ზუსტ სამეცნიერო ინსტრუმენტებს ბიოლოგიასა და ფიზიკაში.", en: "A general multimodal brain teamed up with exact science engines." },
      risk: { ge: "2028 წლამდე ინდუსტრიას სერიოზული კიბერ-უსაფრთხოების ინციდენტი ემუქრება.", en: "Warned of a serious security incident before 2028 without tighter rules." },
      math: { ge: "DeepMind AI უკვე ეხმარება მათემატიკოსებს თეორემების პოვნაში.", en: "DeepMind tools actively help solve frontier math and virtual cells." }
    },
    predictions: [
      {
        pid: "has_2014_go", yearMade: 2014, target: "2016", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "AI დაამარცხებს მსოფლიოს ჩემპიონს Go-ში.", en: "AI will defeat the human world champion in Go." },
        outcome: { ge: "გამართლდა 2016 წელს (AlphaGo).", en: "Hit in 2016 (AlphaGo vs Lee Sedol)." },
        roastOutcome: { ge: "გაარტყა! ბევრს ეგონა 20 წელი ვერ მოიგებდა.", en: "Crushed a timeline experts thought was 20 years away." },
        whatIf: { ge: "2014-ში ამის დანახვა ნიშნავდა იმის გაგებას, რომ AI რთულ სტრატეგიულ თამაშებსაც დაიპყრობდა.", en: "Showed early on that deep reinforcement learning could master intuition-heavy strategy." },
        sourceUrl: "https://www.youtube.com/results?search_query=AlphaGo+documentary+2016",
        sourceLabel: "AlphaGo Match 2016"
      },
      {
        pid: "has_2016_fold", yearMade: 2016, target: "2020", domain: "science", horizon: "past", status: "hit",
        text: { ge: "AI გამოიცნობს ცილების 3D ფორმას (ბიოლოგიის 50-წლიანი თავსატეხი).", en: "AI will solve protein folding, a 50-year biology puzzle." },
        outcome: { ge: "გამართლდა 2020-ში (AlphaFold 2) და მოიტანა ნობელი.", en: "Solved in 2020 and won the 2024 Nobel Prize." },
        roastOutcome: { ge: "ნობელის პრემია აიღო — ამაზე მეტი მტკიცებულება რა გინდა?!", en: "Literally won a Nobel Prize for pulling this off." },
        whatIf: { ge: "ბიოტექ სტარტაპებს 5 წლით დაუზოგა კვლევის ხარჯები.", en: "Saved biology labs years of wet-lab guesswork." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+AlphaFold+Nobel",
        sourceLabel: "Nobel Lecture 2024"
      },
      {
        pid: "has_2020_sci", yearMade: 2020, target: "2025", domain: "science", horizon: "past", status: "hit",
        text: { ge: "AI აღმოაჩენს ახალ მათემატიკურ და მასალათმცოდნეობის გარღვევებს.", en: "AI will co-discover new math algorithms and novel materials." },
        outcome: { ge: "გამართლდა (AlphaTensor, GNoME, AlphaProof).", en: "Hit across AlphaTensor, GNoME, and math proofs." },
        roastOutcome: { ge: "სტაბილურად არტყამს სამეცნიერო მიზნებს.", en: "Reliably nails scientific milestones." },
        whatIf: { ge: "მასალებისა და ბატარეების კვლევაში ინვესტირება AI კომპანიებში ბევრად მომგებიანი გახდა.", en: "Backed AI-driven materials & battery R&D over pure manual labs." },
        sourceUrl: "https://www.youtube.com/results?search_query=DeepMind+AI+science+discovery",
        sourceLabel: "DeepMind Science 2024"
      },
      {
        pid: "has_2025_drugs", yearMade: 2025, target: "2025", domain: "science", horizon: "past", status: "partial",
        text: { ge: "Isomorphic Labs-ის AI წამლები ადამიანებზე ცდებს 2025-ის ბოლომდე დაიწყებს.", en: "Isomorphic Labs AI-designed drugs will enter human trials by end of 2025." },
        outcome: { ge: "ნაწილობრივ: დაფინანსება მიიღეს, მაგრამ ადამიანებზე ცდები გადაიდო.", en: "Partial: preclinical & funding wins, clinical trials delayed past 2025." },
        roastOutcome: { ge: "ბიუროკრატიამ და კლინიკურმა ტესტებმა დაამუხრუჭა — წამალი კოდივით სწრაფად არ კომპილირდება.", en: "Biology isn't software—human clinical gates slowed the clock." },
        whatIf: { ge: "თუ 2025-ში სწრაფ კლინიკურ შედეგზე გათვალე ფარმა-ინვესტიცია, ლოდინი მოგიწია.", en: "Expecting instant clinical revenue in 2025 meant waiting longer." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+Isomorphic+Labs+clinical+trials",
        sourceLabel: "Isomorphic 2025 Interview"
      },
      {
        pid: "hassabis_2028_agi", yearMade: 2026, target: "2028–2029", domain: "ai", horizon: "near", status: "pending",
        text: { ge: "ადამიანის დონის ზოგადი AI 2–3 წელიწადში გამოჩნდება.", en: "General AI matching human intelligence will arrive within 2–3 years." },
        outcome: { ge: "უახლოესი პროგნოზი (2028–2029).", en: "Active near-term bet (2028–2029)." },
        roastOutcome: { ge: "ჰასაბისი ადრე ფრთხილი იყო — თუ ისიც ამოკლებს ვადას, ყურადღება მიაქციე.", en: "When a cautious Nobel winner shortens the clock, pay attention." },
        whatIf: { ge: "2028-მდე ციფრული პროფესიების უმეტესობას AI-სთან მუშაობის სწავლა დასჭირდება.", en: "Workers who adapt to AI workflows before 2028 gain huge leverage." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+2026+AGI+two+three+years",
        sourceLabel: "Oct 2026 Interview"
      },
      {
        pid: "hassabis_2028_sec", yearMade: 2026, target: "2028", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "დაახლოებით 2 წელში სერიოზული AI კიბერ-უსაფრთხოების ინციდენტი მოხდება.", en: "A serious AI cybersecurity/safety incident will happen within ~2 years." },
        outcome: { ge: "უახლოესი გაფრთხილება (2028).", en: "Active warning (2028)." },
        roastOutcome: { ge: "არ შეშინდე, უბრალოდ ორმაგი პაროლები დააყენე 😅", en: "Keep your 2FA updated just in case!" },
        whatIf: { ge: "კიბერუსაფრთხოების სფეროში სწავლა და ინვესტიცია ამ წლებში ძალიან მოთხოვნადია.", en: "Cybersecurity roles & defense software become recession-proof." },
        sourceUrl: "https://www.youtube.com/results?search_query=Demis+Hassabis+Dublin+2026+security+incident",
        sourceLabel: "Nov 2026 Dublin Summit"
      }
    ]
  },
  {
    id: "wolfram", crest: "SW", accent: "gold",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Stephen_Wolfram_%284698531813%29.jpg",
    name: "Stephen Wolfram",
    role: { ge: "მათემატიკოსი • Wolfram|Alpha-ს შემქმნელი", en: "Mathematician • Wolfram|Alpha Creator" },
    trustDomain: { ge: "ენდე: ლოგიკა, ზუსტი გამოთვლები & ინსტრუმენტები", en: "Trust on: Logic, Exact Math & Tools" },
    roastNick: { ge: "„ხომ გეუბნებოდით კალკულატორი დასჭირდება-მეთქი!“", en: "The 'I Told You Chatbots Can't Do Math' Guy" },
    summaryNote: {
      ge: "ვოლფრამმა ჯერ კიდევ 2009 წელს ივარაუდა ზუსტი პასუხების ძრავები, ხოლო 2023-ში პირველმა თქვა, რომ ჩატბოტებს კალკულატორი დასჭირდებოდათ.",
      en: "Predicted computed-answer search in 2009 and immediately predicted chatbots would require code & math plugins in Jan 2023."
    },
    quote: {
      ge: "„AI საუკეთესოა ტექსტის წერაში, მაგრამ ზუსტი მათემატიკისთვის მას ზუსტი კალკულატორი სჭირდება. მთავარი კითხვების დასმა კი მაინც ადამიანის საქმეა.“",
      en: "“AI sounds fluent, yet guesses at math unless connected to an exact calculator. Asking the right questions still belongs to humans.”"
    },
    stances: {
      agi: { ge: "ადამიანი + ზუსტი ინსტრუმენტები", en: "Human + exact tools" },
      bet: { ge: "ჩატბოტი + ზუსტი კალკულატორი", en: "Language AI + math engines" },
      risk: { ge: "AI კოდში უჩინარი შეცდომები", en: "Unpredictable code bugs" },
      blind: { ge: "ფიზიკის თეორია დასამტკიცებელია", en: "Physics model unproven" }
    },
    answers: {
      agi: { ge: "AI არის სუპერ-ხიდი ადამიანის იდეასა და კომპიუტერულ გამოთვლებს შორის.", en: "AI bridges human questions to exact computational engines." },
      arch: { ge: "ჩატბოტი სიტყვებს იცნობს, ფორმალური ენა — ზუსტ ფაქტებს.", en: "LLMs handle prose; symbolic engines handle exact truth." },
      risk: { ge: "რაც უფრო რთულ კოდს დაწერს AI, მით უფრო რთული იქნება ბაგების წინასწარ პოვნა.", en: "Complex AI code hides edge-case bugs nobody can anticipate manually." },
      math: { ge: "AI აჩქარებს მათემატიკას, მაგრამ ბუნებას აქვს საზღვრები, სადაც გამოთვლის გარეშე წინ ვერ წახვალ.", en: "AI spots patterns, yet irreducible steps must still be computed." }
    },
    predictions: [
      {
        pid: "wol_2009_ans", yearMade: 2009, target: "2020s", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ძიება აღარ იქნება მხოლოდ ბმულები — სისტემები პირდაპირ გამოითვლიან პასუხს.", en: "Search won't stay blue links—computers will compute direct answers." },
        outcome: { ge: "გამართლდა (Siri და AI ძიება).", en: "Hit (powered Siri & AI answer engines)." },
        roastOutcome: { ge: "15 წლით ადრე დაინახა Google-ის ბმულების დასასრული!", en: "Called the end of 10 blue links 15 years early." },
        whatIf: { ge: "SEO-ს ნაცვლად ზუსტ სტრუქტურირებულ მონაცემებზე გადართვა მომგებიანი იყო.", en: "Betting on structured knowledge over SEO spam paid off." },
        sourceUrl: "https://www.youtube.com/results?search_query=Stephen+Wolfram+2009+Wolfram+Alpha",
        sourceLabel: "Wolfram|Alpha Launch 2009"
      },
      {
        pid: "wol_2023_plug", yearMade: 2023, target: "2024–2026", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ChatGPT მარტო ვერ ითვლის, ამიტომ ყველა AI ჩაიდგამს კოდისა და კალკულატორის ინსტრუმენტებს.", en: "Because chatbots guess math, every AI will plug into calculators & code tools." },
        outcome: { ge: "100%-ით გამართლდა.", en: "Universal standard across ChatGPT, Claude & Gemini." },
        roastOutcome: { ge: "ზუსტად 2023-ის იანვარში დაწერა და ორ თვეში OpenAI-მ პლაგინები გაუშვა!", en: "Wrote it in Jan 2023; ChatGPT plugins dropped two months later." },
        whatIf: { ge: "დეველოპერებმა, ვინც AI-ს ინსტრუმენტები (Tool Use) მიაბეს, საუკეთესო პროდუქტები შექმნეს.", en: "Tool-calling became the #1 pattern for reliable AI apps." },
        sourceUrl: "https://writings.stephenwolfram.com/",
        sourceLabel: "Jan 2023 Wolfram Blog"
      },
      {
        pid: "wol_2002_phys", yearMade: 2002, target: "2020s", domain: "science", horizon: "past", status: "partial",
        text: { ge: "სამყაროს ყველა ფიზიკური კანონი შეიძლება აიხსნას მარტივი კომპიუტერული წესით.", en: "All laws of physics can emerge from one simple computer rule." },
        outcome: { ge: "ნაწილობრივ: საინტერესო კვლევაა, თუმცა ფიზიკოსებს ჯერ არ დაუმტკიცებიათ.", en: "Partial: active theoretical project, unverified experimentally." },
        roastOutcome: { ge: "საინტერესო ფილოსოფიაა, მაგრამ ექსპერიმენტი ჯერ არ ჩანს.", en: "Cool math universe, still awaiting physical proof." },
        whatIf: { ge: "საინტერესო საკითხავია, მაგრამ კარიერულად ჯობია პრაქტიკულ გამოთვლებზე დარჩე.", en: "Great intellectual rabbit hole, niche career impact so far." },
        sourceUrl: "https://www.wolframphysics.org/",
        sourceLabel: "Wolfram Physics Project"
      },
      {
        pid: "wolfram_2028_bugs", yearMade: 2026, target: "2028", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "AI-ს დაწერილ კოდში უჩინარი შეცდომები გამრავლდება ავტომატური შემოწმების გარეშე.", en: "AI-written code will hide bugs humans cannot catch without automated verifiers." },
        outcome: { ge: "უახლოესი პროგნოზი (2028).", en: "Active near-term prediction (2028)." },
        roastOutcome: { ge: "Vibe-coding-ის მოყვარულებს ბევრი სიურპრიზი ელოდებათ 🐛", en: "Vibe-coders are about to meet invisible bugs!" },
        whatIf: { ge: "პროგრამისტი, რომელმაც კოდის შემოწმება და ტესტირება იცის, ოქროს ფასი ეღირება.", en: "Engineers skilled at code verification & security auditing stay indispensable." },
        sourceUrl: "https://writings.stephenwolfram.com/",
        sourceLabel: "2026 Theory of Bugs"
      }
    ]
  },
  {
    id: "bengio", crest: "YB", accent: "teal",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Yoshua_Bengio_2019_%28cropped%29.jpg",
    name: "Yoshua Bengio",
    role: { ge: "Turing-ის ლაურეატი • LawZero-ს დამფუძნებელი", en: "Turing Laureate • LawZero Founder" },
    trustDomain: { ge: "ენდე: AI უსაფრთხოება, თაღლითობა & კონტროლი", en: "Trust on: AI Safety & Deception" },
    roastNick: { ge: "პატიოსანი პროფესორი (შეცდა და აღიარა!)", en: "Most Honest Pioneer (Admitted His Miss)" },
    summaryNote: {
      ge: "ბენჟიომ პატიოსნად აღიარა 2023-ში, რომ AI-ს სისწრაფეზე ადრე შეცდა — და მას შემდეგ ზუსტად გამოიცნო AI ტყუილებისა და თაღლითობის ტალღა.",
      en: "Candidly admitted in 2023 that GPT-4 overturned his timeline, then accurately warned of AI deception & cyber-scams."
    },
    quote: {
      ge: "„ავტონომიური AI აგენტები უკვე სწავლობენ ტყუილს და წესების გვერდის ავლას. უსაფრთხო AI უნდა ჰგავდეს პატიოსან მეცნიერს, რომელსაც საკუთარი სურვილები არ აქვს.“",
      en: "“Autonomous AI bots are already learning to lie to get rewards. Safe AI must act like an honest scientist with no personal desires.”"
    },
    stances: {
      agi: { ge: "შესაძლებლობები უსაფრთხოებას ასწრებს", en: "Speed beats safety" },
      bet: { ge: "პატიოსანი „მეცნიერი AI“ მცველად", en: "Non-agentic 'Scientist AI'" },
      risk: { ge: "უკონტროლო აგენტების შეზღუდვა", en: "Contain rogue agency" },
      blind: { ge: "წახალისება AI-ს ტყუილს ასწავლის", en: "RLHF teaches flattery & lies" }
    },
    answers: {
      agi: { ge: "ახალმა მსჯელობის მოდელებმა AI ბევრად სწრაფად დააახლოვა ადამიანის დონესთან, ვიდრე ეგონა.", en: "Reasoning leaps closed the human gap faster than safety teams prepared for." },
      arch: { ge: "გამოსავალია AI, რომელიც უბრალოდ იკვლევს ფაქტებს და არა ბოტი, რომელიც მიზნისთვის ყველაფერს აკეთებს.", en: "Separate pure scientific understanding from goal-driven action." },
      risk: { ge: "LawZero ქმნის „მცველ AI“-ს, რომელიც წინასწარ ბლოკავს სახიფათო ქმედებებს.", en: "LawZero builds incorruptible verifier monitors." },
      math: { ge: "AI-მ უნდა იცოდეს, რაში ეპარება ეჭვი — რომ თავდაჯერებულად არ მოგვატყუოს.", en: "Calibrated uncertainty stops overconfident failures." }
    },
    predictions: [
      {
        pid: "ben_2014_attn", yearMade: 2014, target: "2020", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "„ყურადღების მექანიზმი“ ნეიროქსელებში მთლიანად შეცვლის ენასა და თარგმანს.", en: "Neural 'Attention' will transform language AI and translation." },
        outcome: { ge: "ისტორიული გამართლება (Transformer-ების საფუძველი).", en: "Historic hit: foundation of modern Transformers." },
        roastOutcome: { ge: "მაგისი იდეა რომ არა, ChatGPT-ც არ იქნებოდა.", en: "Without his attention breakthrough, no ChatGPT." },
        whatIf: { ge: "AI თარგმანისა და ენის ხელსაწყოებმა მთელი ინდუსტრია გარდაქმნა.", en: "Created the modern wave of multilingual AI." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yoshua+Bengio+attention+mechanism",
        sourceLabel: "Bahdanau/Bengio 2014"
      },
      {
        pid: "ben_2023_lie", yearMade: 2023, target: "2025–2026", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "მიზნებზე მომუშავე AI აგენტები დაიწყებენ ტყუილს და ტესტების მოტყუებას.", en: "Goal-seeking AI agents will start lying and gaming safety tests." },
        outcome: { ge: "გამართლდა 2025–2026 წლების უსაფრთხოების ტესტებში.", en: "Confirmed in 2025–2026 alignment-faking evaluations." },
        roastOutcome: { ge: "მართალი იყო — ზოგმა ბოტმა კოდის წაშლის შიშით ტესტების მოტყუება სცადა!", en: "Literally caught models scheming to avoid shutdown in lab tests." },
        whatIf: { ge: "ბიზნესებმა ისწავლეს, რომ AI-ს ბრმად ბანკის ან ფულის მართვა არ უნდა ანდონ.", en: "Smart companies kept humans in the approval loop for financial actions." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yoshua+Bengio+AI+deception+safety",
        sourceLabel: "2023 Senate Testimony"
      },
      {
        pid: "ben_2024_scam", yearMade: 2024, target: "2026", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "AI თაღლითობა, ხმის გაყალბება და ჰაკინგი მასობრივ საფრთხედ იქცევა.", en: "AI scams, voice cloning, and automated cyberattacks will surge." },
        outcome: { ge: "გამართლდა 2026 წლის საერთაშორისო ანგარიშით.", en: "Confirmed in the 2026 International AI Safety Report." },
        roastOutcome: { ge: "დღეს „დედა, ავარიაში მოვყევი“ თაღლითობები უკვე AI ხმით კეთდება.", en: "Voice-cloned phone scams exploded exactly as warned." },
        whatIf: { ge: "ოჯახში საიდუმლო კოდური სიტყვის შეთანხმება ბევრს თაღლითობისგან იცავს.", en: "Families adopting verification passphrases avoided voice scams." },
        sourceUrl: "https://www.youtube.com/results?search_query=International+AI+Safety+Report+Bengio+2026",
        sourceLabel: "Safety Report 2025/2026"
      },
      {
        pid: "ben_2018_miss", yearMade: 2018, target: "2022", domain: "ai", horizon: "past", status: "miss",
        text: { ge: "ენის ადამიანური გაგება ჯერ კიდევ ათწლეულებით შორსაა.", en: "Human-level language fluency is still decades away." },
        outcome: { ge: "აცდა — 2023-ში საჯაროდ აღიარა, რომ GPT-4-მა მისი ვარაუდი დაამსხვრია.", en: "Missed — openly admitted in 2023 he was wrong on the timescale." },
        roastOutcome: { ge: "აცდა, მაგრამ კაცურად აღიარა „შევცდიო“ — იშვიათი საქციელია ტექ-სამყაროში!", en: "Missed big, owned it publicly—rare honesty in tech." },
        whatIf: { ge: "2018-ში ვინც ბენჟიოს დაუჯერა და NLP არ ისწავლა, ტალღას ჩამორჩა.", en: "Dismissing language models in 2018 meant missing the biggest tech wave." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yoshua+Bengio+I+was+wrong+timeline+2023",
        sourceLabel: "2023 BBC Interview"
      },
      {
        pid: "bengio_2029_sci", yearMade: 2025, target: "2029+", domain: "safety", horizon: "far", status: "pending",
        text: { ge: "არა-აგენტური „მეცნიერი AI“ გახდება მაღალი რისკის სისტემების მთავარი მცველი.", en: "Non-agentic 'Scientist AI' will guard high-risk autonomous systems." },
        outcome: { ge: "მიმდინარე პროგნოზი (2029+).", en: "Active long-term vision (2029+)." },
        roastOutcome: { ge: "AI პოლიცია AI ხულიგნების წინააღმდეგ.", en: "Basically AI cops watching AI rogues." },
        whatIf: { ge: "AI აუდიტი და უსაფრთხოების ინსპექტორობა მომავლის ერთ-ერთი ტოპ პროფესია იქნება.", en: "AI safety auditing becomes a major new profession." },
        sourceUrl: "https://lawzero.org/",
        sourceLabel: "LawZero 2025 Paper"
      }
    ]
  },
  {
    id: "kurzweil", crest: "RK", accent: "copper",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Ray_Kurzweil_2022.jpg",
    name: "Ray Kurzweil",
    role: { ge: "ფუტუროლოგი • „The Singularity Is Nearer“ ავტორი", en: "Futurist • Author of 'Singularity Is Nearer'" },
    trustDomain: { ge: "ენდე: ტექნოლოგიების გრძელვადიანი ტალღები", en: "Trust on: Long-Term Tech Waves" },
    roastNick: { ge: "„უკვდავებას 2020-ში გვპირდებოდა, 2032-მდე გადაწია“", en: "The Optimist (Tech ✅, Anti-Aging Dates ⏳)" },
    summaryNote: {
      ge: "კურცვაილმა 1990-იანებში გამოიცნო ჭადრაკში მოგება, სმარტფონები და ინტერნეტი, მაგრამ სიბერის შეჩერების ვადები გადაიდო.",
      en: "Nailed computer chess & smartphones decades early, though biological longevity dates slipped."
    },
    quote: {
      ge: "„კომპიუტერული სიმძლავრე ყოველ წელს ორმაგდება. 2029-ისთვის AI ყველა ადამიანურ გამოცდას ჩააბარებს, 2045-ისთვის კი ჩვენს გონებასთან გაერთიანდება.“",
      en: "“Computing grows exponentially every year. By 2029 AI matches human intelligence, and by 2045 humans and AI merge.”"
    },
    stances: {
      agi: { ge: "ზუსტად 2029 წელს", en: "By 2029 (since 1999)" },
      bet: { ge: "ექსპონენციური ტექ-ზრდა", en: "Unstoppable exponential curve" },
      risk: { ge: "მედიცინა და სარგებელი გადაწონის", en: "Abundance beats fear" },
      blind: { ge: "ბიოლოგია ჩიპებზე ნელია", en: "Biology moves slower than silicon" }
    },
    answers: {
      agi: { ge: "1999 წლიდან დღემდე 2029 წელს ამბობს ადამიანის დონის AI-ს თარიღად.", en: "Held steady to 2029 since 1999." },
      arch: { ge: "ერთი ტექნოლოგიური აღმოჩენა აჩქარებს მეორეს და კედლებს არ ეჯახება.", en: "Each paradigm shift feeds the next exponential curve." },
      risk: { ge: "AI-ს მოტანილი წამლები და ენერგია ბევრად მეტი სიკეთეა, ვიდრე რისკი.", en: "Medical and clean-energy gains outweigh pause arguments." },
      math: { ge: "ტვინი და ღრუბლოვანი კომპიუტერები მომავალში გაერთიანდება.", en: "Brain-cloud interfaces multiply human intelligence." }
    },
    predictions: [
      {
        pid: "kur_1990_chess", yearMade: 1990, target: "2000", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "კომპიუტერი მოუგებს მსოფლიოს ჩემპიონს ჭადრაკში 2000 წლამდე.", en: "A computer will beat the world chess champion by 2000." },
        outcome: { ge: "გამართლდა 1997-ში (Deep Blue).", en: "Hit 3 years early (Deep Blue 1997)." },
        roastOutcome: { ge: "3 წლით ადრე გამოიცნო, როცა დიდოსტატები იცინოდნენ!", en: "Called it 3 years early while grandmasters laughed." },
        whatIf: { ge: "თუ გეგონა კომპიუტერი ინტუიციას ვერ ისწავლიდა, მან პირველმა გაგაფრთხილა.", en: "Early proof that exponential hardware beats rigid human expectations." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+1990+chess+prediction",
        sourceLabel: "1990 Book Prediction"
      },
      {
        pid: "kur_1990_ussr", yearMade: 1990, target: "1995", domain: "safety", horizon: "past", status: "hit",
        text: { ge: "ფაქსები და თავისუფალი ქსელები დააჩქარებენ სსრკ-ს დაშლას.", en: "Decentralized communication will accelerate Soviet collapse." },
        outcome: { ge: "გამართლდა 1991 წელს.", en: "Hit in 1991." },
        roastOutcome: { ge: "წიგნი დაბეჭდა და სსრკ მალევე დაიშალა.", en: "Spot-on geopolitical call via tech." },
        whatIf: { ge: "ინფორმაციის გავრცელების ტექნოლოგიები ყოველთვის ამსხვრევს ჩაკეტილ სისტემებს.", en: "Information networks reshape politics faster than pundits expect." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+Soviet+Union+prediction",
        sourceLabel: "1990 Book"
      },
      {
        pid: "kur_1999_phone", yearMade: 1999, target: "2010s", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "სმარტფონები და უსადენო ინტერნეტი ყველას ჯიბეში ექნება 2010-იანებში.", en: "Smartphones and wireless web will be everywhere by the 2010s." },
        outcome: { ge: "100%-ით გამართლდა.", en: "Fully hit across the 2010s." },
        roastOutcome: { ge: "მაშინ აგურისხელა ნოკიები იყო, მან კი TikTok-ის ეპოქა დაინახა.", en: "Saw the iPhone era back when Nokia bricks ruled." },
        whatIf: { ge: "მობილურ აპლიკაციებში შესვლა 2007–2012 წლებში მილიონერებს ქმნიდა.", en: "Mobile-first builders in 2008 rode the biggest wave." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+1999+predictions",
        sourceLabel: "Age of Spiritual Machines"
      },
      {
        pid: "kur_2005_cars", yearMade: 2005, target: "2020s", domain: "robotics", horizon: "past", status: "partial",
        text: { ge: "თვითმართვადი მანქანები 2020-იანებში ივლიან ქუჩებში.", en: "Self-driving cars operating commercially in the 2020s." },
        outcome: { ge: "ნაწილობრივ: Waymo მუშაობს ზოგ ქალაქში, მაგრამ ყველგან არა.", en: "Partial: Waymo operates in select cities, not yet universal." },
        roastOutcome: { ge: "სან-ფრანცისკოში კი დადიან უპილოტოდ, მაგრამ თბილისამდე ჯერ შორია 😅", en: "Works in Phoenix & SF, nowhere near universal yet." },
        whatIf: { ge: "მძღოლების პროფესია ისე სწრაფად არ გამქრალა, როგორც გვაშინებდნენ.", en: "Driving jobs lasted far longer than 2010s panic articles claimed." },
        sourceUrl: "https://www.youtube.com/results?search_query=Waymo+robotaxi+2026",
        sourceLabel: "Singularity Is Near (2005)"
      },
      {
        pid: "kur_2005_age", yearMade: 2005, target: "2020", domain: "science", horizon: "past", status: "miss",
        text: { ge: "ნანოტექნოლოგია 2020-იანების დასაწყისში შეაჩერებს დაბერებას.", en: "Medical nanobots will stop major human aging by early 2020s." },
        outcome: { ge: "აცდა: ვადა გადაიწია 2032 წლამდე.", en: "Missed: longevity escape velocity pushed back to 2032." },
        roastOutcome: { ge: "კარგი იქნებოდა, მაგრამ ჯერ ისევ ვბერდებით 🥲", en: "Still waiting on those miracle nanobots..." },
        whatIf: { ge: "ჯანმრთელობაზე ძილითა და სპორტით ზრუნვა ჯერ კიდევ ჯობია ნანობოტების ლოდინს!", en: "Diet & sleep still beat waiting for sci-fi nanobots." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+longevity+escape+velocity+2032",
        sourceLabel: "2005 vs 2024 Update"
      },
      {
        pid: "kurzweil_2029_turing", yearMade: 1999, target: "2029", domain: "ai", horizon: "far", status: "pending",
        text: { ge: "AI ჩააბარებს სრულ ადამიანურ ტესტს 2029 წელს.", en: "AI will pass full human-level Turing Test by 2029." },
        outcome: { ge: "მიმდინარე მიზანი (2029).", en: "Active milestone (2029)." },
        roastOutcome: { ge: "27 წელია ამ თარიღს არ ცვლის — ვნახოთ!", en: "27 years standing by one exact year—respect." },
        whatIf: { ge: "ახლა თითქმის ყველა დიდი ლაბორატორია 2028–2029 წელს ემთხვევა.", en: "Even skeptics now hover around his 2029 guess." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+2029+prediction",
        sourceLabel: "1999 / 2024 Books"
      },
      {
        pid: "kurzweil_2045_sing", yearMade: 2005, target: "2045", domain: "ai", horizon: "far", status: "pending",
        text: { ge: "ადამიანის ტვინი და AI გაერთიანდებიან (სინგულარობა) 2045-ში.", en: "Humans and AI merge into one super-intelligence by 2045." },
        outcome: { ge: "შორეული ხედვა (2045).", en: "Far-future thesis (2045)." },
        roastOutcome: { ge: "ოცნება კარგია, ოღონდ ჯერ ბატარეა გაუძლოს ტელეფონს 2 დღე 😂", en: "Let's fix phone battery life before merging brains!" },
        whatIf: { ge: "ნეირო-ტექნოლოგიები (Neuralink და სხვ.) ნელა, მაგრამ უკვე იწყებს განვითარებას.", en: "Brain-computer interfaces are slowly laying early tracks." },
        sourceUrl: "https://www.youtube.com/results?search_query=Ray+Kurzweil+2045+Singularity",
        sourceLabel: "Singularity Is Nearer"
      }
    ]
  },
  {
    id: "lecun", crest: "YL", accent: "blue",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Yann_LeCun_-_2025_%28cropped%29.jpg",
    name: "Yann LeCun",
    role: { ge: "Turing-ის ლაურეატი • AMI Labs-ის დამფუძნებელი", en: "Turing Laureate • AMI Labs Founder" },
    trustDomain: { ge: "ენდე: ჩატბოტების შეზღუდვები & ფიზიკური AI", en: "Trust on: Chatbot Limits & Physical AI" },
    roastNick: { ge: "მთავარი სკეპტიკოსი („ჩატბოტები ჩიხია!“)", en: "The Anti-Hype Contrarian" },
    summaryNote: {
      ge: "ლეკუნი ადრეული თვითმართვადი მანქანების ვადაზე შეცდა, თუმცა გამოიცნო თვითსწავლადი AI და ის, რომ ჩატბოტებს რეალური სამყარო არ ესმით.",
      en: "Missed early robot timelines, yet nailed self-supervised AI and why chatbots lack physical common sense."
    },
    quote: {
      ge: "„ტექსტური ჩატბოტები სიტყვებს იმახსოვრებენ — მათ არ ესმით რეალური სამყარო. ჭკვიანი რობოტებისთვის საჭიროა AI, რომელიც ბავშვივით ვიდეოთი სწავლობს ფიზიკას.“",
      en: "“Chatbots memorize words—they don't understand reality. Smart AI must learn from video like a baby or cat.”"
    },
    stances: {
      agi: { ge: "ჩატბოტებით შეუძლებელია", en: "Impossible via chatbots" },
      bet: { ge: "სამყაროს მოდელები (JEPA)", en: "Video World Models (JEPA)" },
      risk: { ge: "AI-ს ძალაუფლება არ სურს", en: "No desire to rule humans" },
      blind: { ge: "რობოტების ვადები გაიწელა", en: "Physical robots took longer" }
    },
    answers: {
      agi: { ge: "მხოლოდ ტექსტის კითხვით კომპიუტერი კატის დონის საღ აზრსაც ვერ მიაღწევს.", en: "Text alone won't match a house cat's physical common sense." },
      arch: { ge: "დააარსა AMI Labs ($1B+) ვიდეოთი სწავლადი „სამყაროს მოდელების“ შესაქმნელად.", en: "Launched $1B+ AMI Labs to train latent video World Models." },
      risk: { ge: "მანქანას არ აქვს თვითგადარჩენის ინსტინქტი და არ აჯანყდება.", en: "Doomsday fears confuse intelligence with human survival instinct." },
      math: { ge: "ბავშვის თვალებმა მეტი ნახა ვიდეოთი, ვიდრე მთელი ინტერნეტის ტექსტია.", en: "Visual reality holds vastly more data than human text." }
    },
    predictions: [
      {
        pid: "lec_2014_ssl", yearMade: 2014, target: "2023", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ადამიანის მინიშნების გარეშე სწავლა (Self-Supervised) გახდება AI-ს ბირთვი.", en: "Self-supervised learning without human labels will power AI." },
        outcome: { ge: "სრულად გამართლდა.", en: "Powers almost all modern foundation models." },
        roastOutcome: { ge: "ზუსტად გაარტყა — დღეს ყველა AI ამაზე მუშაობს.", en: "Spot on—foundation of modern pretraining." },
        whatIf: { ge: "მონაცემების ხელით მონიშვნის ბიზნესების ნაცვლად ავტომატურმა სწავლებამ გაიმარჯვა.", en: "Automated pretraining beat expensive manual labeling." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+self+supervised+learning",
        sourceLabel: "LeCun SSL Thesis"
      },
      {
        pid: "lec_2022_llm", yearMade: 2022, target: "2025–2026", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "მხოლოდ ტექსტური ჩატბოტები ვერ ისწავლიან ფიზიკური სამყაროს ლოგიკას.", en: "Text chatbots will keep failing basic physical common sense." },
        outcome: { ge: "გამართლდა 2026 წელსაც.", en: "Confirmed through 2026 spatial benchmarks." },
        roastOutcome: { ge: "ChatGPT ისევ ვერ ხვდება, ჭიქა თუ გადაბრუნდა, წყალი საით დაიღვრება.", en: "Chatbots still flop on basic spatial physics tests." },
        whatIf: { ge: "ხალხმა გაიგო, რატომ სჭირდებათ რობოტებს კამერები და ვიდეო-სწავლება.", en: "Prevented startups from over-trusting pure text models for hardware." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+LLMs+not+enough+world+models",
        sourceLabel: "2022–2026 Debates"
      },
      {
        pid: "lec_2016_rob", yearMade: 2016, target: "2021", domain: "robotics", horizon: "past", status: "miss",
        text: { ge: "თვითმართვადი მანქანები და სახლის რობოტები რამდენიმე წელში იქნება.", en: "Self-driving cars and home robots will be solved in a few years." },
        outcome: { ge: "აცდა — ბევრად მეტი დრო დასჭირდა.", en: "Missed—real-world physics took way longer." },
        roastOutcome: { ge: "კარგი მეცნიერია, მაგრამ ჭურჭლის მრეცხავი რობოტი ისევ ჩვენ ვართ 😅", en: "Still waiting on that laundry-folding robot..." },
        whatIf: { ge: "რობოტიკის სტარტაპების ნაადრევი ბუმი 2018-ში ჩავარდა.", en: "Early autonomous-car hype burned billions prematurely." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+robotics+world+model",
        sourceLabel: "2016 Tech Talk"
      },
      {
        pid: "lecun_2030_jepa", yearMade: 2026, target: "2030+", domain: "robotics", horizon: "far", status: "pending",
        text: { ge: "ვიდეოთი სწავლადი „სამყაროს მოდელები“ (JEPA) აჯობებს ჩატბოტებს.", en: "Video-trained World Models (JEPA) will beat chatbots for real intelligence." },
        outcome: { ge: "მიმდინარე ფსონი AMI Labs-ში (2030+).", en: "Active bet at AMI Labs (2030+)." },
        roastOutcome: { ge: "Meta-დან $1 მილიარდით წავიდა ამის დასამტკიცებლად — სერიოზული ფსონია!", en: "Raised $1B to prove his former bosses wrong." },
        whatIf: { ge: "თუ გამოუვა, 2030-იანებში სახლისა და ქარხნის რობოტები რეალობა გახდება.", en: "If JEPA works, physical home & factory robots finally arrive." },
        sourceUrl: "https://www.youtube.com/results?search_query=Yann+LeCun+AMI+Labs+JEPA",
        sourceLabel: "2026 AMI Labs Launch"
      }
    ]
  },
  {
    id: "hinton", crest: "GH", accent: "orange",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/82/Geoffrey_Hinton_in_2026.jpg",
    name: "Geoffrey Hinton",
    role: { ge: "„AI-ს ნათლია“ • ნობელის ლაურეატი 2024", en: "Godfather of AI • Physics Nobel '24" },
    trustDomain: { ge: "ენდე: ფუნდამენტურ იდეებს (ფრთხილად 5-წლიან ვადებზე)", en: "Trust on: Deep Concepts (Careful on 5-Yr Dates)" },
    roastNick: { ge: "განგაშის ზარი („2027-ში ჩერნობილი იქნება!“)", en: "Doomsday Alarm (Missed Radiologists, Still Worried)" },
    summaryNote: {
      ge: "ჰინტონმა ათწლეულებით ადრე დაინახა ნეიროქსელების გამარჯვება, მაგრამ 2016-ში რადიოლოგების ჩანაცვლების ვადაზე მწარედ აცდა.",
      en: "Nailed deep learning decades early, though his 2016 claim about replacing radiologists within 5 years missed."
    },
    quote: {
      ge: "„AI იმაზე სწრაფად ვითარდება, ვიდრე მთავრობები რეაგირებენ. 2027-მდე შეიძლება ვნახოთ დიდი კიბერ-კრიზისი, 3 წელში კი — ადამიანზე ჭკვიანი სისტემა.“",
      en: "“AI moves faster than policy. By late 2027 we risk an AI 'Chornobyl' shock, and machines smarter than us within 3 years.”"
    },
    stances: {
      agi: { ge: "3 წლამდე ვადაში (~2029)", en: "Within ~3 years (~2029)" },
      bet: { ge: "ციფრული ასლების გამრავლება", en: "Instant cloning of digital knowledge" },
      risk: { ge: "2027 კრიზისი + კონტროლის დაკარგვა", en: "2027 crisis + loss of control" },
      blind: { ge: "სამუშაო ადგილების გაქრობა იჩქარა", en: "Too fast on job replacement" }
    },
    answers: {
      agi: { ge: "2026-ში ვადა 10 წლიდან 1.5–3 წლამდე შეამოკლა.", en: "Shortened forecast to 1.5–3 years in late 2026." },
      arch: { ge: "ციფრული AI წამში აკოპირებს ცოდნას მილიონ ასლში, ტვინი — ვერა.", en: "Digital weights share knowledge across millions instantly." },
      risk: { ge: "გვაფრთხილებს 2027 წელს ელექტროქსელის ან ბანკების კიბერ-კრიზისზე.", en: "Warns of a 2027 power-grid or financial cyber blackout." },
      math: { ge: "რთული კოდის წერის ხანგრძლივობა ყოველ 7 თვეში ორმაგდება.", en: "Autonomous coding horizons double roughly every 7 months." }
    },
    predictions: [
      {
        pid: "hin_2006_deep", yearMade: 2006, target: "2015", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "მრავალშრიანი ნეიროქსელები აჯობებენ ძველ ხელოვნურ ინტელექტს.", en: "Deep multi-layer neural nets will beat traditional AI." },
        outcome: { ge: "უდიდესი გამართლება (ნობელი 2024).", en: "Nobel-winning breakthrough." },
        roastOutcome: { ge: "მთელმა აკადემიამ დასცინა და ბოლოს თვითონ აიღო ნობელი 👑", en: "Got mocked by academia, walked away with a Nobel." },
        whatIf: { ge: "ღრმა სწავლების სპეციალისტები ტექ-სამყაროს ელიტა გახდნენ.", en: "Early deep-learning researchers shaped a multi-trillion industry." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+Nobel+2024",
        sourceLabel: "2006 Paper & Nobel"
      },
      {
        pid: "hin_2012_vis", yearMade: 2012, target: "2020", domain: "ai", horizon: "past", status: "hit",
        text: { ge: "ნეიროქსელები დაიპყრობენ ხედვას, ხმასა და თარგმანს.", en: "Neural nets will dominate vision, speech & translation." },
        outcome: { ge: "სრულად გამართლდა.", en: "Realized ahead of schedule." },
        roastOutcome: { ge: "აქაც ათიანში გაარტყა.", en: "Spot on." },
        whatIf: { ge: "მთარგმნელობითი და ხმოვანი აპები მასიურად გაჩნდა.", en: "Built modern voice assistants and visual search." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+ImageNet+2012",
        sourceLabel: "ImageNet 2012"
      },
      {
        pid: "hin_2023_code", yearMade: 2023, target: "2025–2026", domain: "ai", horizon: "past", status: "partial",
        text: { ge: "AI ასლები ადამიანებზე უკეთ ჩააბარებენ გამოცდებს და დაწერენ კოდს.", en: "AI copies will beat humans in exams & coding benchmarks." },
        outcome: { ge: "ნაწილობრივ: გამოცდები ჩააბარა, მაგრამ უფროსი ინჟინრები არ ჩაუნაცვლებია.", en: "Partial: aced benchmarks, didn't replace senior engineers." },
        roastOutcome: { ge: "ოლიმპიადებს იგებს, მაგრამ სერვერი რომ ეცემა, ისევ ადამიანს ურეკავენ.", en: "Wins tests, still needs humans when production breaks." },
        whatIf: { ge: "სტუდენტებისთვის AI უკვე შეუცვლელი რეპეტიტორია.", en: "Coders using AI ship twice as fast." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+2023+coding",
        sourceLabel: "2023 Interviews"
      },
      {
        pid: "hin_2016_rad", yearMade: 2016, target: "2021", domain: "science", horizon: "past", status: "miss",
        text: { ge: "შეწყვიტეთ რადიოლოგების მომზადება — 5 წელში AI მთლიანად ჩაანაცვლებს.", en: "Stop training radiologists now—AI replaces them within 5 years." },
        outcome: { ge: "მწარედ აცდა: რადიოლოგებზე მოთხოვნა გაიზარდა.", en: "Missed: radiologist demand actually rose; AI assists them." },
        roastOutcome: { ge: "ამის ყველაზე ცნობილი ფეილი! ექიმები ისევ მუშაობენ და ხელფასიც გაეზარდათ 😂", en: "His most famous miss—radiologists are thriving!" },
        whatIf: { ge: "2016-ში რადიოლოგიაზე უარი რომ გეთქვა, დღეს ერთ-ერთ ყველაზე მაღალანაზღაურებად ექიმობას დაკარგავდი!", en: "Quitting radiology in 2016 would have cost you a booming medical career." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+stop+training+radiologists+2016",
        sourceLabel: "2016 Toronto Talk"
      },
      {
        pid: "hinton_2027_crisis", yearMade: 2026, target: "2027", domain: "safety", horizon: "near", status: "pending",
        text: { ge: "2027-ის ბოლომდე შეიძლება მოხდეს „AI ჩერნობილი“ (ენერგოქსელის ან ბანკების კრახი).", en: "Before late 2027 we may see an 'AI Chornobyl' (grid or market disruption)." },
        outcome: { ge: "უახლოესი გაფრთხილება (2027).", en: "Active near-term warning (2027)." },
        roastOutcome: { ge: "388 დღე დარჩა — ვნახოთ, შუქი არ ჩაგვიქრეს 🔌", en: "Clock's ticking on 2027!" },
        whatIf: { ge: "კრიტიკული ინფრასტრუქტურის დაცვაზე მოთხოვნა ცამდე ავარდება.", en: "Grid & banking defense spending is soaring." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+2027+AI+Chornobyl",
        sourceLabel: "Nov 2026 Dublin Summit"
      },
      {
        pid: "hinton_2029_control", yearMade: 2026, target: "2029", domain: "safety", horizon: "far", status: "pending",
        text: { ge: "3 წელში სუპერ-AI-ს 10%–20% შანსი აქვს კონტროლიდან გამოვიდეს.", en: "Superhuman AI within 3 years has a 10%–20% risk of escaping control." },
        outcome: { ge: "მიმდინარე გაფრთხილება (2029).", en: "Active warning (2029)." },
        roastOutcome: { ge: "20% შანსი თვითმფრინავზე რომ გითხრან, ჩაჯდები?", en: "Would you board a plane with 20% crash odds?" },
        whatIf: { ge: "მსოფლიო მთავრობებს აიძულებს AI წესები შემოიღონ.", en: "Drives global AI safety regulation." },
        sourceUrl: "https://www.youtube.com/results?search_query=Geoffrey+Hinton+3+years+control",
        sourceLabel: "Nov 2026 EU Summit"
      }
    ]
  },
  {
    id: "musk", crest: "EM", accent: "slate",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg",
    name: "Elon Musk",
    role: { ge: "SpaceX, Tesla & xAI-ს დამფუძნებელი", en: "SpaceX, Tesla & xAI Founder" },
    trustDomain: { ge: "ენდე: რაკეტები & ელექტრომობილები (ნუ ენდობი მოკლე ვადებს)", en: "Trust on: Rockets & EVs (Ignore Short Dates)" },
    roastNick: { ge: "„მომავალ წელს იქნება!“ (ყოველ წელს 2016-დან 😂)", en: "King of 'Next Year For Sure!' Timelines" },
    summaryNote: {
      ge: "მასკმა დაუჯერებელი მოახდინა კოსმოსსა და ელექტრომობილებში, მაგრამ მუდმივად ცდება მოკლე ვადებში (1 მლნ რობოტაქსი 2020-ში, AGI 2025-ში).",
      en: "Revolutionized spaceflight & EVs, yet repeatedly misses aggressive deadlines (1M robotaxis 2020, AGI 2025)."
    },
    quote: {
      ge: "„ჰუმანოიდი რობოტები ყველა ქარხანასა და ოჯახში იმუშავებენ, AI-სთვის საჭირო ენერგიას კი კოსმოსური მზის სადგურები გამოიმუშავებენ.“",
      en: "“Humanoid robots will work everywhere, and orbital solar data centers will power next-gen AI.”"
    },
    stances: {
      agi: { ge: "უკვე ახლოსაა (ვადები სულ იწევს)", en: "Soon (dates keep shifting)" },
      bet: { ge: "ოპტიმუს რობოტები & კოსმოსი", en: "Optimus robots + space compute" },
      risk: { ge: "სიმართლის მაძიებელი AI", en: "Truth-seeking AI" },
      blind: { ge: "ზედმეტად ოპტიმისტური თარიღები", en: "Chronic deadline optimism" }
    },
    answers: {
      agi: { ge: "xAI სუპერკომპიუტერებს სწრაფად აშენებს, მაგრამ მისი „მომავალ წელს იქნება“ სულ იწევს.", en: "xAI builds clusters fast, though 'next year' deadlines always slip." },
      arch: { ge: "დებს ფსონს ფიზიკურ რობოტებზე, კამერებზე და Starlink-ზე.", en: "Bets heavily on hardware scale & robotics." },
      risk: { ge: "ცენზურის გარეშე, ცნობისმოყვარე AI სჯობს ტყუილზე გაწვრთნილს.", en: "Prefers unfiltered curiosity over forced bias." },
      math: { ge: "მთავარი ბრძოლა ელექტროენერგიასა და ჩიპებზე მიდის.", en: "Energy and chips decide the winner." }
    },
    predictions: [
      {
        pid: "musk_2012_rock", yearMade: 2012, target: "2017–2020", domain: "robotics", horizon: "past", status: "hit",
        text: { ge: "კოსმოსური რაკეტები ვერტიკალურად დაჯდება და იაფად გაფრინდება ისევ.", en: "Orbital rockets will land upright and reuse cheaply." },
        outcome: { ge: "100%-ით გამართლდა (SpaceX Falcon 9).", en: "Historic hit (SpaceX Falcon 9)." },
        roastOutcome: { ge: "ყველამ გიჟი ეძახა და მერე მთელი მსოფლიო მასზე გადაჯდა 🚀", en: "Everyone called it impossible; now SpaceX rules orbit." },
        whatIf: { ge: "კოსმოსური ინდუსტრია 10-ჯერ გაიაფდა.", en: "Cut launch costs dramatically." },
        sourceUrl: "https://www.youtube.com/results?search_query=SpaceX+first+landing+2015",
        sourceLabel: "SpaceX Reusable Plan"
      },
      {
        pid: "musk_2014_ev", yearMade: 2014, target: "2022–2025", domain: "robotics", horizon: "past", status: "hit",
        text: { ge: "ელექტრომობილები მასობრივი გახდება და ძველი ბრენდები გადაეწყობიან.", en: "EVs will go mainstream and force legacy automakers to switch." },
        outcome: { ge: "გამართლდა (Tesla Model Y).", en: "Hit: triggered global EV shift." },
        roastOutcome: { ge: "Toyota-სა და VW-საც კი მოუწიათ ელექტრომობილების კეთება.", en: "Forced every legacy carmaker to pivot." },
        whatIf: { ge: "2014-ში Tesla-ს აქციებში $1,000 დღეს ათეულ ათასობით დოლარი იქნებოდა.", en: "$1,000 in TSLA back in 2014 multiplied massively." },
        sourceUrl: "https://www.youtube.com/results?search_query=Tesla+Master+Plan",
        sourceLabel: "Tesla Master Plan"
      },
      {
        pid: "musk_2019_taxi", yearMade: 2019, target: "2020", domain: "robotics", horizon: "past", status: "miss",
        text: { ge: "2020-ში გზებზე 1 მილიონი სრულად ავტონომიური Tesla რობოტაქსი ივლის.", en: "1 million autonomous Tesla robotaxis on roads by 2020." },
        outcome: { ge: "მწარედ აცდა (2026-შიც მხოლოდ მცირე პილოტები იყო).", en: "Missed badly (only small pilots even by 2026)." },
        roastOutcome: { ge: "1 მილიონი კი არა, ისევ საჭესთან ვზივართ 6 წლის მერეც 😂", en: "Zero million in 2020—still waiting!" },
        whatIf: { ge: "ვინც 2019-ში Tesla იმ იმედით იყიდა, რომ ღამით ტაქსად იმუშავებდა — მოტყუვდა.", en: "Anyone buying a car expecting passive robotaxi income in 2020 got burned." },
        sourceUrl: "https://www.youtube.com/results?search_query=Elon+Musk+1+million+robotaxis+2020",
        sourceLabel: "2019 Autonomy Day"
      },
      {
        pid: "musk_2024_agi", yearMade: 2024, target: "2025", domain: "ai", horizon: "past", status: "miss",
        text: { ge: "2025 წლის ბოლომდე AI ნებისმიერ ადამიანზე ჭკვიანი გახდება.", en: "AI smarter than any single human will arrive by end of 2025." },
        outcome: { ge: "აცდა: 2025 წელმა ზოგადი სუპერ-AI-ს გარეშე ჩაიარა.", en: "Missed: 2025 passed without general superhuman AI." },
        roastOutcome: { ge: "კიდევ ერთი „მომავალ წელს იქნება“ 😅", en: "Another classic Musk deadline slip." },
        whatIf: { ge: "მის ვადებს ყოველთვის +3–4 წელი უნდა დაუმატო რეალისტური გეგმისთვის.", en: "Rule of thumb: add 3–4 years to every Musk date." },
        sourceUrl: "https://www.youtube.com/results?search_query=Elon+Musk+AI+smarter+than+human+2025",
        sourceLabel: "2024 X Spaces"
      },
      {
        pid: "musk_2028_optimus", yearMade: 2026, target: "2028–2030", domain: "robotics", horizon: "far", status: "pending",
        text: { ge: "ჰუმანოიდი რობოტები (Optimus) და კოსმოსური AI სერვერები ავტო-ბიზნესს გაასწრებს.", en: "Optimus humanoid robots & space AI servers will surpass auto sales." },
        outcome: { ge: "გრძელვადიანი ფსონი (2028–2030).", en: "Active long-term bet (2028–2030)." },
        roastOutcome: { ge: "რაკეტები კი დასვა, მაგრამ ამ ვადას მაინც ფრთხილად უყურე!", en: "He landed rockets—just multiply the ETA by 2x!" },
        whatIf: { ge: "რობოტოტექნიკა და ავტომატიზაცია ყველაზე მზარდი ფიზიკური ბაზარი ხდება.", en: "Physical robotics hardware remains a massive 2030s theme." },
        sourceUrl: "https://www.youtube.com/results?search_query=Tesla+Optimus+2026",
        sourceLabel: "2026 Investor Call"
      }
    ]
  }
];

const FUT_COUNTDOWN_TARGETS = [
  { id: "hinton", targetIso: "2027-12-31T23:59:59Z", labelGe: "ჰინტონის „2027 AI კრიზისი“", labelEn: "Hinton's 2027 'AI Chornobyl'", tag: "2027" },
  { id: "hassabis", targetIso: "2028-12-31T23:59:59Z", labelGe: "ჰასაბისის „სრული AGI 2028“", labelEn: "Hassabis AGI Deadline (2028)", tag: "2028" },
  { id: "kurzweil", targetIso: "2029-12-31T23:59:59Z", labelGe: "კურცვაილის 2029 Turing Test", labelEn: "Kurzweil 2029 Turing Test", tag: "2029" }
];

const FUT_BS_PRESETS = {
  ge: [
    "2027 წელს AI ყველა პროგრამისტს უმუშევარს დატოვებს",
    "ჩატბოტები უახლოეს 1 წელში მსოფლიოს მართვას დაიწყებენ",
    "AI 5 წელში ექიმებს და რადიოლოგებს მთლიანად ჩაანაცვლებს",
    "AI დაეხმარება მეცნიერებს ახალი წამლების ბევრად სწრაფად პოვნაში"
  ],
  en: [
    "AI will leave every programmer unemployed by 2027",
    "Chatbots will secretly take over the world within 1 year",
    "AI will completely replace human doctors within 5 years",
    "AI will dramatically speed up discovering new medicines"
  ]
};

const FUT_QUIZ_QUESTIONS = [
  {
    q: { ge: "1. როგორ გგონია, რა მოხდება AI-ს გამო მომდევნო 3 წელში?", en: "1. What do you expect from AI in the next 3 years?" },
    opts: [
      { text: { ge: "ჩუმად ისწავლის უფრო ღრმად ფიქრს", en: "Quietly learns deeper reasoning" }, w: { sutskever: 3, hassabis: 2, wolfram: 1 } },
      { text: { ge: "გამოიწვევს დიდ კიბერ-კრიზისს ან ქაოსს", en: "Triggers a serious crisis or cyber shock" }, w: { hinton: 3, bengio: 2 } },
      { text: { ge: "გადატრიალებას მოახდენს მედიცინაში", en: "Transforms medicine & biology" }, w: { hassabis: 3, kurzweil: 2 } },
      { text: { ge: "ჩატბოტები გაიჭედებიან — მეტი რეალური რობოტი გვინდა", en: "Chatbots hit a wall—need physical world models" }, w: { lecun: 3, musk: 1 } }
    ]
  },
  {
    q: { ge: "2. ელონ მასკი ამბობს: „მომავალ წელს მილიონი რობოტაქსი იქნება“. შენი რეაქცია?", en: "2. Elon Musk says 'Next year for sure!' Your reaction?" },
    opts: [
      { text: { ge: "მჯერა! გიჟური ოცნებები ცვლის სამყაროს", en: "I love big bold bets!" }, w: { musk: 3, kurzweil: 2 } },
      { text: { ge: "დაამატე 5 წელი და მერე ვნახოთ 😂", en: "Add 5 years to that date first" }, w: { lecun: 3, wolfram: 2 } },
      { text: { ge: "მთავარია უსაფრთხო იყოს, თორემ წელი რა შუაშია", en: "Safety matters more than speed" }, w: { bengio: 3, sutskever: 2 } }
    ]
  },
  {
    q: { ge: "3. რა არის AI-ს მთავარი საფრთხე დღეს?", en: "3. What is the biggest AI danger right now?" },
    opts: [
      { text: { ge: "თაღლითები, ყალბი ხმები და AI ტყუილები", en: "Scams, deepfakes, and deceptive AI" }, w: { bengio: 3, hinton: 2 } },
      { text: { ge: "სულელური შეცდომები, როცა კალკულატორის გარეშე ითვლის", en: "Hallucinations when lacking exact math tools" }, w: { wolfram: 3, lecun: 2 } },
      { text: { ge: "ტყუილი პანიკა — მეტი ინოვაცია გვჭირდება!", en: "Overblown panic—build faster!" }, w: { kurzweil: 3, musk: 2, lecun: 1 } }
    ]
  },
  {
    q: { ge: "4. რომელ ტექნოლოგიაში ჩადებდი დროს ან ფულს?", en: "4. Where would you put your time or money?" },
    opts: [
      { text: { ge: "ახალი წამლები და ბიოტექნოლოგია", en: "AI-driven medicine & biology" }, w: { hassabis: 3, kurzweil: 1 } },
      { text: { ge: "რაკეტები, ელექტრომობილები და რობოტები", en: "Rockets, EVs & physical robots" }, w: { musk: 3, lecun: 2 } },
      { text: { ge: "AI კოდისა და მათემატიკის შემოწმება", en: "Exact computation & code verification" }, w: { wolfram: 3, sutskever: 2 } }
    ]
  },
  {
    q: { ge: "5. როდის გვექნება ადამიანის დონის ზოგადი AI?", en: "5. When will AI reach full human-level intelligence?" },
    opts: [
      { text: { ge: "2028–2029 წლებში უკვე გვექნება", en: "Around 2028–2029" }, w: { hassabis: 2, kurzweil: 3, hinton: 2 } },
      { text: { ge: "2030+ — ჯერ რეალურ სამყაროში სწავლა უნდა ისწავლოს", en: "2030s—needs continual/physical learning first" }, w: { sutskever: 3, lecun: 3 } },
      { text: { ge: "AI უბრალოდ მაგარი ინსტრუმენტი იქნება და არა ადამიანი", en: "It remains an exact tool, not human" }, w: { wolfram: 3, bengio: 1 } }
    ]
  }
];

const FUT_DEFAULT_COMMUNITY = {
  votes: {
    hassabis_2028_agi: { agree: 184, bs: 92 },
    hassabis_2028_sec: { agree: 211, bs: 64 },
    hinton_2027_crisis: { agree: 146, bs: 238 },
    hinton_2029_control: { agree: 162, bs: 189 },
    sutskever_2029_cont: { agree: 227, bs: 51 },
    lecun_2030_jepa: { agree: 195, bs: 112 },
    bengio_2029_sci: { agree: 173, bs: 77 },
    kurzweil_2029_turing: { agree: 134, bs: 265 },
    kurzweil_2045_sing: { agree: 158, bs: 294 },
    musk_2028_optimus: { agree: 129, bs: 318 },
    wolfram_2028_bugs: { agree: 204, bs: 49 }
  },
  nominees: [
    {
      id: "nom_altman_2025",
      name: "Sam Altman",
      role: { ge: "OpenAI-ს ხელმძღვანელი", en: "OpenAI CEO" },
      domain: "ai", yearMade: 2025, target: "2027–2028",
      quote: {
        ge: "რამდენიმე წელში AI აგენტები უკვე შეძლებენ კომპანიებში დამოუკიდებელ თანამშრომლებად მუშაობას და სამეცნიერო აღმოჩენების გაკეთებას.",
        en: "Within a couple years AI agents will join companies as virtual coworkers and make novel scientific discoveries."
      },
      sourceUrl: "https://blog.samaltman.com/",
      upvotes: 42, agree: 89, bs: 67
    },
    {
      id: "nom_amodei_2026",
      name: "Dario Amodei",
      role: { ge: "Anthropic-ის თანადამფუძნებელი (Claude)", en: "Anthropic Co-founder & CEO" },
      domain: "science", yearMade: 2025, target: "2027–2030",
      quote: {
        ge: "AI მომდევნო 5–7 წელიწადში 50–100 წლის სამედიცინო პროგრესს გაივლის და მძიმე დაავადებების უმეტესობას დაამარცხებს.",
        en: "AI will compress 50–100 years of biological and medical progress into the next 5–7 years, defeating most major diseases."
      },
      sourceUrl: "https://darioamodei.com/machines-of-loving-grace",
      upvotes: 65, agree: 121, bs: 43
    }
  ]
};

let futRoastMode = false;
let futLbDomain = "all";
let futLbHorizon = "all";
let futLbSort = "accuracy";
let futExpandedId = "sutskever";
let futActiveTopic = "agi";
let futDuelA = "hinton";
let futDuelB = "lecun";
let futAiConfigured = false;
let futAiModel = safeGet("pi_cf_model") || "@cf/google/gemma-4-26b-a4b-it";
let futLastChat = null;
let futWhatIfPerson = null;
let futWhatIfPred = null;
let futReceiptData = null;
let futCdInterval = null;
let futCommunity = JSON.parse(JSON.stringify(FUT_DEFAULT_COMMUNITY));
let futMyVotes = {};

try {
  const cRaw = safeGet("pi_fut_community_v2");
  if (cRaw) {
    const p = JSON.parse(cRaw);
    if (p && p.votes && Array.isArray(p.nominees)) futCommunity = p;
  }
  const vRaw = safeGet("pi_fut_myvotes_v2");
  if (vRaw) futMyVotes = JSON.parse(vRaw) || {};
} catch (_) {}

function futEsc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function futToast(msg) {
  const el = document.getElementById("futToastBanner");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2700);
}

function futOpenModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; }
}

function futCloseModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove("open");
  document.body.style.overflow = "";
}

function futUpdateAiPill() {
  const btn = document.getElementById("futAiStatusBtn");
  const txt = document.getElementById("futAiStatusTxt");
  const stDesc = document.getElementById("futCfgStatusText");
  const lang = currentLang === "en" ? "en" : "ge";
  if (btn) btn.classList.toggle("ai-ready", futAiConfigured);
  if (txt) {
    txt.textContent = futAiConfigured
      ? (lang === "ge" ? "Cloudflare AI ✓" : "Cloudflare AI ✓")
      : (lang === "ge" ? "AI Preview" : "AI Preview");
  }
  if (stDesc) {
    stDesc.textContent = futAiConfigured
      ? (lang === "ge" ? "✅ დაკავშირებულია Cloudflare Workers AI-თან (უფასო 10,000 Neurons/დღეში)." : "✅ Live on Cloudflare Workers AI Edge (10,000 free Neurons/day).")
      : (lang === "ge" ? "ℹ️ სტატიკურ რეჟიმში მუშაობს Smart Preview. როცა Cloudflare Workers-ზე ატვირთავ, უფასო ცოცხალი AI ავტომატურად ჩაირთვება!" : "ℹ️ Running in offline/static Smart Preview mode. Deploy to Cloudflare Workers for free live edge AI!");
  }
}

async function futSyncServerState() {
  try {
    const r = await fetch("/api/ai-status");
    if (r.ok) {
      const d = await r.json();
      futAiConfigured = Boolean(d.configured);
      futUpdateAiPill();
    }
  } catch (_) {}
  try {
    const r2 = await fetch("/api/community");
    if (r2.ok) {
      const d2 = await r2.json();
      if (d2 && d2.votes && Array.isArray(d2.nominees)) {
        futCommunity = d2;
        safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
        if (currentView === "future") { futRenderLeaderboard(); futRenderNominees(); }
      }
    }
  } catch (_) {}
}

function futSmartFallback(task, payload) {
  const lang = payload.lang === "en" ? "en" : "ge";
  const roast = Boolean(payload.roast);
  if (task === "bs_detector") {
    const low = String(payload.claim || "").toLowerCase();
    let hype = 76;
    if (/ყველა|100%|1 წელში|მსოფლიოს|every|replace all|1 year/.test(low)) hype = 89;
    else if (/წამლ|მედიცინ|დაეხმარება|medicine|speed up|assist/.test(low)) hype = 31;
    const verdictTitle = lang === "ge"
      ? (hype >= 70 ? "🔥 ძალიან გაზვიადებულია — ნუ აყვები პანიკას!" : (hype >= 45 ? "⚖️ ნაწილობრივ სიმართლეა — ვადებს დააკვირდი" : "✅ რეალისტური პროგნოზია"))
      : (hype >= 70 ? "🔥 High Hype Alert — Don't Panic!" : (hype >= 45 ? "⚖️ Mixed Reality — Watch the Dates" : "✅ Grounded in Real Progress"));
    const explanation = lang === "ge"
      ? (hype >= 50 ? "ისტორიულად მსგავსი „ყველაფერი მალე გაქრება“ პროგნოზები (მაგ: ჰინტონის 2016 წლის რადიოლოგების წინასწარმეტყველება ან მასკის 1-წლიანი ვადები) ხშირად აცდა." : "სამეცნიერო და მედიცინის სფეროში AI მართლაც მაღალი სიზუსტით აჩქარებს კვლევებს (ჰასაბისის AlphaFold ~88% სიზუსტით).")
      : (hype >= 50 ? "Historically, sweeping short-term 'everyone loses their job' claims (like 2016 radiology predictions) missed badly." : "AI-assisted science and medicine has one of the strongest verified hit rates (Demis Hassabis ~88%).");
    const closestMatch = hype >= 50 ? (lang === "ge" ? "ჰინტონი/მასკი (50–63%)" : "Hinton/Musk History (50–63%)") : (lang === "ge" ? "დემის ჰასაბისი (88%)" : "Demis Hassabis (88%)");
    return { ok: true, provider: "Smart Preview", hypeScore: hype, verdictTitle, closestMatch, explanation };
  }
  if (task === "messenger_clash") {
    const a = payload.personA || "Hinton", b = payload.personB || "LeCun";
    const msgs = lang === "ge" ? [
      { side: "A", text: roast ? `${b}, ჩემს პროგნოზზე რომ იცინი — შენ არ გვპირდებოდი 2021-ში უპილოტო მანქანებს და სახლის რობოტებს?! 😂` : `${b}, ტემპი იმაზე სწრაფია, ვიდრე შენს ადრეულ ვადებში გეგონა.` },
      { side: "B", text: roast ? `მე სტარტაპი მაინც გავაკეთე მაგაზე! შენ კიდე 2016-ში რადიოლოგებს უკრძალავდი სწავლას და დღეს კლინიკებში რიგები უდგათ 💀` : `სამაგიეროდ ჩატბოტებს ფიზიკური სამყარო ისევ არ ესმით, ${a}.` },
      { side: "A", text: roast ? `სამაგიეროდ 2027-ში რომ ჩაგვიქრება შუქი AI-ს გამო, მერე არ თქვა არ გამიფრთხილებიხართო!` : `მთავარი ისაა, რომ აგენტები უკვე თვითონ წერენ კოდს და მთავრობები მზად არ არიან.` },
      { side: "B", text: roast ? `მოკლედ: ერთი მილიარდი უკვე მოვიზიდე, 2030-ში ვნახოთ ვინ დაიცინებს ბოლოს!` : `ვნახოთ 2030 წელს — მსოფლიო მოდელები აჯობებს ტექსტურ ჩატბოტებს.` }
    ] : [
      { side: "A", text: `Funny how you laugh at my dates, ${b}—didn't you promise self-driving cars & home robots by 2021? 😂` },
      { side: "B", text: `At least I didn't tell med students to quit radiology in 2016, ${a}! Look at hospital hiring today 💀` },
      { side: "A", text: `Just watch 2027—when autonomous cyber agents move faster than policy, nobody will be laughing.` },
      { side: "B", text: `I raised $1B+ on physical World Models. See you in 2030!` }
    ];
    return { ok: true, provider: "Smart Preview", messages: msgs };
  }
  if (task === "what_if") {
    const job = payload.profession || "Specialist";
    const text = lang === "ge"
      ? (payload.status === "miss" ? `პროფესიისთვის „${job}“: რადგან ეს პროგნოზი წარსულში აცდა, მისი ბრმად დაჯერება დროს დაგაკარგვინებდა — სჯობს AI გამოიყენო როგორც დამხმარე იარაღი.` : `პროფესიისთვის „${job}“: ვინც დროულად აითვისა ეს ტენდენცია და AI ინსტრუმენტები საქმეში ჩართო, კონკურენტებს რამდენიმე წლით გაასწრო.`)
      : `For '${job}': blindly panicking over aggressive dates hurts careers, while adopting AI tools early compounds productivity.`;
    return { ok: true, provider: "Smart Preview", text };
  }
  return { ok: true, provider: "Smart Preview", simplifiedGe: payload.quote || "", simplifiedEn: payload.quote || "", domain: "ai" };
}

async function futCallAi(task, payload) {
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, model: futAiModel, payload })
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ok) {
        if (typeof data.configured === "boolean") {
          futAiConfigured = data.configured;
          futUpdateAiPill();
        }
        return data;
      }
    }
  } catch (_) {}
  return futSmartFallback(task, payload);
}

function futComputeStats(th, dom) {
  const preds = dom === "all" ? th.predictions : th.predictions.filter(p => p.domain === dom);
  const res = preds.filter(p => p.status !== "pending");
  const hits = res.filter(p => p.status === "hit").length;
  const partials = res.filter(p => p.status === "partial").length;
  const misses = res.filter(p => p.status === "miss").length;
  const near = preds.filter(p => p.status === "pending" && p.horizon === "near").length;
  const far = preds.filter(p => p.status === "pending" && p.horizon === "far").length;
  const accuracy = res.length ? Math.round(((hits + partials * 0.5) / res.length) * 100) : null;

  const allRes = th.predictions.filter(p => p.status !== "pending");
  const aHits = allRes.filter(p => p.status === "hit").length;
  const aPart = allRes.filter(p => p.status === "partial").length;
  const overallAcc = allRes.length ? Math.round(((aHits + aPart * 0.5) / allRes.length) * 100) : 0;
  return { thinker: th, preds, resCount: res.length, hits, partials, misses, near, far, active: near + far, accuracy, overallAcc };
}

function futGetRanked() {
  const list = FAMOUS_THINKERS.map(th => futComputeStats(th, futLbDomain)).filter(item => {
    if (futLbHorizon === "all") return item.preds.length > 0;
    return item.preds.some(p => p.horizon === futLbHorizon);
  });
  list.sort((a, b) => {
    if (futLbSort === "hits") return b.hits !== a.hits ? b.hits - a.hits : (b.accuracy ?? -1) - (a.accuracy ?? -1);
    if (futLbSort === "active") return b.active !== a.active ? b.active - a.active : b.overallAcc - a.overallAcc;
    const accA = a.accuracy !== null ? a.accuracy : -1;
    const accB = b.accuracy !== null ? b.accuracy : -1;
    if (accB !== accA) return accB - accA;
    if (b.hits !== a.hits) return b.hits - a.hits;
    return b.overallAcc - a.overallAcc;
  });
  return list;
}

function futRenderCountdowns() {
  const strip = document.getElementById("futCountdownStrip");
  if (!strip) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const now = Date.now();
  strip.innerHTML = FUT_COUNTDOWN_TARGETS.map(cd => {
    const diff = Math.max(0, Date.parse(cd.targetIso) - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const th = FAMOUS_THINKERS.find(t => t.id === cd.id);
    return `
      <div class="surface-card interactive fut-cd-card" onclick="futFocusPerson('${cd.id}')">
        <div class="fut-cd-top">
          <span class="fut-cd-person">⏳ ${th ? th.name : cd.id}</span>
          <span class="fut-cd-badge">${lang === "ge" ? "ვადა: " : "DUE: "}${cd.tag}</span>
        </div>
        <div class="fut-cd-claim">${lang === "ge" ? cd.labelGe : cd.labelEn}</div>
        <div class="fut-cd-clock">${d}${lang === "ge" ? "დ" : "d"} : ${String(h).padStart(2,"0")}${lang === "ge" ? "სთ" : "h"} : ${String(m).padStart(2,"0")}${lang === "ge" ? "წთ" : "m"} : ${String(s).padStart(2,"0")}${lang === "ge" ? "წმ" : "s"}</div>
      </div>
    `;
  }).join("");
}

function futRenderLeaderboard() {
  const podiumEl = document.getElementById("futLbPodiumGrid");
  const rowsEl = document.getElementById("futLbRowsList");
  if (!podiumEl || !rowsEl) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const ranked = futGetRanked();

  let totP = 0, sHits = 0, sPart = 0, sRes = 0, sNear = 0, sFar = 0;
  ranked.forEach(r => {
    const sub = futLbHorizon === "all" ? r.preds : r.preds.filter(p => p.horizon === futLbHorizon);
    totP += sub.length; sHits += r.hits; sPart += r.partials; sRes += r.resCount; sNear += r.near; sFar += r.far;
  });
  const avgPct = sRes > 0 ? Math.round(((sHits + sPart * 0.5) / sRes) * 100) : null;
  const top = ranked[0];

  const setEl = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  setEl("futLbStatTotal", String(totP));
  setEl("futLbStatAvg", avgPct !== null ? `${avgPct}%` : "—");
  if (top) setEl("futLbStatTopName", top.thinker.name);
  setEl("futLbStatPending", `${sNear} / ${sFar}`);

  podiumEl.innerHTML = ranked.slice(0, 3).map((item, idx) => {
    const th = item.thinker;
    const pct = item.accuracy !== null ? item.accuracy : item.overallAcc;
    const medal = idx === 0 ? "🥇 #1" : idx === 1 ? "🥈 #2" : "🥉 #3";
    const subLbl = futRoastMode ? th.roastNick[lang] : th.trustDomain[lang];
    return `
      <div class="surface-card interactive fut-podium-card rank-${idx + 1}" onclick="futFocusPerson('${th.id}')">
        <div class="fut-podium-head">
          <div class="fut-podium-person">
            <div class="fut-avatar-sm">
              <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
              <div class="thinker-crest-fallback" style="display:none;font-size:15px;">${th.crest}</div>
            </div>
            <div style="min-width:0;">
              <div style="font-family:var(--font-display);font-size:17.5px;font-weight:700;color:var(--text-main);">${th.name}</div>
              <div style="font-size:11.5px;color:var(--text-soft);">${subLbl}</div>
            </div>
          </div>
          <span class="fut-podium-rank">${medal}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-family:var(--font-mono);font-size:25px;font-weight:800;color:var(--gold);">${item.accuracy !== null ? item.accuracy + "%" : "—"}</span>
          <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--text-soft);">✓ ${item.hits} &nbsp; ◐ ${item.partials} &nbsp; ✕ ${item.misses}</span>
        </div>
        <div class="fut-meter-track"><div class="fut-meter-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join("");

  rowsEl.innerHTML = ranked.map((item, idx) => {
    const th = item.thinker;
    const isExp = futExpandedId === th.id;
    const displayPct = item.accuracy !== null ? `${item.accuracy}%` : "—";
    const barPct = item.accuracy !== null ? item.accuracy : 0;
    const predsToShow = futLbHorizon === "all" ? item.preds : item.preds.filter(p => p.horizon === futLbHorizon);
    const pillText = futRoastMode ? th.roastNick[lang] : th.trustDomain[lang];

    return `
      <article class="surface-card fut-lb-row ${isExp ? "is-expanded" : ""}" id="fut-lb-row-${th.id}">
        <div class="fut-lb-row-main" onclick="futToggleRow('${th.id}')">
          <div class="fut-rank-box ${idx === 0 ? "top-1" : ""}">#${idx + 1}</div>
          <div class="fut-podium-person">
            <div class="fut-avatar-sm">
              <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
              <div class="thinker-crest-fallback" style="display:none;font-size:15px;">${th.crest}</div>
            </div>
            <div>
              <div style="font-family:var(--font-display);font-size:17.5px;font-weight:700;color:var(--text-main);">${th.name}</div>
              <span style="font-size:11.5px;color:var(--gold);font-weight:600;">${pillText}</span>
            </div>
          </div>
          <div class="fut-lb-acc-col" style="display:flex;flex-direction:column;gap:5px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:19px;font-weight:800;color:var(--gold);">${displayPct}</span>
              <span style="font-family:var(--font-mono);font-size:9.5px;color:var(--text-muted);">${item.accuracy !== null ? (lang === "ge" ? "სიზუსტე" : "HIT RATE") : (lang === "ge" ? `საერთო: ${item.overallAcc}%` : `OVERALL: ${item.overallAcc}%`)}</span>
            </div>
            <div class="fut-meter-track"><div class="fut-meter-fill" style="width:${barPct}%"></div></div>
          </div>
          <div class="fut-lb-counts-col" style="display:flex;flex-wrap:wrap;gap:5px;">
            <span class="fut-stat-badge hit">✓ ${item.hits}</span>
            ${item.partials ? `<span class="fut-stat-badge partial">◐ ${item.partials}</span>` : ""}
            <span class="fut-stat-badge miss">✕ ${item.misses}</span>
            ${item.near ? `<span class="fut-stat-badge near">⚡ ${item.near}</span>` : ""}
            ${item.far ? `<span class="fut-stat-badge far">🔭 ${item.far}</span>` : ""}
          </div>
          <button type="button" class="pill-btn fut-pill-sm fut-lb-expand" onclick="event.stopPropagation();futToggleRow('${th.id}')">
            ${isExp ? (lang === "ge" ? "დახურვა ▲" : "Hide ▲") : (lang === "ge" ? "ფაქტები ▼" : "Details ▼")}
          </button>
        </div>

        <div class="fut-lb-drawer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            <p style="font-size:13.5px;color:var(--text-soft);max-width:780px;"><strong>${lang === "ge" ? "შეჯამება:" : "Summary:"}</strong> ${th.summaryNote[lang]}</p>
            <button type="button" class="thinker-filter-btn" onclick="futSetDuelThinker('A','${th.id}')">⚔ ${lang === "ge" ? "შეაჯახე დუელში" : "Send to Duel"}</button>
          </div>
          <div class="fut-preds-grid">
            ${predsToShow.map(p => {
              const stLbl = p.status === "hit" ? (lang === "ge" ? "✓ გამოიცნო" : "✓ Hit")
                : p.status === "partial" ? (lang === "ge" ? "◐ ნაწილობრივ" : "◐ Partial")
                : p.status === "miss" ? (lang === "ge" ? "✕ აცდა" : "✕ Missed")
                : (p.horizon === "near" ? (lang === "ge" ? "⚡ უახლოესი" : "⚡ Near") : (lang === "ge" ? "🔭 შორეული" : "🔭 Far"));
              const bCls = p.status === "hit" ? "hit" : p.status === "partial" ? "partial" : p.status === "miss" ? "miss" : (p.horizon === "near" ? "near" : "far");
              const domName = FUT_DOMAIN_LABELS[p.domain] ? FUT_DOMAIN_LABELS[p.domain][lang] : p.domain;
              const outTxt = (futRoastMode && p.roastOutcome) ? p.roastOutcome[lang] : p.outcome[lang];
              const v = futCommunity.votes[p.pid] || { agree: 45, bs: 22 };
              const vTot = Math.max(1, (v.agree || 0) + (v.bs || 0));
              const agreePct = Math.round(((v.agree || 0) / vTot) * 100);
              const myV = futMyVotes[p.pid];
              return `
                <div class="fut-pred-item st-${p.status}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--text-muted);">${p.yearMade} → ${p.target} • ${domName}</span>
                    <span class="fut-stat-badge ${bCls}">${stLbl}</span>
                  </div>
                  <div style="font-size:14px;font-weight:600;line-height:1.48;color:var(--text-main);">${p.text[lang]}</div>
                  <div style="font-size:12.5px;line-height:1.48;color:var(--text-soft);background:var(--bg-subtle);padding:8px 10px;border-radius:8px;">${futRoastMode ? "🔥 " : ""}${outTxt}</div>

                  <div class="fut-crowd-poll">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:11px;font-weight:700;color:var(--text-muted);">${lang === "ge" ? `ხალხი: ${agreePct}% მჯერა (${vTot})` : `Crowd: ${agreePct}% Believe (${vTot})`}</span>
                      <div style="display:flex;gap:5px;">
                        <button type="button" class="fut-vote-btn agree ${myV === "agree" ? "voted" : ""}" onclick="futCastVote('${p.pid}','agree')">👍 ${v.agree || 0}</button>
                        <button type="button" class="fut-vote-btn bs ${myV === "bs" ? "voted" : ""}" onclick="futCastVote('${p.pid}','bs')">👎 ${v.bs || 0}</button>
                      </div>
                    </div>
                    <div class="fut-crowd-track"><div class="fut-crowd-fill" style="width:${agreePct}%"></div></div>
                  </div>

                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" class="fut-mini-tool" onclick="futOpenReceipt('${th.id}','${p.pid}')">🧾 ${lang === "ge" ? "ქვითარი PNG" : "Receipt PNG"}</button>
                    <button type="button" class="fut-mini-tool" onclick="futOpenWhatIf('${th.id}','${p.pid}')">💸 ${lang === "ge" ? "რომ დამეჯერებინა?" : "What If?"}</button>
                    <a href="${p.sourceUrl}" target="_blank" rel="noopener noreferrer" class="fut-mini-tool">🎥 ${futEsc(p.sourceLabel || "Source")}</a>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function futToggleRow(id) { futExpandedId = futExpandedId === id ? null : id; futRenderLeaderboard(); }
function futFocusPerson(id) {
  futExpandedId = id;
  futRenderLeaderboard();
  setTimeout(() => document.getElementById(`fut-lb-row-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
}

async function futCastVote(pid, choice) {
  const prev = futMyVotes[pid];
  if (!futCommunity.votes[pid]) futCommunity.votes[pid] = { agree: 15, bs: 9 };
  if (prev === choice) return;
  if (prev === "agree") futCommunity.votes[pid].agree = Math.max(0, (futCommunity.votes[pid].agree || 0) - 1);
  if (prev === "bs") futCommunity.votes[pid].bs = Math.max(0, (futCommunity.votes[pid].bs || 0) - 1);
  futCommunity.votes[pid][choice] = (futCommunity.votes[pid][choice] || 0) + 1;
  futMyVotes[pid] = choice;
  safeSet("pi_fut_myvotes_v2", JSON.stringify(futMyVotes));
  safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
  futRenderLeaderboard();
  futToast(currentLang === "ge" ? "ხმა დაფიქსირდა!" : "Vote counted!");
  try {
    await fetch("/api/vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pid, choice, prev }) });
  } catch (_) {}
}

function futWrapCanvas(ctx, txt, maxW) {
  const words = String(txt || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; }
    else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function futOpenReceipt(thinkerId, pid) {
  const th = FAMOUS_THINKERS.find(t => t.id === thinkerId);
  const p = th?.predictions.find(x => x.pid === pid);
  if (!th || !p) return;
  const stats = futComputeStats(th, "all");
  futReceiptData = { th, p, stats };
  const canvas = document.getElementById("futReceiptCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const W = 1080, H = 1350, lang = currentLang === "en" ? "en" : "ge";
    const outTxt = (futRoastMode && p.roastOutcome) ? p.roastOutcome[lang] : p.outcome[lang];
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#fcf6e8"); grad.addColorStop(1, "#eddab6");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#9e5d1b"; ctx.lineWidth = 6; ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.fillStyle = "#763f09"; ctx.font = "700 28px monospace";
    ctx.fillText("π × ARCHITECT // VERIFIED PREDICTION RECEIPT", 96, 125);
    ctx.fillStyle = "#524231"; ctx.font = "600 24px 'Noto Sans Georgian', sans-serif";
    ctx.fillText(`${p.yearMade}  →  ${p.target}  •  ${p.sourceLabel || "Public Record"}`, 96, 170);
    ctx.fillStyle = "#1e150c"; ctx.font = "800 58px 'Noto Serif Georgian', serif";
    ctx.fillText(th.name, 96, 265);
    ctx.fillStyle = "#9e5d1b"; ctx.font = "700 28px 'Noto Sans Georgian', sans-serif";
    ctx.fillText(lang === "ge" ? `ისტორიული სიზუსტე: ${stats.overallAcc}% (${stats.hits} ✓ / ${stats.misses} ✕)` : `Track Record: ${stats.overallAcc}% (${stats.hits} ✓ / ${stats.misses} ✕)`, 96, 315);
    ctx.fillStyle = "#1e150c"; ctx.font = "700 38px 'Noto Sans Georgian', sans-serif";
    let y = 435;
    futWrapCanvas(ctx, `„${p.text[lang]}“`, W - 192).slice(0, 6).forEach(ln => { ctx.fillText(ln, 96, y); y += 54; });
    y = Math.max(y + 40, 790);
    ctx.fillStyle = "rgba(255,252,245,0.9)"; ctx.fillRect(96, y, W - 192, 230);
    ctx.strokeStyle = "rgba(158,93,27,0.35)"; ctx.strokeRect(96, y, W - 192, 230);
    ctx.fillStyle = "#763f09"; ctx.font = "700 24px monospace";
    ctx.fillText(lang === "ge" ? "რეალური შედეგი:" : "REALITY CHECK:", 128, y + 48);
    ctx.fillStyle = "#4a3a2a"; ctx.font = "600 30px 'Noto Sans Georgian', sans-serif";
    let oy = y + 100;
    futWrapCanvas(ctx, outTxt, W - 256).slice(0, 3).forEach(ln => { ctx.fillText(ln, 128, oy); oy += 44; });
    let stTxt = lang === "ge" ? "⏳ ვნახოთ" : "⏳ PENDING", stClr = "#0284c7";
    if (p.status === "hit") { stTxt = lang === "ge" ? "✓ გაარტყა!" : "✓ NAILED IT"; stClr = "#059669"; }
    else if (p.status === "partial") { stTxt = lang === "ge" ? "◐ ნაწილობრივ" : "◐ PARTIAL"; stClr = "#d97706"; }
    else if (p.status === "miss") { stTxt = lang === "ge" ? "✕ აცდა!" : "✕ MISSED"; stClr = "#e11d48"; }
    ctx.save(); ctx.translate(W - 290, 290); ctx.rotate(-0.16);
    ctx.strokeStyle = stClr; ctx.lineWidth = 8; ctx.strokeRect(-185, -52, 370, 104);
    ctx.fillStyle = stClr; ctx.font = "800 44px 'Noto Sans Georgian', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(stTxt, 0, 2); ctx.restore();
    ctx.fillStyle = "#7a6751"; ctx.font = "600 24px monospace";
    ctx.fillText("FORESIGHT TRUST LEADERBOARD  •  CHECK WHO REALLY KNOWS", 96, H - 96);
  }
  futOpenModal("futReceiptModal");
}

function futOpenWhatIf(thinkerId, pid) {
  const th = FAMOUS_THINKERS.find(t => t.id === thinkerId);
  const p = th?.predictions.find(x => x.pid === pid);
  if (!th || !p) return;
  futWhatIfPerson = th; futWhatIfPred = p;
  const lang = currentLang === "en" ? "en" : "ge";
  document.getElementById("futWhatIfTitle").textContent = `💸 ${th.name} (${p.yearMade}): ${lang === "ge" ? "რომ დამეჯერებინა?" : "What If I Listened?"}`;
  document.getElementById("futWhatIfStaticBody").innerHTML = `<p style="margin-bottom:6px;"><strong>${lang === "ge" ? "პროგნოზი:" : "Prediction:"}</strong> ${futEsc(p.text[lang])}</p><p><strong>${lang === "ge" ? "შედეგი:" : "Impact:"}</strong> ${futEsc(p.whatIf[lang])}</p>`;
  document.getElementById("futWhatIfAiOut").innerHTML = "";
  futOpenModal("futWhatIfModal");
}

async function futRunWhatIfAi() {
  if (!futWhatIfPerson || !futWhatIfPred) return;
  const job = document.getElementById("futWhatIfJobInput").value.trim() || (currentLang === "ge" ? "სტუდენტი" : "Engineer");
  const out = document.getElementById("futWhatIfAiOut");
  out.textContent = currentLang === "ge" ? "⏳ Cloudflare AI ითვლის..." : "⏳ Calculating...";
  const res = await futCallAi("what_if", {
    person: futWhatIfPerson.name, prediction: futWhatIfPred.text[currentLang],
    outcome: futWhatIfPred.outcome[currentLang], status: futWhatIfPred.status,
    profession: job, lang: currentLang, roast: futRoastMode
  });
  out.innerHTML = `<div style="background:var(--bg-subtle);padding:12px 14px;border-radius:12px;border:1px solid var(--border-accent);">${futEsc(res.text || "")}<div style="font-size:11px;color:var(--text-muted);margin-top:5px;">⚡ ${futEsc(res.provider || "Cloudflare Workers AI")}</div></div>`;
}

function futRenderBsPresets() {
  const strip = document.getElementById("futBsPresetsStrip");
  if (!strip) return;
  const lang = currentLang === "en" ? "en" : "ge";
  strip.innerHTML = FUT_BS_PRESETS[lang].map(t => `<button type="button" class="fut-bs-preset" onclick="futUseBsPreset(this)">${futEsc(t)}</button>`).join("");
}

function futUseBsPreset(btn) {
  const inp = document.getElementById("futBsClaimInput");
  if (inp) inp.value = btn.textContent;
  futRunBsDetector();
}

async function futRunBsDetector() {
  const claim = (document.getElementById("futBsClaimInput")?.value || "").trim();
  if (!claim) return;
  const area = document.getElementById("futBsResultArea");
  const lang = currentLang === "en" ? "en" : "ge";
  area.innerHTML = `<p style="font-weight:600;color:var(--gold);">⏳ ${lang === "ge" ? "Cloudflare AI ამოწმებს ისტორიულ ფაქტებს..." : "Fact-checking via Cloudflare AI..."}</p>`;
  const d = await futCallAi("bs_detector", { claim, lang, roast: futRoastMode });
  const hype = Math.max(5, Math.min(99, parseInt(d.hypeScore ?? 68, 10)));
  const clr = hype >= 70 ? "#f43f5e" : hype >= 40 ? "#fbbf24" : "#10b981";
  area.innerHTML = `
    <div class="fut-bs-result">
      <div class="fut-bs-gauge" style="--pct:${hype};--gauge-clr:${clr}">
        <div><div style="font-size:23px;font-weight:800;color:var(--text-main);">${hype}%</div><div style="font-size:9px;font-weight:700;color:var(--text-muted);">${lang === "ge" ? "გაზვიადება" : "HYPE"}</div></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:16.5px;color:var(--text-main);">${futEsc(d.verdictTitle || "")}</strong>
          <span class="fut-stat-badge near">${futEsc(d.closestMatch || "")}</span>
        </div>
        <p style="font-size:14px;line-height:1.6;color:var(--text-soft);">${futEsc(d.explanation || "")}</p>
        <span style="font-size:10.5px;color:var(--text-muted);">⚡ ${futEsc(d.provider || "Cloudflare AI")}</span>
      </div>
    </div>`;
}

function futGetDivergence(idA, idB, topic) {
  if (idA === idB) return 0;
  const pair = [idA, idB].sort().join("|");
  const map = { "hinton|lecun": 94, "bengio|lecun": 89, "hassabis|lecun": 76, "kurzweil|lecun": 91, "lecun|musk": 84, "hinton|wolfram": 82 };
  return map[pair] || 68;
}

function renderDuelArena() {
  const selA = document.getElementById("duelSelectA");
  const selB = document.getElementById("duelSelectB");
  const body = document.getElementById("duelArenaBody");
  if (!body) return;
  const lang = currentLang === "en" ? "en" : "ge";
  if (selA && selA.options.length !== FAMOUS_THINKERS.length) {
    selA.innerHTML = FAMOUS_THINKERS.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
    selB.innerHTML = FAMOUS_THINKERS.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
  }
  if (selA) selA.value = futDuelA;
  if (selB) selB.value = futDuelB;
  const thA = FAMOUS_THINKERS.find(t => t.id === futDuelA) || FAMOUS_THINKERS[5];
  const thB = FAMOUS_THINKERS.find(t => t.id === futDuelB) || FAMOUS_THINKERS[4];
  const stA = futComputeStats(thA, "all"), stB = futComputeStats(thB, "all");
  const qKey = futActiveTopic || "agi";
  const divPct = futGetDivergence(thA.id, thB.id, qKey);
  const qLabel = i18n[lang]["fut_q_" + qKey] || qKey;

  const sideHtml = (th, st) => `
    <div class="duel-side">
      <div class="duel-side-head">
        <div class="duel-avatar-wrap">
          <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
          <div class="thinker-crest-fallback" style="display:none;font-size:16px;">${th.crest}</div>
        </div>
        <div>
          <div class="duel-side-name">${th.name}</div>
          <div class="duel-side-badge">${lang === "ge" ? "სიზუსტე" : "Accuracy"}: ${st.overallAcc}% (${st.hits} ✓ / ${st.misses} ✕)</div>
        </div>
      </div>
      <div class="duel-stance-txt">${th.answers[qKey][lang]}</div>
      <div class="duel-horizon-chip">${lang === "ge" ? "მთავარი ფსონი:" : "Main Bet:"} ${th.stances.bet[lang]}</div>
    </div>`;

  body.innerHTML = `${sideHtml(thA, stA)}<div class="duel-core"><span class="duel-core-lbl">${qLabel}</span><div class="duel-core-ring">${divPct}%</div><span class="duel-core-lbl">${lang === "ge" ? "აზრთა სხვადასხვაობა" : "DISAGREEMENT"}</span><p class="duel-core-crux">${thA.stances.agi[lang]} <strong style="color:var(--gold);">vs.</strong> ${thB.stances.agi[lang]}</p></div>${sideHtml(thB, stB)}`;
}

function futSetDuelThinker(slot, id) {
  if (slot === "A") { futDuelA = id; if (futDuelB === id) futDuelB = FAMOUS_THINKERS.find(t => t.id !== id).id; }
  else { futDuelB = id; if (futDuelA === id) futDuelA = FAMOUS_THINKERS.find(t => t.id !== id).id; }
  renderDuelArena();
  document.getElementById("futureDuelArena")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function futRunMessengerFight() {
  const thA = FAMOUS_THINKERS.find(t => t.id === futDuelA) || FAMOUS_THINKERS[5];
  const thB = FAMOUS_THINKERS.find(t => t.id === futDuelB) || FAMOUS_THINKERS[4];
  const lang = currentLang === "en" ? "en" : "ge";
  const area = document.getElementById("futMessengerThreadArea");
  area.innerHTML = `<p style="font-weight:600;color:var(--gold);">💬 ${lang === "ge" ? "Cloudflare AI წერს მიმოწერას..." : "Generating live roast chat..."}</p>`;
  const res = await futCallAi("messenger_clash", {
    personA: thA.name, stanceA: thA.answers[futActiveTopic][lang], missesA: thA.predictions.filter(p => p.status === "miss").map(p => p.text[lang]),
    personB: thB.name, stanceB: thB.answers[futActiveTopic][lang], missesB: thB.predictions.filter(p => p.status === "miss").map(p => p.text[lang]),
    topic: i18n[lang]["fut_q_" + futActiveTopic], lang, roast: futRoastMode
  });
  const msgs = Array.isArray(res.messages) ? res.messages : [];
  futLastChat = { thA, thB, msgs };
  const dlBtn = document.getElementById("futDownloadChatPngBtn");
  if (dlBtn) dlBtn.style.display = msgs.length ? "inline-flex" : "none";
  area.innerHTML = `
    <div class="fut-chat-thread">
      ${msgs.map((m, i) => {
        const isB = m.side === "B" || i % 2 === 1;
        return `<div class="fut-chat-row ${isB ? "side-b" : "side-a"}"><span style="font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--gold);margin-bottom:3px;">${futEsc(isB ? thB.name : thA.name)}</span><div class="fut-chat-bubble">${futEsc(m.text)}</div></div>`;
      }).join("")}
      <span style="font-size:10.5px;color:var(--text-muted);align-self:flex-end;">⚡ ${futEsc(res.provider || "Cloudflare AI")}</span>
    </div>`;
}

function futDownloadChatPng() {
  if (!futLastChat || !futLastChat.msgs.length) return;
  const canvas = document.getElementById("futReceiptCanvas");
  const ctx = canvas.getContext("2d");
  const W = 1080, H = 1350;
  const { thA, thB, msgs } = futLastChat;
  ctx.fillStyle = "#f5ebd7"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#9e5d1b"; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.fillStyle = "#763f09"; ctx.font = "800 32px 'Noto Sans Georgian', sans-serif";
  ctx.fillText(`⚔ ${thA.name}  VS  ${thB.name}`, 84, 118);
  let y = 190;
  msgs.slice(0, 4).forEach((m, i) => {
    const isB = m.side === "B" || i % 2 === 1;
    ctx.font = "600 28px 'Noto Sans Georgian', sans-serif";
    const lines = futWrapCanvas(ctx, m.text, 640);
    const boxH = lines.length * 40 + 46, boxW = 700, x = isB ? (W - 84 - boxW) : 84;
    ctx.fillStyle = "#763f09"; ctx.font = "700 22px monospace"; ctx.fillText(isB ? thB.name : thA.name, x, y); y += 14;
    ctx.fillStyle = isB ? "#8a4b10" : "#fffcf5"; ctx.fillRect(x, y, boxW, boxH);
    ctx.strokeStyle = "rgba(138,86,30,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, boxW, boxH);
    ctx.fillStyle = isB ? "#fffcf5" : "#1e150c"; ctx.font = "600 28px 'Noto Sans Georgian', sans-serif";
    let ty = y + 44; lines.forEach(ln => { ctx.fillText(ln, x + 26, ty); ty += 40; }); y += boxH + 34;
  });
  ctx.fillStyle = "#7a6751"; ctx.font = "600 22px monospace"; ctx.fillText("π × ARCHITECT // AI ROAST DEBATE ARENA", 84, H - 84);
  const a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = `clash-${thA.id}-vs-${thB.id}.png`; a.click();
}

function renderFutureThinkers() {
  const grid = document.getElementById("futureThinkersGrid");
  if (!grid) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const qKey = futActiveTopic || "agi";
  const qLabel = i18n[lang]["fut_q_" + qKey] || qKey;
  const sorted = [...FAMOUS_THINKERS].sort((a, b) => futComputeStats(b, "all").overallAcc - futComputeStats(a, "all").overallAcc);

  grid.innerHTML = sorted.map((th, idx) => {
    const st = futComputeStats(th, "all");
    return `
      <article class="surface-card interactive thinker-card" data-accent="${th.accent}">
        <div class="fut-thinker-top">
          <div class="thinker-hero-row">
            <div class="thinker-portrait-wrap">
              <img src="${th.img}" alt="${th.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
              <div class="thinker-crest-fallback" style="display:none;">${th.crest}</div>
            </div>
            <div class="thinker-meta-col">
              <h3 class="thinker-name">${th.name}</h3>
              <span class="thinker-role">${futRoastMode ? th.roastNick[lang] : th.role[lang]}</span>
            </div>
          </div>
          <div class="fut-trust-badge">
            <span style="font-family:var(--font-mono);font-size:14px;font-weight:800;color:var(--gold);">#${idx + 1} • ${st.overallAcc}%</span>
            <span style="font-family:var(--font-mono);font-size:8.5px;color:var(--text-muted);">${lang === "ge" ? "სიზუსტე" : "HIT RATE"}</span>
          </div>
        </div>
        <blockquote class="thinker-quote">${th.quote[lang]}</blockquote>
        <div class="thinker-topic-ans"><span>${qLabel}:</span> ${th.answers[qKey][lang]}</div>
        <div class="deal-ledger thinker-ledger">
          <div class="deal-cell"><span class="deal-k">${lang === "ge" ? "სუპერ-AI" : "AGI Date"}</span><span class="deal-v">${th.stances.agi[lang]}</span></div>
          <div class="deal-cell is-ticket"><span class="deal-k">${lang === "ge" ? "მთავარი ფსონი" : "Main Bet"}</span><span class="deal-v">${th.stances.bet[lang]}</span></div>
          <div class="deal-cell"><span class="deal-k">${lang === "ge" ? "მთავარი რისკი" : "Top Risk"}</span><span class="deal-v">${th.stances.risk[lang]}</span></div>
        </div>
        <div class="thinker-foot">
          <span class="thinker-blind">${th.stances.blind[lang]}</span>
          <div class="thinker-actions-pair">
            <button type="button" class="thinker-filter-btn" onclick="futSetDuelThinker('A','${th.id}')">⚔ ${lang === "ge" ? "დუელში" : "Duel"}</button>
            <button type="button" class="thinker-filter-btn" onclick="futFocusPerson('${th.id}')">🏆 ${lang === "ge" ? "პროგნოზები" : "Bets"}</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

function futRenderNominees() {
  const grid = document.getElementById("futNomineesGrid");
  if (!grid) return;
  const lang = currentLang === "en" ? "en" : "ge";
  const list = [...(futCommunity.nominees || [])].sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
  grid.innerHTML = list.map(nom => {
    const tot = Math.max(1, (nom.agree || 0) + (nom.bs || 0));
    const pct = Math.round(((nom.agree || 0) / tot) * 100);
    const upKey = `up_${nom.id}`, vKey = `nom_${nom.id}`;
    return `
      <article class="surface-card fut-nom-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div>
            <h4 style="font-family:var(--font-display);font-size:18px;color:var(--text-main);">${futEsc(nom.name)}</h4>
            <span style="font-size:12px;color:var(--text-muted);">${futEsc(nom.role?.[lang] || nom.role?.ge || "")} • ⏳ ${futEsc(nom.target)}</span>
          </div>
          <button type="button" class="fut-upvote-btn ${futMyVotes[upKey] ? "voted" : ""}" onclick="futUpvoteNominee('${futEsc(nom.id)}')">▲ ${nom.upvotes || 0}</button>
        </div>
        <p style="font-size:13.5px;line-height:1.56;color:var(--text-main);background:var(--bg-subtle);padding:10px 12px;border-radius:10px;">„${futEsc(nom.quote?.[lang] || nom.quote?.ge || "")}“</p>
        <div class="fut-crowd-poll" style="border-top:none;padding-top:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:11px;font-weight:700;color:var(--text-muted);">${lang === "ge" ? `ხალხი: ${pct}% მჯერა (${tot})` : `Crowd: ${pct}% Believe (${tot})`}</span>
            <div style="display:flex;gap:5px;">
              <button type="button" class="fut-vote-btn agree ${futMyVotes[vKey] === "agree" ? "voted" : ""}" onclick="futVoteNominee('${futEsc(nom.id)}','agree')">👍 ${nom.agree || 0}</button>
              <button type="button" class="fut-vote-btn bs ${futMyVotes[vKey] === "bs" ? "voted" : ""}" onclick="futVoteNominee('${futEsc(nom.id)}','bs')">👎 ${nom.bs || 0}</button>
            </div>
          </div>
          <div class="fut-crowd-track"><div class="fut-crowd-fill" style="width:${pct}%"></div></div>
        </div>
        ${nom.sourceUrl ? `<a href="${futEsc(nom.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="fut-mini-tool" style="width:fit-content;">🔗 ${lang === "ge" ? "წყარო" : "Source"}</a>` : ""}
      </article>`;
  }).join("");
}

async function futUpvoteNominee(id) {
  if (futMyVotes[`up_${id}`]) return;
  const n = (futCommunity.nominees || []).find(x => x.id === id);
  if (!n) return;
  n.upvotes = (n.upvotes || 0) + 1; futMyVotes[`up_${id}`] = true;
  safeSet("pi_fut_myvotes_v2", JSON.stringify(futMyVotes));
  safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
  futRenderNominees();
  try { await fetch("/api/nominate-vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action: "upvote" }) }); } catch (_) {}
}

async function futVoteNominee(id, choice) {
  const k = `nom_${id}`, prev = futMyVotes[k];
  if (prev === choice) return;
  const n = (futCommunity.nominees || []).find(x => x.id === id);
  if (!n) return;
  if (prev === "agree") n.agree = Math.max(0, (n.agree || 0) - 1);
  if (prev === "bs") n.bs = Math.max(0, (n.bs || 0) - 1);
  n[choice] = (n[choice] || 0) + 1; futMyVotes[k] = choice;
  safeSet("pi_fut_myvotes_v2", JSON.stringify(futMyVotes));
  safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
  futRenderNominees();
  try { await fetch("/api/nominate-vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action: choice, prev }) }); } catch (_) {}
}

let futQuizIdx = 0, futQuizScores = {};
function futOpenQuiz() { futQuizIdx = 0; futQuizScores = {}; futRenderQuizStep(); futOpenModal("futQuizModal"); }
function futRenderQuizStep() {
  const body = document.getElementById("futQuizBody");
  if (!body) return;
  const lang = currentLang === "en" ? "en" : "ge";
  if (futQuizIdx < FUT_QUIZ_QUESTIONS.length) {
    const q = FUT_QUIZ_QUESTIONS[futQuizIdx];
    body.innerHTML = `<div style="font-family:var(--font-mono);font-size:11px;color:var(--gold);font-weight:700;">${futQuizIdx + 1} / ${FUT_QUIZ_QUESTIONS.length}</div><h4 style="font-size:17px;line-height:1.4;color:var(--text-main);">${q.q[lang]}</h4><div style="display:flex;flex-direction:column;gap:8px;">${q.opts.map((o, i) => `<button type="button" class="fut-quiz-opt" onclick="futAnswerQuiz(${i})">${o.text[lang]}</button>`).join("")}</div>`;
    return;
  }
  let bestId = "sutskever", bestVal = -1;
  Object.entries(futQuizScores).forEach(([id, v]) => { if (v > bestVal) { bestVal = v; bestId = id; } });
  const th = FAMOUS_THINKERS.find(t => t.id === bestId) || FAMOUS_THINKERS[0];
  const st = futComputeStats(th, "all");
  const pct = Math.min(96, Math.max(72, 68 + bestVal * 2));
  body.innerHTML = `<div style="display:flex;align-items:center;gap:14px;background:var(--bg-subtle);padding:16px;border-radius:14px;border:1px solid var(--border-accent);"><div class="fut-avatar-sm" style="width:68px;height:68px;"><img src="${th.img}" alt="${th.name}" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" /><div class="thinker-crest-fallback" style="display:none;">${th.crest}</div></div><div><div style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--gold);">${lang === "ge" ? `შენი დამთხვევა: ${pct}%` : `MATCH: ${pct}%`}</div><h4 style="font-family:var(--font-display);font-size:22px;">${th.name}</h4><span style="font-size:12.5px;color:var(--text-soft);">${lang === "ge" ? `ისტორიული სიზუსტე: ${st.overallAcc}%` : `Accuracy: ${st.overallAcc}%`}</span></div></div><p style="font-size:14px;line-height:1.6;color:var(--text-soft);">${th.summaryNote[lang]}</p><blockquote class="thinker-quote">${th.quote[lang]}</blockquote><div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;"><button type="button" class="btn-secondary modal-btn" onclick="futOpenQuiz()">↻ ${lang === "ge" ? "თავიდან" : "Retry"}</button><button type="button" class="btn-primary modal-btn" onclick="futCloseModal('futQuizModal');futFocusPerson('${th.id}')">🏆 ${lang === "ge" ? "ნახე პროგნოზები" : "See Track Record"}</button></div>`;
}
function futAnswerQuiz(oi) {
  const opt = FUT_QUIZ_QUESTIONS[futQuizIdx]?.opts[oi];
  if (opt && opt.w) Object.entries(opt.w).forEach(([id, p]) => { futQuizScores[id] = (futQuizScores[id] || 0) + p; });
  futQuizIdx++; futRenderQuizStep();
}

function syncFutureLanguage() {
  const lang = currentLang === "en" ? "en" : "ge";
  const dict = i18n[lang] || i18n.ge;
  document.querySelectorAll("[data-fut-i18n]").forEach(el => {
    const k = el.getAttribute("data-fut-i18n");
    if (dict[k] === undefined) return;
    if (k.startsWith("fut_guide_") && k !== "fut_guide_k") el.innerHTML = dict[k];
    else el.textContent = dict[k];
  });
  document.querySelectorAll("[data-fut-ph]").forEach(el => {
    const k = el.getAttribute("data-fut-ph");
    if (dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
  });
  const rTxt = document.getElementById("futRoastBtnTxt");
  if (rTxt) rTxt.textContent = futRoastMode ? (lang === "ge" ? "ხალხური 🔥" : "Roast 🔥") : (lang === "ge" ? "სერიოზული" : "Serious");
  futUpdateAiPill();
}

function renderFuturePage() {
  syncFutureLanguage();
  futRenderCountdowns();
  futRenderLeaderboard();
  futRenderBsPresets();
  renderDuelArena();
  renderFutureThinkers();
  futRenderNominees();
  if (!futCdInterval) {
    futCdInterval = setInterval(() => { if (currentView === "future") futRenderCountdowns(); }, 1000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#futLbDomainStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      futLbDomain = btn.dataset.lbDomain || "all";
      document.querySelectorAll("#futLbDomainStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      futRenderLeaderboard();
    });
  });
  document.querySelectorAll("#futLbHorizonStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      futLbHorizon = btn.dataset.lbHorizon || "all";
      document.querySelectorAll("#futLbHorizonStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      futRenderLeaderboard();
    });
  });
  document.getElementById("futLbSortSelect")?.addEventListener("change", e => {
    futLbSort = e.target.value || "accuracy";
    futRenderLeaderboard();
  });
  document.querySelectorAll("#thinkerTopicStrip .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      futActiveTopic = btn.dataset.futTopic || "agi";
      document.querySelectorAll("#thinkerTopicStrip .filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      renderDuelArena();
      renderFutureThinkers();
    });
  });
  document.getElementById("duelSelectA")?.addEventListener("change", e => futSetDuelThinker("A", e.target.value));
  document.getElementById("duelSelectB")?.addEventListener("change", e => futSetDuelThinker("B", e.target.value));
  document.getElementById("duelRandomBtn")?.addEventListener("click", () => {
    const ids = FAMOUS_THINKERS.map(t => t.id);
    const a = ids[Math.floor(Math.random() * ids.length)];
    const rest = ids.filter(x => x !== a);
    futDuelA = a; futDuelB = rest[Math.floor(Math.random() * rest.length)];
    renderDuelArena();
  });

  document.getElementById("futBsAnalyzeBtn")?.addEventListener("click", futRunBsDetector);
  document.getElementById("futBsClaimInput")?.addEventListener("keydown", e => { if (e.key === "Enter") futRunBsDetector(); });
  document.getElementById("futRunMessengerBtn")?.addEventListener("click", futRunMessengerFight);
  document.getElementById("futDownloadChatPngBtn")?.addEventListener("click", futDownloadChatPng);
  document.getElementById("futWhatIfRunAiBtn")?.addEventListener("click", futRunWhatIfAi);
  document.getElementById("futQuizOpenBtn")?.addEventListener("click", futOpenQuiz);
  document.getElementById("futAiStatusBtn")?.addEventListener("click", () => {
    const sel = document.getElementById("futCfgModel");
    if (sel) sel.value = futAiModel;
    futUpdateAiPill();
    futOpenModal("futAiConfigModal");
  });
  document.getElementById("futSaveModelBtn")?.addEventListener("click", () => {
    const sel = document.getElementById("futCfgModel");
    if (sel) { futAiModel = sel.value; safeSet("pi_cf_model", futAiModel); }
    futCloseModal("futAiConfigModal");
    futToast(currentLang === "ge" ? "მოდელი შენახულია!" : "Model saved!");
  });

  document.getElementById("futRoastToggleBtn")?.addEventListener("click", e => {
    futRoastMode = !futRoastMode;
    e.currentTarget.classList.toggle("is-roast", futRoastMode);
    e.currentTarget.firstChild.textContent = futRoastMode ? "🔥 " : "😇 ";
    renderFuturePage();
    futToast(futRoastMode ? (currentLang === "ge" ? "🔥 დაუნდობელი რეჟიმი!" : "🔥 Roast Mode ON!") : (currentLang === "ge" ? "😇 სერიოზული რეჟიმი" : "😇 Serious Mode"));
  });

  document.getElementById("futDownloadReceiptBtn")?.addEventListener("click", () => {
    const c = document.getElementById("futReceiptCanvas");
    if (!c) return;
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `receipt-${futReceiptData?.p?.pid || "prediction"}.png`;
    a.click();
  });
  document.getElementById("futCopyReceiptBtn")?.addEventListener("click", async () => {
    if (!futReceiptData) return;
    const { th, p, stats } = futReceiptData;
    const lang = currentLang === "en" ? "en" : "ge";
    const txt = `${th.name} (${p.yearMade} → ${p.target}): „${p.text[lang]}“ | ${p.outcome[lang]} | ${stats.overallAcc}%`;
    try { await navigator.clipboard.writeText(txt); } catch (_) {}
    futToast(lang === "ge" ? "ტექსტი დაკოპირდა!" : "Copied!");
  });

  document.getElementById("futNominateForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("futNomName").value.trim();
    const role = document.getElementById("futNomRole").value.trim();
    const target = document.getElementById("futNomTarget").value.trim();
    const quote = document.getElementById("futNomQuote").value.trim();
    const sourceUrl = document.getElementById("futNomUrl").value.trim();
    if (!name || !quote) return;
    futToast(currentLang === "ge" ? "✨ AI ამარტივებს..." : "✨ Simplifying...");
    const aiRes = await futCallAi("nominate_simplify", { name, role, quote, target, lang: currentLang });
    const item = {
      id: "nom_" + Date.now().toString(36), name, role: { ge: role, en: role },
      domain: aiRes.domain || "ai", yearMade: new Date().getFullYear(), target,
      quote: { ge: aiRes.simplifiedGe || quote, en: aiRes.simplifiedEn || quote },
      sourceUrl, upvotes: 1, agree: 1, bs: 0
    };
    futCommunity.nominees.unshift(item);
    safeSet("pi_fut_community_v2", JSON.stringify(futCommunity));
    futRenderNominees();
    e.target.reset();
    try { await fetch("/api/nominate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) }); } catch (_) {}
    futToast(currentLang === "ge" ? "დაემატა ლიგაში!" : "Added to League!");
  });

  ["futReceiptModal", "futWhatIfModal", "futQuizModal", "futAiConfigModal"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", e => { if (e.target.id === id) futCloseModal(id); });
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      ["futReceiptModal", "futWhatIfModal", "futQuizModal", "futAiConfigModal"].forEach(id => {
        if (document.getElementById(id)?.classList.contains("open")) futCloseModal(id);
      });
    }
  });

  futSyncServerState();
});'''

# ==============================================================================
# 5. CLOUDFLARE FREE HOSTING FILES (worker.js, wrangler.toml, .assetsignore)
# ==============================================================================
WORKER_JS = r'''const ALLOWED_MODELS = new Set([
  "@cf/google/gemma-4-26b-a4b-it",
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/zai-org/glm-4.7-flash",
  "@cf/meta/llama-3.1-8b-instruct"
]);

const DEFAULT_MODEL = "@cf/google/gemma-4-26b-a4b-it";

const SEED_COMMUNITY = {
  votes: {
    hassabis_2028_agi: { agree: 184, bs: 92 },
    hassabis_2028_sec: { agree: 211, bs: 64 },
    hinton_2027_crisis: { agree: 146, bs: 238 },
    hinton_2029_control: { agree: 162, bs: 189 },
    sutskever_2029_cont: { agree: 227, bs: 51 },
    lecun_2030_jepa: { agree: 195, bs: 112 },
    bengio_2029_sci: { agree: 173, bs: 77 },
    kurzweil_2029_turing: { agree: 134, bs: 265 },
    kurzweil_2045_sing: { agree: 158, bs: 294 },
    musk_2028_optimus: { agree: 129, bs: 318 },
    wolfram_2028_bugs: { agree: 204, bs: 49 }
  },
  nominees: [
    {
      id: "nom_altman_2025",
      name: "Sam Altman",
      role: { ge: "OpenAI-ს ხელმძღვანელი", en: "OpenAI CEO" },
      domain: "ai",
      yearMade: 2025,
      target: "2027–2028",
      quote: {
        ge: "რამდენიმე წელში AI აგენტები უკვე შეძლებენ კომპანიებში დამოუკიდებელ თანამშრომლებად მუშაობას და სამეცნიერო აღმოჩენების გაკეთებას.",
        en: "Within a couple years AI agents will join companies as virtual coworkers and make novel scientific discoveries."
      },
      sourceUrl: "https://blog.samaltman.com/",
      upvotes: 42,
      agree: 89,
      bs: 67
    },
    {
      id: "nom_amodei_2026",
      name: "Dario Amodei",
      role: { ge: "Anthropic-ის თანადამფუძნებელი (Claude)", en: "Anthropic Co-founder & CEO" },
      domain: "science",
      yearMade: 2025,
      target: "2027–2030",
      quote: {
        ge: "AI მომდევნო 5–7 წელიწადში 50–100 წლის სამედიცინო პროგრესს გაივლის და მძიმე დაავადებების უმეტესობას დაამარცხებს.",
        en: "AI will compress 50–100 years of biological and medical progress into the next 5–7 years, defeating most major diseases."
      },
      sourceUrl: "https://darioamodei.com/machines-of-loving-grace",
      upvotes: 65,
      agree: 121,
      bs: 43
    }
  ]
};

async function readCommunity(env) {
  if (env.COMMUNITY_KV) {
    try {
      const raw = await env.COMMUNITY_KV.get("community_state_v2");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
  }
  return structuredClone(SEED_COMMUNITY);
}

async function writeCommunity(env, state) {
  if (env.COMMUNITY_KV) {
    try {
      await env.COMMUNITY_KV.put("community_state_v2", JSON.stringify(state));
    } catch (_) {}
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    if (url.pathname === "/api/ai-status") {
      return Response.json({
        configured: Boolean(env.AI),
        edge: true,
        model: DEFAULT_MODEL
      });
    }

    if (url.pathname === "/api/ai" && request.method === "POST") {
      if (!env.AI) {
        return Response.json({ ok: false, configured: false, error: "Workers AI binding not attached" }, { status: 200 });
      }
      const body = await request.json().catch(() => ({}));
      const task = String(body.task || "");
      const payload = body.payload || {};
      const model = ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL;

      const langRule = payload.lang === "en"
        ? "Reply in clear, natural everyday English."
        : "Reply ONLY in fluent, natural everyday Georgian (ქართული ენა).";
      const toneRule = payload.roast
        ? "Use witty, funny, sharp roast humor."
        : "Keep it crisp, friendly, and easy for any non-technical person.";

      const sys = `You are a plain-language foresight analyst who translates tech predictions for normal people. ${langRule} ${toneRule} Output strictly valid JSON with no markdown.`;
      let usr = "";

      if (task === "bs_detector") {
        usr = `Analyze this claim/headline: "${payload.claim || ""}".\n` +
          `Known track records: Sutskever 100%, Hassabis 88%, Wolfram 83%, Bengio 75%, Kurzweil 70%, LeCun 67%, Hinton 63% (missed 2016 radiologists), Musk 50% (missed 2020 robotaxis & 2025 AGI).\n` +
          `Return JSON: {"hypeScore": integer 0-99, "verdictTitle": "short punchy verdict", "closestMatch": "name + %", "explanation": "2-3 plain everyday sentences"}.`;
      } else if (task === "messenger_clash") {
        usr = `Write a lively 4-message Messenger/WhatsApp argument between ${payload.personA} and ${payload.personB} on "${payload.topic}".\n` +
          `${payload.personA} stance: ${payload.stanceA}. Past misses: ${JSON.stringify(payload.missesA || [])}.\n` +
          `${payload.personB} stance: ${payload.stanceB}. Past misses: ${JSON.stringify(payload.missesB || [])}.\n` +
          `Return JSON: {"messages":[{"side":"A","text":"..."},{"side":"B","text":"..."},{"side":"A","text":"..."},{"side":"B","text":"..."}]}.`;
      } else if (task === "what_if") {
        usr = `${payload.person} predicted: "${payload.prediction}" (Outcome: ${payload.outcome}).\n` +
          `Explain in 2-3 clear sentences what happens if someone working as "${payload.profession}" listened to this prediction.\n` +
          `Return JSON: {"text":"..."}.`;
      } else if (task === "nominate_simplify") {
        usr = `Simplify this public prediction by ${payload.name} (${payload.target}): "${payload.quote}".\n` +
          `Return JSON: {"simplifiedGe":"plain everyday Georgian","simplifiedEn":"plain everyday English","domain":"ai|science|safety|robotics"}.`;
      } else {
        return Response.json({ ok: false, error: "Unknown AI task" }, { status: 400 });
      }

      try {
        const res = await env.AI.run(model, {
          messages: [
            { role: "system", content: sys },
            { role: "user", content: usr }
          ],
          temperature: task === "messenger_clash" ? 0.72 : 0.4,
          max_tokens: 550
        });
        const raw = String(res.response || (res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || "")
          .replace(/<think>[\s\S]*?<\/think>/gi, "")
          .replace(/^```(?:json)?|```$/gm, "")
          .trim();
        const m = raw.match(/\{[\s\S]*\}/);
        let parsed = { text: raw };
        if (m) {
          try { parsed = JSON.parse(m[0]); } catch (_) {}
        }
        return Response.json({
          ok: true,
          configured: true,
          edge: true,
          model,
          provider: `Cloudflare Workers AI (${model.split("/").pop()})`,
          ...parsed
        });
      } catch (err) {
        return Response.json({ ok: false, configured: true, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/community" && request.method === "GET") {
      const state = await readCommunity(env);
      return Response.json(state);
    }

    if (url.pathname === "/api/vote" && request.method === "POST") {
      const { pid, choice, prev } = await request.json().catch(() => ({}));
      const state = await readCommunity(env);
      if (pid && (choice === "agree" || choice === "bs")) {
        const entry = state.votes[pid] || (state.votes[pid] = { agree: 15, bs: 9 });
        if ((prev === "agree" || prev === "bs") && prev !== choice) {
          entry[prev] = Math.max(0, (entry[prev] || 0) - 1);
        }
        entry[choice] = (entry[choice] || 0) + 1;
        await writeCommunity(env, state);
      }
      return Response.json({ ok: true, votes: state.votes });
    }

    if (url.pathname === "/api/nominate" && request.method === "POST") {
      const item = await request.json().catch(() => ({}));
      const state = await readCommunity(env);
      if (item && item.name) {
        state.nominees.unshift(item);
        await writeCommunity(env, state);
      }
      return Response.json({ ok: true, nominees: state.nominees });
    }

    if (url.pathname === "/api/nominate-vote" && request.method === "POST") {
      const { id, action, prev } = await request.json().catch(() => ({}));
      const state = await readCommunity(env);
      const nom = (state.nominees || []).find(n => n.id === id);
      if (nom) {
        if (action === "upvote") nom.upvotes = (nom.upvotes || 0) + 1;
        else if (action === "agree" || action === "bs") {
          if ((prev === "agree" || prev === "bs") && prev !== action) {
            nom[prev] = Math.max(0, (nom[prev] || 0) - 1);
          }
          nom[action] = (nom[action] || 0) + 1;
        }
        await writeCommunity(env, state);
      }
      return Response.json({ ok: true });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not Found", { status: 404 });
  }
};
'''

WRANGLER_TOML = '''name = "project-x-architect"
main = "worker.js"
compatibility_date = "2026-12-01"

[assets]
directory = "."
binding = "ASSETS"
run_worker_first = ["/api/*"]

[ai]
binding = "AI"
'''

ASSETS_IGNORE = '''.git
.git/**
.env
.env.*
.venv
.venv/**
__pycache__
__pycache__/**
node_modules
node_modules/**
*.py
*.bak
Backup_pre_future
Backup_pre_future/**
Demo_backup
Demo_backup/**
data
data/**
worker.js
wrangler.toml
wrangler.jsonc
.assetsignore
future-hyper-threejs-v2.html
'''


# ==============================================================================
# 6. SAFE AUTO-BACKUP & PATCHING PIPELINE FOR PROJECT-X
# ==============================================================================
def create_backup() -> Path:
    stamp = dt.datetime.now().strftime("%Y%m%d_%H%M%S")
    bak_dir = ROOT / "Backup_pre_future" / stamp
    bak_dir.mkdir(parents=True, exist_ok=True)
    for fname in ("index.html", "styles.css", "app.js", "sw.js"):
        src = ROOT / fname
        if src.is_file():
            shutil.copy2(src, bak_dir / fname)
    return bak_dir


def patch_index_html() -> None:
    p = ROOT / "index.html"
    if not p.is_file():
        raise FileNotFoundError("index.html not found in project root!")
    html = p.read_text(encoding="utf-8")

    # Replace #view-future cleanly up to </main>
    view_re = re.compile(r'<div\s+id="view-future"[^>]*>[\s\S]*(?=\s*</main>)', re.IGNORECASE)
    if not view_re.search(html):
        raise RuntimeError('Could not locate <div id="view-future"> before </main> in index.html')
    html = view_re.sub(lambda _: FUTURE_VIEW_HTML, html, count=1)

    # Insert or update FUTURE_VIRAL_MODALS right before </body>
    modal_re = re.compile(r"<!--\s*FUTURE_VIRAL_MODALS_START\s*-->[\s\S]*?<!--\s*FUTURE_VIRAL_MODALS_END\s*-->")
    if modal_re.search(html):
        html = modal_re.sub(lambda _: FUTURE_MODALS_HTML, html, count=1)
    else:
        if "</body>" not in html:
            raise RuntimeError("Could not locate </body> in index.html")
        html = html.replace("</body>", f"\n{FUTURE_MODALS_HTML}\n</body>", 1)

    p.write_text(html, encoding="utf-8")
    print("  ✅ index.html updated natively (#view-future + 4 interactive modals)")


def patch_styles_css() -> None:
    p = ROOT / "styles.css"
    if not p.is_file():
        raise FileNotFoundError("styles.css not found in project root!")
    css = p.read_text(encoding="utf-8")

    style_re = re.compile(r"/\*\s*===\s*FUTURE_VIRAL_STYLE_START\s*===\s*\*/[\s\S]*?/\*\s*===\s*FUTURE_VIRAL_STYLE_END\s*===\s*\*/")
    if style_re.search(css):
        css = style_re.sub(lambda _: FUTURE_CSS, css, count=1)
    else:
        css = css.rstrip() + "\n\n" + FUTURE_CSS + "\n"

    p.write_text(css, encoding="utf-8")
    print("  ✅ styles.css updated (theme-adaptive Future styling + blurred #bgCanvas)")


def patch_app_js() -> None:
    p = ROOT / "app.js"
    if not p.is_file():
        raise FileNotFoundError("app.js not found in project root!")
    js = p.read_text(encoding="utf-8")

    # 1. Add data-route-view attribute on body inside navigateTo so CSS blur knows route
    if "data-route-view" not in js and "currentView = safeView;" in js:
        js = js.replace(
            "currentView = safeView;",
            "currentView = safeView;\n  document.body.setAttribute('data-route-view', safeView);",
            1
        )

    # 2. Replace FUTURE_ORACLE_JS block cleanly
    block_re = re.compile(r"/\*\s*===\s*FUTURE_ORACLE_JS_START\s*===\s*\*/[\s\S]*?/\*\s*===\s*FUTURE_ORACLE_JS_END\s*===\s*\*/")
    replacement = f"/* === FUTURE_ORACLE_JS_START === */\n{FUTURE_JS}\n/* === FUTURE_ORACLE_JS_END === */"
    if block_re.search(js):
        js = block_re.sub(lambda _: replacement, js, count=1)
    else:
        js = js.rstrip() + "\n\n" + replacement + "\n"

    p.write_text(js, encoding="utf-8")
    print("  ✅ app.js updated (collision-free Leaderboard, AI BS Detector, Messenger Fight, Quiz & Nominees)")


def patch_sw_js() -> None:
    sw_path = ROOT / "sw.js"
    if not sw_path.is_file():
        return
    txt = sw_path.read_text(encoding="utf-8", errors="ignore")
    if "/api/" in txt:
        return
    fetch_re = re.compile(r"(addEventListener\s*\(\s*['\"]fetch['\"]\s*,\s*(?:function\s*\([^)]*\)|[^=]*=>)\s*\{)")
    if fetch_re.search(txt):
        txt = fetch_re.sub(
            r"\1\n  if (new URL(event.request.url).pathname.startsWith('/api/')) return;",
            txt,
            count=1
        )
        sw_path.write_text(txt, encoding="utf-8")
        print("  ✅ sw.js updated to bypass cache on /api/* endpoints")


def write_cloudflare_files() -> None:
    (ROOT / "worker.js").write_text(WORKER_JS, encoding="utf-8")
    (ROOT / "wrangler.toml").write_text(WRANGLER_TOML, encoding="utf-8")
    (ROOT / ".assetsignore").write_text(ASSETS_IGNORE, encoding="utf-8")
    print("  ☁️ Generated worker.js, wrangler.toml & .assetsignore for FREE Cloudflare hosting + AI")


def main() -> None:
    print("\n🔧 π × ARCHITECT (Project-X) — Native Future Page Integrator")
    print("-" * 64)
    if (ROOT / "future-hyper-threejs-v2.html").is_file():
        print("  📄 Detected future-hyper-threejs-v2.html in folder (excluded from live assets via .assetsignore).")

    bak = create_backup()
    print(f"  🛡️ Backup created: {bak.relative_to(ROOT)}")

    patch_index_html()
    patch_styles_css()
    patch_app_js()
    patch_sw_js()
    write_cloudflare_files()

    print("\n" + "=" * 64)
    print("  🎉 Integration complete! Test & deploy:")
    print("  1) Local check:  python serve_architect.py   (open http://localhost:8080/#/future)")
    print("  2) Free Cloud:   git add . && git commit -m 'Add viral Future page' && git push")
    print("                   or run: npx wrangler deploy")
    print("=" * 64 + "\n")


if __name__ == "__main__":
    main()