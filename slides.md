---
theme: ./slidev-theme-insep
layout: cover
title: "Physiologie de l'endurance : évaluation des qualités aérobies et déterminants de la performance"
info: |
  M1 STAPS EOPS — INSEP / Université Paris Cité
  UE Evaluation - Analyse des capacités du sportif
transition: slide-left
mdc: true
---

# Physiologie de l'endurance
## Évaluation des qualités aérobies et déterminants de la performance

M1 STAPS EOPS — Accompagnement Scientifique de la Performance

<div class="mt-12">

A. Morales & J. Garcia | Mars 2026

<div class="text-sm mt-1" style="color: rgba(255,255,255,0.6);">
antonio.morales@insep.fr · joan.garcia@insep.fr
</div>

</div>

---
layout: default
---

# Organisation du module

<style>
.session-row {
  display: grid;
  grid-template-columns: 2.2rem 5rem 1fr;
  align-items: start;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  gap: 0.6rem;
  line-height: 1.35;
}
.session-row:nth-child(odd) { background: rgba(44, 47, 101, 0.04); }
.session-row.practical { background: rgba(197, 36, 61, 0.08); }
.session-num {
  width: 1.8rem; height: 1.8rem;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; font-weight: 700; font-size: 0.8rem;
  background: var(--insep-navy); color: white;
  flex-shrink: 0;
}
.session-row.practical .session-num { background: var(--insep-red); }
.session-row.garcia .session-num { background: var(--insep-gold); color: var(--insep-navy); }
.session-date { font-size: 0.78rem; color: #666; white-space: nowrap; padding-top: 0.2rem; }
.session-title { font-size: 0.85rem; font-weight: 600; color: var(--insep-navy); }
.session-row.practical .session-title { color: var(--insep-red); }
.session-sub { font-size: 0.72rem; color: #888; margin-top: 0.05rem; }
</style>

<div class="flex flex-col gap-0.5 mt-1">
  <div class="session-row">
    <div class="session-num">1</div>
    <div class="session-date">Lun 9 mars</div>
    <div><div class="session-title">Introduction, Performance & Lancement Projet</div>
    <div class="session-sub">A. Morales — Philosophie, endurance, projet de groupe</div></div>
  </div>
  <div class="session-row practical">
    <div class="session-num">2</div>
    <div class="session-date">Mar 10 mars</div>
    <div><div class="session-title">TP — Découverte Labo & Tests Pilotes</div>
    <div class="session-sub">A. Morales — Calibration, exploration, design de protocole</div></div>
  </div>
  <div class="session-row garcia">
    <div class="session-num">3</div>
    <div class="session-date">Jeu 12 mars</div>
    <div><div class="session-title">Dopage & VO2max (1)</div>
    <div class="session-sub">J. Garcia</div></div>
  </div>
  <div class="session-row garcia">
    <div class="session-num">4</div>
    <div class="session-date">Lun 16 mars</div>
    <div><div class="session-title">Dopage & VO2max (2)</div>
    <div class="session-sub">J. Garcia</div></div>
  </div>
  <div class="session-row">
    <div class="session-num">5</div>
    <div class="session-date">Mar 17 mars</div>
    <div><div class="session-title">VO2max & Seuils : Physiologie & Essentiels</div>
    <div class="session-sub">A. Morales — Déterminants, Seuils lactiques/ventilatoires</div></div>
  </div>
  <div class="session-row practical">
    <div class="session-num">6</div>
    <div class="session-date">Jeu 19 mars</div>
    <div><div class="session-title">TP — Tests Définitifs</div>
    <div class="session-sub">A. Morales — Protocole finalisé, VO2max + tests spécifiques</div></div>
  </div>
  <div class="session-row">
    <div class="session-num">7</div>
    <div class="session-date">Lun 23 mars</div>
    <div><div class="session-title">Domaines d'Intensité, Zones & Adaptations</div>
    <div class="session-sub">A. Morales — CP, économie, prescription, adaptations</div></div>
  </div>
  <div class="session-row practical">
    <div class="session-num">8</div>
    <div class="session-date">Jeu 26 mars</div>
    <div><div class="session-title">Présentations Orales & Synthèse</div>
    <div class="session-sub">A. Morales — Soutenance groupe + synthèse module</div></div>
  </div>
</div>

<div class="mt-3 flex items-center gap-5 text-[0.7rem] text-gray-400">
  <span class="flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full bg-[var(--insep-navy)]"></span> Cours magistral</span>
  <span class="flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full bg-[var(--insep-red)]"></span> Pratique / Oral</span>
  <span class="flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full bg-[var(--insep-gold)]"></span> J. Garcia</span>
  <span class="ml-auto">24h (8 × 3h)</span>
</div>

---
layout: default
---

# Objectifs

<style>
.obj-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem 1.2rem; margin-top: 1.2rem; }
.obj-card {
  display: flex; align-items: flex-start; gap: 0.7rem;
  padding: 0.55rem 0.7rem; border-radius: 8px;
  background: rgba(44, 47, 101, 0.035);
  border-left: 3px solid var(--insep-gold);
}
.obj-card:last-child { grid-column: 1 / -1; max-width: 50%; }
.obj-num {
  font-size: 0.85rem; font-weight: 800; color: var(--insep-gold);
  min-width: 1.1rem; line-height: 1.4;
}
.obj-text { font-size: 0.78rem; line-height: 1.45; color: #333; }
.obj-text strong { color: var(--insep-navy); }
.obj-sess { font-size: 0.6rem; color: #aaa; margin-top: 0.15rem; }
</style>

<div class="obj-grid">
  <div class="obj-card">
    <span class="obj-num">1</span>
    <div><div class="obj-text"><strong>Expliquer</strong> les déterminants de la performance en endurance (VO<sub>2</sub>max, seuils, économie) et la cascade de l'O<sub>2</sub></div>
    <div class="obj-sess">S1 · S2</div></div>
  </div>
  <div class="obj-card">
    <span class="obj-num">2</span>
    <div><div class="obj-text"><strong>Concevoir un protocole</strong> d'évaluation aérobie adapté au contexte sportif</div>
    <div class="obj-sess">S2 · S3</div></div>
  </div>
  <div class="obj-card">
    <span class="obj-num">3</span>
    <div><div class="obj-text"><strong>Utiliser l'équipement</strong> de mesure métabolique — calibration, recueil, sécurité</div>
    <div class="obj-sess">S3</div></div>
  </div>
  <div class="obj-card">
    <span class="obj-num">4</span>
    <div><div class="obj-text"><strong>Appliquer plusieurs méthodes</strong> de détection des seuils (Dmax, V-slope, OBLA) et <strong>comparer</strong> leurs résultats</div>
    <div class="obj-sess">S4</div></div>
  </div>
  <div class="obj-card">
    <span class="obj-num">5</span>
    <div><div class="obj-text"><strong>Interpréter</strong> un test VO<sub>2</sub>max (plateau vs VO<sub>2</sub>pic, domaines d'intensité) et <strong>formuler des recommandations</strong></div>
    <div class="obj-sess">S5 · S6</div></div>
  </div>
  <div class="obj-card">
    <span class="obj-num">6</span>
    <div><div class="obj-text"><strong>Définir la durabilité</strong> et expliquer en quoi elle complète le modèle centré sur la VO<sub>2</sub>max</div>
    <div class="obj-sess">S5 · S6</div></div>
  </div>
  <div class="obj-card">
    <span class="obj-num">7</span>
    <div><div class="obj-text"><strong>Évaluer l'impact des manipulations sanguines</strong> sur le transport d'O<sub>2</sub> et la VO<sub>2</sub>max (enjeux éthiques)</div>
    <div class="obj-sess">S7</div></div>
  </div>
</div>

---
layout: default
---

# Évaluation <span class="text-base font-normal text-gray-400 ml-2">100% Contrôle Continu</span>

<div class="grid grid-cols-[1fr_2px_1.4fr] gap-8 mt-6">

<div>

<div class="flex items-center gap-3 mb-4">
  <div class="text-3xl font-800 text-[var(--insep-navy)]">30%</div>
  <div class="text-sm font-600 text-[var(--insep-navy)] leading-tight">Suivi de<br/>Projet Continu</div>
</div>

<div class="text-[0.78rem] text-gray-600 flex flex-col gap-2.5 ml-1">
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span>Échanges continus tout au long du module</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span>Qualité des questions posées, esprit critique, évolution de la réflexion</span>
  </div>
</div>

</div>

<div class="bg-[var(--insep-gold)] opacity-30 rounded-full"></div>

<div>

<div class="flex items-center gap-3 mb-4">
  <div class="text-3xl font-800 text-[var(--insep-navy)]">70%</div>
  <div class="text-sm font-600 text-[var(--insep-navy)] leading-tight">Projet Groupe<br/></div>
</div>

<div class="text-[0.78rem] text-gray-600 flex flex-col gap-2.5 ml-1">
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-red)] mt-0.5">&#9670;</span>
    <span><strong>Oral (S8)</strong> — Présentation de groupe : 12-15 min + 5 min Questions</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-red)] mt-0.5">&#9670;</span>
    <span><strong>Rapport écrit</strong> — 2-3 pages rendu le 9 avril 2026</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-red)] mt-0.5">&#9670;</span>
    <span><strong>Évaluation par les pairs</strong> — modulation des notes individuelles</span>
  </div>
</div>

</div>

</div>

---
layout: center
---

<div class="flex flex-col items-center gap-10">

  <div class="flex items-center justify-center gap-14">
    <img src="/chatgpt.png" class="h-16" />
    <img src="/gemini.png" class="h-14" />
    <img src="/Mistral-AI-Logo.jpg" class="h-16" />
  </div>

  <div class="text-center max-w-2xl">
    <p class="text-2xl font-700 text-[var(--insep-navy)] leading-snug">
      L'IA vous donne toutes les réponses.
    </p>
    <p class="text-2xl font-700 text-[var(--insep-red)] mt-2 leading-snug">
      Savez-vous poser les bonnes questions ?
    </p>
  </div>
</div>

<div class="mt-6 px-4 py-3 rounded-lg bg-[rgba(44,47,101,0.04)] border-l-3 border-[var(--insep-gold)]">
  <div class="text-[0.78rem] text-gray-500 leading-relaxed">
    <strong class="text-[var(--insep-navy)]">Usage IA</strong> — L'IA est autorisée sans restriction. L'IA ne devrait pas se substituer à la compréhension : le suivi continu teste votre réflexion en temps réel, le labo est du travail manuel, et l'oral vérifie votre maîtrise en personne...
  </div>
</div>

---
layout: default
---

# Présentez-vous en 30s

<div class="flex flex-col gap-6 mt-10">

  <div class="flex items-center gap-4 text-lg">
    <span class="text-[var(--insep-gold)] text-2xl">&#9670;</span>
    <span>Votre <strong class="text-[var(--insep-navy)]">prénom</strong></span>
  </div>

  <div class="flex items-center gap-4 text-lg">
    <span class="text-[var(--insep-gold)] text-2xl">&#9670;</span>
    <span>Votre <strong class="text-[var(--insep-navy)]">sport / discipline</strong></span>
  </div>

  <div class="flex items-center gap-4 text-lg">
    <span class="text-[var(--insep-gold)] text-2xl">&#9670;</span>
    <span>Votre <strong class="text-[var(--insep-navy)]">projet professionnel et/ou champ scientifique preferentiel</strong></span>
  </div>

</div>

<div class="mt-12 text-sm text-gray-400 italic">
  ⏱ 30 secondes max — on enchaîne !
</div>

---
layout: section
---

# Qu'est-ce que la performance en endurance ?

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full flex items-center justify-center" style="background: #000;">
<div class="absolute inset-0" style="background: radial-gradient(ellipse at center, rgba(44,47,101,0.15) 0%, rgba(0,0,0,0.95) 100%);"></div>
<div class="relative z-10 flex gap-6 items-center justify-center h-full" style="padding: 2rem;">
  <div style="height: 85%; aspect-ratio: 9/16; border-radius: 12px; overflow: hidden; box-shadow: 0 0 30px rgba(197,159,105,0.15);">
    <iframe src="https://www.youtube.com/embed/3qArPGI3ve4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 100%; height: 100%;"></iframe>
  </div>
  <div style="height: 85%; aspect-ratio: 9/16; border-radius: 12px; overflow: hidden; box-shadow: 0 0 30px rgba(197,159,105,0.15);">
    <iframe src="https://www.youtube.com/embed/Nyu-iXw3_wE" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 100%; height: 100%;"></iframe>
  </div>
  <div style="height: 85%; aspect-ratio: 9/16; border-radius: 12px; overflow: hidden; box-shadow: 0 0 30px rgba(197,159,105,0.15);">
    <iframe src="https://www.youtube.com/embed/UkreVvJnQGM" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 100%; height: 100%;"></iframe>
  </div>
</div>
</div>

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full" style="background: #000;">
<img src="/kelvin-kiptum.jpg" class="absolute inset-0 w-full h-full object-cover" style="opacity: 0.45;" />
<div class="absolute inset-0" style="background: linear-gradient(to right, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.20) 100%);"></div>
<div class="relative z-10 h-full flex flex-col justify-center text-white" style="padding: 2.5rem 4rem 2rem;">
<div class="font-semibold uppercase" style="color: var(--insep-gold); font-size: 0.7rem; letter-spacing: 0.3em; margin-bottom: 0.75rem;">Record du monde du marathon</div>
<div class="font-black leading-none tracking-tight" style="font-size: 5.5rem; font-variant-numeric: tabular-nums;">2:00:35</div>
<div class="font-light" style="font-size: 1.15rem; color: rgba(255,255,255,0.65); margin-top: 0.75rem; margin-bottom: 2.5rem;">Kelvin Kiptum — Chicago, 8 octobre 2023</div>
<div v-click class="flex gap-6" style="margin-bottom: 2.5rem;">
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">2:51<span style="font-size: 0.85rem; font-weight: 400; color: rgba(255,255,255,0.45);">/km</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">allure moyenne</div>
</div>
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">21<span style="font-size: 0.85rem; font-weight: 400; color: rgba(255,255,255,0.45);"> km/h</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">vitesse constante</div>
</div>
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">42 195<span style="font-size: 0.85rem; font-weight: 400; color: rgba(255,255,255,0.45);"> m</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">sans faiblir</div>
</div>
</div>
<div class="italic" style="margin-top: auto; font-size: 0.7rem; color: rgba(255,255,255,0.25);">Kelvin Kiptum (1999–2024) — Disparu dans un accident de la route, à 24 ans</div>
</div>
<div v-click="1" class="absolute overflow-hidden" style="bottom: 2rem; right: 2rem; width: 17rem; border-radius: 0.5rem; border: 1px solid rgba(255,255,255,0.15); opacity: 0.85; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.6);">
<img src="/kiptum-wr.jpeg" class="w-full" />
</div>
</div>

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full" style="background: #000;">
<img src="/pogacar-beille.jpg" class="absolute inset-0 w-full h-full object-cover" style="opacity: 0.38;" />
<div class="absolute inset-0" style="background: linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.15) 100%);"></div>
<div class="relative z-10 h-full flex flex-col justify-center text-white" style="padding: 2.5rem 4rem 2rem;">
<div class="font-semibold uppercase" style="color: var(--insep-gold); font-size: 0.7rem; letter-spacing: 0.3em; margin-bottom: 0.75rem;">Tour de France 2024 — Plateau de Beille</div>
<div class="font-black leading-none tracking-tight" style="font-size: 5rem; font-variant-numeric: tabular-nums;">6.5 <span style="font-size: 2.5rem; font-weight: 300;">W/kg</span></div>
<div class="font-light" style="font-size: 1.15rem; color: rgba(255,255,255,0.65); margin-top: 0.75rem; margin-bottom: 2.5rem;">Tadej Pogačar — Étape 15, 14 juillet 2024</div>
<div v-click class="flex gap-6" style="margin-bottom: 2.5rem;">
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">~40<span style="font-size: 0.85rem; font-weight: 400; color: rgba(255,255,255,0.45);"> min</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">d'ascension soutenue</div>
</div>
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">15.8<span style="font-size: 0.85rem; font-weight: 400; color: rgba(255,255,255,0.45);"> km</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">à 7.9 % de pente moyenne</div>
</div>
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">1<span style="font-size: 0.85rem; font-weight: 400; color: rgba(255,255,255,0.45);">er</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">au sommet, en solitaire</div>
</div>
</div>
</div>
</div>

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full" style="background: #000;">
<img src="/gressier-tokyo.jpg" class="absolute inset-0 w-full h-full object-cover" style="opacity: 0.40;" />
<div class="absolute inset-0" style="background: linear-gradient(to right, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.18) 100%);"></div>
<div class="relative z-10 h-full flex flex-col justify-center text-white" style="padding: 2.5rem 4rem 2rem;">
<div class="font-semibold uppercase" style="color: var(--insep-gold); font-size: 0.7rem; letter-spacing: 0.3em; margin-bottom: 0.75rem;">Record de France du 10 000 m — Paris, 2 août 2024</div>
<div class="font-black leading-none tracking-tight" style="font-size: 5.5rem; font-variant-numeric: tabular-nums;">26:58</div>
<div class="text-xs font-light" style="color: rgba(255,255,255,0.45); margin-top: 0.25rem;">record de France</div>
<div class="flex gap-5 mt-3 mb-2">
<div style="border-left: 2px solid var(--insep-gold); padding-left: 0.75rem;">
<div class="font-bold" style="font-size: 1.3rem;">22.2<span style="font-size: 0.75rem; font-weight: 400; color: rgba(255,255,255,0.45);"> km/h</span></div>
</div>
<div style="border-left: 2px solid var(--insep-gold); padding-left: 0.75rem;">
<div class="font-bold" style="font-size: 1.3rem;">2:42<span style="font-size: 0.75rem; font-weight: 400; color: rgba(255,255,255,0.45);"> /km</span></div>
</div>
</div>
</div>
</div>

---
layout: default
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full flex flex-col items-center justify-center" style="background: linear-gradient(180deg, #0c0c1a 0%, #1a1a2e 40%, #0c0c1a 100%);">
<div class="absolute inset-0" style="background: radial-gradient(ellipse at 50% 45%, rgba(197,159,105,0.08) 0%, transparent 65%);"></div>
<div class="relative z-10 flex flex-col items-center text-center" style="max-width: 44rem; padding: 0 2rem;">

<div class="text-lg font-light italic leading-relaxed" style="color: rgba(255,255,255,0.85);">
  « Qu'est-ce qui rend <strong style="color: white;">cela</strong> possible ? »
</div>

<div v-click class="mt-8 flex flex-col gap-5">
<div class="px-8 py-4 rounded-xl" style="background: rgba(197, 36, 61, 0.1); border: 1.5px solid rgba(197, 36, 61, 0.3);">
  <div class="text-xl font-800" style="color: var(--insep-red);">Qu'est-ce qui détermine le plafond ?</div>
</div>
<div class="px-8 py-4 rounded-xl" style="background: rgba(197, 159, 105, 0.1); border: 1.5px solid rgba(197, 159, 105, 0.3);">
  <div class="text-xl font-800" style="color: var(--insep-gold);">Qu'est-ce qui détermine combien de temps on peut rester proche du plafond ?</div>
</div>
</div>

<div v-click class="mt-10 flex gap-8 text-sm" style="color: rgba(255,255,255,0.45);">
  <div class="flex items-center gap-2">
    <div class="w-2 h-2 rounded-full" style="background: var(--insep-red);"></div>
    <span>Le plafond → <strong style="color: rgba(255,255,255,0.7);">VO₂max</strong></span>
  </div>
  <div class="flex items-center gap-2">
    <div class="w-2 h-2 rounded-full" style="background: var(--insep-gold);"></div>
    <span>Y rester → <strong style="color: rgba(255,255,255,0.7);">seuils, économie, durabilité</strong></span>
  </div>
</div>

<div v-click class="mt-8 text-xs italic tracking-wide" style="color: rgba(255,255,255,0.3);">
  Les méthodes changent — les principes restent. Comprendre le <em>pourquoi</em> avant le <em>comment</em>.
</div>

</div>
</div>

---
layout: default
---

# Où commence l'endurance ?

<div class="flex flex-col items-center justify-center gap-6 mt-8">

<div class="text-center text-xl font-bold" style="color: var(--insep-navy); max-width: 38rem; line-height: 1.6;">
  « Le 400 m, c'est de l'endurance ? »
</div>

<div class="text-center text-sm text-gray-500 mt-2" style="max-width: 32rem; line-height: 1.6;">
  À quel moment le système aérobie devient-il dominant ?
</div>

</div>

---
layout: default
---

# Le continuum aérobie–anaérobie

<style scoped>
.event-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
  background: rgba(44, 47, 101, 0.03);
  margin-bottom: 0.35rem;
}
.event-name {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--insep-navy);
  width: 5.5rem;
  flex-shrink: 0;
  text-align: right;
}
.bar-container {
  flex: 1;
  height: 1.6rem;
  border-radius: 6px;
  overflow: hidden;
  display: flex;
  position: relative;
}
.bar-aerobic {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 700;
  color: white;
  background: var(--insep-red);
  transition: width 0.6s ease;
}
.bar-anaerobic {
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--insep-navy);
  background: rgba(44, 47, 101, 0.1);
}
.event-time {
  font-size: 0.68rem;
  color: #999;
  width: 4rem;
  flex-shrink: 0;
}
.highlight-row {
  background: rgba(197, 36, 61, 0.06) !important;
  border: 1.5px solid rgba(197, 36, 61, 0.2);
}
</style>

<div class="mt-4">

<div class="event-bar">
  <div class="event-name">100 m</div>
  <div class="bar-container">
    <div class="bar-aerobic" style="width: 20%;">20%</div>
    <div class="bar-anaerobic">80%</div>
  </div>
  <div class="event-time">~10 s</div>
</div>

<div class="event-bar">
  <div class="event-name">400 m</div>
  <div class="bar-container">
    <div class="bar-aerobic" style="width: 40%;">40%</div>
    <div class="bar-anaerobic">60%</div>
  </div>
  <div class="event-time">~44 s</div>
</div>

<div v-click class="event-bar highlight-row">
  <div class="event-name">800 m</div>
  <div class="bar-container">
    <div class="bar-aerobic" style="width: 66%;">60–70%</div>
    <div class="bar-anaerobic">30–40%</div>
  </div>
  <div class="event-time">~1:43</div>
</div>

<div v-click class="event-bar">
  <div class="event-name">1 500 m</div>
  <div class="bar-container">
    <div class="bar-aerobic" style="width: 77%;">77%</div>
    <div class="bar-anaerobic">23%</div>
  </div>
  <div class="event-time">~3:26</div>
</div>

<div v-click class="event-bar">
  <div class="event-name">10 000 m</div>
  <div class="bar-container">
    <div class="bar-aerobic" style="width: 93%;">93%</div>
    <div class="bar-anaerobic">7%</div>
  </div>
  <div class="event-time">~27 min</div>
</div>

<div v-click class="event-bar">
  <div class="event-name">Marathon</div>
  <div class="bar-container">
    <div class="bar-aerobic" style="width: 99%;">~99%</div>
    <div class="bar-anaerobic"></div>
  </div>
  <div class="event-time">~2 h</div>
</div>

</div>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-sm leading-relaxed" style="color: var(--insep-navy);">
    <strong>Le 800 m est déjà ~60–70 % aérobie.</strong> L'endurance ne commence pas au marathon !
  </div>
  <div class="text-xs text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1097/00005768-200101000-00024" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Spencer & Gastin (2001), <em>Med Sci Sports Exerc</em> 33(1):157-162</a>
  </div>
</div>

---
layout: default
---

# Définir l'endurance

<div class="mt-6">

<div v-click-hide class="flex items-center justify-center" style="position: absolute; inset: 0; z-index: 10;">
  <div class="text-4xl font-700 italic" style="color: var(--insep-navy);">
    Qu'est-ce que l'endurance ?
  </div>
</div>

<div v-click="1" class="px-6 py-5 rounded-xl mb-6" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 2px solid var(--insep-gold);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Définition</div>
  <div class="text-lg font-700 leading-relaxed" style="color: var(--insep-navy);">
    L'endurance = la capacité à <em>soutenir une vitesse ou une puissance donnée le plus longtemps possible</em>
  </div>
  <div class="text-sm text-gray-600 mt-3 leading-relaxed">
    Les fondements physiologiques de la performance en endurance reposent sur un <strong>débit métabolique élevé</strong> et une <strong>conversion efficace</strong> de l'énergie métabolique en puissance et en vitesse.
  </div>
</div>

<div v-click class="px-5 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-navy);">Les systèmes énergétiques — un continuum</div>
  <div class="text-sm text-gray-600 leading-relaxed">
    ATP-PCr → Glycolyse → Phosphorylation oxydative — ces systèmes ne s'activent pas en séquence, ils <strong>se chevauchent</strong>. Les proportions changent avec la durée.
  </div>
</div>

<div v-click class="mt-6 text-center">
  <div class="inline-block px-6 py-3 rounded-lg" style="background: rgba(197, 159, 105, 0.08); border: 1.5px dashed var(--insep-gold);">
    <div class="text-sm italic" style="color: var(--insep-navy);">
      Si le 800 m est majoritairement aérobie... que signifie exactement <strong>« aérobie »</strong> au niveau de la cellule musculaire ?
    </div>
  </div>
</div>

</div>

---
layout: default
block: V2
blockTitle: VO₂max — Signification biologique
---

# VO₂max : les humains parmi les mammifères

<div style="display:grid; grid-template-columns: 1.4fr 1fr; gap: 1rem; height: calc(100% - 4.5rem); align-items: start;">

<!-- LEFT: CSS bar chart -->
<div style="font-size:0.6rem; color:#374151; line-height:1.3; padding-top:0.25rem;">

  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Antilocapre</div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:100%; height:100%; background:#C59F69; border-radius:3px;"></div>
    </div>
    <div style="width:32px; flex-shrink:0; font-variant-numeric:tabular-nums;">~300</div>
  </div>

  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Chien Iditarod</div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:80%; height:100%; background:#16a34a; border-radius:3px;"></div>
    </div>
    <div style="width:32px; flex-shrink:0; font-variant-numeric:tabular-nums;">~240</div>
  </div>

  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Cheval pur-sang</div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:60%; height:100%; background:#65a30d; border-radius:3px;"></div>
    </div>
    <div style="width:32px; flex-shrink:0; font-variant-numeric:tabular-nums;">~180</div>
  </div>

  <!-- Separator -->
  <div style="display:flex; align-items:center; gap:6px; margin:7px 0 4px;">
    <div style="width:100px; flex-shrink:0;"></div>
    <div style="flex:1; border-top:1px dashed #d1d5db;"></div>
    <div style="width:32px; flex-shrink:0;"></div>
  </div>
  <div style="text-align:center; color:#9ca3af; font-style:italic; margin-bottom:4px; margin-left:100px; font-size:0.55rem;">— Humains —</div>

  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0; font-weight:700; color:#2C2F65;">
      Record mondial<br><span style="font-weight:400; color:#6b7280; font-size:0.52rem;">(Svendsen)</span>
    </div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:32.3%; height:100%; background:#2C2F65; border-radius:3px;"></div>
    </div>
    <div style="width:32px; flex-shrink:0; font-weight:700; color:#2C2F65; font-variant-numeric:tabular-nums;">97</div>
  </div>

  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Triathlète élite</div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:24.3%; height:100%; background:#4f75c8; border-radius:3px;"></div>
    </div>
    <div style="width:32px; flex-shrink:0; font-variant-numeric:tabular-nums;">~73</div>
  </div>

  <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Humain actif</div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:15%; height:100%; background:#93a3b8; border-radius:3px;"></div>
    </div>
    <div style="width:32px; flex-shrink:0; font-variant-numeric:tabular-nums;">~45</div>
  </div>

  <!-- Axis labels -->
  <div style="display:flex; align-items:center; gap:6px;">
    <div style="width:100px; flex-shrink:0;"></div>
    <div style="flex:1; display:flex; justify-content:space-between; color:#9ca3af; font-size:0.52rem;">
      <span>0</span><span>100</span><span>200</span><span>300</span>
    </div>
    <div style="width:32px; flex-shrink:0;"></div>
  </div>
  <div style="display:flex; align-items:center; gap:6px;">
    <div style="width:100px; flex-shrink:0;"></div>
    <div style="flex:1; text-align:center; color:#9ca3af; font-size:0.52rem;">mL/min/kg</div>
    <div style="width:32px; flex-shrink:0;"></div>
  </div>

</div>

<!-- RIGHT: insight cards -->
<div style="display:flex; flex-direction:column; gap:0.75rem;">

  <div class="rounded-lg p-2 border-l-4 border-amber-400 bg-amber-50">
    <div class="text-xs font-bold text-amber-800 mb-1">Valeur absolue → Le cheval</div>
    <div class="text-[10px] text-amber-900 leading-snug">Cheval : <strong>~80 L/min</strong> absolu · Humain élite : ~7 L/min</div>
    <div class="text-[10px] text-amber-700 leading-snug mt-1">L'absolu reflète la taille de la « pompe » cardiaque et de la masse musculaire</div>
  </div>

</div>
</div>

<div class="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-6">
  <img src="/pronghorn.png" class="h-28 rounded-lg object-cover shadow" />
  <img src="/chiens-traineau.jpeg" class="h-28 rounded-lg object-cover shadow" />
</div>

<div class="ref-line mt-2 text-[9px] opacity-60">
  <a href="https://pubmed.ncbi.nlm.nih.gov/1944533/" target="_blank">Lindstedt et al. 1991, <em>Nature</em></a> · pronghorn aerobic capacity ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/2793686/" target="_blank">Jones et al. 1989, <em>J Appl Physiol</em></a> · O₂ transport cheval vs bovin
</div>

<!--
Point pédagogique clé : l'antilocapre illustre que la capacité maximale n'implique pas une utilisation maximale en compétition.
Pour les entraîneurs : développer la VO₂max ne signifie pas qu'un athlète va tout utiliser en course (utilisation fractionnelle = seuil).
Transition naturelle : "Mais peut-on faire confiance au chiffre mesuré ?" → slide suivante sur la méthodologie.
-->

---
layout: default
---

# L'humain : champion d'endurance ?

<div class="mt-3">

<div class="grid grid-cols-2 gap-4">

<div v-click class="px-4 py-3.5 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-red);">Thermorégulation</div>
  <div class="text-[0.78rem] text-gray-600 leading-relaxed">
    <strong>Transpiration vs halètement</strong> — système le plus efficace : ~2-4 M de glandes sudoripares + peau glabre. Le cheval transpire aussi, mais moins efficacement (fourrure, lathérine). La plupart des quadrupèdes halètent → surchauffe à l'effort prolongé.
  </div>
</div>

<div v-click class="px-4 py-3.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Anatomie de l'endurance</div>
  <div class="text-[0.78rem] text-gray-600 leading-relaxed">
    Tendon d'Achille long (stockage élastique), ligament nucal, grand fessier, mécanique masse-ressort.
  </div>
  <div class="text-[0.7rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1038/nature03052" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Bramble & Lieberman (2004), <em>Nature</em> 432:345-352</a>
  </div>
</div>

<div v-click class="px-4 py-3.5 rounded-lg col-span-2" style="background: linear-gradient(135deg, rgba(197,159,105,0.06) 0%, rgba(44,47,101,0.04) 100%); border: 1.5px solid var(--insep-gold);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">La chasse par persistance</div>
  <div class="text-[0.78rem] text-gray-600 leading-relaxed">
    L'humain poursuivait ses proies <strong>jusqu'à l'épuisement thermique</strong> — pendant des heures, sous le soleil. Une stratégie qu'aucun autre prédateur n'utilise. Documentée chez les San du Kalahari et les Tarahumara.
  </div>
  <div class="text-[0.7rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1242/jeb.02255" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lieberman et al. (2006), <em>J Exp Biol</em> 209:2143-2155</a>
  </div>
</div>

</div>

</div>

<!-- Video modal overlay -->
<div v-click class="fixed inset-0 z-50 flex items-center justify-center" style="background: rgba(0, 0, 0, 0.85);">
  <div class="relative w-[75%] max-w-[850px]">
    <div class="text-white text-sm font-500 mb-3 text-center opacity-80">Chasse par persistance — San du Kalahari</div>
    <div class="rounded-xl overflow-hidden shadow-2xl" style="aspect-ratio: 16/9;">
      <iframe src="https://www.youtube.com/embed/826HMLoiE_o?start=301" class="w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="text-white text-xs mt-3 text-center opacity-50">Cliquez → pour continuer</div>
  </div>
</div>

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full" style="background: #000;">
<img src="/man-horse.jpg" class="absolute inset-0 w-full h-full object-cover" style="opacity: 0.45;" />
<div class="absolute inset-0" style="background: linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.20) 100%);"></div>
<div class="relative z-10 h-full flex flex-col justify-center text-white" style="padding: 2.5rem 4rem 2rem;">
<div class="font-semibold uppercase" style="color: var(--insep-gold); font-size: 0.7rem; letter-spacing: 0.3em; margin-bottom: 0.75rem;">Man vs. Horse Marathon — Llanwrtyd Wells, Pays de Galles</div>
<div class="font-black leading-none tracking-tight" style="font-size: 5rem; font-variant-numeric: tabular-nums;">35 <span style="font-size: 2.2rem; font-weight: 300;">km</span></div>
<div class="font-light" style="font-size: 1.1rem; color: rgba(255,255,255,0.65); margin-top: 0.75rem; margin-bottom: 2rem;">Humains contre chevaux — chaque année depuis 1980</div>

<div v-click class="flex gap-6" style="margin-bottom: 2rem;">
<div style="border-left: 2px solid var(--insep-gold); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">~180<span style="font-size: 0.8rem; font-weight: 400; color: rgba(255,255,255,0.45);"> mL/kg/min</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">VO₂max cheval</div>
</div>
<div style="border-left: 2px solid var(--insep-red); padding-left: 1rem;">
<div class="font-bold" style="font-size: 1.5rem;">~70<span style="font-size: 0.8rem; font-weight: 400; color: rgba(255,255,255,0.45);"> mL/kg/min</span></div>
<div style="font-size: 0.7rem; color: rgba(255,255,255,0.35);">VO₂max coureur</div>
</div>
<div style="border-left: 2px solid rgba(255,255,255,0.2); padding-left: 1rem;">
</div>
</div>

<div v-click style="max-width: 32rem; margin-bottom: 1.5rem;">
<div style="font-size: 1rem; color: rgba(255,255,255,0.9); line-height: 1.6;">Le cheval gagne presque toujours. Mais <strong style="color: var(--insep-gold);">les années de forte chaleur</strong> (2004, 2007), l'humain l'emporte.</div>
</div>

<div v-click style="max-width: 32rem;">
<div class="font-bold" style="font-size: 1.15rem; color: var(--insep-gold); line-height: 1.5;">Qu'est-ce que cela nous dit sur ce qu'est vraiment la « performance en endurance » ?</div>
<div v-click class="flex flex-wrap gap-2 mt-3">
  <span style="padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.1);">thermorégulation</span>
  <span style="padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.1);">substrats</span>
  <span style="padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.1);">économie</span>
  <span style="padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.1);">pacing</span>
  <span style="padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.7rem; font-weight: 600; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.1);">tolérance à l'inconfort</span>
</div>
</div>

</div>
</div>

---
layout: section
---

# Les pionniers

Chaque question a ouvert la suivante

<!--
TRANSITION : "On a vu les modèles théoriques. Mais ces modèles ne sont pas tombés du ciel — ils ont été construits par des gens, dans des labos, avec des moyens souvent rudimentaires. Quatre histoires, quatre pièces du puzzle."
~10 min pour les 4 pionniers + arc narratif.
-->

---
layout: default
---

# A.V. Hill & H. Lupton <span class="text-base font-normal text-gray-400 ml-2">Manchester, 1923</span>

<div class="grid grid-cols-[1fr_auto] gap-6 mt-4">

<div>

<div v-click class="flex flex-col gap-3">
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.85rem] text-gray-600">Premiers à décrire un <strong class="text-[var(--insep-navy)]">« plafond »</strong> de consommation d'oxygène — un maximum qu'on ne peut pas dépasser, peu importe l'effort</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.85rem] text-gray-600">Hill avait déjà le <strong style="color: var(--insep-gold);">Prix Nobel</strong> en 1922 (mécanique musculaire) — ses travaux sur l'exercice étaient simultanés</span>
  </div>
</div>

<div v-click class="mt-6 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-sm font-700" style="color: var(--insep-navy);">Hill a découvert le plafond</div>
  <div class="text-xs text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1093/qjmed/os-16.62.135" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Hill & Lupton (1923), <em>QJM</em> os-16(62):135-171</a>
  </div>
</div>

</div>

<div class="flex items-center justify-center">
  <img src="/douglas-bag.jpg" class="rounded-lg shadow-md" style="height: 24rem; width: auto; border: 1px solid rgba(44, 47, 101, 0.1);" />
</div>

</div>

---
layout: default
---

# Per-Olof Åstrand <span class="text-base font-normal text-gray-400 ml-2">Stockholm, 1950s–60s</span>

<div class="grid grid-cols-[1fr_auto] gap-6 mt-4">

<div>

<div v-click class="flex flex-col gap-3 mb-4">
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.82rem] text-gray-600">Systématise le <strong class="text-[var(--insep-navy)]">test d'effort par paliers</strong> sur ergocycle — standardisé, reproductible</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.82rem] text-gray-600">Crée le <strong class="text-[var(--insep-navy)]">nomogramme Åstrand-Rhyming</strong> — prédiction du VO₂max à partir de la FC sous-maximale</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.82rem] text-gray-600">Premières <strong class="text-[var(--insep-navy)]">normes populationnelles</strong> de VO₂max par âge et sexe</span>
  </div>
</div>

<div v-click class="flex items-start gap-2 mb-4">
  <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
  <span class="text-[0.82rem] text-gray-600">L'ergomètre comme outil scientifique — rendre les limites du corps <strong class="text-[var(--insep-navy)]">mesurables et reproductibles</strong></span>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-sm font-700" style="color: var(--insep-navy);">Åstrand a montré comment mesurer le plafond</div>
  <div class="text-xs text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1152/jappl.1954.7.2.218" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Åstrand & Rhyming (1954), <em>J Appl Physiol</em> 7(2):218-221</a>
  </div>
</div>

</div>

<div class="flex items-center justify-center">
  <img src="/Astrand-normogram.png" class="rounded-lg shadow-md" style="height: 28rem; width: auto; border: 1px solid rgba(44, 47, 101, 0.1);" />
</div>

</div>

---
layout: default
---

# Bengt Saltin <span class="text-base font-normal text-gray-400 ml-2">Dallas Bed Rest Study, 1966</span>

<div class="grid grid-cols-[1fr_auto] gap-6 mt-4">

<div>

<div v-click class="flex items-start gap-2 mb-4">
  <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
  <span class="text-[0.85rem] text-gray-600">5 jeunes hommes, <strong class="text-[var(--insep-navy)]">3 semaines d'alitement</strong> complet, puis <strong class="text-[var(--insep-navy)]">8 semaines d'entraînement</strong></span>
</div>

<div v-click class="flex gap-5 mb-5">
  <div class="px-5 py-4 rounded-lg text-center flex-1" style="background: rgba(197, 36, 61, 0.06); border: 1.5px solid rgba(197, 36, 61, 0.15);">
    <div class="font-black text-3xl" style="color: var(--insep-red);">−27%</div>
    <div class="text-xs mt-1 text-gray-500">VO₂max après alitement</div>
  </div>
  <div class="px-5 py-4 rounded-lg text-center flex-1" style="background: rgba(76, 175, 80, 0.05); border: 1.5px solid rgba(76, 175, 80, 0.15);">
    <div class="font-black text-3xl" style="color: #43A047;">+100%</div>
    <div class="text-xs mt-1 text-gray-500">restauration complète + au-delà</div>
  </div>
</div>

<div v-click class="flex items-start gap-2 mb-5">
  <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
  <span class="text-[0.85rem] text-gray-500">Suivi à <strong style="color: var(--insep-gold);">30 ans</strong> (McGuire et al., 2001) : les mêmes sujets à ~50 ans avaient perdu <em>plus</em> de VO₂max par le vieillissement que par l'alitement de 3 semaines</span>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-sm font-700" style="color: var(--insep-navy);">Saltin a montré ce qui détermine le plafond — et qu'il est plastique</div>
  <div class="text-xs text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1161/01.CIR.38.5S7.VII-1" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Saltin et al. (1968), <em>Circulation</em> 38(S5):VII-1-VII-78</a>
     · <a href="https://doi.org/10.1161/circ.104.12.1350" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">McGuire et al. (2001), <em>Circulation</em> 104(12):1350-1357</a>
  </div>
</div>

</div>

<div class="flex items-center justify-center">
  <img src="/saltin-astrand.png" class="rounded-lg shadow-md" style="height: 26rem; width: auto; border: 1px solid rgba(44, 47, 101, 0.1);" />
</div>

</div>

---
layout: default
---

# David Costill <span class="text-base font-normal text-gray-400 ml-2">Ball State University, 1970s–80s</span>

<div class="flex gap-8 mt-4">

<div class="flex-1 min-w-0">

<div v-click class="flex items-start gap-2 mb-3">
  <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
  <span class="text-[0.85rem] text-gray-600">Pionnier de la <strong class="text-[var(--insep-navy)]">biopsie musculaire</strong> en science du sport — caractérisation systématique de la physiologie des coureurs élites</span>
</div>

<div v-click class="flex items-start gap-2 mb-4">
  <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
  <span class="text-[0.85rem] text-gray-600">VO₂max, types de fibres, activités enzymatiques — première <strong class="text-[var(--insep-navy)]">cartographie complète</strong> du coureur d'endurance</span>
</div>

<div v-click class="px-5 py-4 rounded-xl mb-5" style="background: linear-gradient(135deg, rgba(44,47,101,0.04) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-sm font-700 leading-relaxed" style="color: var(--insep-navy);">
    La performance en marathon corrèle avec <span style="color: var(--insep-gold-dark, #A07D45);">l'économie de course</span> et le <span style="color: var(--insep-gold-dark, #A07D45);">seuil lactique</span> — pas seulement le VO₂max
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-sm font-700" style="color: var(--insep-navy);">Costill a montré pourquoi le plafond seul ne suffit pas</div>
  <div class="text-xs text-gray-400 mt-1.5 leading-relaxed">
    <a href="https://pubmed.ncbi.nlm.nih.gov/4774203/" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Costill, Thomason & Roberts (1973), <em>Med Sci Sports</em> 5(4):248-252</a>
    &nbsp;·&nbsp;
    <a href="https://pubmed.ncbi.nlm.nih.gov/530025/" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Farrell, Wilmore, Coyle, Billing & Costill (1979), <em>Med Sci Sports</em> 11(4):338-344</a>
  </div>
</div>

</div>

<div class="flex-shrink-0 flex items-start">
  <img src="/costill-book.jpg" class="w-40 rounded-lg shadow-lg" style="opacity: 0.85;" />
</div>

</div>

---
layout: section
---

# Modèles de la performance en endurance

<!--
Transition depuis Partie 1.
On a vu les athlètes, les records, les animaux, les pionniers — maintenant on construit le cadre conceptuel.
Ce cadre vous servira pendant TOUT le module.
-->

---
layout: default
---

# Quel facteur est le plus important ?

<div class="flex flex-col items-center justify-center gap-6 mt-8">

<div class="text-center text-gray-500 text-sm mb-2">
  Reprenons la question de la Partie 1...
</div>

<div class="text-center text-lg font-semibold" style="color: var(--insep-navy); max-width: 36rem; line-height: 1.5;">
  « Quel facteur détermine le plus la performance en endurance — et la réponse dépend-elle du sport et de la distance ? »
</div>

<div class="flex gap-6 mt-6">

<div v-click class="px-6 py-4 rounded-lg text-center cursor-default" style="background: rgba(197, 36, 61, 0.08); border: 2px solid rgba(197, 36, 61, 0.2); min-width: 10rem;">
  <div class="text-2xl font-800" style="color: var(--insep-red);">VO₂max</div>
  <div class="text-xs text-gray-500 mt-1">Le plafond aérobie</div>
</div>

<div v-click class="px-6 py-4 rounded-lg text-center cursor-default" style="background: rgba(44, 47, 101, 0.06); border: 2px solid rgba(44, 47, 101, 0.15); min-width: 10rem;">
  <div class="text-2xl font-800" style="color: var(--insep-navy);">Seuil</div>
  <div class="text-xs text-gray-500 mt-1">La fraction soutenable</div>
</div>

<div v-click class="px-6 py-4 rounded-lg text-center cursor-default" style="background: rgba(197, 159, 105, 0.1); border: 2px solid rgba(197, 159, 105, 0.25); min-width: 10rem;">
  <div class="text-2xl font-800" style="color: var(--insep-gold-dark, #A07D45);">Économie</div>
  <div class="text-xs text-gray-500 mt-1">Le coût métabolique</div>
</div>

</div>

<div class="absolute bottom-4 left-8 right-8 text-center text-[10px] opacity-50">
  <a href="https://doi.org/10.1113/jphysiol.2007.143834" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">
    Joyner & Coyle (2008), <em>J Physiol</em> 586(1):35–44
  </a>
</div>

</div>

---
clicks: 7
---

# VO₂max — la cylindrée du moteur aérobie

<div class="flex flex-col gap-2" style="height: calc(100% - 5rem);">

<div class="bg-blue-50 rounded-xl p-3">
  <div class="text-sm">Le <strong>débit maximal d'oxygène</strong> que le corps peut prélever, transporter et utiliser lors d'un exercice intense.</div>
</div>

<div v-click="1" class="grid grid-cols-2 gap-3">
  <div class="bg-amber-50 border border-amber-200 rounded-lg p-2.5">
    <div class="font-bold text-xs" style="color: var(--insep-blue);">Valeur absolue → L/min</div>
    <div class="text-[11px] opacity-70 mt-1">Volume total d'O₂ consommé par minute</div>
    <div class="text-[11px] opacity-50 mt-0.5">Ex : 4.5 L/min</div>
  </div>
  <div class="bg-amber-50 border border-amber-200 rounded-lg p-2.5">
    <div class="font-bold text-xs" style="color: var(--insep-blue);">Valeur relative → mL/min/kg</div>
    <div class="text-[11px] opacity-70 mt-1">Rapportée au poids corporel</div>
    <div class="text-[11px] opacity-50 mt-0.5">Ex : 60 mL/min/kg</div>
  </div>
</div>

<div class="flex-1 mt-1">
  <ValueReveal :step="Math.max(0, $clicks - 1)" :items="[
    { label: 'Sédentaire (H)', value: 38, unit: 'mL/min/kg' },
    { label: 'Actif récréatif (H)', value: 45, unit: 'mL/min/kg' },
    { label: 'Triathlète club (H)', value: 57, unit: 'mL/min/kg' },
    { label: 'Triathlète élite (H)', value: 73, unit: 'mL/min/kg' },
    { label: 'Élite ski de fond (H)', value: 88, unit: 'mL/min/kg' },
  ]" :max="100" />
</div>

<div class="ref-line text-[9px] opacity-60">
  ACSM ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/2405832/" target="_blank">Shvartz & Reibold 1990, <em>Aviat Space Environ Med</em></a> ·
  <a href="https://doi.org/10.4100/jhse.2011.62.01" target="_blank">Millet et al. 2011, <em>J Hum Sport Exerc</em></a> ·
  <a href="https://doi.org/10.14814/phy2.13847" target="_blank">Gejl et al. 2018, <em>Physiol Rep</em></a> ·
  <a href="https://doi.org/10.1111/sms.12601" target="_blank">Holmberg 2015, <em>Scand J Med Sci Sports</em></a> ·
  <a href="https://doi.org/10.1007/s00421-011-2063-4" target="_blank">Sandbakk et al. 2012, <em>Eur J Appl Physiol</em></a> ·
  <a href="https://doi.org/10.1123/ijspp.2017-0441" target="_blank">Haugen et al. 2018, <em>Int J Sports Physiol Perform</em></a>
</div>

</div>

<!-- Modal overlay — tableau complet -->
<div v-click="7" class="absolute inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
<div class="bg-white rounded-xl shadow-2xl p-5 max-w-lg w-full">
<table class="text-xs border-collapse w-full">
  <thead>
    <tr style="background: var(--insep-blue); color: white;">
      <th class="py-1.5 px-3 text-left rounded-tl-lg font-semibold">Profil</th>
      <th class="py-1.5 px-3 text-right font-semibold">Hommes</th>
      <th class="py-1.5 px-3 text-right rounded-tr-lg font-semibold">Femmes</th>
    </tr>
  </thead>
  <tbody class="text-gray-700">
    <tr class="bg-white">
      <td class="py-1 px-3 border-b border-gray-100">Sédentaire</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">35–40</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">27–32</td>
    </tr>
    <tr class="bg-gray-50">
      <td class="py-1 px-3 border-b border-gray-100">Actif récréatif</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">40–50</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">35–42</td>
    </tr>
    <tr class="bg-white">
      <td class="py-1 px-3 border-b border-gray-100">Triathlète club</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">55–60</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">48–54</td>
    </tr>
    <tr class="bg-gray-50">
      <td class="py-1 px-3 border-b border-gray-100">Triathlète élite</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">68–78</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">58–65</td>
    </tr>
    <tr class="bg-white">
      <td class="py-1 px-3 border-b border-gray-100">Élite cyclisme (Grand Tour)</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">80–90</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">65–72</td>
    </tr>
    <tr class="bg-gray-50">
      <td class="py-1 px-3 border-b border-gray-100">Élite ski de fond</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">80–96</td>
      <td class="py-1 px-3 border-b border-gray-100 text-right font-mono">65–75</td>
    </tr>
    <tr class="bg-white">
      <td class="py-1 px-3 rounded-bl-lg">Records documentés</td>
      <td class="py-1 px-3 text-right font-mono">~97 <span class="opacity-50">(<a href="https://pubmed.ncbi.nlm.nih.gov/31194601/" target="_blank">Svendsen</a>)</span></td>
      <td class="py-1 px-3 rounded-br-lg text-right font-mono">~77 <span class="opacity-50">(Johaug*)</span></td>
    </tr>
  </tbody>
</table>
<div class="text-[9px] opacity-40 text-center mt-1">*Johaug : rapports fédération/médias, pas de publication peer-reviewed · Valeurs en mL/min/kg</div>
</div>
</div>

<!--
En triathlon, on utilise surtout le relatif parce qu'on porte son poids en course et en montée. Mais en natation et vélo plat, l'absolu compte aussi.
Clic 1 : boîtes absolu/relatif. Clics 2-6 : quiz ValueReveal, demander à main levée "qui pense que c'est au-dessus de 50 ?" etc.
Clic 7 : modal avec le tableau complet H+F pour référence.
Insister sur la différence absolu vs relatif — c'est une source de confusion fréquente.
-->

---
layout: default
---

# VO₂max de 101 — record du monde ?

<div class="flex items-center justify-center" style="height: calc(100% - 5rem);">
<div class="grid grid-cols-[220px_1fr] gap-8 items-center max-w-2xl mx-auto">

<div class="flex flex-col items-center">
  <iframe src="https://www.instagram.com/p/DUEGZ0hjLx8/embed/"
    width="220" height="320" frameborder="0" scrolling="no"
    allowtransparency="true" style="border-radius: 12px; border: 1px solid #eee;"></iframe>
</div>

<div class="flex flex-col justify-center">
  <div class="text-xl font-bold leading-snug mb-4">
    Un champion olympique de triathlon affiche
    <span style="color: var(--insep-blue);">101 mL/min/kg</span>
    sur Instagram.
  </div>
  <div v-click class="text-lg opacity-70 leading-relaxed">
    Record du monde ?<br>
    Ou <strong>artefact méthodologique</strong> ?
  </div>
  <div v-click class="bg-amber-50 rounded-lg p-3 mt-4 border-l-4 border-amber-400">
    <ul class="text-xs opacity-80 space-y-0.5 ml-4">
      <li>Physiologiquement possible mais à l'extrême limite</li>
      <li>Sans protocole publié (appareil, moyennage, vérification) → <strong>scientifiquement non interprétable</strong></li>
      <li>Record le mieux documenté : ~97 mL/min/kg (<a href="https://pubmed.ncbi.nlm.nih.gov/31194601/" target="_blank" class="border-b border-current">Svendsen — Rønnestad et al. 2019</a>)</li>
    </ul>
  </div>
</div>

</div>
</div>

<!--
ACCROCHE : Laisser le post Instagram parler de lui-même. Ne pas donner la réponse tout de suite — poser la question et laisser les stagiaires réagir 10-15 secondes.
Blummenfelt est champion olympique 2021 (Tokyo), champion du monde Ironman 2022. Les stagiaires le connaissent probablement.
Si pas d'internet à l'INSEP, montrer le screenshot de fallback dans /public/.
-->


---
layout: default
---

# Peut-on faire confiance à un chiffre de VO₂max ?

<div class="mt-3 px-16">

<table class="text-xs border-collapse w-full">
  <thead>
    <tr style="background: var(--insep-blue); color: white;">
      <th class="py-1 px-2 text-left rounded-tl-lg font-semibold">Facteur</th>
      <th class="py-1 px-2 text-right font-semibold">Impact potentiel</th>
      <th class="py-1 px-2 text-left rounded-tr-lg font-semibold">Exemple</th>
    </tr>
  </thead>
  <tbody class="text-gray-700">
    <tr v-click class="bg-white">
      <td class="py-0.5 px-2 border-b border-gray-100">Intervalle de moyennage (5s vs 30s vs 60s)</td>
      <td class="py-0.5 px-2 border-b border-gray-100 text-right font-mono font-bold">++++</td>
      <td class="py-0.5 px-2 border-b border-gray-100">92 → 101 avec moyennage 5s</td>
    </tr>
    <tr v-click class="bg-gray-50">
      <td class="py-0.5 px-2 border-b border-gray-100">Ergomètre (tapis vs vélo)</td>
      <td class="py-0.5 px-2 border-b border-gray-100 text-right font-mono font-bold">+++++</td>
      <td class="py-0.5 px-2 border-b border-gray-100">Tapis > vélo (recrutement musculaire)</td>
    </tr>
    <tr v-click class="bg-white">
      <td class="py-0.5 px-2 border-b border-gray-100">Précision de l'appareil</td>
      <td class="py-0.5 px-2 border-b border-gray-100 text-right font-mono font-bold">+++</td>
      <td class="py-0.5 px-2 border-b border-gray-100">15 appareils testés (Van Hooren 2023)</td>
    </tr>
    <tr v-click class="bg-gray-50">
      <td class="py-0.5 px-2 border-b border-gray-100">Masse corporelle (± 2 kg)</td>
      <td class="py-0.5 px-2 border-b border-gray-100 text-right font-mono font-bold">++</td>
      <td class="py-0.5 px-2 border-b border-gray-100">72 kg → 101 vs 74 kg → 98</td>
    </tr>
    <tr v-click class="bg-white">
      <td class="py-0.5 px-2 rounded-bl-lg">Conditions environnementales</td>
      <td class="py-0.5 px-2 text-right font-mono font-bold">+++</td>
      <td class="py-0.5 px-2 rounded-br-lg">Altitude, température, humidité</td>
    </tr>
  </tbody>
</table>

</div>

<p class="text-xs text-gray-500 mt-3 italic">→ Demain, nous examinerons certains de ces facteurs plus en détail lors de l'interprétation des données de test.</p>

<div class="ref-line mt-2 text-[9px] opacity-60">
  <a href="https://doi.org/10.1111/sms.13495" target="_blank">Martin-Rincon et al. 2019, <em>Scand J Med Sci Sports</em></a> ·
  <a href="https://doi.org/10.1111/sms.14490" target="_blank">Van Hooren et al. 2023, <em>Scand J Med Sci Sports</em></a> ·
  <a href="https://doi.org/10.1155/2016/3968393" target="_blank">Beltz et al. 2016, <em>J Sports Med</em></a> ·
  <a href="https://doi.org/10.1123/ijspp.2017-0441" target="_blank">Haugen et al. 2018, <em>Int J Sports Physiol Perform</em></a>
</div>

<!--
DÉTAIL MOYENNAGE : Martin-Rincon et al. (2019) montrent que les mêmes données brutes d'un test donnent des valeurs de 87 à 101+ selon l'intervalle de moyennage (breath-by-breath, 5s, 15s, 30s, 60s).
MASSE CORPORELLE : 2 kg de différence = la différence entre « exceptionnel » et « record du monde ». Blummenfelt ~72 kg officiel, mais la pesée du jour peut varier.
APPAREILS : Van Hooren et al. (2023) ont testé 15 systèmes CPET commerciaux et trouvé des erreurs allant jusqu'à 13 %.
PAS DE VÉRIFICATION : Pas de bout de vérification, pas de peer review = pas de preuve scientifique. C'est un post Instagram, pas une publication.
DIFFÉRENCES H/F : Le tableau slide 3 montre déjà l'écart. Si la question surgit, expliquer le ~10-15 % résiduel après normalisation masse maigre (hémoglobine, dimensions cardiaques).
-->


---
clicks: 4
---

<script setup>
import { ref } from 'vue'
const showCoutModal = ref(false)
</script>

# Même les meilleurs ne se résument pas à un chiffre

<div class="grid grid-cols-[0.9fr_1.1fr] gap-4 items-start" style="height: calc(100% - 5rem);">

<div style="height: 100%;">
  <JonesFigure5Inline />
</div>

<div class="relative" style="height: 100%;">

<!-- Breaking 2 photo — visible initially, disappears on click 1 -->
<div v-click-hide="1" class="absolute inset-0 flex flex-col items-center justify-center">
  <img src="/breaking2.jpg" class="rounded-xl shadow-lg object-cover" style="max-height: 80%; width: auto;" />
  <div class="text-xs opacity-40 mt-2 italic">Projet Nike « Breaking 2 » — Monza, 2017</div>
</div>

<!-- Detail boxes — appear from click 1 onwards -->
<div v-click="1" class="flex flex-col justify-center text-sm absolute inset-0">

<div class="text-xs opacity-50 mb-3 italic">
  16 coureurs du projet Nike « Breaking 2 » — dont le recordman du monde du marathon
</div>

<div v-click="2" class="bg-red-50 rounded-lg p-3 mb-2 border-l-3 border-red-400">
  <div class="font-bold text-xs mb-1" style="color: var(--insep-red, #C5243D);">VO₂peak : 62 à 84 mL/kg/min</div>
  <div class="text-xs opacity-80">22 mL/kg/min d'écart entre coureurs capables de courir sous 2 h au marathon</div>
</div>

<div v-click="3" class="bg-blue-50 rounded-lg p-3 mb-2 border-l-3" style="border-color: var(--insep-blue, #2C2F65);">
  <div class="font-bold text-xs mb-1" style="color: var(--insep-blue, #2C2F65);">Aucune variable isolée ne prédit la performance</div>
  <div class="text-xs opacity-80">Ni VO₂peak (r = −0.14), ni économie (r = −0.12), ni seuil (r = 0.10) ne corrèlent avec le chrono</div>
</div>

<div v-click="4" class="bg-amber-50 rounded-lg p-3 mb-2 border-l-3 border-amber-400">
  <div class="font-bold text-xs mb-1 text-amber-800 flex items-center gap-1">
    Plusieurs « recettes » pour courir sous 2 h
    <button @click.stop="showCoutModal = true" class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 hover:bg-amber-300 leading-tight">coût ?</button>
  </div>
  <div class="text-xs opacity-80">
    VO₂peak 76 + coût 191 → 88 % VO₂peak requis<br>
    VO₂peak 80 + coût 191 → 84 % VO₂peak requis<br>
    VO₂peak 76 + coût 180 → 83 % VO₂peak requis
  </div>
</div>

<div v-click="5" class="bg-gray-100 rounded-lg p-3">
  <div class="text-xs" style="color: var(--insep-blue, #2C2F65);">
    « Les variables physiologiques doivent être considérées <strong>en combinaison</strong>. »
  </div>
</div>

</div>
</div>
</div>

<!-- Modal: coût en O₂ computation -->
<div v-if="showCoutModal" class="absolute inset-0 flex items-center justify-center z-50" style="background: rgba(0,0,0,0.45);" @click="showCoutModal = false">
  <div class="bg-white rounded-xl p-5 shadow-2xl" style="min-width: 260px; max-width: 320px;" @click.stop>
    <div class="flex items-center justify-between mb-3">
      <span class="font-bold text-sm" style="color: var(--insep-blue, #2C2F65);">Coût en O₂ — comment ça se calcule ?</span>
      <button @click="showCoutModal = false" class="text-gray-400 hover:text-gray-700 text-xl leading-none ml-3">×</button>
    </div>
    <div class="bg-gray-50 rounded-lg p-3 mb-3 text-center font-mono text-xs" style="color: var(--insep-blue, #2C2F65);">
      Coût = VO₂ (mL/kg/min) ÷ vitesse (km/min)
    </div>
    <div class="text-xs text-gray-700 space-y-1.5">
      <p><strong>Exemple</strong> à 14 km/h en état stable :</p>
      <ul class="list-none space-y-0.5 pl-2">
        <li>VO₂ mesuré = 43 mL/kg/min</li>
        <li>Vitesse = 14 ÷ 60 = 0,233 km/min</li>
        <li class="font-bold" style="color: var(--insep-blue, #2C2F65);">Coût = 43 ÷ 0,233 = <span style="color: var(--insep-red, #C5243D);">184 mL/kg/km</span></li>
      </ul>
      <p class="text-gray-400 text-[10px] pt-1">Mesuré en plateau sous-maximal (60–80 % VO₂peak).<br>Élites : ~180–200 mL/kg/km.</p>
    </div>
  </div>
</div>

<div class="ref-line mt-1 text-[9px] opacity-60"><a href="https://pubmed.ncbi.nlm.nih.gov/33151776/" target="_blank">Jones et al. <em>J Appl Physiol</em> 130: 369–379, 2021</a> · Projet Nike « Breaking 2 » · n = 16</div>

<!--
SLIDE CLÉ — Appui scientifique pour la critique du « 101 ».
Jones et al. ont testé 16 des meilleurs marathoniens au monde (projet Breaking 2 de Nike).
Figure 5 montre la variabilité interindividuelle énorme dans les 3 déterminants (VO₂peak, %utilisation, coût en O₂).
Message principal : même parmi les meilleurs, la VO₂max varie de 62 à 84. Un seul chiffre ne veut rien dire.
Seulement 7/16 pouvaient maintenir un état stable à 21 km/h (allure marathon sub-2h).
Aucune variable seule ne corrèle avec le chrono → c'est la combinaison qui compte.
Transition : « Donc quand on voit 101 sur Instagram, la bonne question n'est pas combien mais comment mesurer, et surtout — qu'est-ce qu'on fait avec ce chiffre ? »
-->

---
layout: default
---

# Le principe de Fick

<div class="flex flex-col items-center justify-center" style="height: calc(100% - 5rem);">

<!-- Équation de Fick — centrée, grande -->
<div class="bg-gray-50 rounded-2xl px-12 py-8 mb-6 w-full max-w-2xl">
  <div class="text-xs opacity-50 mb-4 text-center">Équation de Fick</div>
  <div class="text-center text-4xl font-bold tracking-wide mb-6">
    <span style="color: var(--insep-blue);">VO₂</span>
    <span class="opacity-40 mx-2">=</span>
    <span style="color: #dc2626;">Q̇</span>
    <span class="opacity-40 mx-2">×</span>
    <span style="color: #0891b2;">Diff(a-v)O₂</span>
  </div>
  <div class="flex justify-center gap-10 text-sm">
    <div class="flex items-center gap-2">
      <span class="font-bold" style="color: #dc2626;">Q̇</span>
      <span class="opacity-70">= débit cardiaque = FC × VES</span>
    </div>
    <div class="flex items-center gap-2">
      <span class="font-bold" style="color: #0891b2;">Diff(a-v)O₂</span>
      <span class="opacity-70">= extraction musculaire d'O₂</span>
    </div>
  </div>
</div>

<!-- Détails des deux facteurs -->
<div v-click class="grid grid-cols-2 gap-5 w-full max-w-2xl">
  <div class="bg-red-50 rounded-xl p-4 border-l-4 border-red-400">
    <div class="text-sm font-bold mb-2" style="color: #dc2626;">Le facteur n°1 : le débit cardiaque</div>
    <ul class="text-xs opacity-80 space-y-1 ml-4">
      <li>Majorité de la variance de VO₂max entre individus</li>
      <li>C'est le <strong>VES</strong> qui fait la différence — la FC max est génétique</li>
      <li>Le VES augmente avec l'entraînement (dilatation ventriculaire)</li>
    </ul>
  </div>
  <div class="bg-cyan-50 rounded-xl p-4 border-l-4 border-cyan-400">
    <div class="text-sm font-bold mb-2" style="color: #0891b2;">L'extraction musculaire</div>
    <ul class="text-xs opacity-80 space-y-1 ml-4">
      <li>À l'effort max : extraction de 70–75 % (sédentaires) à <strong>90–93 %</strong> (entraînés en endurance)</li>
      <li>Plafond théorique ~95 % (limites diffusionnelles)</li>
      <li>Facteurs : capillarisation, densité mitochondriale, enzymes aérobies</li>
    </ul>
  </div>
</div>

</div>

<!-- Modal analogie plomberie -->
<div v-click class="absolute inset-0 flex items-center justify-center z-50" style="background: rgba(0,0,0,0.4);">
  <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-lg">
    <div class="text-lg font-bold mb-4" style="color: var(--insep-blue);">L'analogie de la plomberie</div>
    <div class="space-y-4 text-base">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl">🫀</div>
        <span><strong style="color: #dc2626;">Pompe</strong> = le cœur → <strong style="color: #dc2626;">Q̇</strong></span>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-xl">🔧</div>
        <span><strong>Tuyaux</strong> = les vaisseaux (transport)</span>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-xl">🏠</div>
        <span><strong style="color: #0891b2;">Pièces</strong> = les muscles → <strong style="color: #0891b2;">Diff(a-v)O₂</strong></span>
      </div>
    </div>
    <div class="mt-5 bg-gray-50 rounded-lg p-3 text-center text-sm opacity-70">
      Débit total = débit pompe × consommation pièces
    </div>
  </div>
</div>

<div class="ref-line">Levine 2008 · Cerettelli & Di Prampero 1987 · Hoogsteen et al. 2003 · Holloszy 2005 · Joyner & Coyle 2008 · <a href="https://pubmed.ncbi.nlm.nih.gov/32365270/" target="_blank">Skattebo et al. 2020</a></div>

<!--
Le cœur est la pompe, les muscles sont les consommateurs. Pour la plupart des gens, c'est la pompe qui limite — pas les muscles.
Présenter la plomberie d'abord, puis l'équation. Rendre ça concret.
Insister sur le VES : c'est la variable qui change avec l'entraînement. La FC max ne bouge quasiment pas.
-->

---
layout: default
---

# La chaîne de vélo — le couplage de Wasserman

<div class="grid grid-cols-5 gap-6 mt-4" style="height: calc(100% - 5rem);">

<div class="col-span-2 flex flex-col justify-center">
  <div class="bg-green-50 rounded-xl p-5">
    <div class="text-sm font-bold mb-3" style="color: var(--insep-blue);">Chaîne à 3 maillons</div>
    <div class="space-y-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-green-200 flex items-center justify-center font-bold text-green-700 text-sm">1</div>
        <div>
          <div class="font-bold text-sm">Poumons</div>
          <div class="text-xs opacity-60">Captent l'O₂ de l'air</div>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-red-200 flex items-center justify-center font-bold text-red-700 text-sm">2</div>
        <div>
          <div class="font-bold text-sm">Cœur + sang</div>
          <div class="text-xs opacity-60">Transportent l'O₂</div>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-amber-200 flex items-center justify-center font-bold text-amber-700 text-sm">3</div>
        <div>
          <div class="font-bold text-sm">Muscles</div>
          <div class="text-xs opacity-60">Utilisent l'O₂ (mitochondries)</div>
        </div>
      </div>
    </div>
    <div class="mt-4 text-xs opacity-70 text-center italic">La chaîne est aussi solide que son maillon le plus faible.</div>
  </div>
</div>

<div class="col-span-3 flex flex-col justify-center">

<div v-click class="space-y-2 mb-4">
  <div class="text-sm font-bold" style="color: var(--insep-blue);">Chez la plupart des individus</div>
  <ul class="text-xs opacity-80 space-y-1 ml-4">
    <li>Maillon limitant = le <strong>cœur</strong> (débit cardiaque)</li>
    <li>Poumons assurent 95–98 % de saturation artérielle en O₂ au niveau de la mer</li>
    <li>L'entraînement ne change pas significativement la structure pulmonaire</li>
  </ul>
</div>

<div v-click class="bg-amber-50 rounded-lg p-4 mb-4">
  <div class="text-sm font-bold" style="color: var(--insep-red);">Exception chez les élites</div>
  <ul class="text-xs opacity-80 space-y-1 ml-4 mt-2">
    <li>Certains élites : <strong>désaturation artérielle</strong> à l'effort maximal</li>
    <li>Rameurs élite : temps de transit pulmonaire raccourci par le haut débit cardiaque</li>
    <li>Skieurs de fond élite maintiennent une bonne saturation artérielle</li>
  </ul>
</div>

</div>

</div>

<div class="ref-line">
  <a href="https://pubmed.ncbi.nlm.nih.gov/6017656/" target="_blank">Wasserman et al. 1967</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/10647532/" target="_blank">Bassett & Howley 2000</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/16421282/" target="_blank">Saltin & Calbet 2006</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/16468127/" target="_blank">Wagner 2006</a>
</div>

<!--
Transition depuis Fick : « Maintenant imaginez une chaîne de vélo à 3 maillons… »
La transition entre A1 et A2 doit être fluide.
Pour les élites, le cas des rameurs est intéressant (désaturation) vs skieurs de fond (pas de désaturation).
Ne pas trop développer l'exception élite sauf si le groupe est demandeur.
-->

---
layout: default
---

# Le parcours de l'O₂ — de l'air aux mitochondries

<div class="mt-8">

<img v-click src="/o2_path.png" class="w-full" style="max-height: 140px; object-fit: contain;" />

<div v-click class="grid grid-cols-3 gap-4 mt-6">
  <div class="rounded-lg p-3 text-center" style="background: #dcfce7;">
    <div class="font-bold text-sm" style="color: var(--insep-blue);">Ventilation pulmonaire</div>
    <div class="text-xs opacity-70 mt-1">Rarement limitant<br />(sauf élite : désaturation artérielle<br />ou altitude)</div>
  </div>
  <div class="rounded-lg p-3 text-center" style="background: #fee2e2;">
    <div class="font-bold text-sm" style="color: var(--insep-red);">Transport convectif d'O₂</div>
    <div class="text-xs opacity-70 mt-1">Facteur limitant principal<br />(Q̇ = VES × FC, [Hb], CaO₂)</div>
  </div>
  <div class="rounded-lg p-3 text-center" style="background: #fef9c3;">
    <div class="font-bold text-sm" style="color: #92400e;">Extraction périphérique d'O₂</div>
    <div class="text-xs opacity-70 mt-1">Facteur complémentaire<br />(densité capillaire, diffusion<br />tissulaire, enzymes oxydatives)</div>
  </div>
</div>

<div v-click class="bg-gray-50 rounded-lg p-3 mt-4">
  <div class="text-xs font-semibold opacity-50 mb-2 uppercase tracking-wide">Questions ouvertes — impact de l'entraînement</div>
  <div class="grid grid-cols-3 gap-2 text-xs">
    <div class="text-center opacity-70">🫁 <span class="font-semibold">Ventilation</span><br/>L'entraînement renforce-t-il les muscles respiratoires ? Limite-t-il la désaturation à l'effort maximal ?</div>
    <div class="text-center opacity-70">❤️ <span class="font-semibold">Transport central</span><br/>Volume d'éjection systolique, [Hb], volémie : quelles adaptations ? Quelle plasticité ?</div>
    <div class="text-center opacity-70">💪 <span class="font-semibold">Extraction périphérique</span><br/>Capillarisation, densité mitochondriale, enzymes oxydatives : force vs endurance ?</div>
  </div>
</div>

</div>

<div class="ref-line mt-1">
  <a href="https://pubmed.ncbi.nlm.nih.gov/6017656/" target="_blank">Wasserman et al. 1967</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/8178973/" target="_blank">Wasserman 1994</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/2218094/" target="_blank">di Prampero & Ferretti 1990</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/8815793/" target="_blank">Wagner 1996</a>
</div>

<!--
Dérouler le schéma étape par étape en pointant l'image. Chaque organe correspond à un maillon de la « chaîne de Wasserman » (gears, 1967).

TERMINOLOGIE SCIENTIFIQUE :
- Ventilation pulmonaire → diffusion alvéolo-capillaire (gradient PA O₂ – PcO₂)
- Transport convectif = débit cardiaque (Q̇ = VES × FC) × contenu artériel en O₂ (CaO₂ = [Hb] × 1.34 × SaO₂)
- Extraction périphérique = différence artério-veineuse en O₂ (CaO₂ − Cv̄O₂) → dépend de la densité capillaire, de la conductance tissulaire en O₂ (diffusion capillaire→mitochondrie), et de la capacité oxydative mitochondriale

RÉFÉRENCES CLÉS :
- Wasserman et al. 1967 (J Appl Physiol) : schéma original des « engrenages » — ventilation, circulation, métabolisme musculaire
- Wasserman 1994 (Am J Physiol) : couplage respiration externe → cellulaire
- di Prampero & Ferretti 1990 (Respir Physiol) : modèle de conductance — ~70 % limitation centrale / ~30 % périphérique au niveau de la mer
- Wagner 1996 (Annu Rev Physiol) : modèle intégré — les 4 étapes contribuent (ventilation, diffusion alvéolaire, circulation, diffusion tissulaire)
- Bassett & Howley 2000 (Med Sci Sports Exerc) : synthèse en faveur de la limitation centrale
- Saltin & Calbet 2006 vs Wagner 2006 : débat Point/Counterpoint dans J Appl Physiol

« VO₂max = la capacité de toute cette chaîne. Fick nous dit *combien* on livre et *combien* on consomme. Wasserman nous dit *quel maillon* limite. Les deux visions sont complémentaires. »
TRANSITION : « Maintenant qu'on sait ce qu'est VO₂max et ce qui le détermine, voyons comment on le mesure concrètement. »
-->


---
layout: default
clicks: 6
---

# Les déterminants de la performance

<DeterminantsModel :step="$clicks" />

---
layout: default
---

# Durabilité...

<div class="flex flex-col gap-6 mt-6">

<div class="px-5 py-4 rounded-lg" style="border: 2px solid var(--insep-gold); background: rgba(197, 159, 105, 0.06);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Concept</div>
  <div class="text-sm leading-relaxed text-gray-600">
    La capacité à <strong>résister à la détérioration des fonctions physiologiques</strong> au cours d'un exercice prolongé. L'économie à la minute 10 ≠ l'économie à la minute 120.
  </div>
  <div class="text-xs text-gray-400 mt-2"><a href="https://doi.org/10.1007/s40279-021-01459-0" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Maunder et al. (2021), <em>Sports Med</em> 51:1619-1628</a></div>
</div>

<div class="flex flex-col gap-3">

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
  <span class="text-base mt-0.5" style="color: var(--insep-red);">?</span>
  <span class="text-sm" style="color: var(--insep-navy);">Le seuil lactique mesuré à la minute 20 d'un test tient-il à l'heure 3 d'un marathon ?</span>
</div>

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
  <span class="text-base mt-0.5" style="color: var(--insep-red);">?</span>
  <span class="text-sm" style="color: var(--insep-navy);">Si deux athlètes ont le même VO₂max et le même seuil, mais que l'un « tient » mieux — comment le mesurer ?</span>
</div>

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
  <span class="text-base mt-0.5" style="color: var(--insep-red);">?</span>
  <span class="text-sm" style="color: var(--insep-navy);">La durabilité est-elle une qualité entraînable ?</span>
</div>

</div>

<div v-click class="text-center text-sm italic mt-2" style="color: var(--insep-gold-dark, #A07D45);">
  On y reviendra...
</div>

</div>

---
layout: default
---

# <span style="font-size: 1.3em;">✉️</span> Vous avez du courrier <span class="text-base font-normal text-gray-400 ml-2">Boîte de réception — Département Sciences du Sport</span>

<div class="mt-3">
<div class="rounded-xl overflow-hidden" style="border: 1.5px solid rgba(44, 47, 101, 0.15); background: white;">
<div class="px-4 py-2 flex items-center gap-3" style="background: var(--insep-navy);">
<span class="text-xs text-white opacity-60 font-mono">insep.fr/sciences-du-sport/inbox</span>
<span class="ml-auto text-xs font-600 text-white opacity-80">5 non lus</span>
</div>
<div v-click class="flex items-center gap-4 px-5 py-3 cursor-pointer" style="border-bottom: 1px solid rgba(44, 47, 101, 0.08); background: rgba(44, 47, 101, 0.03);">
<div class="w-2 h-2 rounded-full flex-shrink-0" style="background: var(--insep-red);"></div>
<div class="flex-1 min-w-0">
<div class="flex items-baseline gap-2">
<span class="text-[0.82rem] font-700" style="color: var(--insep-navy);">Patrick Renaud</span>
<span class="text-[0.68rem] text-gray-400">— Entraîneur national cyclisme, FFC</span>
</div>
<div class="text-[0.78rem] text-gray-600 truncate mt-0.5">Bilan physiologique — retour de blessure Julien Moreau</div>
</div>
<span class="text-[0.65rem] text-gray-400 flex-shrink-0">09:14</span>
</div>
<div v-click class="flex items-center gap-4 px-5 py-3 cursor-pointer" style="border-bottom: 1px solid rgba(44, 47, 101, 0.08); background: rgba(44, 47, 101, 0.03);">
<div class="w-2 h-2 rounded-full flex-shrink-0" style="background: var(--insep-red);"></div>
<div class="flex-1 min-w-0">
<div class="flex items-baseline gap-2">
<span class="text-[0.82rem] font-700" style="color: var(--insep-navy);">Nadia Belkacem</span>
<span class="text-[0.68rem] text-gray-400">— Entraîneuse marathon, Athlé National</span>
</div>
<div class="text-[0.78rem] text-gray-600 truncate mt-0.5">Demande de bilan complet — Sarah Diallo, marathon</div>
</div>
<span class="text-[0.65rem] text-gray-400 flex-shrink-0">09:31</span>
</div>
<div v-click class="flex items-center gap-4 px-5 py-3 cursor-pointer" style="border-bottom: 1px solid rgba(44, 47, 101, 0.08); background: rgba(44, 47, 101, 0.03);">
<div class="w-2 h-2 rounded-full flex-shrink-0" style="background: var(--insep-red);"></div>
<div class="flex-1 min-w-0">
<div class="flex items-baseline gap-2">
<span class="text-[0.82rem] font-700" style="color: var(--insep-navy);">Thierry Marchand</span>
<span class="text-[0.68rem] text-gray-400">— Entraîneur pôle France judo, FFJDA</span>
</div>
<div class="text-[0.78rem] text-gray-600 truncate mt-0.5">Bilan aérobie — Kévin Lepetit, passage en -90 kg</div>
</div>
<span class="text-[0.65rem] text-gray-400 flex-shrink-0">10:02</span>
</div>
<div v-click class="flex items-center gap-4 px-5 py-3 cursor-pointer" style="border-bottom: 1px solid rgba(44, 47, 101, 0.08); background: rgba(44, 47, 101, 0.03);">
<div class="w-2 h-2 rounded-full flex-shrink-0" style="background: var(--insep-red);"></div>
<div class="flex-1 min-w-0">
<div class="flex items-baseline gap-2">
<span class="text-[0.82rem] font-700" style="color: var(--insep-navy);">Clément Vasseur</span>
<span class="text-[0.68rem] text-gray-400">— Entraîneur aviron, pôle olympique</span>
</div>
<div class="text-[0.78rem] text-gray-600 truncate mt-0.5">Puissance critique et stratégie de course — Maxime Lefèvre, 2000 m</div>
</div>
<span class="text-[0.65rem] text-gray-400 flex-shrink-0">10:18</span>
</div>
<div v-click class="flex items-center gap-4 px-5 py-3 cursor-pointer" style="background: rgba(44, 47, 101, 0.03);">
<div class="w-2 h-2 rounded-full flex-shrink-0" style="background: var(--insep-red);"></div>
<div class="flex-1 min-w-0">
<div class="flex items-baseline gap-2">
<span class="text-[0.82rem] font-700" style="color: var(--insep-navy);">Isabelle Morin</span>
<span class="text-[0.68rem] text-gray-400">— Entraîneuse triathlon, FFTRI</span>
</div>
<div class="text-[0.78rem] text-gray-600 truncate mt-0.5">Problème en course à pied — Lucas Gauthier, distance olympique</div>
</div>
<span class="text-[0.65rem] text-gray-400 flex-shrink-0">10:45</span>
</div>
</div>
</div>
<div class="mt-3 text-center text-xs text-gray-400 italic">
Chaque groupe reçoit un seul email. Vous ne connaîtrez les autres cas qu'au moment des présentations orales.
</div>

---
layout: default
---

# Première exploration <span class="text-base font-normal text-gray-400 ml-2">~20 min en groupe</span>

<div class="grid grid-cols-[1fr_1.6fr] gap-8 mt-4">

<div>
  <div class="px-4 py-3 rounded-xl mb-4" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.25);">
    <div class="flex items-center gap-2 mb-2">
      <span style="font-size: 1.4rem;">✉️</span>
      <span class="text-sm font-700" style="color: var(--insep-navy);">Lisez l'email de votre coach</span>
    </div>
    <div class="text-xs text-gray-500 leading-relaxed">
      Prenez le temps de bien comprendre la situation, le contexte sportif et la demande spécifique.
    </div>
  </div>

  <div class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
    <div class="text-xs font-700" style="color: var(--insep-navy);">Restitution</div>
    <div class="text-xs text-gray-500 mt-1 leading-relaxed">Chaque groupe présente un <strong>résumé de 1 min</strong> de sa réflexion initiale.</div>
  </div>
</div>

<div>
  <div class="text-xs font-600 uppercase tracking-widest mb-3" style="color: var(--insep-gold);">Questions au tableau</div>

  <div class="flex flex-col gap-3">
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);">Que doit savoir le coach <strong>exactement</strong> ?</span>
    </div>
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);">Quels <strong>tests</strong> pourraient répondre à sa question ?</span>
    </div>
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);">Quelles <strong>métriques</strong> allez-vous rapporter ?</span>
    </div>
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05);">
      <span class="text-[var(--insep-red)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);">Qu'est-ce que vous <strong>ne savez pas encore</strong> ?</span>
    </div>
  </div>
</div>

</div>

---
layout: default
---

# Labo - ESEVW <span class="text-base font-normal text-gray-400 ml-2">Équipement INSEP</span>

<div class="grid grid-cols-3 gap-x-4 gap-y-1 mt-2">

<div class="flex flex-col items-center">
  <div class="w-full rounded-lg overflow-hidden shadow" style="height: 130px;">
    <img src="/quarck-cosmed.png" class="w-full h-full object-cover" />
  </div>
  <div class="text-[0.65rem] font-700 mt-1" style="color: var(--insep-navy);">Quark CPET</div>
</div>

<div class="flex flex-col items-center">
  <div class="w-full rounded-lg overflow-hidden shadow" style="height: 130px;">
    <img src="/k5-COSMED.png" class="w-full h-full object-cover" />
  </div>
  <div class="text-[0.65rem] font-700 mt-1" style="color: var(--insep-navy);">K5 Portable</div>
</div>

<div class="flex flex-col items-center">
  <div class="w-full rounded-lg overflow-hidden shadow" style="height: 130px;">
    <img src="/tapis-cosmos.jpg" class="w-full h-full object-cover" />
  </div>
  <div class="text-[0.65rem] font-700 mt-1" style="color: var(--insep-navy);">Tapis Cosmos</div>
</div>

<div class="flex flex-col items-center">
  <div class="w-full rounded-lg overflow-hidden shadow" style="height: 130px;">
    <img src="/labo-velo-ecran.jpg" class="w-full h-full object-cover" />
  </div>
  <div class="text-[0.65rem] font-700 mt-1" style="color: var(--insep-navy);">Lode Excalibur</div>
</div>

<div class="flex flex-col items-center">
  <div class="w-full rounded-lg overflow-hidden shadow" style="height: 130px;">
    <img src="/lactate-piqure.jpg" class="w-full h-full object-cover" />
  </div>
  <div class="text-[0.65rem] font-700 mt-1" style="color: var(--insep-navy);">Analyseur lactate</div>
</div>

<div class="flex flex-col items-center">
  <div class="w-full rounded-lg overflow-hidden shadow" style="height: 130px;">
    <img src="/table-equipement.jpg" class="w-full h-full object-cover" />
  </div>
  <div class="text-[0.65rem] font-700 mt-1" style="color: var(--insep-navy);">Matériel annexe</div>
</div>

</div>

<div class="mt-2 px-4 py-2 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs text-gray-500 leading-relaxed">
    <strong class="text-[var(--insep-navy)]">5 chaînes métaboliques</strong> · 2 tapis roulants · 2 Lode Excalibur · 2 ergomètres aviron · analyseurs lactate — <strong class="text-[var(--insep-navy)]">demain, vous touchez à tout.</strong>
  </div>
</div>

---
layout: section
---

# Préparation labo

<div class="text-lg opacity-70 mt-2">Sécurité, équipement & plan d'exploration</div>

---
layout: default
---

# Sécurité & bases d'utilisation <span class="text-base font-normal text-gray-400 ml-2">Règles non négociables</span>

<div class="grid grid-cols-2 gap-6 mt-4">

<div>
  <div class="text-xs font-600 uppercase tracking-widest mb-3" style="color: var(--insep-red);">Sécurité sujet</div>

  <div class="flex flex-col gap-2.5">
    <div class="flex items-start gap-3 px-3 py-2.5 rounded-lg" style="background: rgba(197, 36, 61, 0.06);">
      <span class="text-[var(--insep-red)] mt-0.5 text-sm font-700">01</span>
      <span class="text-[0.82rem]" style="color: var(--insep-navy);">Consentement éclairé — informer le sujet du protocole, des risques et du droit d'arrêt à tout moment</span>
    </div>
    <div class="flex items-start gap-3 px-3 py-2.5 rounded-lg" style="background: rgba(197, 36, 61, 0.06);">
      <span class="text-[var(--insep-red)] mt-0.5 text-sm font-700">02</span>
      <span class="text-[0.82rem]" style="color: var(--insep-navy);">Critères d'arrêt — signes de détresse, demande du sujet</span>
    </div>
    <div class="flex items-start gap-3 px-3 py-2.5 rounded-lg" style="background: rgba(197, 36, 61, 0.06);">
      <span class="text-[var(--insep-red)] mt-0.5 text-sm font-700">03</span>
      <span class="text-[0.82rem]" style="color: var(--insep-navy);">Échauffement obligatoire — minimum 5 min, adaptation à l'ergomètre</span>
    </div>
  </div>
</div>

<div>
  <div class="text-xs font-600 uppercase tracking-widest mb-3" style="color: var(--insep-navy);">Équipement</div>

  <div class="flex flex-col gap-2.5">
    <div class="flex items-start gap-3 px-3 py-2.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-sm font-700">01</span>
      <span class="text-[0.82rem]" style="color: var(--insep-navy);">Calibration — gaz et volume <em>avant chaque test</em>, sans exception</span>
    </div>
    <div class="flex items-start gap-3 px-3 py-2.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-sm font-700">02</span>
      <span class="text-[0.82rem]" style="color: var(--insep-navy);">Masque & turbine — étanchéité vérifiée, taille adaptée, nez bien couvert</span>
    </div>
    <div class="flex items-start gap-3 px-3 py-2.5 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-sm font-700">03</span>
      <span class="text-[0.82rem]" style="color: var(--insep-navy);">Lactate — hygiène des mains, gants, lancettes à usage unique, élimination DASRI</span>
    </div>
  </div>
</div>

</div>

<div class="mt-4 px-4 py-2 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-red);">
  <div class="text-xs text-gray-500 leading-relaxed">
    <strong class="text-[var(--insep-red)]"></strong> En cas de doute, on arrête. La sécurité du sujet prime <em>toujours</em> sur le protocole.
  </div>
</div>

---
layout: default
---

# Plan d'exploration — Session 2 <span class="text-base font-normal text-gray-400 ml-2">~20 min en groupe</span>

<div class="grid grid-cols-[1fr_1.4fr] gap-8 mt-4">

<div>
  <div class="px-4 py-3 rounded-xl mb-4" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.25);">
    <div class="flex items-center gap-2 mb-2">
      <span style="font-size: 1.4rem;">🔬</span>
      <span class="text-sm font-700" style="color: var(--insep-navy);">Demain = exploration libre</span>
    </div>
    <div class="text-xs text-gray-500 leading-relaxed">
      Pas de protocole imposé. Vous découvrez le matériel, vous testez, vous apprenez par l'erreur. Mais arrivez avec un <strong>plan</strong>.
    </div>
  </div>

  <div class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
    <div class="text-xs font-700" style="color: var(--insep-navy);">Livrable</div>
    <div class="text-xs text-gray-500 mt-1 leading-relaxed">Plan d'exploration rédigé sur papier ou doc partagé — à montrer en début de Session 2.</div>
  </div>
</div>

<div>
  <div class="text-xs font-600 uppercase tracking-widest mb-3" style="color: var(--insep-gold);">Votre plan doit répondre à</div>

  <div class="flex flex-col gap-3">
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);"><strong>Quoi en premier ?</strong> — Quel test ou manipulation voulez-vous essayer en priorité ?</span>
    </div>
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);"><strong>Qui est le sujet ?</strong> — Un membre du groupe se porte volontaire pour le test pilote</span>
    </div>
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-gold)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);"><strong>Quelles mesures ?</strong> — VO₂, FC, lactate, RPE… que voulez-vous collecter et pourquoi ?</span>
    </div>
    <div v-click class="flex items-start gap-3 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05);">
      <span class="text-[var(--insep-red)] mt-0.5 text-lg">&#9670;</span>
      <span class="text-[0.85rem]" style="color: var(--insep-navy);"><strong>Quel ergomètre ?</strong> — Adapté à votre scénario coach (tapis, vélo, rameur…)</span>
    </div>
  </div>
</div>

</div>

---
layout: default
---

# Deadline <span class="text-base font-normal text-gray-400 ml-2">Avant la Session 2</span>

<div class="flex flex-col items-center mt-8">
  <div class="w-full max-w-2xl px-8 py-6 rounded-2xl" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.10) 100%); border: 2px solid rgba(197, 159, 105, 0.35);">
    <div class="flex items-center gap-4 mb-4">
      <span style="font-size: 2rem;">✉️</span>
      <div>
        <div class="text-lg font-700" style="color: var(--insep-navy);">Répondez à votre coach</div>
        <div class="text-sm text-gray-500">avant demain midi — Session 2</div>
      </div>
    </div>
    <div class="flex flex-col gap-2.5 ml-1">
      <div class="flex items-start gap-2.5">
        <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
        <span class="text-[0.85rem]" style="color: var(--insep-navy);">Identifiez les <strong>ambiguïtés</strong> dans la demande du coach</span>
      </div>
      <div class="flex items-start gap-2.5">
        <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
        <span class="text-[0.85rem]" style="color: var(--insep-navy);">Demandez les <strong>informations manquantes</strong></span>
      </div>
      <div class="flex items-start gap-2.5">
        <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
        <span class="text-[0.85rem]" style="color: var(--insep-navy);">Proposez une <strong>stratégie de test</strong> préliminaire</span>
      </div>
      <div class="flex items-start gap-2.5">
        <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
        <span class="text-[0.85rem]" style="color: var(--insep-navy);">Ton <strong>professionnel</strong> — vous êtes des scientifiques du sport à l'INSEP</span>
      </div>
    </div>
  </div>
  <div class="mt-6 px-4 py-2 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
    <div class="text-xs text-gray-500 leading-relaxed">
      <strong class="text-[var(--insep-red)]">Le coach répondra</strong> — avec de nouvelles questions, des résistances ou des idées reçues à déconstruire.
    </div>
  </div>
</div>

---
layout: cover
---

# Session 5
## VO₂max & Seuils : Physiologie & Essentiels

Jeudi 19 mars 2026

<div class="mt-12">

A. Morales

<div class="text-sm mt-1" style="color: rgba(255,255,255,0.6);">
Déterminants centraux & périphériques · Seuils lactiques & ventilatoires · MLSS
</div>

</div>

<!--
Slide d'ouverture de la journée.
"Bonjour à tous. Aujourd'hui on attaque le cœur du module — la physiologie du VO₂max et des seuils."
"Vous avez fait le labo en Session 2, vous avez vu ce que Johan vous a montré sur le dopage et la manipulation sanguine. Aujourd'hui, on met tout ça ensemble."
-->

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full flex items-center justify-center" style="background: #000;">
<div class="absolute inset-0" style="background: radial-gradient(ellipse at center, rgba(44,47,101,0.15) 0%, rgba(0,0,0,0.95) 100%);"></div>
<div class="relative z-10 flex gap-6 items-center justify-center h-full" style="padding: 2rem;">
  <div style="height: 85%; aspect-ratio: 9/16; border-radius: 12px; overflow: hidden; box-shadow: 0 0 30px rgba(197,159,105,0.15);">
    <iframe src="https://www.youtube.com/embed/QYQue7D_dDo?rel=0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 100%; height: 100%;"></iframe>
  </div>
  <div style="height: 85%; aspect-ratio: 9/16; border-radius: 12px; overflow: hidden; box-shadow: 0 0 30px rgba(197,159,105,0.15);">
    <iframe src="https://www.youtube.com/embed/YnqhFbl45zo?rel=0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 100%; height: 100%;"></iframe>
  </div>
</div>
</div>

---
layout: default
dark: true
---

<style scoped>
.slidev-layout.default {
  padding: 0 !important;
  overflow: hidden;
}
.slidev-layout h1,
.slidev-layout h1::after {
  display: none !important;
}
</style>

<div class="relative w-full h-full" style="background: #000;">
  <iframe
    src="https://www.youtube.com/embed/rNVTz4pKg8U?rel=0"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
    style="position: absolute; inset: 0; width: 100%; height: 100%;"
  ></iframe>
</div>

---
layout: section
---

# Vos questions, vos emails

De la pratique à la théorie

<!--
TRANSITION : "Avant de commencer le cours, revenons sur CE QUE VOUS avez vécu. Les questions que vous avez posées en Session 2 et les échanges avec vos coachs."
~20 min pour cette section d'ouverture.
-->

---
layout: default
---

# Retour du terrain <span class="text-base font-normal text-gray-400 ml-2">Questions de la Session 2</span>

<div class="grid grid-cols-2 gap-4 mt-4">

<div>
  <div class="text-xs font-600 uppercase tracking-widest mb-3" style="color: var(--insep-red);">Mesure & équipement</div>
  <div class="flex flex-col gap-2">
    <div v-click class="flex items-start gap-2 px-3 py-2 rounded-lg" style="background: rgba(197, 36, 61, 0.05);">
      <span class="text-[var(--insep-red)] mt-0.5">?</span>
      <span class="text-[0.82rem] text-gray-600">Que signifie le RER et pourquoi change-t-il pendant l'effort ?</span>
    </div>
    <div v-click class="flex items-start gap-2 px-3 py-2 rounded-lg" style="background: rgba(197, 36, 61, 0.05);">
      <span class="text-[var(--insep-red)] mt-0.5">?</span>
      <span class="text-[0.82rem] text-gray-600">Comment sait-on que le VO₂max est atteint ?</span>
    </div>
    <div v-click class="flex items-start gap-2 px-3 py-2 rounded-lg" style="background: rgba(197, 36, 61, 0.05);">
      <span class="text-[var(--insep-red)] mt-0.5">?</span>
      <span class="text-[0.82rem] text-gray-600">Pourquoi la VE augmente-t-elle brutalement à haute intensité ?</span>
    </div>
  </div>
</div>

<div>
  <div class="text-xs font-600 uppercase tracking-widest mb-3" style="color: var(--insep-navy);">Interprétation & protocole</div>
  <div class="flex flex-col gap-2">
    <div v-click class="flex items-start gap-2 px-3 py-2 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-navy)] mt-0.5">?</span>
      <span class="text-[0.82rem] text-gray-600">Les valeurs sont-elles comparables entre tapis et vélo ?</span>
    </div>
    <div v-click class="flex items-start gap-2 px-3 py-2 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-navy)] mt-0.5">?</span>
      <span class="text-[0.82rem] text-gray-600">Quelle durée de palier choisir ?</span>
    </div>
    <div v-click class="flex items-start gap-2 px-3 py-2 rounded-lg" style="background: rgba(44, 47, 101, 0.04);">
      <span class="text-[var(--insep-navy)] mt-0.5">?</span>
      <span class="text-[0.82rem] text-gray-600">Quand exactement prélever le lactate ?</span>
    </div>
  </div>
</div>

</div>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: linear-gradient(135deg, rgba(44,47,101,0.04) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-sm font-700" style="color: var(--insep-navy);">
    Vous avez lutté avec l'équipement. Vous avez vu des données que vous ne compreniez pas encore. Aujourd'hui, on comble les lacunes.
  </div>
</div>

---
layout: default
---

# Ce que vos coachs ont révélé <span class="text-base font-normal text-gray-400 ml-2">Idées reçues à déconstruire</span>

<div class="flex flex-col gap-3 mt-4">

<div v-click class="grid grid-cols-[auto_1fr_auto] gap-4 items-center px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <span class="text-2xl">🚴</span>
  <div>
    <div class="text-[0.82rem] font-600" style="color: var(--insep-navy);">« On utilise 220 − âge pour les zones d'entraînement »</div>
    <div class="text-xs text-gray-400 mt-0.5">Coach G1 — Patrick Renaud</div>
  </div>
  <span class="text-xs px-2 py-0.5 rounded-full" style="background: rgba(197, 36, 61, 0.1); color: var(--insep-red); font-weight: 600;">FCmax</span>
</div>

<div v-click class="grid grid-cols-[auto_1fr_auto] gap-4 items-center px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <span class="text-2xl">🏃‍♀️</span>
  <div>
    <div class="text-[0.82rem] font-600" style="color: var(--insep-navy);">« Son VO₂max était à 68 — c'est ça le problème »</div>
    <div class="text-xs text-gray-400 mt-0.5">Coach G2 — Nadia Belkacem</div>
  </div>
  <span class="text-xs px-2 py-0.5 rounded-full" style="background: rgba(44, 47, 101, 0.08); color: var(--insep-navy); font-weight: 600;">Big Three</span>
</div>

<div v-click class="grid grid-cols-[auto_1fr_auto] gap-4 items-center px-4 py-3 rounded-lg" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <span class="text-2xl">🥋</span>
  <div>
    <div class="text-[0.82rem] font-600" style="color: var(--insep-navy);">« Il faut qu'il tienne au-dessus de 4 mmol/L »</div>
    <div class="text-xs text-gray-400 mt-0.5">Coach G3 — Thierry Marchand</div>
  </div>
  <span class="text-xs px-2 py-0.5 rounded-full" style="background: rgba(197, 159, 105, 0.12); color: var(--insep-gold-dark, #A07D45); font-weight: 600;">OBLA</span>
</div>

<div v-click class="grid grid-cols-[auto_1fr_auto] gap-4 items-center px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <span class="text-2xl">🚣</span>
  <div>
    <div class="text-[0.82rem] font-600" style="color: var(--insep-navy);">« Le VO₂max reste le facteur clé, que ce soit sur 1500 ou 2000 m »</div>
    <div class="text-xs text-gray-400 mt-0.5">Coach G4 — Clément Vasseur</div>
  </div>
  <span class="text-xs px-2 py-0.5 rounded-full" style="background: rgba(44, 47, 101, 0.08); color: var(--insep-navy); font-weight: 600;">Anaérobie</span>
</div>

<div v-click class="grid grid-cols-[auto_1fr_auto] gap-4 items-center px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <span class="text-2xl">🏊</span>
  <div>
    <div class="text-[0.82rem] font-600" style="color: var(--insep-navy);">« L'économie de course, c'est une caractéristique fixe »</div>
    <div class="text-xs text-gray-400 mt-0.5">Coach G5 — Isabelle Morin</div>
  </div>
  <span class="text-xs px-2 py-0.5 rounded-full" style="background: rgba(197, 36, 61, 0.1); color: var(--insep-red); font-weight: 600;">Économie</span>
</div>

</div>

---
layout: section
---

# Partie 1 — VO₂max

Déterminants centraux & périphériques

<!--
TRANSITION : "Passons au contenu. Première partie : le VO₂max. En Session 1 on a vu la cascade de l'O₂ et l'équation de Fick. Aujourd'hui on va en profondeur."
~1h20 pour cette partie.
-->

---
layout: default
---

# Rappel — L'équation de Fick

<div class="flex flex-col items-center justify-center gap-6" style="height: calc(100% - 5rem);">

<div class="bg-gray-50 rounded-2xl px-12 py-6 w-full max-w-2xl">
  <div class="text-center text-3xl font-bold tracking-wide">
    <span style="color: var(--insep-navy);">VO₂max</span>
    <span class="opacity-40 mx-2">=</span>
    <span style="color: #dc2626;">Q̇<sub>max</sub></span>
    <span class="opacity-40 mx-2">×</span>
    <span style="color: #0891b2;">Diff(a-v)O₂<sub>max</sub></span>
  </div>
  <div class="flex justify-center gap-10 text-sm mt-4">
    <div class="flex items-center gap-2">
      <span class="font-bold" style="color: #dc2626;">Q̇</span>
      <span class="opacity-70">= FC × VES</span>
    </div>
    <div class="flex items-center gap-2">
      <span class="font-bold" style="color: #0891b2;">Diff(a-v)O₂</span>
      <span class="opacity-70">= extraction d'O₂</span>
    </div>
  </div>
</div>

<div v-click class="grid grid-cols-2 gap-6 w-full max-w-2xl">
  <div class="px-5 py-4 rounded-xl text-center" style="background: rgba(220, 38, 38, 0.06); border: 1.5px solid rgba(220, 38, 38, 0.15);">
    <div class="text-sm font-700 mb-1" style="color: #dc2626;">Central = livraison</div>
    <div class="text-xs text-gray-500">Cœur, sang, hémoglobine</div>
    <div class="text-xs text-gray-400 mt-1 italic">~ 70-75 % de la variance</div>
  </div>
  <div class="px-5 py-4 rounded-xl text-center" style="background: rgba(8, 145, 178, 0.06); border: 1.5px solid rgba(8, 145, 178, 0.15);">
    <div class="text-sm font-700 mb-1" style="color: #0891b2;">Périphérique = utilisation</div>
    <div class="text-xs text-gray-500">Capillaires, mitochondries, enzymes</div>
    <div class="text-xs text-gray-400 mt-1 italic">~ 25-30 % de la variance</div>
  </div>
</div>

<div v-click class="px-5 py-3 rounded-lg w-full max-w-2xl" style="background: rgba(197, 159, 105, 0.08); border-left: 3px solid var(--insep-gold);">
  <div class="text-sm" style="color: var(--insep-navy);">
    <strong>Connexion Johan (S3-S4)</strong> : la manipulation de l'hémoglobine (EPO, transfusions) augmente le transport d'O₂ → augmente le VO₂max. <em>Parce que c'est le côté central qui limite.</em>
  </div>
</div>

</div>

---
layout: default
---

# Fréquence cardiaque maximale <span class="text-base font-normal text-gray-400 ml-2">Le terme NON entraînable</span>

<div class="grid grid-cols-[1fr_1fr] gap-6 mt-4">

<div>

<div v-click class="flex flex-col gap-3 mb-4">
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.82rem] text-gray-600"><strong class="text-[var(--insep-navy)]">Génétiquement déterminée</strong> — l'entraînement ne l'augmente pas</span>
  </div>
  <div class="flex items-start gap-2">
    <span class="text-[var(--insep-gold)] mt-0.5">&#9670;</span>
    <span class="text-[0.82rem] text-gray-600">Diminue avec l'âge : <strong>~1 bpm/an</strong> (mais variabilité énorme)</span>
  </div>
</div>

<div v-click class="px-4 py-4 rounded-xl mb-4" style="background: rgba(197, 36, 61, 0.06); border: 2px solid rgba(197, 36, 61, 0.15);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-red);">La formule 220 − âge</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Origine : Fox et al. (1971) — simple régression linéaire<br/>
    <strong>Écart-type : ± 10–12 bpm</strong> autour de la valeur prédite
  </div>
  <div class="mt-2 text-xs italic text-gray-400">
    Pour un athlète de 24 ans : 196 ± 12 → FCmax réelle entre 184 et 208
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(197, 159, 105, 0.08); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs" style="color: var(--insep-navy);">
    <strong>Coach G1</strong> utilise 220 − âge → maintenant vous savez pourquoi c'est <strong>inadapté pour la prescription individuelle</strong>.
  </div>
</div>

</div>

<div>

<div v-click class="px-5 py-5 rounded-xl h-full flex flex-col justify-center" style="background: linear-gradient(135deg, rgba(44,47,101,0.04) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-gold-dark, #A07D45);">Implication pratique</div>
  <div class="text-lg font-800 leading-snug mb-4" style="color: var(--insep-navy);">
    La FCmax doit être <em>mesurée</em>, pas estimée.
  </div>
  <div class="text-sm text-gray-600 leading-relaxed">
    Un test maximal avec des critères d'atteinte (plateau VO₂, RER ≥ 1.10, RPE ≥ 18) est le seul moyen fiable de déterminer la FCmax individuelle.
  </div>
  <div class="mt-4 text-xs text-gray-400">
    <a href="https://doi.org/10.1016/s0735-1097(00)01054-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Tanaka et al. (2001), <em>J Am Coll Cardiol</em> 37(1):153-156</a>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Pourquoi la FCmax est-elle génétique ? <span class="text-base font-normal text-gray-400 ml-2">Les preuves</span>

<div class="grid grid-cols-[3fr_2fr] gap-4 mt-3">

<div class="flex flex-col gap-3">

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-sm font-700 mb-1.5" style="color: var(--insep-navy);">Héritabilité</div>
  <div class="flex flex-col gap-1">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">Études de jumeaux : h² ≈ 0.80–0.86</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">Étude HERITAGE (familles) : h² ≈ 0.47–0.56</span>
    </div>
  </div>
</div>

<div v-click class="px-4 py-3 rounded-xl" style="background: rgba(197, 36, 61, 0.06); border: 2px solid rgba(197, 36, 61, 0.15);">
  <div class="text-sm font-700 mb-1.5" style="color: var(--insep-red);">HERITAGE : le test expérimental</div>
  <div class="flex flex-col gap-1">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">750 sédentaires, 20 semaines d'entraînement standardisé</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">VO₂max : <strong>+15–20 %</strong> (variabilité énorme)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">FCmax : <strong>−2 à −4 bpm seulement</strong> (= erreur de mesure)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">Même stimulus → réponse radicalement différente entre VES et FCmax</span>
    </div>
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(197, 159, 105, 0.08); border-left: 3px solid var(--insep-gold);">
  <div class="text-sm font-700 mb-1.5" style="color: var(--insep-gold-dark, #A07D45);">Tanaka : la preuve épidémiologique</div>
  <div class="flex flex-col gap-1">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">Méta-analyse : 351 études, 18 712 sujets</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">FCmax = <strong>208 − 0.7 × âge</strong> (pas 220 − âge)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">Droite de régression <strong>identique</strong> chez entraînés et sédentaires</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-[0.78rem] text-gray-600">Si la FCmax était entraînable, ces droites divergeraient</span>
    </div>
  </div>
</div>

</div>

<div v-click class="flex items-center justify-center">
  <img src="/Tanaka_fig.jpg" class="rounded-lg shadow-md max-h-[380px]" alt="Tanaka et al. — FCmax vs âge, régression identique hommes/femmes" />
</div>

</div>

<div class="mt-2 text-[0.65rem] text-gray-400 leading-relaxed">
  <a href="https://doi.org/10.1016/s0735-1097(00)01054-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Tanaka et al. (2001), <em>JACC</em> 37(1):153-156</a> ·
  <a href="https://doi.org/10.1038/s41467-018-04148-1" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Ramirez et al. (2018), <em>Nat Commun</em> 9:1947</a> ·
  <a href="https://doi.org/10.1097/00005768-200101000-00017" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Wilmore et al. (2001), <em>Med Sci Sports Exerc</em> 33(1):107-116</a> ·
  <a href="https://doi.org/10.1055/s-2005-837628" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">An et al. (2006), <em>Int J Sports Med</em> 27(1):31-36</a>
</div>

---
layout: default
---

# Volume d'éjection systolique <span class="text-base font-normal text-gray-400 ml-2">Le terme entraînable</span>

<div class="mt-3">

<div class="grid grid-cols-[1fr_170px] gap-4">

<div>

<div v-click class="px-5 py-3 rounded-xl mb-4" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
  <div class="text-sm leading-relaxed" style="color: var(--insep-navy);">
    Si la FC<sub>max</sub> est fixe, alors <strong>améliorer Q̇<sub>max</sub> = améliorer le VES</strong>. C'est la variable clé de l'adaptation à l'entraînement.
  </div>
</div>

<div class="grid grid-cols-2 gap-4">

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(220, 38, 38, 0.05); border-left: 3px solid rgba(220, 38, 38, 0.3);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: #dc2626;">Mécanisme de Frank-Starling</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Précharge ↑ → volume télédiastolique ↑ → étirement des fibres → contraction plus puissante → VES ↑
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid rgba(44, 47, 101, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Remodelage cardiaque</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Hypertrophie excentrique : dilatation ventriculaire → VTD ↑ → VES ↑ au repos et à l'effort.
  </div>
</div>

</div>

</div>

<div class="flex items-center justify-center">
  <img src="/heart.jpg" class="w-full rounded-lg opacity-90" style="filter: drop-shadow(0 2px 6px rgba(0,0,0,0.1));" />
</div>

</div>

<div v-click class="grid grid-cols-3 gap-3 mt-4">
  <div class="px-4 py-4 rounded-lg text-center" style="background: rgba(148, 163, 184, 0.08); border: 1px solid rgba(148, 163, 184, 0.15);">
    <div class="font-black text-2xl" style="color: #94a3b8;">~70</div>
    <div class="text-[0.7rem] text-gray-400 mt-1">mL/battement</div>
    <div class="text-xs text-gray-500 mt-0.5">Sédentaire</div>
  </div>
  <div class="px-4 py-4 rounded-lg text-center" style="background: rgba(44, 47, 101, 0.06); border: 1px solid rgba(44, 47, 101, 0.12);">
    <div class="font-black text-2xl" style="color: var(--insep-navy);">~120</div>
    <div class="text-[0.7rem] text-gray-400 mt-1">mL/battement</div>
    <div class="text-xs text-gray-500 mt-0.5">Entraîné en endurance</div>
  </div>
  <div class="px-4 py-4 rounded-lg text-center" style="background: rgba(197, 159, 105, 0.08); border: 1px solid rgba(197, 159, 105, 0.2);">
    <div class="font-black text-2xl" style="color: var(--insep-gold-dark, #A07D45);">~200</div>
    <div class="text-[0.7rem] text-gray-400 mt-1">mL/battement</div>
    <div class="text-xs text-gray-500 mt-0.5">Élite mondial</div>
  </div>
</div>

<div v-click class="mt-4 px-4 py-2.5 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs text-gray-600 leading-relaxed">
    <strong class="text-[var(--insep-navy)]">Débat classique vs moderne</strong> : le VES plafonne-t-il à ~50% VO₂max (Åstrand) ou continue-t-il d'augmenter jusqu'au max chez les élites ?
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1249/00005768-199409000-00008" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Gledhill et al. (1994), <em>Med Sci Sports Exerc</em> 26(9):1116-1121</a>
  </div>
</div>

</div>

---
layout: default
---

# Hémoglobine & transport d'O₂ <span class="text-base font-normal text-gray-400 ml-2">Connexion Sessions 3-4</span>

<div class="mt-3">

<div v-click class="grid grid-cols-2 gap-4 mb-4">
  <div class="px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-navy);">Volume sanguin</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      Expansion avec l'entraînement : <strong>volume plasmatique</strong> (rapide, jours) + <strong>volume globulaire</strong> (lent, semaines-mois)
    </div>
  </div>
  <div class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-red);">Masse d'hémoglobine totale (tHb-mass)</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      Capacité totale de transport d'O₂. Mesurée par la méthode CO-rebreathing (<a href="https://doi.org/10.1007/s00421-005-0050-3" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Schmidt & Prommer, 2005</a>)
    </div>
  </div>
</div>

<div v-click class="px-5 py-4 rounded-xl mb-4" style="background: linear-gradient(135deg, rgba(197,159,105,0.06) 0%, rgba(44,47,101,0.04) 100%); border: 2px solid var(--insep-gold);">
  <div class="grid grid-cols-[auto_1fr] gap-4 items-center">
    <div class="text-center">
      <div class="font-black text-3xl" style="color: var(--insep-gold-dark, #A07D45);">~4</div>
      <div class="text-[0.65rem] text-gray-400">mL O₂/min</div>
      <div class="text-[0.65rem] text-gray-400">par g d'Hb</div>
    </div>
    <div>
      <div class="text-sm font-700" style="color: var(--insep-navy);">La relation tHb-mass — VO₂max est remarquablement linéaire</div>
      <div class="text-xs text-gray-500 mt-1">
        C'est pour cela que l'EPO et les transfusions augmentent le VO₂max — elles augmentent directement la tHb-mass.
      </div>
      <div class="text-[0.65rem] text-gray-400 mt-1.5">
        <a href="https://doi.org/10.1111/apha.12827" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lundby, Montero & Joyner (2017), <em>Acta Physiol</em> 220(2):218-228</a>
      </div>
    </div>
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.06); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-red);">Désaturation artérielle à l'exercice (EIAH)</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Chez certains élites, la SpO₂ chute à <strong>90-93%</strong> à l'effort maximal. Les poumons deviennent le maillon faible : le temps de transit capillaire est trop court pour l'équilibration.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1113/jphysiol.1984.sp015412" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Dempsey et al. (1984), <em>J Physiol</em> 355:161-175</a> ·
    Lien symmorphose (Session 1) : les humains ont un « point faible » pulmonaire que les chevaux n'ont pas
  </div>
</div>

</div>

---
layout: default
---

# Critères d'atteinte du VO₂max <span class="text-base font-normal text-gray-400 ml-2"></span>

<div class="mt-3">

<div v-click class="px-5 py-4 rounded-xl mb-4" style="background: rgba(44, 47, 101, 0.04); border: 2px solid rgba(44, 47, 101, 0.12);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-navy);">Critère primaire : le plateau</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le VO₂ n'augmente plus (ou &lt;150 mL/min, ou &lt;2 mL/kg/min) malgré l'augmentation de la charge.<br/>
    <strong>Attention</strong> : variabilité et limites pour voir un plateau clair.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1249/00005768-199509000-00009" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Howley et al. (1995), <em>Med Sci Sports Exerc</em> 27(9):1292-1301</a>
  </div>
</div>

<div v-click class="grid grid-cols-4 gap-3 mb-4">
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.06);">
    <div class="text-sm font-700" style="color: var(--insep-red);">RER</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">≥ 1.10</div>
    <div class="text-[0.6rem] text-gray-400 mt-1">quotient respiratoire</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(44, 47, 101, 0.04);">
    <div class="text-sm font-700" style="color: var(--insep-navy);">FC</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">≥ 95%</div>
    <div class="text-[0.6rem] text-gray-400 mt-1">de FCmax prédite*</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 159, 105, 0.06);">
    <div class="text-sm font-700" style="color: var(--insep-gold-dark, #A07D45);">Lactate</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">≥ 8</div>
    <div class="text-[0.6rem] text-gray-400 mt-1">mmol/L post-exercice</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.06);">
    <div class="text-sm font-700" style="color: var(--insep-red);">RPE</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">≥ 18</div>
    <div class="text-[0.6rem] text-gray-400 mt-1">échelle de Borg</div>
  </div>
</div>

<div v-click class="px-5 py-4 rounded-xl" style="background: linear-gradient(135deg, rgba(76,175,80,0.04) 0%, rgba(44,47,101,0.04) 100%); border: 2px solid rgba(76, 175, 80, 0.2);">
  <div class="text-sm font-700 mb-2" style="color: #43A047;">Test de vérification</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Après récupération : bout à charge supramaximale (~105-110% de la puissance finale du test). Si le VO₂ atteint ±5% du pic mesuré pendant le test ramp → <strong>VO₂max confirmé</strong>.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1249/01.mss.0000241641.75101.64" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Hawkins et al. (2007), <em>Med Sci Sports Exerc</em> 39(1):103-107</a>
  </div>
</div>

</div>

---
layout: default
---

# VO₂max vs VO₂pic <span class="text-base font-normal text-gray-400 ml-2">La terminologie compte</span>

<div class="flex items-center justify-center" style="height: calc(100% - 5rem);">
<div class="grid grid-cols-2 gap-8 max-w-2xl w-full">

<div v-click class="px-5 py-6 rounded-xl text-center" style="background: rgba(76, 175, 80, 0.05); border: 2px solid rgba(76, 175, 80, 0.2);">
  <div class="text-xl font-800 mb-3" style="color: #43A047;">VO₂max</div>
  <div class="text-sm text-gray-600 leading-relaxed mb-4">
    Critères d'atteinte remplis.<br/>
    Vrai maximum physiologique.
  </div>
  <div class="text-xs text-gray-400 italic">
    Athlètes élites
  </div>
</div>

<div v-click class="px-5 py-6 rounded-xl text-center" style="background: rgba(197, 159, 105, 0.06); border: 2px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xl font-800 mb-3" style="color: var(--insep-gold-dark, #A07D45);">VO₂pic</div>
  <div class="text-sm text-gray-600 leading-relaxed mb-4">
    Plus haut VO₂ observé dans le test,<br/>
    sans vérification des critères.
  </div>
  <div class="text-xs text-gray-400 italic">
    Souvent le seul accessible chez enfants, patients, sujets non-motivés.
  </div>
</div>

</div>
</div>

<div class="ref-line mt-1 text-[9px] opacity-60">
  <a href="https://doi.org/10.1152/japplphysiol.01063.2016" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Poole & Jones (2017), <em>J Appl Physiol</em> 122(4):997-1002</a>
</div>

---
layout: default
---

# Le plafond de Fick <span class="text-base font-normal text-gray-400 ml-2">Peut-on dépasser 8 L/min ?</span>

<div class="mt-3">

<div v-click class="grid grid-cols-4 gap-3 mb-4">
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.12);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-red);">FC</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">200</div>
    <div class="text-[0.6rem] text-gray-400">bpm</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">VES</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">200</div>
    <div class="text-[0.6rem] text-gray-400">mL/battement</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-gold-dark, #A07D45);">Da-vO₂</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">200</div>
    <div class="text-[0.6rem] text-gray-400">mLO₂/L sang</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.12);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-red);">[Hb]</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">17</div>
    <div class="text-[0.6rem] text-gray-400">g/dL</div>
  </div>
</div>

<div v-click class="px-5 py-4 rounded-xl mb-4 text-center" style="background: rgba(44, 47, 101, 0.06); border: 2px solid rgba(44, 47, 101, 0.15);">
  <div class="text-xs text-gray-500 mb-1">Q̇ × Da-vO₂ = 200 × 200 × 0.200 =</div>
  <div class="font-black text-2xl" style="color: var(--insep-navy);">VO₂max = 8.0 L/min</div>
  <div class="text-xs text-gray-400 mt-1">soit ~80 mL/kg/min pour un athlète de 100 kg</div>
</div>

<div v-click class="px-5 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-sm leading-relaxed" style="color: var(--insep-navy);">
    Chaque composante représente un <strong>extrême rarement observé</strong>. Cette combinaison est essentiellement impossible.
  </div>
  <div class="text-xs text-gray-500 mt-1">
    Plafond réaliste estimé : <strong style="color: var(--insep-navy);">7.0–7.5 L/min</strong>
  </div>
</div>

</div>

<div class="ref-line mt-2 text-[9px] opacity-60">
  <a href="https://doi.org/10.1123/ijspp.2017-0441" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Haugen et al. (2018), <em>Int J Sports Physiol Perform</em> 13(6):678-686</a>
</div>

---
layout: default
---

# Et chez les femmes ? <span class="text-base font-normal text-gray-400 ml-2">Le plafond de Fick au féminin</span>

<div class="mt-3">

<div v-click class="grid grid-cols-4 gap-3 mb-4">
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.12);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-red);">FC</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">200</div>
    <div class="text-[0.6rem] text-gray-400">bpm</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">VES</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">150</div>
    <div class="text-[0.6rem] text-gray-400">mL/battement</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-gold-dark, #A07D45);">Da-vO₂</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">170</div>
    <div class="text-[0.6rem] text-gray-400">mLO₂/L sang</div>
  </div>
  <div class="px-3 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.12);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-red);">[Hb]</div>
    <div class="font-black text-xl" style="color: var(--insep-navy);">15</div>
    <div class="text-[0.6rem] text-gray-400">g/dL</div>
  </div>
</div>

<div v-click class="px-5 py-4 rounded-xl mb-4 text-center" style="background: rgba(44, 47, 101, 0.06); border: 2px solid rgba(44, 47, 101, 0.15);">
  <div class="text-xs text-gray-500 mb-1">Q̇ × Da-vO₂ = 200 × 150 × 0.170 =</div>
  <div class="font-black text-2xl" style="color: var(--insep-navy);">VO₂max ≈ 5.1 L/min</div>
  <div class="text-xs text-gray-400 mt-1">soit ~80 mL/kg/min pour une athlète de 64 kg</div>
</div>

<div v-click class="grid grid-cols-2 gap-3 mb-4">
  <div class="px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
    <div class="text-sm font-700 mb-1" style="color: var(--insep-navy);">Différence H/F : 15–20%</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      % masse grasse plus élevé, [Hb] plus basse, volume sanguin plus faible, cœur plus petit
    </div>
  </div>
  <div class="px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
    <div class="text-sm font-700 mb-1" style="color: var(--insep-red);">Données manquantes</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      Les données sur les femmes de niveau mondial restent <strong>rares</strong>. La plupart des records reposent sur des échantillons très petits.
    </div>
  </div>
</div>

</div>

<div class="ref-line mt-2 text-[9px] opacity-60">
  <a href="https://doi.org/10.1123/ijspp.2017-0441" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Haugen et al. (2018), <em>Int J Sports Physiol Perform</em> 13(6):678-686</a> ;
  <a href="https://doi.org/10.1123/ijspp.2017-0196" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Sandbakk et al. (2018), <em>Int J Sports Physiol Perform</em> 13(1):2-8</a>
</div>

---
layout: default
---

# Simulateur de Fick <span class="text-base font-normal text-gray-400 ml-2">Manipulez les déterminants du V̇O₂max</span>

<FickSimulator />

---
layout: default
---

<style scoped>
.slidev-layout.default { padding: 0 !important; overflow: hidden; }
.slidev-layout h1, .slidev-layout h1::after { display: none !important; }
</style>
<div class="relative w-full h-full" style="background: #0a0a14;">
<div class="absolute inset-0 grid grid-cols-2">
<div class="relative overflow-hidden">
<img src="/boucheron-rowing.jpg" class="absolute inset-0 w-full h-full object-cover" style="opacity: 0.3; object-position: center top;" />
<div class="absolute inset-0" style="background: linear-gradient(to right, rgba(10,10,20,0.4) 0%, rgba(10,10,20,0.85) 100%);"></div>
</div>
<div class="relative overflow-hidden">
<img src="/bardet.jpeg" class="absolute inset-0 w-full h-full object-cover" style="opacity: 0.3; object-position: center top;" />
<div class="absolute inset-0" style="background: linear-gradient(to left, rgba(10,10,20,0.4) 0%, rgba(10,10,20,0.85) 100%);"></div>
</div>
</div>
<div class="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px" style="background: linear-gradient(to bottom, transparent 5%, var(--insep-gold) 20%, var(--insep-gold) 80%, transparent 95%); opacity: 0.4;"></div>
<div class="relative z-10 h-full flex flex-col" style="padding: 1.5rem 2.5rem 1rem;">
<div class="text-center mb-4">
<div class="font-black text-2xl text-white tracking-tight">Absolu vs relatif</div>
</div>
<div v-click class="grid grid-cols-2 gap-6 flex-1">
<div class="flex flex-col items-center">
<div class="rounded-xl px-4 py-3 w-full" style="background: rgba(44, 47, 101, 0.25); border: 1.5px solid rgba(44, 47, 101, 0.4); backdrop-filter: blur(8px);">
<div class="text-sm font-700 text-center" style="color: rgba(255,255,255,0.9);">Poids porté</div>
<div class="text-[10px] text-center mt-0.5" style="color: rgba(255,255,255,0.4);">Aviron · Cyclisme sur plat</div>
<div class="text-center mt-2 mb-2">
<span class="font-black text-2xl text-white">L/min</span>
<span class="text-[10px] ml-1" style="color: rgba(255,255,255,0.4);">absolu domine</span>
</div>
<div class="text-[11px] leading-relaxed" style="color: rgba(255,255,255,0.65);">Grands gabarits favorisés<br/>Rameurs : ~198 cm / 98 kg<br/>VO₂max absolu <strong class="text-white">7.0+ L/min</strong><br/>Relatif : ~70 mL/kg/min</div>
</div>
<div class="mt-3 rounded-lg overflow-hidden shadow-lg" style="border: 1.5px solid rgba(44, 47, 101, 0.3); width: 11rem;">
<img src="/boucheron-rowing.jpg" class="w-full" style="height: 7rem; object-fit: cover; object-position: center top;" />
<div class="text-center py-1" style="background: rgba(44, 47, 101, 0.6); backdrop-filter: blur(4px);">
<div class="text-[10px] font-600 text-white">H. Boucheron — Aviron</div>
<div class="text-[8px]" style="color: rgba(255,255,255,0.4);">~92 kg · puissance absolue</div>
</div>
</div>
</div>
<div class="flex flex-col items-center">
<div class="rounded-xl px-4 py-3 w-full" style="background: rgba(197, 36, 61, 0.2); border: 1.5px solid rgba(197, 36, 61, 0.35); backdrop-filter: blur(8px);">
<div class="text-sm font-700 text-center" style="color: rgba(255,255,255,0.9);">Contre la gravité</div>
<div class="text-[10px] text-center mt-0.5" style="color: rgba(255,255,255,0.4);">Course · Ski de fond · Cyclisme en montagne</div>
<div class="text-center mt-2 mb-2">
<span class="font-black text-2xl text-white">mL/kg/min</span>
<span class="text-[10px] ml-1" style="color: rgba(255,255,255,0.4);">relatif domine</span>
</div>
<div class="text-[11px] leading-relaxed" style="color: rgba(255,255,255,0.65);">Légèreté favorisée<br/>Coureurs : ~170 cm / 57 kg<br/>VO₂max relatif <strong class="text-white">85 mL/kg/min</strong><br/>Absolu : ~4.8 L/min</div>
</div>
<div class="mt-3 rounded-lg overflow-hidden shadow-lg" style="border: 1.5px solid rgba(197, 36, 61, 0.3); width: 11rem;">
<img src="/bardet.jpeg" class="w-full" style="height: 7rem; object-fit: cover; object-position: center 15%;" />
<div class="text-center py-1" style="background: rgba(197, 36, 61, 0.5); backdrop-filter: blur(4px);">
<div class="text-[10px] font-600 text-white">R. Bardet — Cyclisme</div>
<div class="text-[8px]" style="color: rgba(255,255,255,0.4);">~65 kg · puissance relative</div>
</div>
</div>
</div>
</div>
<div v-click class="rounded-lg px-4 py-2 mt-2" style="background: rgba(197, 159, 105, 0.1); border: 1px solid rgba(197, 159, 105, 0.25); backdrop-filter: blur(4px);">
<div class="text-[10px] font-600 uppercase tracking-wider mb-1" style="color: var(--insep-gold);">Pensez à votre athlète</div>
<div class="text-[10px] leading-relaxed" style="color: rgba(255,255,255,0.55);"><strong class="text-white">G3</strong> — judoka (+5 kg) : l'absolu augmente, le relatif chute — lequel est pertinent ? <strong class="text-white">G4</strong> — rameur : c'est l'absolu qui fait avancer le bateau. <strong class="text-white">G5</strong> — triathlète : trois disciplines, trois rapports différents.</div>
</div>
<div class="text-[8px] mt-1" style="color: rgba(255,255,255,0.25);"><a href="https://doi.org/10.1123/ijspp.2017-0441" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Haugen et al. (2018), <em>Int J Sports Physiol Perform</em> 13(6):678-686</a></div>
</div>
</div>

---
layout: default
---

# Absolu vs relatif — Le classement s'inverse

<AbsoluRelatifChart />

---
layout: default
---

<style scoped>
.slidev-layout.default { padding: 0 !important; overflow: hidden; }
.slidev-layout h1, .slidev-layout h1::after { display: none !important; }
</style>
<div class="relative w-full h-full" style="background: #0a0a14;">
<div class="relative z-10 h-full flex flex-col" style="padding: 1.25rem 2rem 0.75rem;">
<div class="text-center mb-2">
<div class="font-black text-2xl text-white tracking-tight">Mais est-ce si simple ?</div>
<div class="text-xs mt-1" style="color: rgba(255,255,255,0.4);">Le mL/kg/min est biaisé</div>
</div>
<div class="grid gap-4" style="grid-template-columns: 55% 45%;">
<div v-click>
<div class="rounded-xl px-4 py-3" style="background: rgba(255,255,255,0.04); border: 1.5px solid rgba(255,255,255,0.1);">
<div class="text-xs font-700 mb-2" style="color: var(--insep-gold);">Le « ratio standard »</div>
<div class="text-[10px] leading-relaxed" style="color: rgba(255,255,255,0.65);">Exprimer VO₂max en mL/kg/min suppose :</div>
<div class="text-center my-2 py-1.5 rounded-lg" style="background: rgba(197, 36, 61, 0.15); border: 1px solid rgba(197, 36, 61, 0.3);">
<span class="text-xs text-white" style="text-decoration: line-through; opacity: 0.5;">VO₂max = k · M<sup>1.0</sup></span>
<span class="text-[8px] ml-2" style="color: rgba(255,255,255,0.35);">exposant = 1 ?</span>
</div>
<div class="text-[10px] leading-relaxed mb-1" style="color: rgba(255,255,255,0.65);">Mais la biologie dit :</div>
<div class="text-center py-1.5 rounded-lg" style="background: rgba(197, 159, 105, 0.15); border: 1px solid rgba(197, 159, 105, 0.3);">
<span class="font-700 text-xs" style="color: var(--insep-gold);">VO₂max = k · M<sup>0.67–0.79</sup></span>
</div>
<div class="text-[9px] mt-2 leading-relaxed" style="color: rgba(255,255,255,0.35);">b = 0.67 surface corporelle · b = 0.73 (<a href="https://doi.org/10.1007/BF00705066" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Nevill et al. 1992</a>)<br/>b = 0.79 inter-espèces (<a href="https://doi.org/10.1016/0034-5687(81)90075-x" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Taylor et al. 1981</a>)</div>
</div>
</div>
<div v-click>
<div class="rounded-xl px-4 py-3" style="background: rgba(255,255,255,0.04); border: 1.5px solid rgba(255,255,255,0.1);">
<div class="text-xs font-700 mb-2" style="color: var(--insep-gold);">Exemples</div>
<div class="rounded-lg px-3 py-1.5 mb-1.5" style="background: rgba(44, 47, 101, 0.3); border: 1px solid rgba(44, 47, 101, 0.5);">
<div class="text-[10px] font-600 text-white">Rameur · 90 kg</div>
<div class="text-[9px]" style="color: rgba(255,255,255,0.55);">VO₂max = <strong class="text-white">5.4 L/min</strong> → Ratio : <strong class="text-white">60 mL/kg/min</strong></div>
<div class="text-[9px]" style="color: var(--insep-gold);">Allométrique : 5400 ÷ 90<sup>0.67</sup> = <strong>269</strong></div>
</div>
<div class="rounded-lg px-3 py-1.5 mb-1.5" style="background: rgba(197, 36, 61, 0.2); border: 1px solid rgba(197, 36, 61, 0.4);">
<div class="text-[10px] font-600 text-white">Coureur · 60 kg</div>
<div class="text-[9px]" style="color: rgba(255,255,255,0.55);">VO₂max = <strong class="text-white">4.5 L/min</strong> → Ratio : <strong class="text-white">75 mL/kg/min</strong></div>
<div class="text-[9px]" style="color: var(--insep-gold);">Allométrique : 4500 ÷ 60<sup>0.67</sup> = <strong>294</strong></div>
</div>
<div class="text-center rounded-lg px-3 py-1.5" style="background: rgba(197, 159, 105, 0.1); border: 1px dashed rgba(197, 159, 105, 0.4);">
<div class="text-[10px] font-700" style="color: var(--insep-gold);">Écart : 25 % en ratio → 9 % en allométrique</div>
<div class="text-[9px] mt-0.5" style="color: rgba(255,255,255,0.4);">Qui a le meilleur « moteur » ?</div>
</div>
<div class="text-[8px] mt-1.5" style="color: rgba(255,255,255,0.25);"><a href="https://doi.org/10.1249/00005768-199102000-00010" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Bergh et al. (1991), <em>Eur J Appl Physiol</em> 63:376</a></div>
</div>
</div>
</div>
<div v-click class="rounded-lg px-4 py-2 mt-1" style="background: rgba(197, 159, 105, 0.1); border: 1px solid rgba(197, 159, 105, 0.25);">
<div class="text-[10px] font-600 uppercase tracking-wider mb-0.5" style="color: var(--insep-gold);">Retour aux athlètes</div>
<div class="text-[10px] leading-relaxed" style="color: rgba(255,255,255,0.55);"><strong class="text-white">G3</strong> — judoka (+5 kg) : chute en mL/kg/min amplifiée par l'artefact du ratio. <strong class="text-white">G4</strong> — rameur : son « faible » relatif est un mirage statistique.</div>
</div>
</div>
</div>

---
layout: default
---

# L'échelle allométrique <span class="text-base font-normal text-gray-400 ml-2">De la souris à l'éland</span>

<div class="mt-1">

<div v-click>
<div class="grid gap-3" style="grid-template-columns: 55% 45%;">
<div style="font-size:0.6rem; color:#374151; line-height:1.3; padding-top:0.25rem;">
  <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Souris <span style="color:#9ca3af; font-size:0.5rem;">30 g</span></div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:64%; height:100%; background:#93a3b8; border-radius:3px;"></div>
    </div>
    <div style="width:28px; flex-shrink:0; font-variant-numeric:tabular-nums;">~160</div>
  </div>
  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0; font-weight:700; color:#C59F69;">Chien courant <span style="font-weight:400; color:#9ca3af; font-size:0.5rem;">25 kg</span></div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:80%; height:100%; background:#C59F69; border-radius:3px;"></div>
    </div>
    <div style="width:28px; flex-shrink:0; font-variant-numeric:tabular-nums; font-weight:700; color:#C59F69;">~200</div>
  </div>
  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0; font-weight:700; color:#2C2F65;">Humain élite <span style="font-weight:400; color:#9ca3af; font-size:0.5rem;">70 kg</span></div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:34%; height:100%; background:#2C2F65; border-radius:3px;"></div>
    </div>
    <div style="width:28px; flex-shrink:0; font-variant-numeric:tabular-nums; font-weight:700; color:#2C2F65;">~85</div>
  </div>
  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0; font-weight:700; color:#C59F69;">Cheval <span style="font-weight:400; color:#9ca3af; font-size:0.5rem;">500 kg</span></div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:72%; height:100%; background:#C59F69; border-radius:3px;"></div>
    </div>
    <div style="width:28px; flex-shrink:0; font-variant-numeric:tabular-nums; font-weight:700; color:#C59F69;">~180</div>
  </div>
  <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
    <div style="width:100px; text-align:right; flex-shrink:0;">Éland <span style="color:#9ca3af; font-size:0.5rem;">500 kg</span></div>
    <div style="flex:1; background:#f3f4f6; border-radius:3px; height:11px; overflow:hidden;">
      <div style="width:16%; height:100%; background:#93a3b8; border-radius:3px;"></div>
    </div>
    <div style="width:28px; flex-shrink:0; font-variant-numeric:tabular-nums;">~40</div>
  </div>
  <div style="display:flex; align-items:center; gap:6px; margin-top:2px;">
    <div style="width:100px; flex-shrink:0;"></div>
    <div style="flex:1; display:flex; justify-content:space-between; color:#9ca3af; font-size:0.5rem;">
      <span>0</span><span>50</span><span>100</span><span>150</span><span>200</span><span>250</span>
    </div>
    <div style="width:28px; flex-shrink:0;"></div>
  </div>
  <div style="display:flex; align-items:center; gap:6px;">
    <div style="width:100px; flex-shrink:0;"></div>
    <div style="flex:1; text-align:center; color:#9ca3af; font-size:0.5rem;">mL/kg/min</div>
    <div style="width:28px; flex-shrink:0;"></div>
  </div>
</div>
<div class="flex flex-col gap-2">
<div class="rounded-xl p-3" style="background: rgba(44, 47, 101, 0.04); border: 2px solid rgba(44, 47, 101, 0.12);">
<div class="text-[10px] font-700 mb-1" style="color: var(--insep-navy);">Loi de puissance</div>
<div class="text-center py-1.5 rounded-lg mb-1.5" style="background: rgba(197, 159, 105, 0.08); border: 1px solid rgba(197, 159, 105, 0.2);">
<span class="text-xs font-700" style="color: var(--insep-navy);">VO₂max = k · M<sup>0.79</sup></span>
</div>
<div class="text-[9px] text-gray-500 leading-relaxed">VO₂max ≈ 10 × BMR (<a href="https://doi.org/10.3733/hilg.v06n11p315" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Kleiber 1932</a>)</div>
<div class="text-[9px] text-gray-500 leading-relaxed mt-1">Espèces « athlétiques » : capacité aérobie <strong style="color: var(--insep-navy);">2,5×</strong> supérieure à la prédiction (<a href="https://doi.org/10.1242/jeb.01548" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Weibel &amp; Hoppeler 2005</a>)</div>
<div class="text-[9px] leading-relaxed mt-1.5 px-1.5 py-1 rounded" style="background: rgba(197, 159, 105, 0.1); color: #4b5563;">Exposant &lt; 1 → un humain de 70 kg n'a <strong>pas</strong> 2× la capacité métabolique d'un enfant de 35 kg — c'est <strong>moins</strong> que 2×</div>
</div>
</div>
</div>
<!-- Species lineup: images scaled to approximate real body proportions -->
<div style="display:flex; align-items:flex-end; justify-content:center; gap:14px; margin-top:10px;">
  <div style="text-align:center;">
    <img src="/souris.jpg" style="height:15px; object-fit:contain;" />
    <div style="font-size:7px; color:#93a3b8; margin-top:2px; font-weight:600;">Souris · <strong>160</strong></div>
  </div>
  <div style="text-align:center;">
    <img src="/chien.jpg" style="height:42px; object-fit:contain;" />
    <div style="font-size:7px; color:#C59F69; margin-top:2px; font-weight:600;">Chien · <strong>200</strong></div>
  </div>
  <div style="text-align:center;">
    <img src="/kipchogue.webp" style="height:70px; object-fit:contain;" />
    <div style="font-size:7px; color:#2C2F65; margin-top:2px; font-weight:600;">Humain · <strong>85</strong></div>
  </div>
  <div style="text-align:center;">
    <img src="/cheval.jpg" style="height:95px; object-fit:contain;" />
    <div style="font-size:7px; color:#C59F69; margin-top:2px; font-weight:600;">Cheval · <strong>180</strong></div>
  </div>
  <div style="text-align:center;">
    <img src="/eland.jpg" style="height:95px; object-fit:contain;" />
    <div style="font-size:7px; color:#93a3b8; margin-top:2px; font-weight:600;">Éland · <strong>40</strong></div>
  </div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-3 mt-3">
<div class="rounded-xl px-3 py-2" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
<div class="text-[10px] font-700 mb-1" style="color: var(--insep-navy);">Quand le mL/kg/min reste pertinent</div>
<div class="text-[9px] text-gray-600 leading-relaxed">• Course à pied (poids = résistance)<br/>• Comparaisons intra-sport, gabarit homogène<br/>• Validité écologique sur le terrain</div>
</div>
<div class="rounded-xl px-3 py-2" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
<div class="text-[10px] font-700 mb-1" style="color: var(--insep-gold-dark);">Quand il faut corriger</div>
<div class="text-[9px] text-gray-600 leading-relaxed">• Comparaisons inter-sports, gabarits différents<br/>• Croissance / maturation (<a href="https://doi.org/10.1007/s004210170005" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jensen et al. 2001</a>)<br/>• Sur FFM : exposant ≈ 1.0 (<a href="https://doi.org/10.1123/pes.2018-0141" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Welsman &amp; Armstrong 2019</a>)</div>
</div>
</div>

<div v-click class="rounded-lg px-4 py-2 mt-2 text-center" style="background: rgba(44, 47, 101, 0.06); border: 1.5px solid rgba(44, 47, 101, 0.12);">
<div class="text-[10px] leading-relaxed" style="color: var(--insep-navy);">Il n'existe pas d'exposant unique « correct » — il dépend de l'échantillon (<a href="https://doi.org/10.1007/s40279-016-0655-1" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lolli et al. 2017</a>). <strong>L'important : le mL/kg/min n'est PAS neutre vis-à-vis de la masse corporelle.</strong></div>
</div>

</div>

---
layout: default
---

# Le test d'effort incrémental — anatomie d'un protocole

<div class="grid grid-cols-5 gap-4 mt-4" style="height: calc(100% - 5rem);">

<div class="col-span-2 flex flex-col justify-center">
<svg viewBox="0 0 200 290" xmlns="http://www.w3.org/2000/svg" style="max-height:310px;width:100%;display:block;">
<style>.sd text{font-family:Arial,Helvetica,sans-serif;font-size:6.5px;fill:#666;font-weight:normal;}</style>
<g class="sd">

<!-- ===== PALIERS ===== -->
<text x="111" y="9" text-anchor="middle" style="font-size:7.5px;font-weight:bold;fill:#2C2F65;">Paliers (graded)</text>
<line x1="40" y1="66" x2="40" y2="14" stroke="#ccc" stroke-width="0.8"/>
<line x1="40" y1="66" x2="182" y2="66" stroke="#ccc" stroke-width="0.8"/>
<text x="184" y="69" style="font-size:5px;fill:#aaa;">min</text>
<text x="36" y="14" text-anchor="end" style="font-size:5px;fill:#aaa;">W</text>
<text x="40" y="73" text-anchor="middle" style="font-size:5px;">0</text>
<line x1="182" y1="66" x2="182" y2="69" stroke="#ccc" stroke-width="0.5"/>
<text x="182" y="74" text-anchor="middle" style="font-size:5px;">25 min</text>
<!-- Staircase: 6 steps × ~4 min = ~25 min total -->
<polyline points="40,57 64,57 64,49 87,49 87,40 111,40 111,31 135,31 135,23 158,23 158,14 182,14"
  fill="none" stroke="#2C2F65" stroke-width="2" stroke-linejoin="round"/>
<text x="42" y="55" style="font-size:5.5px;fill:#2C2F65;font-weight:bold;">W₀</text>
<line x1="66" y1="49" x2="66" y2="57" stroke="#C5243D" stroke-width="0.9" stroke-dasharray="2,1"/>
<text x="68" y="55" style="font-size:5.5px;fill:#C5243D;">ΔW</text>
<!-- Δt bracket on first step -->
<line x1="40" y1="61" x2="64" y2="61" stroke="#888" stroke-width="0.7" stroke-dasharray="2,1"/>
<text x="52" y="64" text-anchor="middle" style="font-size:5px;fill:#888;">Δt 2–5 min</text>
<text x="145" y="12" style="font-size:6px;font-weight:bold;fill:#2C2F65;">«Paliers»</text>

<!-- SEPARATOR 1 -->
<line x1="0" y1="79" x2="200" y2="79" stroke="#e5e7eb" stroke-width="0.8"/>

<!-- ===== RAMPE ===== -->
<text x="111" y="87" text-anchor="middle" style="font-size:7.5px;font-weight:bold;fill:#C5243D;">Rampe (ramp)</text>
<line x1="40" y1="136" x2="40" y2="84" stroke="#ccc" stroke-width="0.8"/>
<line x1="40" y1="136" x2="182" y2="136" stroke="#ccc" stroke-width="0.8"/>
<text x="184" y="139" style="font-size:5px;fill:#aaa;">min</text>
<text x="36" y="84" text-anchor="end" style="font-size:5px;fill:#aaa;">W</text>
<text x="40" y="143" text-anchor="middle" style="font-size:5px;">0</text>
<line x1="111" y1="136" x2="111" y2="139" stroke="#ccc" stroke-width="0.5"/>
<text x="111" y="144" text-anchor="middle" style="font-size:5px;">6</text>
<line x1="182" y1="136" x2="182" y2="139" stroke="#ccc" stroke-width="0.5"/>
<text x="182" y="144" text-anchor="middle" style="font-size:5px;">12</text>
<!-- Ramp line -->
<line x1="40" y1="123" x2="182" y2="84" stroke="#C5243D" stroke-width="2"/>
<text x="42" y="121" style="font-size:5.5px;fill:#C5243D;font-weight:bold;">W₀</text>
<text x="111" y="115" text-anchor="middle" style="font-size:5.5px;fill:#C5243D;">~20–25 W/min</text>
<text x="152" y="91" style="font-size:6px;font-weight:bold;fill:#C5243D;">«Rampe»</text>

<!-- SEPARATOR 2 -->
<line x1="0" y1="149" x2="200" y2="149" stroke="#e5e7eb" stroke-width="0.8"/>

<!-- ===== MIXTE ===== -->
<text x="111" y="157" text-anchor="middle" style="font-size:7.5px;font-weight:bold;fill:#0f766e;">Mixte (paliers → rampe)</text>
<line x1="40" y1="206" x2="40" y2="154" stroke="#ccc" stroke-width="0.8"/>
<line x1="40" y1="206" x2="182" y2="206" stroke="#ccc" stroke-width="0.8"/>
<text x="184" y="209" style="font-size:5px;fill:#aaa;">min</text>
<text x="36" y="154" text-anchor="end" style="font-size:5px;fill:#aaa;">W</text>
<!-- X ticks: 0, 10, 15 (transition), 20 -->
<text x="40" y="213" text-anchor="middle" style="font-size:5px;">0</text>
<line x1="111" y1="206" x2="111" y2="209" stroke="#ccc" stroke-width="0.5"/>
<text x="111" y="214" text-anchor="middle" style="font-size:5px;">10</text>
<line x1="147" y1="206" x2="147" y2="209" stroke="#888" stroke-width="0.7"/>
<text x="147" y="214" text-anchor="middle" style="font-size:5px;fill:#888;">15</text>
<line x1="182" y1="206" x2="182" y2="209" stroke="#ccc" stroke-width="0.5"/>
<text x="182" y="214" text-anchor="middle" style="font-size:5px;">20</text>
<!-- Steps phase (blue, t=0–15): 3 × 5 min → 75→150→225 W -->
<polyline points="40,193 76,193 76,180 111,180 111,167 147,167"
  fill="none" stroke="#2C2F65" stroke-width="2" stroke-linejoin="round"/>
<!-- Ramp phase (red, t=15–20): 225→300 W, ~15 W/min -->
<line x1="147" y1="167" x2="182" y2="154" stroke="#C5243D" stroke-width="2"/>
<!-- Transition vertical marker -->
<line x1="147" y1="154" x2="147" y2="206" stroke="#888" stroke-width="0.7" stroke-dasharray="3,2"/>
<!-- Labels -->
<text x="42" y="191" style="font-size:5.5px;fill:#2C2F65;font-weight:bold;">W₀</text>
<text x="92" y="175" text-anchor="middle" style="font-size:5.5px;fill:#2C2F65;">← seuils</text>
<text x="164" y="160" text-anchor="middle" style="font-size:5.5px;fill:#C5243D;">VO₂max →</text>

<!-- SEPARATOR 3 -->
<line x1="0" y1="219" x2="200" y2="219" stroke="#e5e7eb" stroke-width="0.8"/>

<!-- ===== MIXTE (rampe → TTE) ===== -->
<text x="111" y="227" text-anchor="middle" style="font-size:7.5px;font-weight:bold;fill:#7c3aed;">Mixte (rampe → TTE)</text>
<line x1="40" y1="276" x2="40" y2="224" stroke="#ccc" stroke-width="0.8"/>
<line x1="40" y1="276" x2="182" y2="276" stroke="#ccc" stroke-width="0.8"/>
<text x="184" y="279" style="font-size:5px;fill:#aaa;">min</text>
<text x="36" y="224" text-anchor="end" style="font-size:5px;fill:#aaa;">W</text>
<text x="40" y="283" text-anchor="middle" style="font-size:5px;">0</text>
<line x1="130" y1="276" x2="130" y2="279" stroke="#888" stroke-width="0.5"/>
<text x="130" y="284" text-anchor="middle" style="font-size:5px;fill:#888;">~14</text>
<line x1="182" y1="276" x2="182" y2="279" stroke="#ccc" stroke-width="0.5"/>
<text x="182" y="284" text-anchor="middle" style="font-size:5px;">~20</text>
<!-- Ramp phase (purple) -->
<line x1="40" y1="263" x2="130" y2="237" stroke="#7c3aed" stroke-width="2"/>
<!-- TTE clamp phase (red dashed) — power clamped at PO_PR6 -->
<line x1="130" y1="237" x2="182" y2="237" stroke="#C5243D" stroke-width="2" stroke-dasharray="4,2"/>
<!-- Transition vertical marker -->
<line x1="130" y1="224" x2="130" y2="276" stroke="#888" stroke-width="0.7" stroke-dasharray="3,2"/>
<!-- Labels -->
<text x="42" y="261" style="font-size:5.5px;fill:#7c3aed;font-weight:bold;">W₀</text>
<text x="85" y="255" text-anchor="middle" style="font-size:5.5px;fill:#7c3aed;">rampe</text>
<text x="156" y="234" text-anchor="middle" style="font-size:5.5px;fill:#C5243D;">TTE → CP, W'</text>

</g>
</svg>
<div class="text-[9px] opacity-50 text-center mt-1">Même W_start · même durée cible · les mixtes cumulent les avantages</div>
</div>

<div class="col-span-3 flex flex-col justify-start gap-2 py-1">

<div class="text-xs leading-snug" style="color: var(--insep-blue);">
  <strong>Principe universel :</strong> charge initiale modérée → augmentation progressive → épuisement volontaire.<br/>
  But : recruter l'ensemble du continuum d'intensité jusqu'au maximum aérobie.
</div>

<div v-click>
  <div class="text-[10px] font-bold mb-1 uppercase tracking-wide opacity-60">Variables de protocole</div>
  <table class="w-full text-[9px] border-collapse">
    <thead>
      <tr class="bg-gray-100 text-left">
        <th class="px-1 py-1 font-semibold">Paramètre</th>
        <th class="px-1 py-1 font-semibold">Paliers</th>
        <th class="px-1 py-1 font-semibold">Rampe</th>
        <th class="px-1 py-1 font-semibold" style="color:#0f766e;">Mixte</th>
        <th class="px-1 py-1 font-semibold" style="color:#7c3aed;">Ramp→TTE</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-t border-gray-200">
        <td class="px-1 py-1">Charge initiale</td>
        <td class="px-1 py-1">50–100 W</td>
        <td class="px-1 py-1">50–100 W</td>
        <td class="px-1 py-1">50–100 W</td>
        <td class="px-1 py-1">50–100 W</td>
      </tr>
      <tr class="border-t border-gray-200 bg-gray-50">
        <td class="px-1 py-1">Incrément</td>
        <td class="px-1 py-1">+20–30 W/palier</td>
        <td class="px-1 py-1">+20–30 W/min</td>
        <td class="px-1 py-1">palier → rampe</td>
        <td class="px-1 py-1">rampe → CWR</td>
      </tr>
      <tr class="border-t border-gray-200">
        <td class="px-1 py-1">Durée palier</td>
        <td class="px-1 py-1">2–5 min</td>
        <td class="px-1 py-1">continu</td>
        <td class="px-1 py-1">3–5 min → continu</td>
        <td class="px-1 py-1">continu → TTE</td>
      </tr>
      <tr class="border-t border-gray-200 bg-gray-50 font-semibold">
        <td class="px-1 py-1">Durée totale</td>
        <td class="px-1 py-1">15–40 min</td>
        <td class="px-1 py-1">8–12 min</td>
        <td class="px-1 py-1">15–25 min</td>
        <td class="px-1 py-1">15–25 min</td>
      </tr>
    </tbody>
  </table>
</div>

<div v-click class="grid grid-cols-4 gap-2 mt-1">
  <div class="rounded px-2 py-2 text-[10px] text-white font-semibold text-center leading-tight" style="background: var(--insep-blue);">
    <div class="text-sm font-bold">VO₂max</div>
    critère absolu<br/>(plateau ou RER ≥ 1.10)
  </div>
  <div class="rounded px-2 py-2 text-[10px] text-white font-semibold text-center leading-tight" style="background: var(--insep-gold);">
    <div class="text-sm font-bold">SV1 / SV2</div>
    mieux identifiés<br/>avec paliers longs
  </div>
  <div class="rounded px-2 py-2 text-[10px] text-white font-semibold text-center leading-tight" style="background: var(--insep-red);">
    <div class="text-sm font-bold">PMA / PO<sub>peak</sub></div>
    varie selon<br/>le protocole →
  </div>
  <div class="rounded px-2 py-2 text-[10px] text-white font-semibold text-center leading-tight" style="background: #7c3aed;">
    <div class="text-sm font-bold">CP / W'</div>
    via phase TTE<br/>post-rampe
  </div>
</div>

<div v-click class="bg-amber-50 border-l-4 border-amber-400 rounded px-3 py-2 text-[10px] leading-snug mt-1">
  <strong>Note pratique :</strong> adapter l'incrément au niveau de l'athlète — ~25 W/palier pour un triathlète entraîné, ~15 W pour un débutant — pour viser <strong>8–12 min</strong> d'effort utile.
</div>

</div>

</div>

<div class="ref-line mt-2">
  <a href="https://pubmed.ncbi.nlm.nih.gov/28116349/" target="_blank">Beltz et al. 2016</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/17595153/" target="_blank">Bentley et al. 2007</a> ·
  <a href="https://doi.org/10.3389/fphys.2020.01070" target="_blank">Martin-Rincon & Calbet 2020</a> ·
  <a href="https://journals.lww.com/acsm-msse/abstract/9900/high_test_retest_reliability_but_questionable.998.aspx" target="_blank">Rousseau et al. 2025</a>
</div>

<!--
Deux familles de protocole, un seul but : pousser l'athlète jusqu'au maximum aérobie.
Paliers = plus de temps à chaque intensité → mieux pour repérer les seuils.
Rampe = montée continue → PMA apparente plus haute (slide suivante explique pourquoi).
Adapter l'incrément au niveau : viser 8-12 min quel que soit l'athlète.
Samedi, Lucas fera ce type de test — vous verrez les courbes en temps réel.
-->

---
layout: default
---

# La PMA dépend du protocole

<div class="flex flex-col items-center mt-1" style="height: calc(100% - 4rem);">

<div class="w-full px-4" style="max-width: 95%;">
<KeirProtocolFigure :step="$clicks" />
</div>

<div v-click="3" class="bg-red-50 rounded-lg px-4 py-2 mt-2 border-l-4 self-start" style="border-color: var(--insep-red);">
  <div class="text-sm font-bold" style="color: var(--insep-red);">Même VO₂max (~3.7 L/min) — mais POpeak varie de 265 à 375 W</div>
</div>

<div v-click="4" class="self-start mt-3">
  <div class="font-bold text-sm mb-1" style="color: var(--insep-blue);">Pourquoi la PMA change ?</div>
  <div class="grid grid-cols-3 gap-4 text-xs opacity-80">
    <div><strong>MRT</strong> (~30–50 s) : VO₂ en retard sur la puissance → la rampe gonfle POpeak</div>
    <div><strong>W'</strong> (réserve anaérobie) : rampe raide = plus de W' utilisée au-dessus de CP</div>
    <div><strong>Composante lente</strong> de VO₂ : pas le temps de se développer en paliers courts</div>
  </div>
</div>

</div>

<!-- Modal overlay "Retenir pour le terrain" -->
<div v-click="5" class="absolute inset-0 flex items-center justify-center z-50" style="background: rgba(0,0,0,0.35);">
  <div class="bg-white rounded-2xl shadow-2xl px-10 py-8 max-w-lg border-l-6" style="border-color: var(--insep-gold);">
    <div class="text-lg font-bold mb-4" style="color: var(--insep-blue);">Retenir pour le terrain</div>
    <ul class="text-sm space-y-2 ml-4" style="color: #333;">
      <li><strong>Une PMA sans le protocole ne veut rien dire</strong></li>
      <li>Toujours rapporter : incrément, durée palier, rampe vs paliers</li>
      <li>Zones en %PMA directement affectées par le choix du protocole</li>
    </ul>
  </div>
</div>

<div class="ref-line mt-1">
  <a href="https://pubmed.ncbi.nlm.nih.gov/29570982/" target="_blank">Keir et al. 2018</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/23949790/" target="_blank">Adami et al. 2013</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/17595153/" target="_blank">Bentley et al. 2007</a>
</div>

<!--
Lien avec Lucas : « Sa PMA de 340 W vient d'un protocole 30 W / 2 min. Sur rampe 30 W/min, il aurait probablement 360–370 W. »
Coaching cue : « Quand quelqu'un vous dit "PMA 380 W", votre première question doit être : quel protocole ? »
MRT = mean response time de VO₂ (constante de temps τ + délai). Sur rampe continue, la puissance monte mais VO₂ met ~30-50 s à rattraper → au moment de l'épuisement, la puissance mécanique est bien au-dessus de celle correspondant au VO₂max réel.
Adami 2013 : 6 durées de palier (15, 30, 60, 90, 120, 180 s), incrément fixe 25 W. VO₂max identique dans tous les cas, mais Wpeak diminue progressivement avec la durée du palier.
Keir 2018 : montre que rampe, paliers et puissance constante donnent le même VO₂max mais des PMA très différentes. Figure clé du concept.
Bentley 2007 : revue des protocoles incrémentaux spécifiques au sport d'endurance, confirme que la PMA est protocole-dépendante.
-->


---
layout: section
---

# Partie 2 — Les seuils

Lactiques & ventilatoires

<!--
TRANSITION : "On passe maintenant aux seuils. Si le VO₂max est le plafond, les seuils déterminent COMBIEN DE TEMPS et À QUELLE FRACTION de ce plafond on peut rester."
~1h pour cette partie.
-->


---
layout: default
---

# Le lactate : carburant, pas déchet

<div class="mt-2">

<div v-click class="grid grid-cols-[1fr_auto_1fr] gap-3 items-center mb-3">
  <div class="px-3 py-2 rounded-lg text-center" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
    <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">Glucose</div>
    <div class="text-xs text-gray-500">Glycolyse → 2 pyruvate + 2 ATP</div>
  </div>
  <div class="text-xl text-gray-300">→</div>
  <div class="grid grid-rows-2 gap-2">
    <div class="px-3 py-1.5 rounded-lg" style="background: rgba(76, 175, 80, 0.06); border: 1px solid rgba(76, 175, 80, 0.15);">
      <div class="text-xs"><strong style="color: #43A047;">Oxydation</strong> : pyruvate → acétyl-CoA → Krebs → 36 ATP</div>
    </div>
    <div class="px-3 py-1.5 rounded-lg" style="background: rgba(197, 159, 105, 0.06); border: 1px solid rgba(197, 159, 105, 0.15);">
      <div class="text-xs"><strong style="color: var(--insep-gold-dark, #A07D45);">Réduction</strong> : pyruvate → <strong>lactate</strong> (LDH, réversible)</div>
    </div>
  </div>
</div>

<div v-click class="px-4 py-3 rounded-xl mb-3" style="background: rgba(197, 36, 61, 0.04); border: 2px solid rgba(197, 36, 61, 0.15);">
  <div class="text-sm font-700 mb-1" style="color: var(--insep-red);">Le « seuil anaérobie » est un terme trompeur</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Wasserman (1964) impliquait que la montée du lactate = manque d'O₂ au muscle.<br/>
    Le lactate est produit à <strong>toutes les intensités</strong>, y compris au repos (~0.5-1.5 mmol/L). La production augmente avec le flux glycolytique, le recrutement des fibres de type II et la cinétique enzymatique — pas avec un déficit en O₂.
  </div>
</div>

<div v-click class="px-4 py-3 rounded-xl" style="background: linear-gradient(135deg, rgba(44,47,101,0.04) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-sm font-700 mb-1" style="color: var(--insep-navy);">La navette du lactate (Brooks, 2018)</div>
  <div class="grid grid-cols-[auto_1fr] gap-3 items-center">
    <img src="/lactate_brooks.png" class="h-40 rounded-lg" alt="Lactate shuttle (Brooks)" />
    <div class="flex flex-col gap-1.5 text-xs text-gray-600">
      <div><strong>Cellule → cellule</strong> — Produit dans les fibres glycolytiques, consommé par les fibres oxydatives</div>
      <div><strong>Muscle → cœur</strong> — Le lactate est le carburant principal du cœur à l'exercice</div>
      <div><strong>Muscle → foie</strong> — Gluconéogenèse (cycle de Cori) → glucose recyclé</div>
    </div>
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1016/j.cmet.2018.03.008" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Brooks (2018), <em>Cell Metab</em> 27(4):757-785</a>
  </div>
</div>

</div>

---
layout: default
---

# LT1 et LT2 — deux seuils, pas un

<div class="mt-3">

<div class="grid grid-cols-2 gap-4 mb-4">

<div v-click class="px-4 py-4 rounded-xl" style="background: rgba(44, 47, 101, 0.04); border: 2px solid rgba(44, 47, 101, 0.12);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-navy);">LT1 — Premier seuil lactique</div>
  <div class="text-xs text-gray-600 leading-relaxed mb-2">
    Première élévation soutenue au-dessus des valeurs de base.<br/>
    Production > clairance pour la première fois.
  </div>
  <div class="flex gap-2 flex-wrap">
    <span class="text-[0.6rem] px-2 py-0.5 rounded-full" style="background: rgba(44, 47, 101, 0.08); color: var(--insep-navy);">50-60% VO₂max (non entraîné)</span>
    <span class="text-[0.6rem] px-2 py-0.5 rounded-full" style="background: rgba(44, 47, 101, 0.08); color: var(--insep-navy);">70-80% (entraîné)</span>
  </div>
  <div class="text-xs text-gray-400 mt-2 italic">
    Limite supérieure des efforts très prolongés (&gt;4h)
  </div>
</div>

<div v-click class="px-4 py-4 rounded-xl" style="background: rgba(197, 36, 61, 0.04); border: 2px solid rgba(197, 36, 61, 0.12);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-red);">LT2 — Deuxième seuil lactique</div>
  <div class="text-xs text-gray-600 leading-relaxed mb-2">
    Augmentation accélérée/exponentielle.<br/>
    Les mécanismes de clairance sont débordés.
  </div>
  <div class="flex gap-2 flex-wrap">
    <span class="text-[0.6rem] px-2 py-0.5 rounded-full" style="background: rgba(197, 36, 61, 0.08); color: var(--insep-red);">70-80% VO₂max (non entraîné)</span>
    <span class="text-[0.6rem] px-2 py-0.5 rounded-full" style="background: rgba(197, 36, 61, 0.08); color: var(--insep-red);">80-90% (entraîné)</span>
  </div>
  <div class="text-xs text-gray-400 mt-2 italic">
    Intensité soutenable ~30-60 min chez l'entraîné
  </div>
</div>

</div>
</div>

---
layout: center
---

# Métabolisme énergétique

<img src="/metabolisme.png" class="h-[70%] mx-auto" />



---
layout: default
---

# VT1 — Seuil ventilatoire 1

<style>
.vt-steps p { margin: 0 !important; }
.vt-right p { margin: 0 !important; }
</style>

<div class="grid grid-cols-5 gap-1.5 mt-1">
<div class="col-span-3 vt-steps">
<div class="flex flex-col gap-0.5">

<div class="flex items-start gap-1.5 bg-blue-50 border border-blue-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-[#2C2F65] text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">1</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-[#2C2F65]">Équilibre glycolyse–mitochondries (&lt; VT1)</span><br>
    <span class="italic text-[#2C2F65] opacity-80">L'usine (mitochondries) traite tout le carburant livré — pas de surplus, pas de déchet.</span><br>
    <span class="text-gray-700">Pyruvate → Acétyl-CoA → Krebs → phosphorylation oxydative. V̇CO₂ et V̇O₂ proportionnels. [La⁻] ≈ repos.</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-red-50 border border-red-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-[#C5243D] text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">2</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-[#C5243D]">Débordement pyruvique = seuil lactatique (LT)</span><br>
    <span class="italic text-[#C5243D] opacity-80">Les camions arrivent trop vite — les convoyeurs débordent, les déchets acides s'accumulent.</span><br>
    <span class="text-gray-700">Production Pyr⁻ &gt; capacité mitochondriale → LDH : <strong>Pyr⁻ + NADH + H⁺ → La⁻ + NAD⁺</strong>. Exportés via MCT → ↑ [La⁻].</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-orange-50 border border-orange-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-orange-600 text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">3</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-orange-700">Tampon bicarbonate → CO₂ non-métabolique</span><br>
    <span class="italic text-orange-700 opacity-80">L'extincteur (HCO₃⁻) neutralise l'acide — mais en produisant de la « fumée » (CO₂ extra).</span><br>
    <code class="text-[8px] bg-orange-100 rounded px-1 py-px">H⁺ + HCO₃⁻ → H₂CO₃ →(CA)→ CO₂ + H₂O</code><br>
    <span class="text-gray-700">Ce CO₂ « chimique » fait monter V̇CO₂ <em>plus vite</em> que V̇O₂ → breakpoint V-slope = GET.</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-yellow-50 border border-yellow-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-yellow-600 text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">4</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-yellow-700">Réponse ventilatoire — zone isocapnique</span><br>
    <span class="italic text-yellow-700 opacity-80">Le corps ventile plus pour évacuer la fumée, mais l'extincteur tient encore — situation sous contrôle.</span><br>
    <span class="text-gray-700">V̇E suit le CO₂ mais pas l'O₂ → V̇E/V̇O₂ ↑, V̇E/V̇CO₂ <em>stable</em>. Tampon HCO₃⁻ maintient le pH → <strong>P_ETCO₂ stable</strong>.</span>
  </div>
</div>

</div>
</div>

<div class="col-span-2 vt-right flex flex-col gap-1">
<div class="bg-[#2C2F65] text-white rounded px-2 py-1.5">
<div class="text-[10px] font-bold mb-1">Signatures VT1</div>
<div class="text-[9px] space-y-px">
<div class="flex justify-between"><span>V-slope (GET)</span><span class="font-mono">breakpoint ↗</span></div>
<div class="flex justify-between"><span>V̇E/V̇O₂</span><span class="font-mono text-yellow-300">↑</span></div>
<div class="flex justify-between"><span>V̇E/V̇CO₂</span><span class="font-mono text-green-300">stable</span></div>
<div class="flex justify-between"><span>P_ETCO₂</span><span class="font-mono text-green-300">stable</span></div>
<div class="flex justify-between"><span>P_ETO₂</span><span class="font-mono text-yellow-300">↑ début</span></div>
</div>
</div>
<div class="bg-gray-100 rounded px-2 py-1.5 text-[9px] text-gray-600 leading-tight">
<div class="font-semibold mb-0.5">Terminologie</div>
<div><strong>GET</strong> = Gas Exchange Threshold (VT1 par V-slope)</div>
<div><strong>θ<sub>LT</sub></strong> = notation Beaver 1986</div>
<div><strong>LT</strong> = Lactate Threshold (même point physiologique)</div>
<div><strong>CA</strong> = carboanhydrase érythrocytaire</div>
</div>
<div class="bg-[#2C2F65] text-white rounded px-2 py-1.5">
<div class="text-[9px] font-bold">VT1 = la glycolyse déborde la capacité mitochondriale → signal CO₂ indirect (via tampon)</div>
</div>
</div>
</div>

<div class="ref-line mt-1">
  <a href="https://pubmed.ncbi.nlm.nih.gov/34694596/" target="_blank">Keir et al. 2021 (Sports Med)</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/3087938/" target="_blank">Beaver, Wasserman &amp; Whipp 1986 (J Appl Physiol)</a>
</div>

<!--
MÉCANISME VT1 (~5 min)
Analogie « l'usine et le tampon » : tant que la cadence de livraison (pyruvate) correspond à la capacité de traitement (mitochondries), tout va bien. Quand les camions arrivent trop vite, les convoyeurs débordent — les matières non traitées s'accumulent (La⁻/H⁺) et déclenchent une alarme chimique : la neutralisation par le bicarbonate produit du CO₂ supplémentaire qui force le corps à ventiler davantage.
Point clé : VT1 n'est PAS directement détecté par une mesure de lactate — c'est son signal ventilatoire (via le tampon bicarbonate) qui le rend visible sur les courbes CPET.
Étape 3 : la réaction est catalysée par la carboanhydrase (CA) dans les érythrocytes — extrêmement rapide. Le CO₂ produit n'est pas « métabolique » (pas issu du cycle de Krebs).
Phase isocapnique : entre VT1 et VT2, le bicarbonate absorbe suffisamment de H⁺ pour que le pH artériel reste quasi stable.
-->


---
layout: default
---

# VT2 — Seuil ventilatoire 2

<style>
.vt-steps p { margin: 0 !important; }
.vt-right p { margin: 0 !important; }
</style>

<div class="grid grid-cols-5 gap-1.5 mt-1">
<div class="col-span-3 vt-steps">
<div class="flex flex-col gap-0.5">

<div class="flex items-start gap-1.5 bg-orange-50 border border-orange-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-orange-600 text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">1</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-orange-700">Phase isocapnique (VT1 → VT2)</span><br>
    <span class="italic text-orange-700 opacity-80">L'extincteur fonctionne encore — il neutralise l'acide et la fumée est évacuée par la ventilation.</span><br>
    <span class="text-gray-700">3 tampons neutralisent H⁺ : HCO₃⁻ (~65 %), Hb (~30 %), protéines (~5 %). CO₂ éliminé par V̇E → <strong>P_ETCO₂ encore stable</strong>.</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-red-50 border border-red-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-[#C5243D] text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">2</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-[#C5243D]">Accumulation accélérée de La⁻ et H⁺</span><br>
    <span class="italic text-[#C5243D] opacity-80">L'incendie s'intensifie — les flammes (H⁺) progressent plus vite que l'extincteur ne peut agir.</span><br>
    <span class="text-gray-700">Production de La⁻/H⁺ s'accélère avec la charge. [La⁻] sanguin croît de façon non-linéaire.</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-red-50 border border-red-300 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-red-700 text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">3</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-red-700">Épuisement du tampon HCO₃⁻</span><br>
    <span class="italic text-red-700 opacity-80">L'extincteur est vide — l'acide se répand librement.</span><br>
    <span class="text-gray-700">Consommation &gt; régénération → [HCO₃⁻] ↓. H⁺ libres s'accumulent → <strong>acidose métabolique</strong> (↓ pH artériel).</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-red-100 border border-red-300 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-red-900 text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">4</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-red-900">Activation du chémoréflexe artériel</span><br>
    <span class="italic text-red-900 opacity-80">Les capteurs d'urgence (corps carotidiens) déclenchent une alarme de niveau 2.</span><br>
    <span class="text-gray-700">Corps carotidiens détectent ↑ [H⁺] → drive ventilatoire additionnel, <em>indépendant</em> et <em>supérieur</em> à la réponse au CO₂.</span>
  </div>
</div>

<div class="flex items-start gap-1.5 bg-purple-50 border border-purple-200 rounded px-1.5 py-1">
  <div class="shrink-0 w-4 h-4 bg-purple-700 text-white rounded-full flex items-center justify-center text-[8px] font-bold mt-0.5">5</div>
  <div class="text-[9px] leading-tight">
    <span class="font-bold text-purple-700">Hyperventilation compensatrice = VT₂ / RCP</span><br>
    <span class="italic text-purple-700 opacity-80">Le corps « souffle » au maximum pour tenter d'évacuer l'acide sous forme de CO₂.</span><br>
    <span class="text-gray-700">V̇E dépasse ce qui est nécessaire pour éliminer CO₂ → fin phase isocapnique → <strong>P_ETCO₂ chute</strong>.</span>
  </div>
</div>

</div>
</div>

<div class="col-span-2 vt-right flex flex-col gap-1">
<div class="bg-[#C5243D] text-white rounded px-2 py-1.5">
<div class="text-[10px] font-bold mb-1">Signatures VT2 / RCP</div>
<div class="text-[9px] space-y-px">
<div class="flex justify-between"><span>V̇E/V̇CO₂</span><span class="font-mono">↑ (2ème inflexion)</span></div>
<div class="flex justify-between"><span>P_ETCO₂</span><span class="font-mono text-yellow-300">↓ (hypervent.)</span></div>
<div class="flex justify-between"><span>P_ETO₂</span><span class="font-mono text-yellow-300">↑↑ fort</span></div>
<div class="flex justify-between"><span>V̇E</span><span class="font-mono text-yellow-300">↑↑ 2ème inflexion</span></div>
<div class="flex justify-between"><span>[HCO₃⁻]</span><span class="font-mono text-yellow-300">↓ progressif</span></div>
</div>
</div>
<div class="bg-gray-100 rounded px-2 py-1.5 text-[9px] text-gray-600 leading-tight">
<div class="font-semibold mb-0.5">Terminologie</div>
<div><strong>RCP</strong> = Respiratory Compensation Point</div>
<div><strong>VT₂</strong> = Ventilatory Threshold 2</div>
<div><strong>≈ MLSS</strong> (maximal lactate steady state)</div>
<div><strong>≈ CP</strong> (critical power) — voir Keir 2018</div>
</div>
<div class="bg-[#C5243D] text-white rounded px-2 py-1.5">
<div class="text-[9px] font-bold">VT2 = épuisement du tampon → signal H⁺ direct (chémoréflexe) → hyperventilation</div>
</div>
</div>
</div>

<div class="ref-line mt-1">
  <a href="https://pubmed.ncbi.nlm.nih.gov/34694596/" target="_blank">Keir et al. 2021 (Sports Med)</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/2501844/" target="_blank">Whipp, Davis &amp; Wasserman 1989 (Respir Physiol)</a>
</div>

<!--
MÉCANISME VT2 (~5 min)
Analogie « l'extincteur épuisé » : entre VT1 et VT2, l'extincteur (tampon HCO₃⁻) neutralise l'incendie acide — la fumée (CO₂) monte, mais ça reste sous contrôle. Au-delà de VT2, l'extincteur est vide : les flammes (H⁺) s'accumulent librement. Le corps déclenche une alarme de niveau 2 — hyperventilation d'urgence.
Différence fondamentale : VT1 = signal CO₂ (indirect via tampon) ; VT2 = signal H⁺ direct (chémoréflexe). D'où P_ETCO₂ stable à VT1 vs P_ETCO₂ chutant à VT2.
Étape 3 : l'épuisement n'est pas brusque — c'est une pente. Le seuil VT2 correspond au moment où la compensation devient insuffisante.
Étape 4 : les corps carotidiens (glomus carotidien) répondent au pH artériel et à la PaCO₂. Leur activation est distincte du signal central (tronc cérébral).
-->


---
layout: default
---

# Synthèse : VT1 vs VT2

<style>
.synth-box p { margin: 0 !important; }
</style>

<div class="grid grid-cols-2 gap-3 mt-1 synth-box">

<div class="bg-blue-50 border-2 border-[#2C2F65] rounded px-2.5 py-2">
<div class="flex items-center gap-1.5 mb-1.5">
  <div class="w-3 h-3 rounded-full bg-[#2C2F65]"></div>
  <div class="text-xs font-bold text-[#2C2F65]">VT1 — Seuil lactatique / GET</div>
</div>
<div class="text-[10px] leading-snug space-y-0.5 text-gray-800">
<div><span class="font-semibold">Déclencheur</span> : débordement pyruvique → LDH → La⁻ + H⁺</div>
<div><span class="font-semibold">Signal ventilatoire</span> : H⁺ + HCO₃⁻ → CO₂ non-métabolique</div>
<div><span class="font-semibold">Tampon HCO₃⁻</span> : <span class="text-green-700 font-semibold">fonctionnel</span> — absorbe les H⁺</div>
<div><span class="font-semibold">Ventilation</span> : V̇E proportionnel à V̇CO₂</div>
<div class="bg-white rounded px-1.5 py-1 mt-1 text-gray-800">
  <div class="font-semibold text-[#2C2F65] mb-0.5">Signatures :</div>
  <div>V̇E/V̇O₂ ↑ · V̇E/V̇CO₂ <span class="text-green-700 font-semibold">stable</span></div>
  <div>P_ETCO₂ <span class="text-green-700 font-semibold">stable</span> · P_ETO₂ ↑ début</div>
  <div>V-slope (GET) : breakpoint de pente</div>
</div>
</div>
</div>

<div class="bg-red-50 border-2 border-[#C5243D] rounded px-2.5 py-2">
<div class="flex items-center gap-1.5 mb-1.5">
  <div class="w-3 h-3 rounded-full bg-[#C5243D]"></div>
  <div class="text-xs font-bold text-[#C5243D]">VT2 — Point de compensation respiratoire (RCP)</div>
</div>
<div class="text-[10px] leading-snug space-y-0.5">
<div><span class="font-semibold">Déclencheur</span> : épuisement HCO₃⁻ → acidose métabolique</div>
<div><span class="font-semibold">Signal ventilatoire</span> : H⁺ libres → corps carotidiens (direct)</div>
<div><span class="font-semibold">Tampon HCO₃⁻</span> : <span class="text-red-700 font-semibold">épuisé</span> — ne peut plus faire face</div>
<div><span class="font-semibold">Ventilation</span> : V̇E <span class="font-semibold">dépasse</span> V̇CO₂ (hyperventilation)</div>
<div class="bg-white rounded px-1.5 py-1 mt-1">
  <div class="font-semibold text-[#C5243D] mb-0.5">Signatures :</div>
  <div>V̇E/V̇CO₂ ↑ (2ème inflexion)</div>
  <div>P_ETCO₂ <span class="text-red-700 font-semibold">↓</span> · P_ETO₂ ↑↑ fort</div>
  <div>Fin de la phase isocapnique</div>
</div>
</div>
</div>

</div>

<div class="flex items-center gap-3 mt-1.5">
<div class="flex-1 bg-[#2C2F65] text-white rounded px-3 py-2 text-xs text-center">
<strong>Ces deux seuils délimitent les 3 domaines d'intensité</strong> — modéré · lourd · sévère
</div>
<div class="shrink-0 cursor-pointer border-2 border-gray-300 rounded overflow-hidden hover:border-[#2C2F65] transition-colors" @click="showModal = true">
  <img src="/vt-RCP-schema.png" class="w-20 h-auto" alt="Courbes GET/RCP" />
</div>
</div>

<script setup>
import { ref } from 'vue'
const showModal = ref(false)
if (typeof window !== 'undefined') {
  window.__vtModalOpen = () => { showModal.value = true }
}
</script>

<Teleport to="body">
<div v-if="showModal" @click="showModal = false" style="position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9999;display:flex;align-items:center;justify-content:center;">
  <div @click.stop style="background:white;border-radius:12px;padding:16px;max-width:700px;max-height:85vh;overflow:auto;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <span style="font-size:12px;font-weight:bold;color:#374151;">Signatures ventilatoires — GET (VT1) et RCP (VT2)</span>
      <button @click="showModal = false" style="color:#9ca3af;font-size:20px;font-weight:bold;line-height:1;cursor:pointer;border:none;background:none;">&times;</button>
    </div>
    <img src="/vt-RCP-schema.png" style="width:100%;height:auto;" alt="Courbes GET/RCP" />
    <div style="font-size:9px;color:#6b7280;margin-top:4px;text-align:center;">Adapté de Keir et al. 2021 — cliquer en dehors pour fermer</div>
  </div>
</div>
</Teleport>

<div class="ref-line mt-1">
  <a href="https://pubmed.ncbi.nlm.nih.gov/34694596/" target="_blank">Keir et al. 2021 (Sports Med)</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/3087938/" target="_blank">Beaver et al. 1986</a> ·
  <a href="https://pubmed.ncbi.nlm.nih.gov/4723033/" target="_blank">Wasserman et al. 1973</a>
</div>

<!--
SYNTHÈSE (~3 min)
Pointer côte à côte : même point de départ (glycolyse ↑), mais deux mécanismes et deux signaux distincts.
La clé : le SIGNAL ventilatoire est différent.
  - VT1 : CO₂ produit par le tampon → indirect → P_ETCO₂ stable
  - VT2 : H⁺ direct → corps carotidiens → P_ETCO₂ chute
Cliquer sur la miniature pour afficher les courbes GET/RCP en plein écran.
Transition : « Maintenant que vous savez POURQUOI ces seuils existent, on va apprendre à les VOIR sur les données du test palier — chez Lucas. »
-->


---
layout: default
---

# Méthodes de détection des seuils lactiques

<style scoped>
table { font-size: 0.72rem; border-collapse: collapse; width: 100%; }
th { background: var(--insep-navy); color: white; padding: 0.4rem 0.6rem; text-align: left; font-weight: 600; }
th:first-child { border-radius: 6px 0 0 0; }
th:last-child { border-radius: 0 6px 0 0; }
td { padding: 0.35rem 0.6rem; border-bottom: 1px solid rgba(44, 47, 101, 0.08); color: #374151; }
tr:nth-child(even) { background: rgba(44, 47, 101, 0.02); }
.pro { color: #43A047; font-weight: 600; }
.con { color: var(--insep-red); font-weight: 600; }
</style>

<div class="mt-3">

<table>
  <thead>
    <tr>
      <th>Méthode</th>
      <th>Principe</th>
      <th>Forces</th>
      <th>Limites</th>
    </tr>
  </thead>
  <tbody>
    <tr v-click>
      <td><strong>Inspection visuelle</strong></td>
      <td>Œil expert identifie les points de rupture</td>
      <td class="pro">Simple, intuitive</td>
      <td class="con">Subjective, faible reproductibilité inter-observateur</td>
    </tr>
    <tr v-click>
      <td><strong>Dmax</strong></td>
      <td>Distance perpendiculaire max entre la droite (1er-dernier point) et la courbe ajustée</td>
      <td class="pro">Objective, reproductible</td>
      <td class="con">Sensible au 1er/dernier point, peut surestimer le seuil</td>
    </tr>
    <tr v-click>
      <td><strong>Dmax modifié</strong></td>
      <td>Comme Dmax mais utilise LT1 comme point de départ</td>
      <td class="pro">Plus fondé physiologiquement</td>
      <td class="con">Dépend du fitting de courbe</td>
    </tr>
    <tr v-click>
      <td><strong>Log-log</strong></td>
      <td>log[lactate] vs log[intensité] — rupture dans la relation linéaire</td>
      <td class="pro">Objective, mathématique</td>
      <td class="con">Hypothèse sur le comportement de la courbe</td>
    </tr>
    <tr v-click>
      <td><strong>OBLA (4 mmol/L)</strong></td>
      <td>Intensité à laquelle le lactate atteint 4 mmol/L</td>
      <td class="pro">Simple, pas de fitting</td>
      <td class="con"><strong>NON individuellement valide</strong> — variabilité interindividuelle énorme</td>
    </tr>
  </tbody>
</table>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">4 mmol/L</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Heck et al. (1985) : 4 mmol/L correspondait au MLSS dans <em>leur</em> population. Chez les élites, le MLSS peut être à 2-3 mmol/L. Chez certains non-entraînés, à 5-6 mmol/L. <strong>Coach G3</strong> demande « au-dessus de 4 mmol/L » → c'est un critère inadapté pour un individu.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1055/s-2008-1025824" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Heck et al. (1985), <em>Int J Sports Med</em> 6(3):117-130</a> ·
    <a href="https://doi.org/10.2165/00007256-200939060-00003" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Faude et al. (2009), <em>Sports Med</em> 39(6):469-490</a>
  </div>
</div>

</div>

---
layout: default
---

# MLSS — le « gold standard » ? <span class="text-base font-normal text-gray-400 ml-2"></span>

<div class="grid grid-cols-[1.2fr_1fr] gap-5 mt-2">

<div>

<div v-click class="px-3 py-2 rounded-xl mb-2" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.1);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">Définition</div>
  <div class="text-[0.7rem] text-gray-600 leading-snug">
    <strong>Maximal Lactate Steady State</strong> : la plus haute intensité à laquelle le lactate sanguin se stabilise en exercice à charge constante.<br/>
    Critère : ↑ lactate ≤ 1 mmol/L entre les minutes 10 et 30.
  </div>
</div>

<div v-click class="px-3 py-2 rounded-xl mb-2" style="background: rgba(76, 175, 80, 0.04); border: 1.5px solid rgba(76, 175, 80, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: #43A047;">Protocole</div>
  <div class="text-[0.7rem] text-gray-600 leading-snug">
    3-5 séances à charge constante (30 min), sur des jours séparés, avec des incréments progressifs.<br/>
    La plus haute intensité répondant au critère = MLSS.
  </div>
</div>

<div v-click class="flex justify-center mb-2">
  <img src="/MLSS.png" class="rounded-lg" style="height: 145px;" />
</div>

<div v-click class="px-3 py-2 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-[0.7rem] font-700 mb-0.5" style="color: var(--insep-red);">Limitation majeure</div>
  <div class="text-[0.7rem] text-gray-600">3-5 visites au labo sur des jours séparés. <strong>Impraticable</strong> dans la plupart des contextes appliqués — et pour votre Session 6.</div>
</div>

</div>

<div>

<div v-click class="px-4 py-4 rounded-xl h-full flex flex-col justify-center" style="background: linear-gradient(135deg, rgba(197,159,105,0.06) 0%, rgba(44,47,101,0.04) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Le débat ouvert</div>
  <div class="text-sm font-700 mb-2" style="color: var(--insep-navy);">MLSS vs Puissance Critique</div>
  <div class="text-[0.7rem] text-gray-600 leading-snug mb-2">
    La CP est systématiquement <strong>~5-10% au-dessus</strong> du MLSS. Laquelle représente la « vraie » frontière ?
  </div>
  <div class="text-[0.7rem] text-gray-600 leading-snug mb-2">
    Jones et al. (2019) : « <em>The maximal metabolic steady state: redefining the 'gold standard'</em> » — argumentent que la CP est la meilleure frontière.
  </div>
  <div class="text-[0.7rem] italic text-gray-400">
    Session 7 : on creuse ce débat + domaines d'intensité
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.14814/phy2.14098" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jones et al. (2019), <em>Physiol Rep</em> 7(10):e14098</a>
  </div>
</div>

</div>

</div>

---
layout: center
class: p-0
---

<div style="width: 980px; height: 552px; overflow: hidden;">
  <iframe src="https://bodos.insep.fr/dp/capAero" width="1920" height="1080" style="border: none; transform: scale(0.51); transform-origin: top left;" allow="fullscreen" />
</div>

---
layout: default
---

# 🧪 Exercise Physiology Lab <span class="text-base font-normal text-gray-400 ml-2">Ressource gratuite en ligne</span>

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-6">
<div>

<div class="text-lg mb-4" style="line-height: 1.7;">

Plateforme <strong>gratuite</strong> d'outils interactifs pour l'analyse de données en physiologie de l'exercice :

</div>

<div class="space-y-2 text-sm" style="line-height: 1.8;">

- 🔬 **Tests d'effort** — analyse VO₂, seuils, économie de course
- 📊 **Traitement de données** — importation, nettoyage, visualisation
- 📈 **Modélisation** — puissance critique, W', courbe force-vitesse

</div>

<div class="mt-6 p-3 rounded-lg" style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3);">
  <a href="https://www.exphyslab.com" target="_blank" class="text-green-400 font-bold text-lg hover:underline">
    🔗 www.exphyslab.com
  </a>
  <div class="text-xs text-gray-400 mt-1">Accès libre</div>
</div>

</div>
<div class="flex items-center justify-center">

<div class="rounded-xl overflow-hidden shadow-2xl" style="border: 2px solid rgba(16, 185, 129, 0.3);">
  <img src="https://www.exphyslab.com/assets/img/logo.png" alt="ExPhysLab" class="w-64 opacity-90" onerror="this.style.display='none'" />
  <div class="p-6 text-center" style="background: rgba(30, 35, 50, 0.95);">
    <div class="text-green-400 text-xl font-bold">Exercise Physiology Lab</div>
    <div class="text-gray-400 text-sm mt-1">Your online and free Ex Phys Lab Assistant</div>
    <div class="grid grid-cols-3 gap-4 mt-4 text-center">
      <div>
        <div class="text-green-400 font-bold text-lg">186k</div>
        <div class="text-gray-500 text-xs">utilisateurs</div>
      </div>
      <div>
        <div class="text-green-400 font-bold text-lg">468k</div>
        <div class="text-gray-500 text-xs">pages vues</div>
      </div>
      <div>
        <div class="text-green-400 font-bold text-lg">150</div>
        <div class="text-gray-500 text-xs">pays</div>
      </div>
    </div>
  </div>
</div>

</div>
</div>

---
layout: section
---

# Puissance Critique & W'

<div class="text-xl text-gray-400 mt-2">La relation puissance-durée</div>

---
layout: default
---

# Origins <span class="text-base font-normal text-gray-400 ml-2">La relation hyperbolique puissance-durée</span>

<div class="grid grid-cols-[1.3fr_1fr] gap-8 mt-4">

<div>

<div class="text-xs text-gray-600 leading-relaxed mb-4">
En 1925, A.V. Hill observe que la relation entre vitesse et temps de maintien chez l'humain est <strong>hyperbolique</strong> — pas linéaire. Cette propriété est conservée à travers les espèces, les modes d'exercice, et même les groupes musculaires isolés.
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">Monod & Scherrer (1965)</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Formalisent le concept pour des groupes musculaires synergiques : la relation travail-temps est <strong>linéaire</strong>, avec une pente = <strong>puissance critique</strong> et une ordonnée à l'origine = <strong>capacité de travail</strong> finie au-dessus de CP.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-gold-dark, #A07D45);">Propriété universelle</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La relation hyperbolique s'observe en cyclisme, course, aviron, natation, mais aussi chez les animaux — c'est une propriété <strong>intégrée</strong> de la bioénergétique musculaire.
  </div>
</div>

<div class="text-[0.65rem] text-gray-400 mt-3 space-y-0.5">
  <div><a href="https://doi.org/10.2165/00007256-199316040-00003" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Hill (1993), <em>Sports Med</em> 16(4):237-254</a></div>
  <div><a href="https://doi.org/10.1007/s00421-005-0088-2" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Morton (2006), <em>Eur J Appl Physiol</em> 96(4):339-354</a></div>
</div>

</div>

<div class="flex flex-col items-center justify-center">

<!-- 🔧 INTERACTIVE COMPONENT OPPORTUNITY: PowerDurationCurve
     An interactive chart where students can drag TTE data points and see
     the hyperbolic fit update in real-time, with CP asymptote and W' area
     highlighted. Could toggle between power-time, work-time, and P vs 1/t views.
-->

<div class="w-full px-4 py-5 rounded-xl" style="background: linear-gradient(135deg, rgba(44,47,101,0.04) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3 text-center" style="color: var(--insep-gold-dark, #A07D45);">Relation puissance-durée</div>
  <div class="text-center text-sm mb-2" style="color: var(--insep-navy);">
    <strong>T<sub>lim</sub> = W' / (P − CP)</strong>
  </div>
  <div class="text-center text-xs text-gray-500 mb-4">
    Forme hyperbolique : puissance vs temps
  </div>
  <div class="flex items-center justify-center gap-6">
    <div class="text-center">
      <div class="text-2xl font-800" style="color: var(--insep-navy);">CP</div>
      <div class="text-[0.65rem] text-gray-500">asymptote<br/>(watts)</div>
    </div>
    <div class="text-gray-300 text-xl">+</div>
    <div class="text-center">
      <div class="text-2xl font-800" style="color: var(--insep-gold);">W'</div>
      <div class="text-[0.65rem] text-gray-500">courbure<br/>(joules)</div>
    </div>
    <div class="text-gray-300 text-xl">=</div>
    <div class="text-center">
      <div class="text-2xl font-800" style="color: var(--insep-red);">T<sub>lim</sub></div>
      <div class="text-[0.65rem] text-gray-500">tolérance<br/>(secondes)</div>
    </div>
  </div>
</div>

</div>

</div>

---
layout: default
clicks: 7
---

# Relation puissance-durée <span class="text-base font-normal text-gray-400 ml-2">Explorez la courbe hyperbolique</span>

<PowerDurationCurve :step="$clicks" />

---
layout: center
---

# Calculez votre CP <span class="text-base font-normal text-gray-400 ml-2">exphyslab.com/cp</span>

<div class="flex flex-col items-center mt-2">
  <img src="/exphys_CP.png" class="rounded-lg shadow-lg w-160" />
  <div class="mt-4 text-center text-lg">
    👉 <a href="https://exphyslab.com/cp" target="_blank" style="color: var(--insep-gold-dark); text-decoration: underline; text-underline-offset: 3px;">exphyslab.com/cp</a>
    <div class="text-sm text-gray-400 mt-1">Entrez vos données Power (W) / Time (s) → obtenez CP et W'</div>
  </div>
</div>

---
layout: default
---

# CP — Définition physiologique <span class="text-base font-normal text-gray-400 ml-2">Pas juste un paramètre mathématique</span>

<div class="grid grid-cols-[1fr_1fr] gap-8 mt-4">

<div>

<div class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.06); border: 1.5px solid rgba(44, 47, 101, 0.15);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-navy);">CP = le taux métabolique oxydatif maximal</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    CP représente le plus haut taux métabolique pour lequel la fourniture d'énergie est <strong>oxydative</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">En dessous de CP</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    V̇O₂, lactate sanguin, PCr et pH musculaire atteignent un <strong>état stable</strong> en 1-2 min. L'exercice peut être maintenu sur de <strong>longues durées</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-red);">Au-dessus de CP</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    V̇O₂ progresse inexorablement vers V̇O₂max, le lactate augmente continuellement, la PCr se dégrade — <strong>la défaillance est inévitable</strong> lorsque W' est épuisé.
  </div>
</div>

<div v-click class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
  <div><a href="https://doi.org/10.1249/MSS.0000000000000939" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Poole et al. (2016), <em>Med Sci Sports Exerc</em> 48(11):2320-2334</a></div>
</div>

</div>

<div>

<div v-click class="flex flex-col items-center mt-4">
  <div style="perspective: 800px; max-width: 320px;">
    <div onclick="this.classList.toggle('flipped')" class="flip-card-79" style="position: relative; transform-style: preserve-3d; transition: transform 0.7s ease; cursor: pointer;">
      <!-- Front: Image -->
      <div style="backface-visibility: hidden; position: relative;">
        <img src="/jones_2008.jpeg" class="w-full rounded-lg" style="box-shadow: 0 3px 12px rgba(0,0,0,0.1);" />
        <div style="position: absolute; bottom: 6px; right: 6px; background: rgba(255,255,255,0.92); backdrop-filter: blur(4px); border-radius: 9999px; padding: 2px 8px; font-size: 0.5rem; color: #555; display: flex; align-items: center; gap: 3px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <span style="font-size: 0.65rem;">&#8635;</span> Détails de l'étude
        </div>
      </div>
      <!-- Back: Study details -->
      <div class="rounded-lg px-4 py-3" style="backface-visibility: hidden; transform: rotateY(180deg); position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2); display: flex; flex-direction: column; justify-content: center;">
        <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Preuve par ³¹P-MRS</div>
        <div class="text-[0.65rem] text-gray-600 leading-relaxed mb-2">
          Spectroscopie ³¹P pendant l'exercice au niveau du genou :
        </div>
        <div class="flex flex-col gap-1.5">
          <div class="flex items-start gap-2">
            <span class="text-[var(--insep-navy)] mt-0.5 text-[0.6rem]">&#9679;</span>
            <span class="text-[0.65rem] text-gray-600"><strong>10% sous CP</strong> : PCr, Pi et pH stables sur 20 min</span>
          </div>
          <div class="flex items-start gap-2">
            <span class="text-[var(--insep-red)] mt-0.5 text-[0.6rem]">&#9679;</span>
            <span class="text-[0.65rem] text-gray-600"><strong>10% au-dessus de CP</strong> : changement progressif jusqu'à la tolérance (~12 min)</span>
          </div>
          <div class="flex items-start gap-2">
            <span class="text-[var(--insep-gold)] mt-0.5 text-[0.6rem]">&#9679;</span>
            <span class="text-[0.65rem] text-gray-600">À l'échec : <strong>mêmes valeurs</strong> quelle que soit la durée</span>
          </div>
        </div>
        <div style="position: absolute; bottom: 6px; right: 6px; background: rgba(255,255,255,0.92); backdrop-filter: blur(4px); border-radius: 9999px; padding: 2px 8px; font-size: 0.5rem; color: #555; display: flex; align-items: center; gap: 3px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <span style="font-size: 0.65rem;">&#8635;</span> Retourner
        </div>
      </div>
    </div>
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-2 text-center">
    <a href="https://doi.org/10.1152/ajpregu.00731.2007" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jones et al. (2008), <em>Am J Physiol Regul Integr Comp Physiol</em> 294(2):R585-R593</a>
  </div>
</div>

</div>

</div>

<style>
.flip-card-79.flipped {
  transform: rotateY(180deg);
}
</style>

---
layout: default
---

# W' — La capacité de travail finie au-dessus de CP <span class="text-base font-normal text-gray-400 ml-2">Le « réservoir » sévère</span>

<div class="grid grid-cols-[1fr_1fr] gap-8 mt-4">

<div>

<div class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-gold-dark, #A07D45);">W' = quantité finie de travail (J) réalisable au-dessus de CP</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    W' représente la <strong>constante de courbure</strong> de la relation puissance-durée. Une fois W' épuisé, l'exercice au-dessus de CP doit cesser — peu importe la motivation.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">Composantes de W'</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Historiquement conçu comme un réservoir « anaérobie » :
  </div>
  <div class="flex flex-col gap-1.5 mt-2 ml-1">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">1.</span>
      <span class="text-xs text-gray-600">Phosphocréatine (PCr) musculaire</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">2.</span>
      <span class="text-xs text-gray-600">Glycolyse anaérobie (production de lactate)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">3.</span>
      <span class="text-xs text-gray-600">Réserves d'O₂ liées à la myoglobine</span>
    </div>
  </div>
</div>

<div v-click class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
  <div><a href="https://doi.org/10.1080/00140139108967284" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jenkins & Quigley (1991), <em>Ergonomics</em> 34(2):261-270</a></div>
  <div><a href="https://doi.org/10.14814/phy2.12856" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Broxterman et al. (2016), <em>Physiol Rep</em> 4(19):e12856</a></div>
</div>

</div>

<div>

<div v-click class="rounded-xl px-5 py-4 mb-3" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.15);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-red);">W' n'est PAS purement « anaérobie »</div>
  <div class="text-xs text-gray-600 leading-relaxed mb-2">
    L'interprétation physiologique est plus complexe que le modèle mathématique :
  </div>
  <div class="flex flex-col gap-2">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-red)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">La <strong>composante lente de V̇O₂</strong> en exercice sévère est positivement corrélée à la taille de W' — lien intrinsèque entre perte d'efficience musculaire et fatigue</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-red)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">L'entraînement en endurance <strong>augmente CP</strong> mais <strong>réduit W'</strong> de manière proportionnelle — ils évoluent en directions opposées</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-red)] mt-0.5 text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">L'hyperoxie augmente CP davantage que V̇O₂max, réduisant le domaine sévère et W' avec</span>
    </div>
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Conclusion intégrée</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    CP et W' ne sont pas des entités « aérobie » et « anaérobie » séparées mais des <strong>composantes d'un système bioénergétique intégré</strong>.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1249/MSS.0000000000000939" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Poole et al. (2016), <em>Med Sci Sports Exerc</em> 48(11):2320-2334</a>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Déterminants de W' <span class="text-base font-normal text-gray-400 ml-2">Pas qu'un réservoir énergétique</span>

<div class="grid grid-cols-[1.1fr_1fr] gap-8 mt-6">

<div>

<div class="rounded-lg px-4 py-3 mb-4" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Substrats énergétiques finis</div>
  <div class="text-sm text-gray-600">PCr, glycogène, O₂ myoglobinique</div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1152/japplphysiol.01410.2006" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Ferguson et al. (2007), <em>J Appl Physiol</em></a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-4" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Facteurs neuromusculaires</div>
  <div class="flex flex-col gap-1.5">
    <div class="text-sm text-gray-600">Fatigue neuromusculaire périphérique</div>
    <div class="text-sm text-gray-600">Section transversale musculaire (CSA)</div>
    <div class="text-sm text-gray-600">Force isométrique max (MVT)</div>
    <div class="text-sm text-gray-600">Taux de développement de force (RTD 200ms)</div>
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
    <div><a href="https://doi.org/10.1152/japplphysiol.00022.2012" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Burnley et al. (2012), <em>J Appl Physiol</em></a></div>
    <div><a href="https://doi.org/10.1007/s00421-018-3807-1" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Kordi et al. (2018), <em>Eur J Appl Physiol</em></a></div>
    <div><a href="https://doi.org/10.1111/sms.13570" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Kordi et al. (2020), <em>Scand J Med Sci Sports</em></a></div>
  </div>
</div>

<div v-click class="text-center text-sm font-600 py-2 rounded-lg" style="background: rgba(197, 159, 105, 0.08); color: var(--insep-gold-dark, #A07D45);">
  W' = stock d'énergie + capacité neuromusculaire
</div>

</div>

<div class="flex flex-col items-center justify-center">
  <img src="/kordi-ppo-mvt.png" class="rounded-lg" style="max-height: 320px;" />
  <div class="text-[0.6rem] text-gray-400 mt-2 text-center">
    PPO vs MVT — <em>r</em> = 0.83, <em>P</em> < .001
    <br/>
    <a href="https://doi.org/10.1111/sms.13570" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Kordi et al. (2020)</a>
  </div>
</div>

</div>

---
layout: default
---

# Prédicteurs de W' <span class="text-base font-normal text-gray-400 ml-2">Performance neuromusculaire et capacité glycolytique</span>

<ul class="list-disc text-sm mt-4 mb-2 space-y-1 ml-4">
  <li>P<sub>max</sub>, V<sub>max</sub> et [La]<sub>max</sub> expliquent <strong>67-72% de la variance de W'</strong> (R² = 0.67–0.72, p &lt; 0.05)</li>
  <li>Pertinence de la <strong>performance neuromusculaire</strong> et de la <strong>fourniture énergétique non-oxydative</strong> comme déterminants de W'</li>
  <li>Évaluations isométriques vs. cyclisme — la <strong>spécificité</strong> du test compte</li>
</ul>

<div class="relative" style="min-height: 300px;">
  <div v-click="[1, 2]" class="absolute inset-0 flex flex-col items-center">
    <img src="/ecsss_2024/predictors.png" class="rounded-lg" style="max-width: 85%; box-shadow: 0 2px 8px rgba(0,0,0,0.08);" />
    <div class="text-[0.55rem] text-gray-400 mt-1 text-center">Coefficients bêta standardisés — 3 modèles d'estimation de W'</div>
  </div>
  <div v-click="[2, 3]" class="absolute inset-0 flex flex-col items-center">
    <img src="/ecsss_2024/correlations.png" class="rounded-lg" style="max-width: 85%; box-shadow: 0 2px 8px rgba(0,0,0,0.08);" />
    <div class="text-[0.55rem] text-gray-400 mt-1 text-center">Corrélations W' vs V<sub>max</sub>, P<sub>max</sub>, BLC<sub>max_fit</sub></div>
  </div>
</div>

<div class="text-[0.65rem] text-gray-400 mb-3">
  Morales-Artacho et al. (2024), <em>ECSS Congress</em>, Glasgow
</div>

---
layout: default
---

# Reconstitution de W' <span class="text-base font-normal text-gray-400 ml-2">Le réservoir se recharge</span>

<div class="grid grid-cols-[1fr_1.1fr] gap-6 mt-4">

<div>

<div class="text-sm text-gray-600 leading-relaxed mb-5">
W' n'est pas un réservoir « one shot ». Lorsque la puissance redescend <strong>en dessous de CP</strong>, W' se reconstitue.
</div>

<div v-click class="rounded-lg px-5 py-4 mb-4" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Cinétique de reconstitution</div>
  <div class="text-sm text-gray-600 leading-relaxed">
    La reconstitution est <strong>exponentielle</strong>, pas linéaire : plus on est loin sous CP, plus elle est rapide.
  </div>
</div>

<div v-click class="rounded-xl px-5 py-4" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Implication pratique clé</div>
  <div class="text-sm text-gray-600 leading-relaxed mb-3">
    L'exercice <strong>intermittent</strong> au-dessus et en dessous de CP permet de faire <strong>plus de travail total</strong> dans le domaine sévère qu'un effort continu.
  </div>
  <div class="text-xs text-gray-500 italic px-3 py-2 rounded" style="background: rgba(44, 47, 101, 0.03);">
    Ex. : 30 s au-dessus de CP / 30 s en dessous → W' se recharge partiellement entre chaque effort
  </div>
</div>

</div>

<div class="flex flex-col items-center justify-center">

<div v-click>
  <img src="/lievens_msse_W_recovery.png" class="rounded-lg shadow-md" style="max-height: 380px;" />
  <div class="text-[0.6rem] text-gray-400 mt-2 text-center">
    <a href="https://doi.org/10.1249/MSS.0000000000003468" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lievens et al. (2024), <em>Med Sci Sports Exerc</em> 56(10):1916-1925</a>
    <span class="mx-1">·</span>
    <a href="https://doi.org/10.3390/sports8090123" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Chorley & Lamb (2020), <em>Sports</em> 8(9):123</a>
  </div>
</div>

</div>

</div>

---
layout: default
disabled: true
---

# Modèles mathématiques <span class="text-base font-normal text-gray-400 ml-2">Trois formulations, une même réalité</span>

<div class="mt-4">

<div class="grid grid-cols-3 gap-4 mb-4">

<div class="rounded-lg px-4 py-4" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2 text-center" style="color: var(--insep-navy);">Hyperbolique</div>
  <div class="text-center text-sm font-700 mb-2" style="color: var(--insep-navy);">
    T<sub>lim</sub> = W' / (P − CP)
  </div>
  <div class="text-[0.7rem] text-gray-500 text-center">
    Puissance vs temps<br/>
    La forme « naturelle »
  </div>
</div>

<div v-click class="rounded-lg px-4 py-4" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2 text-center" style="color: var(--insep-gold-dark, #A07D45);">Linéaire travail-temps</div>
  <div class="text-center text-sm font-700 mb-2" style="color: var(--insep-gold-dark, #A07D45);">
    W<sub>lim</sub> = CP · t + W'
  </div>
  <div class="text-[0.7rem] text-gray-500 text-center">
    Travail total vs temps<br/>
    Pente = CP, intercept = W'
  </div>
</div>

<div v-click class="rounded-lg px-4 py-4" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.12);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2 text-center" style="color: var(--insep-red);">Linéaire 1/temps</div>
  <div class="text-center text-sm font-700 mb-2" style="color: var(--insep-red);">
    P = W' · (1/T<sub>lim</sub>) + CP
  </div>
  <div class="text-[0.7rem] text-gray-500 text-center">
    Puissance vs 1/temps<br/>
    Pente = W', intercept = CP
  </div>
</div>

</div>

<!-- 🔧 INTERACTIVE COMPONENT OPPORTUNITY: ModelTransformToggle
     An interactive 3-panel chart that shows the SAME data plotted in all 3 formulations
     simultaneously. Students enter TTE trial data (power, duration) and see the
     hyperbolic fit, linear W-t, and linear P-1/t update together. Helps build
     intuition for how the same 2 parameters (CP, W') manifest in different plots.
-->

<div v-click class="grid grid-cols-[1fr_1fr] gap-6">

<div class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">Modèle à 3 paramètres</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Ajoute P<sub>max</sub> pour les durées très courtes (< 2 min) où la puissance instantanée est plafonnée. Corrige le problème du modèle 2-param qui prédit P → ∞ quand t → 0. En pratique, le <strong>modèle 2-param reste préféré</strong> pour la recherche car le 3-param produit des CP plus basses et des W' plus élevés, de validité discutable.
  </div>
</div>

<div class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-gold-dark, #A07D45);">Hypothèses du modèle</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    <strong>1.</strong> La fourniture aérobie est illimitée en durée<br/>
    <strong>2.</strong> L'efficience mécanique est constante<br/>
    <strong>3.</strong> Toute puissance ≤ CP est immédiatement fournie par le métabolisme aérobie<br/>
    <strong>4.</strong> À l'épuisement, W' = 0 J<br/>
    <strong>5.</strong> W' est constant (indépendant de P)
  </div>
</div>

</div>

<div v-click class="text-[0.65rem] text-gray-400 mt-3 space-y-0.5">
  <div><a href="https://doi.org/10.1016/j.jsams.2017.11.015" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Mattioni Maturana et al. (2018), <em>J Sci Med Sport</em> 21(7):742-747</a></div>
  <div><a href="https://doi.org/10.1007/s00421-005-0088-2" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Morton (2006), <em>Eur J Appl Physiol</em> 96(4):339-354</a></div>
</div>

</div>

---
layout: default
disabled: true
---

# Déterminer CP et W' <span class="text-base font-normal text-gray-400 ml-2">Protocoles de test</span>

<div class="grid grid-cols-[1fr_1fr] gap-8 mt-4">

<div>

<div class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Méthode traditionnelle — essais TTE</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    3 à 7 épreuves à puissance constante (supra-CP) jusqu'à épuisement, sur <strong>des jours séparés</strong>. Les durées d'épuisement doivent se situer entre <strong>2 et 15 min</strong>. On ajuste la courbe hyperbolique aux données P-T<sub>lim</sub>.
  </div>
  <div class="text-[0.7rem] text-gray-500 mt-2">
    <strong>Avantage</strong> : méthode de référence<br/>
    <strong>Inconvénient</strong> : 3-7 visites au labo, lourd pour l'athlète
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Test 3 minutes all-out (3MT)</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Un seul test : pédaler <strong>aussi fort que possible pendant 3 min</strong>. La résistance est fixée pour que la cadence préférée produise la CP estimée (d'après un test préliminaire).
  </div>
  <div class="flex flex-col gap-1.5 mt-2">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600"><strong>CP</strong> = puissance moyenne des 30 dernières secondes (W' est censé être épuisé)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600"><strong>W'</strong> = travail total au-dessus de CP pendant les 3 min</span>
    </div>
  </div>
</div>

</div>

<div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border: 1.5px solid rgba(197, 36, 61, 0.12);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-red);">Estimation de terrain</div>
  <div class="text-xs text-gray-600 leading-relaxed mb-2">
    Utilisation des <strong>puissances maximales moyennes (MMP)</strong> issues des données d'entraînement ou de compétition.
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Spragg & Leo (2020) : la CP peut être estimée à partir des records personnels sur des durées de 12 et 20 min. L'estimation de W' est moins fiable en conditions de terrain.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-navy);">Comparaison des méthodes</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Bergstrom et al. (2014) ont comparé <strong>5 modèles mathématiques</strong> et le 3MT chez les mêmes sujets : les estimations de CP varient de <strong>~5%</strong> et celles de W' de <strong>~27%</strong> selon la méthode.
  </div>
  <div class="text-xs text-gray-600 leading-relaxed mt-1">
    Le nombre et la durée des essais prédictifs influencent aussi le résultat.
  </div>
</div>

<div v-click class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
  <div><a href="https://doi.org/10.1519/JSC.0b013e31829b576d" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Bergstrom et al. (2014), <em>J Strength Cond Res</em> 28(3):592-600</a></div>
  <div><a href="https://doi.org/10.1249/MSS.0000000000003171" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Caen et al. (2023), <em>Med Sci Sports Exerc</em> 55(8):1401-1410</a></div>
</div>

</div>

</div>

---
layout: default
disabled: true
---

# Déterminants physiologiques de CP <span class="text-base font-normal text-gray-400 ml-2">L'interaction de facteurs centraux et périphériques</span>

<div class="grid grid-cols-[1fr_1.1fr] gap-8 mt-4">

<div>

<!-- 🔧 INTERACTIVE COMPONENT OPPORTUNITY: CPDeterminantsModel
     An interactive diagram showing the central (cardiac output, O₂ delivery)
     and peripheral (muscle oxidative capacity, fiber type, capillarity) determinants
     of CP, similar to the DeterminantsModel component used for VO₂max.
     Students could toggle factors on/off to see how they shift CP on the
     power-duration curve.
-->

<div class="rounded-xl px-5 py-4 mb-3" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-gold-dark, #A07D45);">CP dépend de l'interaction</div>
  <div class="flex flex-col gap-3">
    <div>
      <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Facteurs centraux (apport d'O₂)</div>
      <div class="text-xs text-gray-600 leading-relaxed">
        Débit cardiaque, volume d'éjection systolique, masse d'hémoglobine, flux sanguin musculaire
      </div>
    </div>
    <div class="border-t border-gray-200 pt-2">
      <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Facteurs périphériques (utilisation d'O₂)</div>
      <div class="text-xs text-gray-600 leading-relaxed">
        Capacité oxydative mitochondriale, densité capillaire, proportion de fibres de type I, diffusion O₂ capillaire-mitochondrie
      </div>
    </div>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 mb-1" style="color: var(--insep-navy);">CP et fibres musculaires</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Mitchell et al. (2018) : chez des individus entraînés en endurance, CP est <strong>positivement corrélée</strong> au pourcentage de fibres de type I (r = 0.62) et à la densité capillaire (r = 0.58). Les athlètes avec plus de fibres lentes et une meilleure capillarisation atteignent une CP plus élevée relative à V̇O₂max.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1152/japplphysiol.01126.2017" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Mitchell et al. (2018), <em>J Appl Physiol</em> 125(4):1127-1132</a>
  </div>
</div>

</div>

<div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Vision intégrative — Goulding & Marwood (2023)</div>
  <div class="text-xs text-gray-600 leading-relaxed mb-2">
    CP n'est pas déterminée par un seul facteur mais par <strong>l'interaction</strong> entre l'apport d'O₂ (central) et la capacité à l'utiliser (périphérique). Un facteur peut compenser l'autre dans certaines limites :
  </div>
  <div class="flex flex-col gap-1.5">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">L'hyperoxie augmente CP (+6-8%) en augmentant la disponibilité en O₂</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">L'entraînement en endurance augmente CP principalement par les adaptations périphériques (mitochondries, capillaires)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">La position supine réduit CP en limitant le retour veineux et le débit cardiaque</span>
    </div>
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1007/s40279-022-01805-w" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Goulding & Marwood (2023), <em>Sports Med</em> 53(3):595-613</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 mb-1" style="color: var(--insep-navy);">Différence avec V̇O₂max</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    V̇O₂max est davantage limité par les facteurs <strong>centraux</strong> (débit cardiaque). CP, elle, est plus sensible aux facteurs <strong>périphériques</strong> — c'est pourquoi l'entraînement peut augmenter CP (via adaptations musculaires) sans nécessairement augmenter V̇O₂max.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1152/japplphysiol.00745.2020" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Korzeniewski & Rossiter (2020), <em>J Appl Physiol</em> 130(5):1382-1395</a>
  </div>
</div>

</div>

</div>

---
layout: default
disabled: true
---

# CP comme frontière des domaines d'intensité <span class="text-base font-normal text-gray-400 ml-2">Heavy → Severe</span>

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-4">

<div>

<div class="text-xs text-gray-600 leading-relaxed mb-3">
CP sépare le domaine <strong>lourd</strong> (heavy) du domaine <strong>sévère</strong> (severe). Ce n'est pas le MLSS — c'est une frontière <strong>plus haute</strong> et physiologiquement distincte.
</div>

<div class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Positionnement relatif</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Chez des sujets jeunes en bonne santé :<br/>
    <strong>LT/GET</strong> ≈ 50-65% V̇O₂max<br/>
    <strong>CP</strong> ≈ 70-80% V̇O₂max<br/>
    Chez des athlètes entraînés en endurance :<br/>
    <strong>LT/GET</strong> ≈ 70-80% V̇O₂max<br/>
    <strong>CP</strong> ≈ 80-90% V̇O₂max
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">CP > MLSS — systématiquement</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La méta-analyse de Rioja et al. (2020) confirme : CP est systématiquement <strong>~5-10%</strong> au-dessus du MLSS et des seuils ventilatoires/lactiques (VT2/RCP). CP et MLSS ne sont <strong>pas interchangeables</strong>.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1007/s40279-020-01314-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Rioja et al. (2020), <em>Sports Med</em> 50(10):1805-1818</a>
  </div>
</div>

</div>

<div>

<!-- 🔧 INTERACTIVE COMPONENT OPPORTUNITY: IntensityDomainsVisualizer
     An interactive diagram showing the 4 exercise intensity domains (moderate,
     heavy, severe, extreme) stacked vertically, with sliders for LT1, CP, and
     VO2max that students can adjust. Each domain shows its physiological
     fingerprint (VO2 kinetics, lactate behavior, PCr response).
     Link to the coach groups: show where each athlete's race falls.
-->

<div v-click class="rounded-xl px-5 py-4 mb-3" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-gold-dark, #A07D45);">Empreinte physiologique par domaine</div>
  <div class="flex flex-col gap-2.5">
    <div class="flex items-start gap-2.5 px-2 py-1.5 rounded" style="background: rgba(16, 185, 129, 0.06);">
      <span class="text-xs font-700 w-16" style="color: #10b981;">Modéré</span>
      <span class="text-xs text-gray-600">< LT1 — V̇O₂ stable, lactate stable, PCr stable</span>
    </div>
    <div class="flex items-start gap-2.5 px-2 py-1.5 rounded" style="background: rgba(197, 159, 105, 0.06);">
      <span class="text-xs font-700 w-16" style="color: var(--insep-gold-dark, #A07D45);">Lourd</span>
      <span class="text-xs text-gray-600">LT1 → CP — V̇O₂ stable (retardé), lactate élevé mais stable, composante lente</span>
    </div>
    <div class="flex items-start gap-2.5 px-2 py-1.5 rounded" style="background: rgba(197, 36, 61, 0.06);">
      <span class="text-xs font-700 w-16" style="color: var(--insep-red);">Sévère</span>
      <span class="text-xs text-gray-600">CP → V̇O₂max — V̇O₂ monte vers max, lactate ↑ continu, PCr ↓ → W' = 0 → échec</span>
    </div>
    <div class="flex items-start gap-2.5 px-2 py-1.5 rounded" style="background: rgba(100, 0, 150, 0.06);">
      <span class="text-xs font-700 w-16" style="color: #6b21a8;">Extrême</span>
      <span class="text-xs text-gray-600">> P<sub>max</sub> — échec avant que V̇O₂max ne soit atteint</span>
    </div>
  </div>
</div>

<div v-click class="px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Pourquoi CP et pas MLSS ?</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MLSS tolère une <strong>légère dérive</strong> de lactate (+1 mmol·L⁻¹ en 30 min) et donc du V̇O₂. CP est plus stricte : au-dessus, <strong>aucun</strong> état stable n'est possible pour V̇O₂, lactate, PCr et pH. C'est la vraie frontière entre « sustainable submaximal » et « predictably intolerable ».
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1249/MSS.0000000000000939" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Poole et al. (2016), <em>Med Sci Sports Exerc</em> 48(11):2320-2334</a>
  </div>
</div>

</div>

</div>

---
layout: default
disabled: true
---

# Applications multi-sports <span class="text-base font-normal text-gray-400 ml-2">CP et vos coaches</span>

<div class="grid grid-cols-[1fr_1fr] gap-6 mt-4">

<div class="flex flex-col gap-3">

<div class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm">🚴</span>
    <span class="text-xs font-700" style="color: var(--insep-navy);">G1 — Cycliste</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    CP directement accessible via le capteur de puissance. Le modèle W'<sub>bal</sub> permet un <strong>suivi en temps réel</strong> pendant la course : gérer les attaques, les cols, le sprint final.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm">🏃</span>
    <span class="text-xs font-700" style="color: var(--insep-red);">G2 — Coureur</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    En course : on parle de <strong>vitesse critique</strong> (CS) plutôt que CP, et de <strong>D'</strong> (distance, en mètres) plutôt que W'. Smyth & Muniz-Pumares (2020) montrent qu'on peut estimer CS à partir des données GPS d'entraînement chez des marathoniens récréatifs.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1249/MSS.0000000000002412" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Smyth & Muniz-Pumares (2020), <em>Med Sci Sports Exerc</em> 52(12):2637-2645</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm">🥋</span>
    <span class="text-xs font-700" style="color: var(--insep-gold-dark, #A07D45);">G3 — Judoka</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le combat de judo (~4 min) est un exercice <strong>intermittent sévère</strong>. W' et sa reconstitution entre les séquences d'effort déterminent la capacité à maintenir l'intensité en fin de combat.
  </div>
</div>

</div>

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm">🚣</span>
    <span class="text-xs font-700" style="color: var(--insep-navy);">G4 — Rameur</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le 2000m en aviron (~6-7 min) est <strong>entièrement dans le domaine sévère</strong>. Le V̇O₂max est nécessaire mais W' est décisif : il détermine combien de travail peut être fait au-dessus de CP pendant la course. La stratégie de pacing (départ rapide vs régulier) est directement liée à la gestion de W'.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm">🏊🚴🏃</span>
    <span class="text-xs font-700" style="color: var(--insep-red);">G5 — Triathlète</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    CP et CS <strong>spécifiques à chaque discipline</strong>. L'exercice préalable (natation) peut réduire W' pour le vélo, et l'exercice cumulé (natation + vélo) peut réduire CP sur la course. La gestion de W' est <strong>inter-segments</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1" style="color: var(--insep-gold-dark, #A07D45);">Exercice intermittent</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Jones & Vanhatalo (2017) : le concept de CP s'applique directement à l'exercice <strong>intermittent de haute intensité</strong> — la durée totale de travail en sévère dépend de W' et de sa cinétique de reconstitution.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1007/s40279-017-0688-0" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jones & Vanhatalo (2017), <em>Sports Med</em> 47(Suppl 1):65-78</a>
  </div>
</div>

</div>

</div>

---
layout: section
---

# Économie de mouvement

<div class="text-xl text-gray-400 mt-2">Le troisième pilier — le plus sous-estimé</div>

---
layout: default
---

<script setup>
import { ref } from 'vue'
const showCoutModal = ref(false)
</script>

# Définir l'économie <span class="text-base font-normal text-gray-400 ml-2">Running economy vs cycling efficiency</span>

<div class="grid grid-cols-2 gap-6 mt-4">

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">🏃 Économie de course (RE)</div>
<div class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-xs text-gray-600 leading-relaxed">
    Coût en O₂ à une vitesse sous-maximale donnée.<br/>
    Unités courantes :
  </div>
  <div class="flex flex-col gap-1.5 mt-2">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600"><strong>mL O₂/kg/km</strong> — la plus utilisée (indépendante de la vitesse)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600"><strong>mL O₂/kg/min</strong> — dépend de la vitesse de test</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600"><strong>kcal/kg/km</strong> — coût énergétique (intègre le substrat via RER)</span>
    </div>
  </div>
  <div class="text-xs text-gray-500 mt-2 flex items-center gap-2">
    Valeurs typiques élite : <strong>180-200 mL/kg/km</strong>
    <button @click.stop="showCoutModal = true" class="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 hover:bg-blue-200 leading-tight cursor-pointer" style="color: var(--insep-navy);">🧮 calcul ?</button>
  </div>
</div>
</div>

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">🚴 Efficience mécanique (cycling)</div>
<div class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
  <div class="text-xs text-gray-600 leading-relaxed">
    Rapport puissance mécanique / puissance métabolique.
  </div>
  <div class="flex flex-col gap-1.5 mt-2">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600"><strong>GE (gross efficiency)</strong> = P<sub>mech</sub> / P<sub>metab</sub></span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">Valeurs typiques : <strong>20-25%</strong></span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">1% de GE ≈ ~5 W à intensité seuil</span>
    </div>
  </div>
</div>
</div>

</div>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Économie ≠ Efficience</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    L'<strong>économie</strong> est une mesure globale (input O₂ pour un output donné). L'<strong>efficience</strong> est un ratio mécanique. En course, on ne connaît pas la puissance mécanique → on parle d'économie, pas d'efficience.
  </div>
</div>

<div class="text-[0.65rem] text-gray-400 mt-3 space-y-0.5">
  <div><a href="https://doi.org/10.1249/MSS.0000000000000311" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Shaw et al. (2014), <em>Med Sci Sports Exerc</em> 46(10):1968-1973</a></div>
  <div><a href="https://doi.org/10.2165/00007256-200434070-00005" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Saunders et al. (2004), <em>Sports Med</em> 34(7):465-485</a></div>
</div>

<!-- Modal: coût en O₂ computation -->
<div v-if="showCoutModal" class="absolute inset-0 flex items-center justify-center z-50" style="background: rgba(0,0,0,0.45);" @click="showCoutModal = false">
  <div class="bg-white rounded-xl p-5 shadow-2xl" style="min-width: 260px; max-width: 320px;" @click.stop>
    <div class="flex items-center justify-between mb-3">
      <span class="font-bold text-sm" style="color: var(--insep-navy, #2C2F65);">Coût en O₂ — comment ça se calcule ?</span>
      <button @click="showCoutModal = false" class="text-gray-400 hover:text-gray-700 text-xl leading-none ml-3">×</button>
    </div>
    <div class="bg-gray-50 rounded-lg p-3 mb-3 text-center font-mono text-xs" style="color: var(--insep-navy, #2C2F65);">
      Coût = VO₂ (mL/kg/min) ÷ vitesse (km/min)
    </div>
    <div class="text-xs text-gray-700 space-y-1.5">
      <p><strong>Exemple</strong> à 14 km/h en état stable :</p>
      <ul class="list-none space-y-0.5 pl-2">
        <li>■ VO₂ mesuré = 43 mL/kg/min</li>
        <li>■ Vitesse = 14 ÷ 60 = 0,233 km/min</li>
        <li class="font-bold" style="color: var(--insep-navy, #2C2F65);">■ <strong>Coût = 43 ÷ 0,233 = <span style="color: var(--insep-red, #C5243D);">184 mL/kg/km</span></strong></li>
      </ul>
      <p class="text-gray-400 text-[10px] pt-1">Mesuré en plateau sous-maximal (60–80 % VO₂peak).<br>Élites : ~180–200 mL/kg/km.</p>
    </div>
  </div>
</div>

---
layout: default
---

# L'équation de Joyner <span class="text-base font-normal text-gray-400 ml-2"></span>

<div class="mt-2 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-center text-sm font-600" style="color: var(--insep-navy);">
    v<sub>LT2</sub> = VO₂max × %VO₂max<sub>@LT2</sub> ÷ C<sub>r</sub>
  </div>
  <div class="text-center text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1152/jappl.1991.70.2.683" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Joyner (1991), <em>J Appl Physiol</em> 70(2):683-687</a>
  </div>
</div>

<div class="grid grid-cols-2 gap-6 mt-4">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Coureur A — « Le moteur »</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    VO₂max = <strong>80</strong> mL/kg/min<br/>
    %VO₂max@LT2 = <strong>85%</strong><br/>
    C<sub>r</sub> = <strong>200</strong> mL/kg/km
  </div>
  <div class="text-sm font-700 mt-2" style="color: var(--insep-navy);">
    v<sub>LT2</sub> = 80 × 0.85 / 200 × 60 = <strong>20.4 km/h</strong>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Coureur B — « L'économe »</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    VO₂max = <strong>75</strong> mL/kg/min<br/>
    %VO₂max@LT2 = <strong>85%</strong><br/>
    C<sub>r</sub> = <strong>180</strong> mL/kg/km
  </div>
  <div class="text-sm font-700 mt-2" style="color: var(--insep-gold-dark, #A07D45);">
    v<sub>LT2</sub> = 75 × 0.85 / 180 × 60 = <strong>21.3 km/h</strong>
  </div>
</div>

</div>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">+0.9 km/h avec 5 mL/kg/min de VO₂max en MOINS</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    20 mL/kg/km de différence en économie compense <strong>largement</strong> 5 mL/kg/min de VO₂max. Sur un marathon, B arrive ~7 min avant A.
  </div>
</div>

---
layout: default
---

# Trois blocs de facteurs <span class="text-base font-normal text-gray-400 ml-2">Les déterminants de l'économie</span>

<div class="grid grid-cols-3 gap-4 mt-3">

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(44, 47, 101, 0.04); border-top: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">🔬 Métabolique</div>
  <div class="flex flex-col gap-1.5">
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-navy);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Fibres Type I > Type II (efficience de contraction)</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-navy);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Couplage mitochondrial (P/O ratio)</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-navy);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Substrat : lipides → plus d'O₂/ATP</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-navy);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Coût ventilatoire (~10% VO₂ au max)</span>
    </div>
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1007/s004210100464" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Ettema (2001), <em>Eur J Appl Physiol</em></a>
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(197, 159, 105, 0.06); border-top: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">⚡ Biomécanique</div>
  <div class="flex flex-col gap-1.5">
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-gold);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Modèle masse-ressort (Blickhan 1989)</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-gold);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Stockage d'énergie élastique (Cavagna 1977)</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-gold);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Cycle étirement-détente (Komi 2000)</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-gold);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Raideur tendon d'Achille (Lichtwark 2007)</span>
    </div>
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1016/0021-9290(89)90224-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Blickhan (1989), <em>J Biomech</em></a> · <a href="https://doi.org/10.1016/j.jbiomech.2006.07.025" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lichtwark & Wilson (2007)</a>
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(197, 36, 61, 0.04); border-top: 3px solid var(--insep-red);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-red);">🦴 Structurel</div>
  <div class="flex flex-col gap-1.5">
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-red);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Longueur tendon d'Achille</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-red);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Longueur calcanéus (Raichlen 2011)</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-red);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Distribution masse des segments</span>
    </div>
    <div class="flex items-start gap-1.5">
      <span class="text-[0.6rem] mt-0.5" style="color: var(--insep-red);">&#9670;</span>
      <span class="text-[0.72rem] text-gray-600">Proportions corporelles (tronc vs membres)</span>
    </div>
  </div>
</div>

</div>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Question</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Parmi ces trois catégories, <strong>lesquelles sont modifiables par l'entraînement ?</strong> Lesquelles sont plutôt « fixées » ou modifiables ?
  </div>
</div>

<div class="text-[0.6rem] text-gray-400 mt-2">
  <a href="https://doi.org/10.1249/00003677-197700050-00004" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Cavagna (1977), <em>Exerc Sport Sci Rev</em> 5(1):89</a> · <a href="https://doi.org/10.1016/s0021-9290(00)00064-6" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Komi (2000), <em>J Biomech</em> 33(10):1197-1206</a>
</div>

---
layout: default
---

# L'Homme, un coureur remarquable <span class="text-base font-normal text-gray-400 ml-2"></span>

<div class="text-xs text-gray-500 italic mb-3">Rappelez-vous la Session 1 — le coût du transport, la chasse de persistence…</div>

<div class="grid grid-cols-[1fr_1fr] gap-5 mt-1">

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">L'évolution a optimisé les trois categories des facteurs...</div>

<div v-click class="rounded-lg px-3 py-2 mb-2" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-[0.72rem] text-gray-600 leading-relaxed">
    <strong style="color: var(--insep-gold-dark, #A07D45);">Biomécanique</strong> — Long tendon d'Achille = ressort à haute capacité de stockage élastique. L'énergie est « gratuite ».
  </div>
</div>

<div v-click class="rounded-lg px-3 py-2 mb-2" style="background: rgba(197, 36, 61, 0.04); border-left: 3px solid var(--insep-red);">
  <div class="text-[0.72rem] text-gray-600 leading-relaxed">
    <strong style="color: var(--insep-red);">Structurel</strong> — Le gluteus maximus n'est activé que pendant la course, pas la marche. Un muscle sélectionné pour la locomotion rapide.
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1242/jeb.02255" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lieberman et al. (2006), <em>J Exp Biol</em> 209:2143-2155</a>
  </div>
</div>

<div v-click class="rounded-lg px-3 py-2" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-[0.72rem] text-gray-600 leading-relaxed">
    <strong style="color: var(--insep-navy);">Théorie unifiée</strong> — Le coût de la locomotion dépend de la masse corporelle × longueur des membres.
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1098/rsbl.2015.0935" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Pontzer (2016), <em>Biol Lett</em> 12(2):20150935</a>
  </div>
</div>
</div>

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Coût du transport (J/kg/m)</div>
<div class="rounded-lg overflow-hidden" style="border: 1.5px solid rgba(44, 47, 101, 0.12);">
<table class="w-full text-xs">
  <thead>
    <tr style="background: var(--insep-navy); color: white;">
      <th class="px-3 py-1.5 text-left font-600">Espèce</th>
      <th class="px-3 py-1.5 text-center font-600">CoT (J/kg/m)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: rgba(197, 159, 105, 0.06);">
      <td class="px-3 py-1.5">🦘 Kangourou</td>
      <td class="px-3 py-1.5 text-center font-600" style="color: var(--insep-gold-dark, #A07D45);">~1.5</td>
    </tr>
    <tr>
      <td class="px-3 py-1.5">🐎 Cheval</td>
      <td class="px-3 py-1.5 text-center">~2.5</td>
    </tr>
    <tr style="background: rgba(197, 159, 105, 0.06);">
      <td class="px-3 py-1.5">🐕 Chien</td>
      <td class="px-3 py-1.5 text-center">~3.0</td>
    </tr>
    <tr style="background: rgba(44, 47, 101, 0.06);">
      <td class="px-3 py-1.5 font-600">🏃 Humain</td>
      <td class="px-3 py-1.5 text-center font-700" style="color: var(--insep-navy);">~3.4</td>
    </tr>
  </tbody>
</table>
</div>

<div v-click class="mt-3 px-3 py-2 rounded-lg" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-[0.72rem] text-gray-600 leading-relaxed">
    L'humain n'est pas le plus économique — mais il court <strong>longtemps</strong> grâce à la thermorégulation (glandes sudoripares) et au stockage élastique.
  </div>
</div>
</div>

</div>

<div v-click class="mt-2 text-center text-xs font-600 py-2 rounded-lg" style="background: rgba(197, 159, 105, 0.08); color: var(--insep-gold-dark, #A07D45);">
  L'évolution a optimisé exactement les déterminants qu'on vient de décrire
</div>

<div class="text-[0.6rem] text-gray-400 mt-1">
  <a href="https://doi.org/10.1038/nature03052" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Bramble & Lieberman (2004), <em>Nature</em> 432:345-352</a>
</div>

---
layout: default
---

# Coureurs est-africains <span class="text-base font-normal text-gray-400 ml-2"></span>

<div class="grid grid-cols-[1fr_auto] gap-6 mt-4" style="height: calc(100% - 5rem);">

<div class="flex flex-col gap-4">

<div class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">Coureurs érythréens</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Les meilleurs coureurs érythréens affichaient une <strong>économie exceptionnelle</strong> :
  </div>
  <div class="flex flex-col gap-1.5 mt-2">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">RE : <strong>~185 mL/kg/km</strong> (vs ~210 chez les élites espagnols)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">VO₂max : <strong>~74 mL/kg/min</strong> — similaire aux Espagnols (~78), pas le facteur différenciant</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-gold)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">L'économie compense un moteur « normal »</span>
    </div>
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1139/h06-029" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lucia et al. (2006), <em>Appl Physiol Nutr Metab</em> 31(5):530-540</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Architecture musculo-tendineuse</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Comparaison coureurs kényans élites vs japonais élites :
  </div>
  <div class="flex flex-col gap-1.5 mt-2">
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">Tendon d'Achille <strong>plus long</strong></span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">Fascicules du gastrocnémien <strong>plus courts</strong></span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[var(--insep-navy)] text-xs">&#9670;</span>
      <span class="text-xs text-gray-600">→ Plus de stockage élastique, moins de travail musculaire actif</span>
    </div>
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1111/sms.12161" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Kunimasa et al. (2014), <em>Scand J Med Sci Sports</em> 24(4):e269-e274</a>
  </div>
</div>

</div>

<div class="flex items-center">
  <img src="/kenyan_runners.jpg" class="rounded-xl shadow-lg" style="max-height: 380px; width: auto; object-fit: cover;" alt="Kenyan runners" />
</div>

</div>

<div v-click class="fixed inset-0 flex items-center justify-center z-50" style="background: rgba(0, 0, 0, 0.45);">
  <div class="rounded-xl px-6 py-5 shadow-2xl" style="background: white; border: 2px solid var(--insep-navy); max-width: 680px; width: 90%;">
    <div class="text-sm font-700 mb-2" style="color: var(--insep-navy);">VO₂ Cost vs vitesse — Lucia et al. (2006)</div>
    <img src="/economy_Lucia.png" class="w-full rounded" alt="VO₂ Cost vs Speed across runner populations" />
    <div class="text-[0.6rem] text-gray-400 mt-2">
      <a href="https://doi.org/10.1139/h06-029" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lucia et al. (2006), <em>Appl Physiol Nutr Metab</em> 31(5):530-540</a>
    </div>
  </div>
</div>

---
layout: default
---

# Mesurer l'économie au labo <span class="text-base font-normal text-gray-400 ml-2">Protocoles et pièges</span>

<div class="grid grid-cols-2 gap-6 mt-4">

<div>
<div class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border: 1.5px solid rgba(44, 47, 101, 0.12);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">🏃 Protocole course</div>
  <div class="flex flex-col gap-2">
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-navy); color: white;">1</span>
      <span class="text-xs text-gray-600">Paliers de 4-6 min à vitesses sous-maximales (<strong>sous LT1</strong>)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-navy); color: white;">2</span>
      <span class="text-xs text-gray-600">Attendre le <strong>steady-state</strong> de VO₂ (plateau)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-navy); color: white;">3</span>
      <span class="text-xs text-gray-600">Moyenner les <strong>1-2 dernières minutes</strong></span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-navy); color: white;">4</span>
      <span class="text-xs text-gray-600">Exprimer en <strong>mL O₂/kg/km</strong></span>
    </div>
  </div>
</div>
</div>

<div>
<div class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.15);">
  <div class="text-xs font-700 uppercase tracking-wider mb-2" style="color: var(--insep-gold-dark, #A07D45);">🚴 Protocole vélo</div>
  <div class="flex flex-col gap-2">
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-gold); color: white;">1</span>
      <span class="text-xs text-gray-600">Paliers à puissance connue (<strong>sous LT1</strong>)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-gold); color: white;">2</span>
      <span class="text-xs text-gray-600">GE = P<sub>mech</sub> / P<sub>metab</sub></span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-gold); color: white;">3</span>
      <span class="text-xs text-gray-600">P<sub>metab</sub> = VO₂ × équivalent calorique (ajusté au <strong>RER</strong>)</span>
    </div>
    <div class="flex items-start gap-2">
      <span class="text-[0.65rem] font-700 px-1.5 py-0.5 rounded" style="background: var(--insep-gold); color: white;">4</span>
      <span class="text-xs text-gray-600">Exprimer en <strong>% d'efficience brute</strong></span>
    </div>
  </div>
</div>
</div>

</div>

<div v-click class="mt-4 px-4 py-3 rounded-lg" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Piège classique : le RER</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Si le RER > 1.0, le calcul d'économie est <strong>faussé</strong> : le CO₂ expiré ne reflète plus le métabolisme oxydatif (hyperventilation, tampon des lactates). <strong>Toujours mesurer sous le seuil.</strong>
  </div>
</div>



<div class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
  <div><a href="https://doi.org/10.1249/MSS.0000000000000311" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Shaw et al. (2014), <em>Med Sci Sports Exerc</em> 46(10):1968-1973</a></div>
  <div><a href="https://doi.org/10.2165/00007256-200434070-00005" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Saunders et al. (2004), <em>Sports Med</em> 34(7):465-485</a></div>
</div>

<div v-click class="fixed inset-0 flex items-center justify-center z-50" style="background: rgba(0, 0, 0, 0.45);">
  <div class="rounded-xl px-8 py-6 shadow-2xl" style="background: white; border: 2px solid var(--insep-navy); max-width: 620px; width: 90%;">
    <div class="text-sm font-700 mb-2 flex items-center gap-2" style="color: var(--insep-navy);">
      <span>🔍 Comprendre l'équivalent calorique</span>
    </div>
    <div class="text-xs text-gray-600 leading-relaxed mb-3">
      L'énergie libérée par litre d'O₂ dépend du <strong>substrat oxydé</strong> (ratio glucides / lipides), reflété par le <strong>RER</strong>.
    </div>
    <table class="mb-3 text-xs text-gray-600" style="border-collapse: collapse; width: 100%;">
      <thead>
        <tr style="border-bottom: 2px solid var(--insep-navy);">
          <th class="pr-4 py-1 text-left font-700" style="color: white; background: var(--insep-navy); padding: 4px 12px; border-radius: 4px 0 0 0;">RER</th>
          <th class="pr-4 py-1 text-left font-700" style="color: white; background: var(--insep-navy); padding: 4px 12px;">Eq. cal. (kcal/L O₂)</th>
          <th class="py-1 text-left font-700" style="color: white; background: var(--insep-navy); padding: 4px 12px; border-radius: 0 4px 0 0;">Substrat dominant</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom: 1px solid rgba(44, 47, 101, 0.12);">
          <td class="pr-4 py-1.5" style="padding-left: 12px;">0.70</td>
          <td class="pr-4 py-1.5" style="padding-left: 12px;">4.686</td>
          <td class="py-1.5" style="padding-left: 12px;">100 % lipides</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(44, 47, 101, 0.12); background: rgba(44, 47, 101, 0.03);">
          <td class="pr-4 py-1.5" style="padding-left: 12px;">0.85</td>
          <td class="pr-4 py-1.5" style="padding-left: 12px;">4.862</td>
          <td class="py-1.5" style="padding-left: 12px;">≈ 50 / 50</td>
        </tr>
        <tr>
          <td class="pr-4 py-1.5" style="padding-left: 12px;">1.00</td>
          <td class="pr-4 py-1.5" style="padding-left: 12px;">5.047</td>
          <td class="py-1.5" style="padding-left: 12px;">100 % glucides</td>
        </tr>
      </tbody>
    </table>
    <div class="text-xs text-gray-600 leading-relaxed">
      <strong style="color: var(--insep-navy);">Formule :</strong> P<sub>metab</sub> (W) = VO₂ (L/min) × Eq. cal. (kcal/L O₂) × 69.77
    </div>
    <div class="text-[0.65rem] text-gray-400 leading-relaxed mt-0.5">
      Conversion : 1 kcal = 4 185.5 J → 4 185.5 / 60 s = 69.76 W par kcal/min
    </div>
    <div class="text-xs text-gray-600 leading-relaxed mt-3 px-3 py-2 rounded-lg" style="background: rgba(197, 159, 105, 0.12); border-left: 3px solid var(--insep-gold);">
      <strong style="color: var(--insep-gold-dark, #A07D45);">Exemple :</strong> VO₂ = 2.5 L/min, RER = 0.85 → Eq. = 4.862<br>
      P<sub>metab</sub> = 2.5 × 4.862 × 69.77 ≈ <strong>848 W</strong> → GE = 250 / 848 ≈ <strong>29.5 %</strong>
    </div>
    <div class="text-[0.6rem] text-gray-400 leading-relaxed mt-2 pt-2" style="border-top: 1px solid rgba(44, 47, 101, 0.08);">
      Table : <a href="https://doi.org/10.1016/S0021-9258(18)85293-0" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Lusk (1924), <em>J Biol Chem</em> 59:41–42</a> ; mise à jour <a href="https://pubmed.ncbi.nlm.nih.gov/1645211/" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Péronnet &amp; Massicotte (1991), <em>Can J Sport Sci</em> 16(1):23–29</a><br>
      Équation : <a href="https://doi.org/10.1113/jphysiol.1949.sp004363" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Weir (1949), <em>J Physiol</em> 109(1–2):1–9</a>
    </div>
  </div>
</div>

---
layout: default
---

# L'économie N'EST PAS fixe <span class="text-base font-normal text-gray-400 ml-2">La déconstruction</span>

<style scoped>
.factor-row {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
}
.factor-num {
  width: 1.4rem; height: 1.4rem;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; font-weight: 700; font-size: 0.65rem;
  flex-shrink: 0;
}
</style>

<div class="flex flex-col gap-2 mt-2">

<div v-click class="factor-row" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <span class="factor-num" style="background: var(--insep-navy); color: white;">1</span>
  <div>
    <div class="text-xs font-700" style="color: var(--insep-navy);">Statut d'entraînement</div>
    <div class="text-[0.72rem] text-gray-600 leading-relaxed">
      Des années d'entraînement spécifique améliorent l'économie de <strong>5-10%</strong>. <a href="https://doi.org/10.2165/00007256-200434070-00005" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px; font-size: 0.6rem;">Saunders et al. (2004)</a>
    </div>
  </div>
</div>

<div v-click class="factor-row" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <span class="factor-num" style="background: var(--insep-gold); color: white;">2</span>
  <div>
    <div class="text-xs font-700" style="color: var(--insep-gold-dark, #A07D45);">Entraînement en force</div>
    <div class="text-[0.72rem] text-gray-600 leading-relaxed">
      Støren (2008) : <strong>+5% d'économie en 8 semaines</strong>. Balsalobre-Fernández (2016) méta-analyse : 2-8%. Mécanismes : raideur tendineuse ↑, shift IIX→IIA, efficience neuromusculaire. Charge lourde <strong>85-95% 1RM</strong> la plus efficace.
    </div>
    <div class="text-[0.6rem] text-gray-400 mt-0.5">
      <a href="https://doi.org/10.1249/MSS.0b013e318168da2f" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Støren et al. (2008), <em>MSSE</em> 40(6):1087-1092</a> · <a href="https://doi.org/10.1519/JSC.0000000000001316" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Balsalobre-Fernández et al. (2016), <em>JSCR</em> 30(8):2361-2368</a>
    </div>
  </div>
</div>

<div v-click class="factor-row" style="background: rgba(197, 36, 61, 0.04); border-left: 3px solid var(--insep-red);">
  <span class="factor-num" style="background: var(--insep-red); color: white;">3</span>
  <div>
    <div class="text-xs font-700" style="color: var(--insep-red);">Fatigue & durabilité</div>
    <div class="text-[0.72rem] text-gray-600 leading-relaxed">
      Économie à la minute 10 ≠ économie à la minute 120. Le concept de <strong>durability</strong> : la dégradation de l'économie avec la durée. Coach G5 : « c'est exactement le problème de Lucas après le vélo. »
    </div>
    <div class="text-[0.6rem] text-gray-400 mt-0.5">
      <a href="https://doi.org/10.1007/s40279-021-01459-0" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Maunder et al. (2021), <em>Sports Med</em> 51(8):1619-1628</a>
    </div>
  </div>
</div>

<div v-click class="factor-row" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <span class="factor-num" style="background: var(--insep-navy); color: white;">4</span>
  <div>
    <div class="text-xs font-700" style="color: var(--insep-navy);">Chaussures</div>
    <div class="text-[0.72rem] text-gray-600 leading-relaxed">
      Hoogkamer (2018) : les Nike Vaporfly réduisent le coût énergétique de <strong>~4%</strong>. L'équivalent de plusieurs années d'entraînement en force — dans une paire de chaussures.
    </div>
    <div class="text-[0.6rem] text-gray-400 mt-0.5">
      <a href="https://doi.org/10.1007/s40279-017-0811-2" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Hoogkamer et al. (2018), <em>Sports Med</em> 48(4):1009-1019</a>
    </div>
  </div>
</div>

<div v-click class="factor-row" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <span class="factor-num" style="background: var(--insep-gold); color: white;">5</span>
  <div>
    <div class="text-xs font-700" style="color: var(--insep-gold-dark, #A07D45);">Autres facteurs</div>
    <div class="text-[0.72rem] text-gray-600 leading-relaxed">
      Altitude (acclimatation), température, focus attentionnel (Schücker 2009 : focus externe > interne), poids de corps
    </div>
  </div>
</div>

</div>

<div v-click class="mt-3 px-4 py-3 rounded-lg text-center" style="background: rgba(197, 36, 61, 0.06); border: 2px solid var(--insep-red);">
  <div class="text-xs text-gray-400 line-through mb-1">« L'économie de course, c'est une caractéristique fixe » — Coach G5</div>
  <div class="text-sm font-700" style="color: var(--insep-navy);">L'économie est multifactorielle, contextuelle et entraînable</div>
</div>

---
layout: section
---

# Déficit d'O₂ & Capacité Anaérobie

<div class="text-xl text-gray-400 mt-2">MAOD — Maximal Accumulated Oxygen Deficit</div>

---
layout: default
---

# Le déficit d'oxygène <span class="text-base font-normal text-gray-400 ml-2">Concept fondamental</span>

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-4">

<div>

<div class="text-xs text-gray-600 leading-relaxed mb-3">
Lors d'un exercice, le V̇O₂ n'atteint pas instantanément la demande métabolique. Le <strong>déficit d'oxygène</strong> est la différence cumulée entre la demande en O₂ et le V̇O₂ réellement consommé.
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Exercice sous-maximal</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La demande est atteinte en ~2-3 min. Le déficit est <strong>limité</strong> à la phase transitoire (cinétique du V̇O₂). L'énergie manquante est fournie par PCr et glycolyse.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Exercice supramaximal</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La demande <strong>dépasse V̇O₂max</strong>. Le déficit s'accumule pendant <strong>toute la durée</strong> de l'exercice — c'est ce déficit maximal que l'on cherche à mesurer.
  </div>
</div>

</div>

<div>

<img src="/Figure_AOD.png" class="rounded-xl w-full" alt="Cinétique du VO₂ — déficit d'oxygène et MAOD" />

<div class="text-[0.65rem] text-gray-400 mt-3">
  <a href="https://doi.org/10.1152/jappl.1988.64.1.50" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Medbø et al. (1988), <em>J Appl Physiol</em> 64(1):50-60</a>
</div>

</div>

</div>

---
layout: default
---

# MAOD — Définition <span class="text-base font-normal text-gray-400 ml-2">Maximal Accumulated Oxygen Deficit</span>

<div class="mt-6">

<div v-click class="flex justify-center mb-6">
  <div class="rounded-2xl px-8 py-5" style="background: rgba(244, 245, 247, 0.8); border: 1.5px solid rgba(44, 47, 101, 0.1);">
    <div class="text-2xl font-bold text-center" style="color: var(--insep-navy);">MAOD = ∫<sub>0</sub><sup>T<sub>lim</sub></sup> [ Demande O₂ − V̇O₂ ] dt</div>
    <div class="text-xs text-gray-400 text-center mt-2">Exprimé en mL O₂·kg⁻¹ ou L O₂</div>
  </div>
</div>

<div class="grid grid-cols-2 gap-6">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Demande en O₂</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Estimée par <strong>extrapolation linéaire</strong> de la relation V̇O₂–intensité mesurée à des charges sous-maximales. On suppose que la relation reste linéaire au-delà de V̇O₂max.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">V̇O₂ mesuré</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    V̇O₂ recueilli cycle par cycle pendant l'épreuve supramaximale exhaustive. Intégré sur la durée totale. Le MAOD est la <strong>différence</strong> entre les deux aires.
  </div>
</div>

</div>

<div class="text-[0.65rem] text-gray-400 mt-4 space-y-0.5">
  <div><a href="https://doi.org/10.1152/jappl.1988.64.1.50" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Medbø et al. (1988), <em>J Appl Physiol</em> 64(1):50-60</a> — article fondateur du MAOD</div>
  <div><a href="https://doi.org/10.2165/11530390-000000000-00000" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Noordhof et al. (2010), <em>Sports Med</em> 40(4):285-302</a> — revue méthodologique</div>
</div>

</div>

---
layout: default
---

# Protocole classique du MAOD <span class="text-base font-normal text-gray-400 ml-2">Pas à pas</span>

<div class="mt-4">

<div class="flex flex-col gap-4">

<div v-click class="flex items-start gap-4 rounded-lg px-5 py-4" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xl font-700 mt-0.5" style="color: var(--insep-navy);">01</div>
  <div>
    <div class="text-sm font-600 mb-1" style="color: var(--insep-navy);">Établir la relation V̇O₂–intensité</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      4 à 6 paliers sous-maximaux (≤ 90% V̇O₂max), chacun <strong>≥ 10 min</strong> pour atteindre l'état stable. Mesurer le V̇O₂ des 2 dernières minutes. Calculer la <strong>régression linéaire</strong> V̇O₂ = a × intensité + b.
    </div>
  </div>
</div>

<div v-click class="flex items-start gap-4 rounded-lg px-5 py-4" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xl font-700 mt-0.5" style="color: var(--insep-gold-dark, #A07D45);">02</div>
  <div>
    <div class="text-sm font-600 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Extrapoler la demande supramaximale</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      Prolonger la droite de régression au-delà de V̇O₂max. La demande à <strong>110-120% V̇O₂max</strong> est lue sur cette droite. <strong>Hypothèse critique</strong> : la linéarité se maintient.
    </div>
  </div>
</div>

<div v-click class="flex items-start gap-4 rounded-lg px-5 py-4" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xl font-700 mt-0.5" style="color: var(--insep-red);">03</div>
  <div>
    <div class="text-sm font-600 mb-1" style="color: var(--insep-red);">Épreuve supramaximale exhaustive</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      Un seul effort à <strong>110-120% de l'intensité associée à V̇O₂max</strong>, maintenu jusqu'à épuisement (typiquement 2-4 min). V̇O₂ recueilli en continu.
    </div>
  </div>
</div>

<div v-click class="flex items-start gap-4 rounded-lg px-5 py-4" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xl font-700 mt-0.5" style="color: var(--insep-navy);">04</div>
  <div>
    <div class="text-sm font-600 mb-1" style="color: var(--insep-navy);">Calculer le déficit</div>
    <div class="text-xs text-gray-600 leading-relaxed">
      MAOD = (demande O₂ extrapolée × durée) − V̇O₂ cumulé mesuré. Le résultat est normalisé en <strong>mL O₂·kg⁻¹</strong>. Valeur typique chez l'entraîné : <strong>50-80 mL·kg⁻¹</strong>.
    </div>
  </div>
</div>

</div>

<div class="text-[0.65rem] text-gray-400 mt-3">
  <a href="https://doi.org/10.2165/11530390-000000000-00000" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Noordhof et al. (2010), <em>Sports Med</em> 40(4):285-302</a>
</div>

</div>

<!-- Modal: données réelles — apparaît au dernier click -->
<div v-click class="absolute inset-0 flex items-center justify-center z-50" style="background: rgba(0,0,0,0.55);">
  <div class="bg-white rounded-xl p-6 shadow-2xl" style="max-width: 780px; width: 90%;" @click.stop>
    <div class="mb-4">
      <span class="font-bold text-sm" style="color: var(--insep-navy);">Données réelles — Protocole MAOD</span>
    </div>
    <div class="grid grid-cols-2 gap-6">
      <div>
        <div class="text-xs font-600 mb-2 text-center" style="color: var(--insep-navy);">Étape 1 : Paliers sous-maximaux incrémentaux</div>
        <img src="/Figure_VO2 incremental steps.png" class="rounded-lg w-full" alt="VO₂ paliers incrémentaux" />
        <div class="text-[0.6rem] text-gray-500 mt-1 text-center">Relation V̇O₂–intensité : chaque palier permet d'établir la régression linéaire</div>
      </div>
      <div>
        <div class="text-xs font-600 mb-2 text-center" style="color: var(--insep-red);">Étapes 3-4 : Épreuve supramaximale & déficit</div>
        <img src="/Figure_AOD.png" class="rounded-lg w-full" alt="Épreuve supramaximale et calcul du déficit d'O₂" />
        <div class="text-[0.6rem] text-gray-500 mt-1 text-center">Le déficit (vert) entre la demande extrapolée et le V̇O₂ mesuré = MAOD</div>
      </div>
    </div>
  </div>
</div>

---
layout: default
---

# Exemple de calcul <span class="text-base font-normal text-gray-400 ml-2">Coureur de 800 m</span>

<div class="grid grid-cols-[1fr_1fr] gap-8 mt-4">

<div>

<div class="text-xs text-gray-600 leading-relaxed mb-3">
Athlète masculin, 75 kg, V̇O₂max = 65 mL·kg⁻¹·min⁻¹. Épreuve à 120% vV̇O₂max, T<sub>lim</sub> = 2.5 min.
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Demande O₂ extrapolée</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    120% × 65 = <strong>78 mL·kg⁻¹·min⁻¹</strong><br/>
    Demande totale = 78 × 2.5 = <strong>195 mL·kg⁻¹</strong>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">V̇O₂ cumulé mesuré</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Phase initiale + plateau à V̇O₂max ≈ <strong>125 mL·kg⁻¹</strong><br/>
    (moyenne pondérée sur 2.5 min : ~50 mL·kg⁻¹·min⁻¹)
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">MAOD = 195 − 125 = 70 mL·kg⁻¹</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Valeur compatible avec un spécialiste du 800 m bien entraîné. Capacité anaérobie élevée.
  </div>
</div>

<div v-click class="text-[0.65rem] text-gray-400 mt-2">
  <a href="https://doi.org/10.1080/02640419408732194" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Ramsbottom et al. (1994), <em>J Sports Sci</em> 12(5):447-453</a>
</div>

</div>

<div>

<div class="rounded-xl px-5 py-4" style="background: rgba(44, 47, 101, 0.03); border: 1.5px solid rgba(44, 47, 101, 0.1);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3 text-center" style="color: var(--insep-navy);">Décomposition visuelle</div>
  <div class="flex flex-col gap-2">
    <!-- Demand bar -->
    <div>
      <div class="text-[0.6rem] text-gray-500 mb-1">Demande O₂ totale</div>
      <div class="flex items-center gap-2">
        <div class="rounded h-6 flex items-center justify-center text-[0.6rem] font-600 text-white" style="width: 100%; background: linear-gradient(90deg, var(--insep-navy) 0%, rgba(44,47,101,0.7) 100%);">195 mL·kg⁻¹</div>
      </div>
    </div>
    <!-- VO2 measured bar -->
    <div>
      <div class="text-[0.6rem] text-gray-500 mb-1">V̇O₂ cumulé mesuré</div>
      <div class="flex items-center gap-2">
        <div class="rounded h-6 flex items-center justify-center text-[0.6rem] font-600 text-white" style="width: 64%; background: var(--insep-gold);">125 mL·kg⁻¹</div>
        <span class="text-[0.6rem] text-gray-400">aérobie</span>
      </div>
    </div>
    <!-- Deficit bar -->
    <div>
      <div class="text-[0.6rem] text-gray-500 mb-1">MAOD (déficit)</div>
      <div class="flex items-center gap-2">
        <div class="rounded h-6 flex items-center justify-center text-[0.6rem] font-600 text-white" style="width: 36%; background: var(--insep-red);">70 mL·kg⁻¹</div>
        <span class="text-[0.6rem] text-gray-400">anaérobie</span>
      </div>
    </div>
  </div>
  <!-- Proportion -->
  <div class="mt-4 pt-3" style="border-top: 1px solid rgba(44,47,101,0.1);">
    <div class="text-[0.6rem] text-gray-500 mb-2">Contribution relative</div>
    <div class="flex rounded-lg overflow-hidden h-5">
      <div class="flex items-center justify-center text-[0.6rem] font-600 text-white" style="width: 64%; background: var(--insep-gold);">64% aérobie</div>
      <div class="flex items-center justify-center text-[0.6rem] font-600 text-white" style="width: 36%; background: var(--insep-red);">36% anaérobie</div>
    </div>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Limites méthodologiques <span class="text-base font-normal text-gray-400 ml-2">Un regard critique</span>

<div class="grid grid-cols-[1fr_1fr] gap-6 mt-4">

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Hypothèse de linéarité</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La relation V̇O₂–intensité est extrapolée au-delà de V̇O₂max. Or, la <strong>composante lente du V̇O₂</strong> et l'inefficience musculaire à haute intensité violent cette hypothèse. Le MAOD est potentiellement <strong>sous-estimé</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Spécificité modale</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MAOD mesuré en course ≠ vélo ≠ aviron. La masse musculaire recrutée et les patterns de recrutement changent. <strong>Pas de transfert direct</strong> entre modes.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Reproductibilité</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le nombre de paliers sous-maximaux (4? 6? 10?), leur durée, et l'intensité de l'épreuve supramaximale influencent le résultat. CV test-retest : <strong>~10-12%</strong>.
  </div>
</div>

</div>

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Durée de l'épreuve</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MAOD est maximisé pour des durées de <strong>2-4 min</strong>. Des épreuves trop courtes (&lt;1 min) ou trop longues (&gt;6 min) sous-estiment la capacité anaérobie — à cause respectivement de l'inertie du V̇O₂ et de la fatigue périphérique.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">MAOD = capacité anaérobie ?</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MAOD mesure une <strong>différence</strong>, pas directement la production d'énergie anaérobie. Il inclut des hypothèses sur l'efficience mécanique et la relation V̇O₂–intensité. C'est une <strong>estimation indirecte</strong>.
  </div>
</div>

<div class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
  <div><a href="https://doi.org/10.1139/H11-108" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Hill & Vingren (2011), <em>Appl Physiol Nutr Metab</em> 36(6):831-838</a></div>
  <div><a href="https://doi.org/10.1139/h96-030" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Graham (1996), <em>Can J Appl Physiol</em> 21(5):347-349</a></div>
  <div><a href="https://doi.org/10.2165/11530390-000000000-00000" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Noordhof et al. (2010), <em>Sports Med</em> 40(4):285-302</a></div>
</div>

</div>

</div>

---
layout: default
---

# Valeurs typiques & applications <span class="text-base font-normal text-gray-400 ml-2">MAOD par discipline</span>

<div class="grid grid-cols-[1.3fr_1fr] gap-8 mt-4">

<div>

<div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-navy);">MAOD typiques (mL O₂·kg⁻¹)</div>

<div class="flex flex-col gap-2">
  <div class="flex items-center gap-3">
    <span class="text-xs w-24 text-gray-600">Sprint</span>
    <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.08);">
      <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 100%; background: var(--insep-red);">~80</div>
    </div>
  </div>
  <div v-click class="flex items-center gap-3">
    <span class="text-xs w-24 text-gray-600">800 m</span>
    <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.08);">
      <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 87%; background: var(--insep-navy);">~70</div>
    </div>
  </div>
  <div v-click class="flex items-center gap-3">
    <span class="text-xs w-24 text-gray-600">Piste (vélo)</span>
    <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.08);">
      <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 81%; background: var(--insep-gold);">~65</div>
    </div>
  </div>
  <div class="flex items-center gap-3">
    <span class="text-xs w-24 text-gray-600">Route (vélo)</span>
    <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.08);">
      <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 74%; background: var(--insep-gold);">~59</div>
    </div>
  </div>
  <div class="flex items-center gap-3">
    <span class="text-xs w-24 text-gray-600">5000 m</span>
    <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.08);">
      <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 69%; background: rgba(44,47,101,0.6);">~55</div>
    </div>
  </div>
  <div class="flex items-center gap-3">
    <span class="text-xs w-24 text-gray-600">Non-entraîné</span>
    <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.08);">
      <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 50%; background: rgba(150,150,150,0.7);">~40</div>
    </div>
  </div>
</div>

<div class="text-[0.65rem] text-gray-400 mt-3 space-y-0.5">
  <div><a href="https://doi.org/10.1080/02640419408732194" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Ramsbottom et al. (1994), <em>J Sports Sci</em> 12(5):447-453</a></div>
</div>

</div>

<div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Corrélation performance</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MAOD est corrélé aux performances sur <strong>200-800 m</strong> en course et sur <strong>1-4 km</strong> en cyclisme sur piste. Plus le MAOD est élevé, meilleures sont les performances sur ces distances.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Application coaching</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MAOD aide à <strong>profiler</strong> un athlète : plutôt « aérobie » ou « anaérobie » ? Un sprinteur avec un MAOD faible a un déficit à combler en entraînement de puissance anaérobie.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Course vs vélo</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le MAOD en course est généralement <strong>10-15% plus élevé</strong> qu'en vélo pour un même sujet — plus grande masse musculaire recrutée. Les comparaisons ne sont valides qu'<strong>intra-mode</strong>.
  </div>
</div>

</div>

</div>

---
layout: center
---

<div class="flex flex-col items-center">
  <img src="/ecsss_2024/correla_matrix.png" class="max-h-[75vh] rounded-lg shadow-xl" />
  <div class="text-xs text-gray-400 mt-3">Morales-Artacho et al., ECSS Congress, Glasgow, 2024</div>
</div>

---
layout: center
---

<div class="flex flex-col items-center">
  <img src="/ecsss_2024/correla_matrix2.png" class="max-h-[75vh] rounded-lg shadow-xl" />
  <div class="text-xs text-gray-400 mt-3">Morales-Artacho et al., ECSS Congress, Glasgow, 2024</div>
</div>

---
layout: section
---

# EPOC

<div class="text-xl text-gray-400 mt-2">La Consommation Excessive d'O₂ Post-Exercice</div>

---
layout: default
---

# De la « dette d'O₂ » à l'EPOC <span class="text-base font-normal text-gray-400 ml-2">Évolution du concept</span>

<div class="mt-4">

<div class="grid grid-cols-3 gap-4 mb-4">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">1922 — Hill & Lupton</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Introduction du concept de <strong>« dette d'oxygène »</strong>. Le V̇O₂ élevé après l'effort « rembourse » le déficit contracté au début. Analogie financière...mais trompeuse.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">1933 — Margaria et al.</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Modèle en <strong>deux phases</strong> : composante « alactacide » (rapide, PCr) et composante « lactacide » (lente, lactate → glycogène). Un modèle élégant mais <strong>incomplet</strong>.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1152/ajplegacy.1933.106.3.689" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Margaria et al. (1933), <em>Am J Physiol</em> 106(3):689-715</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">1984 — Gaesser & Brooks</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Rupture paradigmatique : le terme <strong>EPOC</strong> remplace « dette d'O₂ ». La phase lente n'est PAS expliquée par le lactate seul — température, catécholamines, cycling des substrats contribuent.
  </div>
</div>

</div>

<div class="rounded-xl px-5 py-4" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,36,61,0.06) 100%); border: 1.5px solid rgba(197, 36, 61, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-red);">Citation clé</div>
  <div class="text-xs text-gray-700 leading-relaxed italic">
    « The term 'O₂ debt' should not be used […] There is no proportionality between O₂ deficit and recovery O₂, and the O₂ debt concept does not accurately describe the metabolic events occurring during recovery. »
  </div>
  <div class="text-xs text-gray-500 mt-2">— Gaesser & Brooks (1984)</div>
</div>

</div>

---
layout: default
---

# Le modèle classique de Margaria <span class="text-base font-normal text-gray-400 ml-2">Deux phases — et ses limites</span>

<div class="grid grid-cols-[0.8fr_1.2fr] gap-6 mt-2">

<div class="flex flex-col gap-2">

<div v-click class="rounded-lg px-3 py-2" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Phase rapide (« alactique »)</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    τ ≈ 30-60 s. Attribuée à la <strong>resynthèse de PCr</strong> et à la recharge des réserves d'O₂ (myoglobine, hémoglobine). Environ <strong>2-3 L O₂</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-2" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Phase lente (« lactique »)</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    τ ≈ 15-60 min. Margaria l'attribuait à la reconversion du lactate en glycogène (cycle de Cori). Durée : <strong>minutes à heures</strong> selon l'intensité.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-2" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Pourquoi le modèle est incomplet</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La phase lente <strong>persiste</strong> même quand le lactate est revenu à la normale. La thermogenèse, les catécholamines, le turnover protéique et le coût ventilatoire restent élevés.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1152/ajplegacy.1933.106.3.689" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Margaria et al. (1933), <em>Am J Physiol</em> 106(3):689-715</a>
  </div>
</div>

</div>

<div class="rounded-xl px-4 py-3" style="background: rgba(44, 47, 101, 0.03); border: 1.5px solid rgba(44, 47, 101, 0.1);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1 text-center" style="color: var(--insep-navy);">Courbe de récupération du V̇O₂</div>
  <Vo2RecoveryCurve />
</div>

</div>

---
layout: default
---

# Composantes modernes de l'EPOC <span class="text-base font-normal text-gray-400 ml-2">Au-delà du modèle de Margaria</span>

<div class="grid grid-cols-[1fr_1fr] gap-6 mt-4">

<div>

<div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-navy);">Phase rapide (0-60 min)</div>

<div class="flex flex-col gap-2.5">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Resynthèse de PCr</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La phosphocréatine est resynthétisée en <strong>2-5 min</strong>. Processus oxydatif (O₂ → ATP → PCr). Contribue ~2 L O₂ à l'EPOC rapide.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Recharge des réserves d'O₂</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Myoglobine (~0.3 L O₂), hémoglobine veineuse, O₂ dissous. Recharge rapide en <strong>&lt;2 min</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Coût cardiorespiratoire</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La FC et la ventilation restent élevées. Le <strong>travail des muscles respiratoires</strong> consomme de l'O₂ supplémentaire pendant la récupération.
  </div>
</div>

</div>

</div>

<div>

<div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-gold-dark, #A07D45);">Phase lente (1-48 h)</div>

<div class="flex flex-col gap-2.5">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Effet Q₁₀ (température)</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    +1°C de température corporelle → <strong>+13% du métabolisme</strong>. Après un effort intense, la température peut rester élevée pendant <strong>plusieurs heures</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Catécholamines</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    L'adrénaline et la noradrénaline restent élevées. Elles stimulent la <strong>lipolyse</strong>, la thermogenèse et le métabolisme global. Contribution significative après HIIT.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Cycling substrats & réparation</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Resynthèse du glycogène, turnover protéique (réparation musculaire), cycles futiles (Cori, glucose-alanine). <strong>Coût énergétique continu</strong>.
  </div>
</div>

</div>

</div>

</div>

<div class="text-[0.65rem] text-gray-400 mt-3">
  <a href="https://doi.org/10.2165/00007256-200333140-00002" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Børsheim & Bahr (2003), <em>Sports Med</em> 33(14):1037-1060</a>
</div>

---
layout: default
---

# Déterminants de l'EPOC <span class="text-base font-normal text-gray-400 ml-2">Intensité, durée et type d'exercice</span>

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-4">

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">L'intensité domine</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Le facteur le plus important. L'EPOC augmente de façon <strong>exponentielle</strong> (et non linéaire) avec l'intensité. Un effort à 80% V̇O₂max produit un EPOC disproportionnellement plus grand qu'à 60%.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">La durée amplifie</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    À intensité égale, doubler la durée <strong>augmente</strong> l'EPOC, mais de manière moins prononcée que l'intensité. Relation plutôt linéaire durée → EPOC.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">HIIT vs continu</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    À dépense calorique égale, le HIIT produit un EPOC <strong>plus grand</strong> que l'exercice continu modéré. L'accumulation de perturbations métaboliques (PCr, lactate, pH, température) est supérieure.
  </div>
</div>

<div class="text-[0.65rem] text-gray-400 mt-2 space-y-0.5">
  <div><a href="https://doi.org/10.1007/BF00839153" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Gore & Withers (1990), <em>Eur J Appl Physiol</em> 60(3):169-174</a></div>
  <div><a href="https://doi.org/10.1080/02640410600552064" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">LaForgia et al. (2006), <em>J Sports Sci</em> 24(12):1247-1264</a></div>
</div>

</div>

<div>

<div v-click class="rounded-xl px-5 py-4" style="background: rgba(44, 47, 101, 0.03); border: 1.5px solid rgba(44, 47, 101, 0.1);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3 text-center" style="color: var(--insep-navy);">Magnitude de l'EPOC selon le protocole</div>
  <div class="flex flex-col gap-2.5">
    <div class="flex items-center gap-3">
      <span class="text-[0.6rem] w-32 text-gray-600">HIIT supra (SIT)</span>
      <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.06);">
        <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 100%; background: var(--insep-red);">~15 L O₂</div>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <span class="text-[0.6rem] w-32 text-gray-600">HIIT intense (90%)</span>
      <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.06);">
        <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 80%; background: var(--insep-navy);">~12 L O₂</div>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <span class="text-[0.6rem] w-32 text-gray-600">Continu intense (75%)</span>
      <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.06);">
        <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 53%; background: var(--insep-gold);">~8 L O₂</div>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <span class="text-[0.6rem] w-32 text-gray-600">Continu modéré (50%)</span>
      <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.06);">
        <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 27%; background: rgba(150,150,150,0.7);">~4 L O₂</div>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <span class="text-[0.6rem] w-32 text-gray-600">Résistance (muscul.)</span>
      <div class="flex-1 rounded h-5 relative" style="background: rgba(44,47,101,0.06);">
        <div class="rounded h-5 flex items-center justify-end pr-2 text-[0.6rem] font-600 text-white" style="width: 47%; background: rgba(107, 33, 168, 0.7);">~7 L O₂</div>
      </div>
    </div>
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-2 text-center">Valeurs approximatives pour ~30 min d'exercice chez un sujet entraîné</div>
</div>

</div>

</div>

---
layout: default
---

# Le timeline métabolique <span class="text-base font-normal text-gray-400 ml-2">Avant — Pendant — Après</span>

<div class="mt-6">

<div class="flex items-stretch gap-0 mb-6">

<div v-click class="flex-1 rounded-l-xl px-5 py-4" style="background: rgba(44, 47, 101, 0.08); border: 2px solid var(--insep-navy); border-right: none;">
  <div class="text-sm font-700 text-center mb-2" style="color: var(--insep-navy);">AVANT / DÉBUT</div>
  <div class="text-xs text-center font-600 mb-2" style="color: var(--insep-navy);">Déficit O₂ & MAOD</div>
  <div class="text-[0.65rem] text-gray-600 text-center leading-relaxed">
    Le V̇O₂ met du temps à atteindre la demande. L'énergie anaérobie comble le déficit. Le <strong>MAOD</strong> quantifie la capacité anaérobie totale.
  </div>
</div>

<div v-click class="flex-1 px-5 py-4" style="background: rgba(197, 36, 61, 0.08); border: 2px solid var(--insep-red); border-left: none; border-right: none;">
  <div class="text-sm font-700 text-center mb-2" style="color: var(--insep-red);">PENDANT</div>
  <div class="text-xs text-center font-600 mb-2" style="color: var(--insep-red);">CP, W' & Domaines</div>
  <div class="text-[0.65rem] text-gray-600 text-center leading-relaxed">
    La puissance critique définit la frontière. Au-dessus de CP, le <strong>W'</strong> s'épuise selon une cinétique hyperbolique. Les domaines d'intensité dictent les réponses.
  </div>
</div>

<div v-click class="flex-1 rounded-r-xl px-5 py-4" style="background: rgba(197, 159, 105, 0.08); border: 2px solid var(--insep-gold); border-left: none;">
  <div class="text-sm font-700 text-center mb-2" style="color: var(--insep-gold-dark, #A07D45);">APRÈS</div>
  <div class="text-xs text-center font-600 mb-2" style="color: var(--insep-gold-dark, #A07D45);">EPOC & Récupération</div>
  <div class="text-[0.65rem] text-gray-600 text-center leading-relaxed">
    Le V̇O₂ reste élevé post-exercice. L'<strong>EPOC</strong> reflète la resynthèse de PCr, la thermogenèse, le cycling des substrats et la réparation tissulaire.
  </div>
</div>

</div>

<div v-click class="rounded-xl px-6 py-4" style="background: linear-gradient(90deg, rgba(44,47,101,0.06) 0%, rgba(197,36,61,0.06) 50%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(44, 47, 101, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2 text-center" style="color: var(--insep-navy);">Synthèse intégrée</div>
  <div class="text-xs text-gray-600 text-center leading-relaxed">
    Le <strong>déficit d'O₂</strong> (MAOD), la <strong>puissance critique</strong> (CP/W'), et l'<strong>EPOC</strong> sont trois fenêtres sur le même continuum bioénergétique. Le MAOD et le W' partagent un substrat physiologique commun. L'EPOC restaure ce que le déficit a consommé.
  </div>
</div>

</div>

---
layout: cover
---

# Session 7
## Domaines d'intensité, zones d'entraînement & adaptations

Lundi 23 mars 2026

<div class="mt-12">

A. Morales

<div class="text-sm mt-1" style="color: rgba(255,255,255,0.6);">
Paysage des seuils · Cinétique du V̇O₂ · Modèle des domaines · Perspectives critiques
</div>

</div>

<!--
"Bonjour. Aujourd'hui on prend de la hauteur. Vous avez fait vos tests en Session 6, vous avez manipulé les seuils lactiques et ventilatoires — LT1, LT2, VT1, VT2, Dmax, OBLA…"
"Aujourd'hui on va d'abord prendre du recul : comment tous ces seuils s'organisent. Ensuite on va apprendre un concept fondamental — la cinétique du VO₂ — et enfin on verra comment tout ça se rassemble dans le modèle des domaines d'intensité."
"Et on va le faire avec un regard critique. Parce que ce modèle est puissant, mais ce n'est pas La Vérité avec un grand V."
-->

---
layout: section
---

# Partie 1 — Le paysage des seuils

---
layout: default
---

# 25 seuils — un seul athlète <span class="text-base font-normal text-gray-400 ml-2">La prolifération des concepts</span>

<div class="mt-4">

<div class="rounded-xl px-5 py-4 mb-4" style="background: linear-gradient(135deg, rgba(197,36,61,0.06) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 36, 61, 0.15);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-red);">Le constat</div>
  <div class="text-sm text-gray-700 leading-relaxed">
    Faude, Kindermann & Meyer (2009) ont recensé <strong>25 concepts différents</strong> de seuil lactique dans une seule revue systématique.
  </div>
  <div class="text-xs text-gray-500 mt-2 italic">
    « The great number of different lactate threshold concepts illustrates that a single "gold standard" has not been established. »
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.2165/00007256-200939060-00003" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Faude et al. (2009), <em>Sports Med</em> 39(6):469-490</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">La question fondamentale</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    25 concepts de seuil pour le <strong>même</strong> athlète, le <strong>même</strong> test. Tous ces seuils découvrent-ils le même phénomène physiologique ? Ou construisent-ils des phénomènes différents à travers des lentilles de mesure différentes ?
  </div>
</div>

</div>

---
layout: default
---

# Inventaire des marqueurs <span class="text-base font-normal text-gray-400 ml-2">Organisés par méthode de détection</span>

<div class="grid grid-cols-2 gap-5 mt-4">

<div class="flex flex-col gap-3">

<div class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-red);">🩸 Lactate sanguin</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed space-y-1">
    <div><strong>LT1</strong> — première élévation soutenue au-dessus du repos</div>
    <div><strong>LT2</strong> — point d'accélération (deuxième inflexion)</div>
    <div><strong>OBLA</strong> — 4 mmol/L fixe (Mader 1976)</div>
    <div><strong>Dmax</strong> — distance max perpendiculaire (Cheng 1992)</div>
    <div><strong>Log-log</strong> — point de rupture sur log[La] vs log[P]</div>
    <div><strong>LTP1/LTP2</strong> — lactate turning points (Iannetta)</div>
    <div><strong>IAT</strong> — seuil anaérobie individuel (Stegmann)</div>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-navy);">💨 Échanges gazeux / ventilatoire</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed space-y-1">
    <div><strong>GET</strong> — gas exchange threshold (V-slope VCO₂ vs VO₂)</div>
    <div><strong>VT1</strong> — ↑ VE/VO₂ sans ↑ VE/VCO₂</div>
    <div><strong>VT2 / RCP</strong> — ↑ VE/VO₂ ET ↑ VE/VCO₂ (compensation)</div>
  </div>
</div>

</div>

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-gold-dark, #A07D45);">⏱️ État stable (constant-load)</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed space-y-1">
    <div><strong>MLSS</strong> — lactate ≤ +1 mmol/L entre min 10-30</div>
    <div class="text-[0.65rem] text-gray-400">3-5 visites au labo nécessaires</div>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-navy);">📈 Performance</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed space-y-1">
    <div><strong>CP / CS</strong> — asymptote de la courbe puissance-durée</div>
    <div><strong>FTP</strong> — ~95% du 20 min maximal (proxy terrain)</div>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Comment ils se regroupent <span class="text-base font-normal text-gray-400 ml-2">Le cadre à deux seuils</span>

<div class="mt-6">

<div class="rounded-xl overflow-hidden" style="border: 1.5px solid rgba(44, 47, 101, 0.15);">
  <table class="w-full text-xs">
    <thead>
      <tr style="background: var(--insep-navy); color: white;">
        <th class="px-4 py-2.5 text-left font-600">Frontière</th>
        <th class="px-4 py-2.5 text-left font-600">Lactate</th>
        <th class="px-4 py-2.5 text-left font-600">Ventilatoire</th>
        <th class="px-4 py-2.5 text-left font-600">Performance</th>
      </tr>
    </thead>
    <tbody>
      <tr style="background: rgba(16, 185, 129, 0.06);">
        <td class="px-4 py-3 font-700" style="color: #10b981;">Inférieure<br/><span class="font-normal text-gray-500">modéré → lourd</span></td>
        <td class="px-4 py-3 text-gray-600">LT1, LTP1</td>
        <td class="px-4 py-3 text-gray-600">GET, VT1</td>
        <td class="px-4 py-3 text-gray-400">—</td>
      </tr>
      <tr style="background: rgba(197, 36, 61, 0.04);">
        <td class="px-4 py-3 font-700" style="color: var(--insep-red);">Supérieure<br/><span class="font-normal text-gray-500">lourd → sévère</span></td>
        <td class="px-4 py-3 text-gray-600">LT2, LTP2, MLSS, OBLA</td>
        <td class="px-4 py-3 text-gray-600">RCP, VT2</td>
        <td class="px-4 py-3 text-gray-600">CP / CS</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="grid grid-cols-2 gap-4 mt-4">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(16, 185, 129, 0.06); border-left: 3px solid #10b981;">
  <div class="text-xs font-700 mb-1" style="color: #10b981;">Frontière inférieure</div>
  <div class="text-xs text-gray-600">Relativement <strong>cohérente</strong> entre les méthodes. LT1 ≈ GET ≈ VT1 convergent raisonnablement.</div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Frontière supérieure — la controverse</div>
  <div class="text-xs text-gray-600">LT2, MLSS, RCP et CP <strong>ne convergent PAS</strong> précisément. Galan-Rioja et al. (2020), méta-analyse : MLSS sous-estime CP de ~11% ; RCP surestime CP de ~6%.</div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1007/s40279-020-01314-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Galan-Rioja et al. (2020), <em>Sports Med</em> 50(10):1805-1818</a>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Pourquoi ils ne convergent pas <span class="text-base font-normal text-gray-400 ml-2">Quatre sources de divergence</span>

<div class="grid grid-cols-2 gap-4 mt-5">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm font-700" style="color: var(--insep-red);">01</span>
    <span class="text-xs font-700" style="color: var(--insep-red);">Méthodologique</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Dmax, log-log, OBLA, inspection visuelle → <strong>résultats différents</strong> à partir des <strong>mêmes prélèvements</strong> sanguins.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1007/s40279-020-01322-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jamnick et al. (2020), <em>Sports Med</em> 50:1733-1756</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm font-700" style="color: var(--insep-navy);">02</span>
    <span class="text-xs font-700" style="color: var(--insep-navy);">Physiologique</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Chaque marqueur mesure un <strong>phénomène différent</strong> : production/clairance de lactate ≠ réponse ventilatoire à l'acidose ≠ soutenabilité en charge constante ≠ asymptote de performance.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm font-700" style="color: var(--insep-gold-dark, #A07D45);">03</span>
    <span class="text-xs font-700" style="color: var(--insep-gold-dark, #A07D45);">Paradigmatique</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Seuils de <strong>rampe</strong> (GET, VT1, LT) : transitions pendant un exercice progressif.<br/>
    MLSS et CP : soutenabilité en <strong>charge constante</strong>.<br/>
    <strong>Deux paradigmes de test ≠ deux résultats.</strong>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="flex items-center gap-2 mb-1.5">
    <span class="text-sm font-700" style="color: var(--insep-navy);">04</span>
    <span class="text-xs font-700" style="color: var(--insep-navy);">Protocole-dépendant</span>
  </div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Durée des paliers, incrément, intensité de départ, site de prélèvement (lobe vs doigt vs veineux) → le « seuil » est en partie un produit du <strong>test</strong> utilisé pour le détecter.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.3389/fphys.2017.00337" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Hofmann & Tschakert (2017), <em>Front Physiol</em> 8:337</a>
  </div>
</div>

</div>

---
layout: default
---

# L'échec des pourcentages fixes <span class="text-base font-normal text-gray-400 ml-2">Iannetta et al. (2020)</span>

<div class="mt-2">

<!-- Stats line -->
<div class="text-center text-xs text-gray-500 mb-2">
  <span class="font-600" style="color: var(--insep-red);">n = 100</span> individus testés individuellement —
  LT : <strong>45 – 74</strong> % V̇O₂max — MLSS : <strong style="color: var(--insep-red);">69 – 96</strong> % V̇O₂max
</div>

<div class="mx-6 mt-3">
<div class="flex gap-3">
<div class="flex flex-col gap-2 w-5 shrink-0">
<div class="h-7 flex items-center justify-end text-xs font-600 text-gray-500">A</div>
<div class="h-7 flex items-center justify-end text-xs font-600 text-gray-500">B</div>
<div class="h-7 flex items-center justify-end text-xs font-600 text-gray-500">C</div>
</div>
<div class="flex-1 relative">
<div class="flex flex-col gap-2">
<div class="h-7 flex rounded-md overflow-hidden">
<div style="width: 8.3%" class="bg-[#81C784]"></div>
<div style="width: 40%" class="bg-[#FFB74D] flex items-center pl-1"><span class="text-[0.5rem] text-white/80 whitespace-nowrap">LT 45%</span></div>
<div style="width: 51.7%" class="bg-[#E57373] flex items-center pl-1"><span class="text-[0.5rem] text-white/80 whitespace-nowrap">MLSS 69%</span></div>
</div>
<div class="h-7 flex rounded-md overflow-hidden">
<div style="width: 30%" class="bg-[#81C784] flex items-center justify-end pr-1"><span class="text-[0.5rem] text-white/80 whitespace-nowrap">LT 58%</span></div>
<div style="width: 36.7%" class="bg-[#FFB74D]"></div>
<div style="width: 33.3%" class="bg-[#E57373] flex items-center pl-1"><span class="text-[0.5rem] text-white/80 whitespace-nowrap">MLSS 80%</span></div>
</div>
<div class="h-7 flex rounded-md overflow-hidden">
<div style="width: 56.7%" class="bg-[#81C784] flex items-center justify-end pr-1"><span class="text-[0.5rem] text-white/80 whitespace-nowrap">LT 74%</span></div>
<div style="width: 35%" class="bg-[#FFB74D] flex items-center justify-end pr-1"><span class="text-[0.5rem] text-white/80 whitespace-nowrap">MLSS 95%</span></div>
<div style="width: 8.3%" class="bg-[#E57373]"></div>
</div>
</div>
<div class="absolute top-0 h-full" style="left: 50%; transform: translateX(-1px);"><div class="h-full border-l-2 border-dashed" style="border-color: var(--insep-navy); opacity: 0.7;"></div></div>
<div class="absolute left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[0.55rem] text-white font-700" style="bottom: -16px; background: var(--insep-navy);">70% V̇O₂max</div>
</div>
<div class="flex flex-col gap-2 w-16 shrink-0">
<div class="h-7 flex items-center text-[0.65rem] font-700 text-[#E57373]">SÉVÈRE</div>
<div class="h-7 flex items-center text-[0.65rem] font-700 text-[#E8A030]">LOURD</div>
<div class="h-7 flex items-center text-[0.65rem] font-700 text-[#4CAF50]">MODÉRÉ</div>
</div>
</div>
<div class="flex items-center justify-center gap-4 mt-5 text-[0.55rem] text-gray-400">
<div class="flex items-center gap-1"><div class="w-2.5 h-2.5 rounded-sm bg-[#81C784]"></div> Modéré</div>
<div class="flex items-center gap-1"><div class="w-2.5 h-2.5 rounded-sm bg-[#FFB74D]"></div> Lourd</div>
<div class="flex items-center gap-1"><div class="w-2.5 h-2.5 rounded-sm bg-[#E57373]"></div> Sévère</div>
</div>
</div>

<div v-click class="rounded-lg px-4 py-2 mb-2" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs text-gray-600 leading-relaxed">
    <strong style="color: var(--insep-navy);">Conséquence :</strong> Prescrire « 70% V̇O₂max » à un groupe place certains athlètes en domaine <strong>modéré</strong>, d'autres en <strong>lourd</strong>, et potentiellement certains en <strong>sévère</strong>. Un même pourcentage, des états physiologiques <strong>fondamentalement différents</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-2" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs text-gray-600 leading-relaxed">
    <span class="font-700" style="color: var(--insep-gold-dark, #A07D45);">Jamnick et al. (2020) :</span> Prescrire l'intensité en % du V̇O₂max, de la FCmax ou de la Wmax a <strong>« little merit »</strong> pour obtenir des réponses spécifiques aux domaines d'intensité.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1 space-y-0.5">
    <div><a href="https://doi.org/10.1249/MSS.0000000000002147" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Iannetta et al. (2020), <em>Med Sci Sports Exerc</em> 52(2):466-473</a></div>
    <div><a href="https://doi.org/10.1007/s40279-020-01322-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jamnick et al. (2020), <em>Sports Med</em> 50:1733-1756</a></div>
  </div>
</div>

</div>

---
layout: default
---

# Le modèle à 3 seuils / 4 domaines <span class="text-base font-normal text-gray-400 ml-2">Jones et al. (2019)</span>

<div class="grid grid-cols-[1fr_1.1fr] gap-6 mt-2">

<div>
<img src="/Jones et al 2019.png" class="rounded-lg shadow-md" style="max-height: 320px; object-fit: contain;" />
<div class="text-[0.6rem] text-gray-400 mt-1 text-center">Adapté de Jones et al. (2019)</div>
</div>

<div class="flex flex-col justify-center">

<div class="space-y-2">
  <div class="flex items-start gap-2">
    <div class="w-3 h-3 mt-0.5 rounded-sm shrink-0 bg-[#81C784]"></div>
    <div class="text-xs"><strong>Modéré</strong> — sous le GET (seuil ventilatoire). V̇O₂ atteint un état stable rapidement. Exercice soutenable longtemps.</div>
  </div>
  <div class="flex items-start gap-2">
    <div class="w-3 h-3 mt-0.5 rounded-sm shrink-0 bg-[#FFB74D]"></div>
    <div class="text-xs"><strong>Lourd</strong> — entre GET et CP/MLSS. V̇O₂ se stabilise mais avec une composante lente. Lactate élevé mais stable.</div>
  </div>
  <div class="flex items-start gap-2">
    <div class="w-3 h-3 mt-0.5 rounded-sm shrink-0 bg-[#E57373]"></div>
    <div class="text-xs"><strong>Sévère</strong> — au-dessus de CP. V̇O₂ monte inexorablement vers V̇O₂max. W' se vide → épuisement inévitable.</div>
  </div>
  <div v-click class="flex items-start gap-2">
    <div class="w-3 h-3 mt-0.5 rounded-sm shrink-0 bg-[#90A4AE]"></div>
    <div class="text-xs"><strong>Extrême</strong> — au-dessus de V̇O₂max. Épuisement avant d'atteindre V̇O₂max. Durée &lt; 2 min.</div>
  </div>
</div>

<div v-click class="mt-4 rounded-lg px-3 py-2" style="background: rgba(44, 47, 101, 0.05); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs text-gray-600 leading-relaxed">
    <strong style="color: var(--insep-navy);">Clé :</strong> Les frontières sont le <strong>GET</strong> (≈ LT1), la <strong>CP/MLSS</strong> (≈ LT2) et le <strong>V̇O₂max</strong>. Ce sont des seuils <em>physiologiques individuels</em> — pas des pourcentages.
  </div>
</div>

</div>

</div>

<div class="text-[0.6rem] text-gray-400 mt-2">
  <a href="https://doi.org/10.14814/phy2.14098" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jones et al. (2019), <em>Physiol Rep</em> 7(10):e14098</a>
</div>

---
layout: default
---

# Vers un langage commun ? <span class="text-base font-normal text-gray-400 ml-2">Bishop et al. (2025) — ACSM / ESSA</span>

<div class="mt-2">

<img src="/Bishop_MSSE 2025.png" class="rounded-lg shadow-md mx-auto" style="max-height: 340px;" />

<div class="mt-3 rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Ce que cette figure montre</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Un cadre unifié reliant <strong>RPE</strong>, <strong>domaines d'exercice</strong> (modéré → extrême), <strong>terminologie sportive</strong> et <strong>descripteurs subjectifs</strong> sur un continuum d'intensité. Premier effort conjoint ACSM + ESSA pour standardiser le vocabulaire — justement parce que 25 seuils ne suffisent pas à se comprendre.
  </div>
</div>

<div class="text-[0.6rem] text-gray-400 mt-2 text-right">
  <a href="https://doi.org/10.1249/MSS.0000000000003795" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">
    Bishop et al. (2025), <em>Med Sci Sports Exerc</em> 57(11):2599-2613
  </a>
</div>

</div>

---
layout: section
---

# Partie 2 — Cinétique du V̇O₂

<div class="text-xl text-gray-400 mt-2">Le mécanisme qui explique les domaines</div>

---
layout: default
---

# Qu'est-ce que la cinétique du V̇O₂ ? <span class="text-base font-normal text-gray-400 ml-2">Le déficit d'oxygène</span>

<div class="grid grid-cols-[1.3fr_1fr] gap-6 mt-4">

<div>

<div class="text-xs text-gray-600 leading-relaxed mb-4">
Quand vous passez du repos à un exercice à charge constante, votre V̇O₂ <strong>ne saute pas</strong> instantanément au niveau requis. Il y a un <strong>délai</strong> — la réponse en V̇O₂ se déploie sur des secondes à des minutes.
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Le déficit d'O₂</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    L'écart entre le V̇O₂ requis et le V̇O₂ réel pendant la transition = <strong>déficit d'oxygène</strong>. Ce déficit doit être « payé » par les sources anaérobies : hydrolyse de PCr et glycolyse.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Pourquoi ça compte pour la performance</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Cinétique <strong>rapide</strong> → déficit petit → moins de dépendance aux réserves anaérobies finies → meilleure tolérance des changements de rythme, départs, attaques, relances.
  </div>
</div>

</div>

<div>

<div class="rounded-xl px-4 py-4 h-full flex flex-col justify-center" style="background: rgba(44, 47, 101, 0.03); border: 1.5px solid rgba(44, 47, 101, 0.1);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3 text-center" style="color: var(--insep-navy);">Schéma conceptuel</div>
  <div class="text-[0.7rem] text-gray-600 text-center leading-relaxed space-y-2">
    <div style="color: var(--insep-red); font-weight: 600;">── V̇O₂ requis (demande)</div>
    <div style="color: var(--insep-navy); font-weight: 600;">── V̇O₂ réel (réponse)</div>
    <div class="mt-3 text-gray-500">L'aire entre les deux courbes = <strong>déficit d'O₂</strong></div>
    <div class="text-gray-400 text-[0.6rem] mt-2">Plus τ est court → plus la courbe bleue rejoint vite la rouge → plus le déficit est petit</div>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Le modèle en trois phases <span class="text-base font-normal text-gray-400 ml-2">Whipp & Wasserman</span>

<div class="grid grid-cols-3 gap-4 mt-5">

<div v-click class="rounded-lg px-4 py-4" style="background: rgba(197, 159, 105, 0.06); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-gold-dark, #A07D45);">Phase I</div>
  <div class="text-xs text-gray-500 uppercase tracking-wider mb-2">Cardiodynamique · ~0-15 s</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    FC et volume d'éjection ↑ → plus de sang traverse les poumons. Le V̇O₂ monte à la <strong>bouche</strong>, mais ne reflète <strong>pas encore</strong> le métabolisme musculaire.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-4" style="background: rgba(44, 47, 101, 0.06); border: 1.5px solid rgba(44, 47, 101, 0.15);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-navy);">Phase II</div>
  <div class="text-xs text-gray-500 uppercase tracking-wider mb-2">Primaire / exponentielle · ~15 s → 2-3 min</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    La montée « principale » — reflète l'augmentation réelle de la phosphorylation oxydative musculaire. Caractérisée par <strong>τ (tau)</strong>, la constante de temps.
  </div>
  <div class="flex gap-3 mt-2">
    <div class="text-[0.65rem] px-2 py-1 rounded" style="background: rgba(16,185,129,0.1); color: #10b981;">Entraîné: τ ≈ 20-30 s</div>
    <div class="text-[0.65rem] px-2 py-1 rounded" style="background: rgba(197,36,61,0.1); color: var(--insep-red);">Non-entraîné: τ ≈ 30-45 s</div>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-4" style="background: rgba(197, 36, 61, 0.06); border: 2px solid rgba(197, 36, 61, 0.2);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-red);">Phase III</div>
  <div class="text-xs text-gray-500 uppercase tracking-wider mb-2">État stable OU composante lente</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    <strong>C'est ici que tout se joue.</strong><br/>
    Ce qui se passe en Phase III dépend du <strong>domaine d'intensité</strong> de l'exercice. C'est la clé de tout le modèle.
  </div>
</div>

</div>

<div v-click class="mt-4 rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.03); border: 1.5px dashed rgba(44, 47, 101, 0.15);">
  <div class="text-xs text-gray-600 text-center">
    τ = temps pour atteindre ~63% de la réponse totale en V̇O₂. Plus τ est court, plus le déficit est petit, plus la performance est protégée.
  </div>
</div>

---
layout: default
---

# La composante lente <span class="text-base font-normal text-gray-400 ml-2">LE concept clé</span>

<div class="mt-4">

<div class="rounded-xl px-5 py-4 mb-4" style="background: linear-gradient(135deg, rgba(197,36,61,0.06) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197, 36, 61, 0.15);">
  <div class="text-sm font-700 mb-2" style="color: var(--insep-red);">Au-dessus de LT1/GET, le V̇O₂ ne se stabilise pas simplement après la Phase II</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Il continue à <strong>dériver vers le haut</strong> — c'est la <strong>composante lente du V̇O₂</strong>. Elle peut ajouter <strong>10 à 25%</strong> au coût en O₂ de l'exercice au-dessus du seuil. Une pénalité métabolique <strong>énorme</strong> qui réduit progressivement la marge entre le V̇O₂ actuel et le V̇O₂max.
  </div>
</div>

<div class="grid grid-cols-2 gap-4">

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Mécanismes (multiples, pas entièrement résolus)</div>
<div class="flex flex-col gap-2">
  <div v-click class="flex items-start gap-2 text-xs text-gray-600">
    <span class="text-[var(--insep-navy)] mt-0.5 font-700">1</span>
    <span>Recrutement progressif de <strong>fibres de type II</strong> — moins efficientes, coût en O₂ par unité de force plus élevé</span>
  </div>
  <div v-click class="flex items-start gap-2 text-xs text-gray-600">
    <span class="text-[var(--insep-navy)] mt-0.5 font-700">2</span>
    <span>↑ coût de la <strong>ventilation</strong> (VE monte) et du travail cardiaque</span>
  </div>
  <div v-click class="flex items-start gap-2 text-xs text-gray-600">
    <span class="text-[var(--insep-navy)] mt-0.5 font-700">3</span>
    <span>↑ température musculaire (effet Q₁₀)</span>
  </div>
  <div v-click class="flex items-start gap-2 text-xs text-gray-600">
    <span class="text-[var(--insep-navy)] mt-0.5 font-700">4</span>
    <span>~85% de la composante lente provient du <strong>muscle actif</strong>, pas du système cardiorespiratoire</span>
  </div>
</div>
</div>

<div>
<div v-click class="rounded-xl px-5 py-4 h-full" style="background: rgba(44, 47, 101, 0.06); border: 2px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-navy);">L'insight fondamental</div>
  <div class="text-sm text-gray-700 leading-relaxed">
    Le <strong>comportement</strong> de la composante lente définit chaque domaine :
  </div>
  <div class="mt-3 space-y-2">
    <div class="flex items-center gap-2">
      <span class="text-xs font-700 w-16" style="color: var(--insep-gold-dark, #A07D45);">Lourd</span>
      <span class="text-xs text-gray-600">composante lente <strong>se stabilise</strong></span>
    </div>
    <div class="flex items-center gap-2">
      <span class="text-xs font-700 w-16" style="color: var(--insep-red);">Sévère</span>
      <span class="text-xs text-gray-600">composante lente <strong>ne se stabilise PAS</strong> → V̇O₂max</span>
    </div>
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-3 italic">
    Cette seule distinction — stabilisation ou non — est la plus fondamentale de tout le cadre des domaines.
  </div>
</div>
</div>

</div>

</div>

---
layout: section
hide: true
---

# Partie 3 — Les domaines d'intensité

<div class="text-xl text-gray-400 mt-2">Histoire, traditions, critiques & le modèle à 4 domaines</div>

---
layout: default
hide: true
---

# Domaines & cinétique du V̇O₂ <span class="text-base font-normal text-gray-400 ml-2">Les figures clés de Poole</span>

<div class="grid grid-cols-2 gap-6 mt-4 items-center">

<div class="text-center">
  <img src="/Poole_domains.png" class="mx-auto rounded shadow" style="max-height: 340px;" />
  <div class="text-[0.6rem] text-gray-500 mt-2">Réponses du V̇O₂ dans les 4 domaines d'intensité</div>
</div>

<div class="text-center">
  <img src="/Poole_kinetics.png" class="mx-auto rounded shadow" style="max-height: 340px;" />
  <div class="text-[0.6rem] text-gray-500 mt-2">Cinétique du V̇O₂ : les 3 phases (cardio-dynamique, primaire, état stable)</div>
</div>

</div>

<div class="mt-3 text-center text-[0.55rem] text-gray-400">
  <a href="https://doi.org/10.1002/j.2040-4603.2012.tb00419.x" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">
    Poole et al. (2012), <em>Comprehensive Physiology</em> 2(2):933–996
  </a>
</div>

---
layout: default
hide: true
---

# Évolution historique <span class="text-base font-normal text-gray-400 ml-2">Du seuil unique aux 4 domaines</span>

<div class="mt-4">

<div class="flex items-stretch gap-0 mb-4">

<div v-click class="flex-1 rounded-l-xl px-4 py-3" style="background: rgba(197, 159, 105, 0.08); border: 2px solid var(--insep-gold); border-right: none;">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">1964 — Seuil unique</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Wasserman : le « seuil anaérobie » (AT). Vision <strong>binaire</strong> : aérobie vs anaérobie. L'observation était juste, le mécanisme invoqué (anaérobiose musculaire) était <strong>faux</strong>.
  </div>
</div>

<div v-click class="flex-1 px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border: 2px solid var(--insep-navy); border-left: none; border-right: none;">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">1979-80 — Deux seuils</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Skinner & McLellan (1980) : modèle en 3 phases. Kindermann, Simon & Keul (1979) : seuils aérobie (~2 mmol/L) et anaérobie (~4 mmol/L). Mader (1976) : OBLA.
  </div>
</div>

<div v-click class="flex-1 px-4 py-3" style="background: rgba(197, 36, 61, 0.06); border: 2px solid var(--insep-red); border-left: none; border-right: none;">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">1996 — Trois domaines</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Gaesser & Poole : le shift intellectuel clé. De « OÙ sont les seuils ? » à « COMMENT le <strong>pattern</strong> de réponse change-t-il ? ». <strong>Des chiffres aux patterns.</strong>
  </div>
</div>

<div v-click class="flex-1 rounded-r-xl px-4 py-3" style="background: rgba(44, 47, 101, 0.08); border: 2px solid var(--insep-navy); border-left: none;">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">2002→ — Quatre domaines</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Hill, Poole & Smith : le domaine <strong>extrême</strong>. Poole et al. (2016) : l'énoncé moderne. Principalement l'« école d'Exeter » (Jones, Burnley, Vanhatalo).
  </div>
</div>

</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.03); border: 1.5px dashed rgba(44, 47, 101, 0.15);">
  <div class="text-xs text-gray-600 text-center">
    <strong>Question critique :</strong> Chaque expansion était-elle motivée par de nouvelles découvertes physiologiques, ou par le désir d'une taxonomie plus complète ? <span class="text-gray-400">La réponse : un peu des deux.</span>
  </div>
</div>

</div>

---
layout: default
hide: true
---

# Différentes traditions <span class="text-base font-normal text-gray-400 ml-2">Le modèle des domaines n'est pas le seul cadre</span>

<div class="grid grid-cols-3 gap-3 mt-4">

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Exeter / Kansas</div>
  <div class="text-[0.65rem] text-gray-500 mb-1">Jones, Poole, Burnley, Vanhatalo</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Cinétique du V̇O₂, <strong>domaines</strong> mécanistiques, CP comme frontière. Le cadre le plus détaillé physiologiquement. Développé en <strong>cyclisme à charge constante</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(197, 36, 61, 0.04); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Allemagne / Autriche</div>
  <div class="text-[0.65rem] text-gray-500 mb-1">Mader, Kindermann, Faude, Hofmann</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Basé sur le <strong>lactate</strong>, pragmatique. OBLA, IAT. Le modèle mathématique de Mader (1984) rivalisait en sophistication. Publié en <strong>allemand</strong> → sous-évalué dans le monde anglophone.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(16, 185, 129, 0.06); border-left: 3px solid #10b981;">
  <div class="text-xs font-700 mb-1" style="color: #10b981;">Scandinavie / Nordic</div>
  <div class="text-[0.65rem] text-gray-500 mb-1">Seiler, Sylta, Tønnessen</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    <strong>« Zones »</strong> pas « domaines ». Pragmatique : décrire ce que les athlètes FONT, pas expliquer ce qui SE PASSE. Le modèle norvégien : lactate comme <strong>un cadran continu</strong>, pas des boîtes.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">France</div>
  <div class="text-[0.65rem] text-gray-500 mb-1">Billat</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Centré sur la <strong>vitesse</strong> : vV̇O₂max comme variable intégrative (V̇O₂max × économie). Le 30-30 traverse les frontières de domaines <strong>plusieurs fois par séance</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Calgary / Canada</div>
  <div class="text-[0.65rem] text-gray-500 mb-1">Iannetta, Murias, Keir</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Le cadre <strong>LTP</strong> (Lactate Turning Point) — pont entre les traditions allemande (lactate) et Exeter (cinétique). Rejet systématique des <strong>pourcentages fixes</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-3" style="background: rgba(100, 0, 150, 0.04); border-left: 3px solid #6b21a8;">
  <div class="text-xs font-700 mb-1" style="color: #6b21a8;">Clinique / Médical</div>
  <div class="text-[0.65rem] text-gray-500 mb-1">Wasserman, ATS/ACCP</div>
  <div class="text-[0.65rem] text-gray-600 leading-relaxed">
    Mêmes données CPET, <strong>objectif différent</strong> : diagnostic et pronostic, pas prescription d'entraînement. L'AT est un biomarqueur pronostique en insuffisance cardiaque.
  </div>
</div>

</div>

---
layout: default
hide: true
---

# Domaines ou continuum ? <span class="text-base font-normal text-gray-400 ml-2">La question philosophique</span>

<div class="grid grid-cols-2 gap-5 mt-4">

<div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-navy);">Pour les domaines discrets (Poole, Jones)</div>
  <div class="text-xs text-gray-600 leading-relaxed space-y-1.5">
    <div>Le <strong>pattern</strong> cinétique du V̇O₂ change <strong>qualitativement</strong> aux frontières</div>
    <div>Sous GET : état stable. GET→CP : composante lente se stabilise. Au-dessus de CP : V̇O₂ monte vers le max. <strong>Trois comportements distincts.</strong></div>
    <div class="text-[0.65rem] text-gray-400 mt-2">
      <a href="https://doi.org/10.1113/JP279963" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Poole et al. (2021), <em>J Physiol</em> 599(3):737-767</a>
    </div>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-2" style="color: var(--insep-red);">Pour un continuum (Brooks)</div>
  <div class="text-xs text-gray-600 leading-relaxed space-y-1.5">
    <div>Le lactate est produit <strong>en continu</strong>, même au repos</div>
    <div>La hausse de lactatémie = balance production ↔ clairance — <strong>deux processus continus</strong>, pas un « switch » métabolique</div>
    <div>Le « seuil » apparent est une propriété émergente de cinétiques continues</div>
    <div class="text-[0.65rem] text-gray-400 mt-2">
      <a href="https://doi.org/10.1016/j.cmet.2018.03.008" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Brooks (2018), <em>Cell Metab</em> 27(4):757-785</a>
    </div>
  </div>
</div>

</div>

<div>

<div v-click class="rounded-xl px-5 py-4 h-full" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-3" style="color: var(--insep-gold-dark, #A07D45);">La synthèse honnête</div>
  <div class="text-xs text-gray-600 leading-relaxed space-y-2">
    <div>L'intensité est probablement <strong>fondamentalement continue</strong> au niveau mécanistique — Brooks a raison sur le lactate</div>
    <div>Mais le système produit des <strong>comportements émergents de type seuil</strong> au niveau phénoménologique — Poole a raison sur la cinétique</div>
    <div>Ces positions ne sont <strong>pas contradictoires</strong></div>
  </div>
  <div class="mt-3 px-3 py-2 rounded" style="background: rgba(44, 47, 101, 0.06);">
    <div class="text-xs text-gray-600 leading-relaxed">
      <strong>Analogie :</strong> La température de l'eau monte <strong>continûment</strong>. Mais l'ébullition à 100°C est une <strong>transition de phase réelle</strong>. Des mécanismes continus peuvent produire des états macroscopiques discrets.
    </div>
  </div>
  <div class="mt-3 text-[0.65rem] text-gray-400 italic">
    Les domaines ne sont ni pure fiction ni loi biologique — ils sont des descriptions utiles de changements qualitatifs dans les patterns de réponse.
  </div>
</div>

</div>

</div>

---
layout: default
hide: true
---

# Les 4 domaines — empreintes physiologiques <span class="text-base font-normal text-gray-400 ml-2">Le modèle de Poole, Jones & Burnley</span>

<div class="flex flex-col gap-2 mt-4">

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(16, 185, 129, 0.06); border-left: 4px solid #10b981;">
  <span class="text-sm font-800 w-20 shrink-0" style="color: #10b981;">Modéré</span>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    < LT1/GET — V̇O₂ : état stable rapide (~2-3 min). Lactate : repos. PCr : stable. <strong>TOUT se stabilise.</strong> Soutenable des heures (glycogène, pas métabolisme). Subjectif : confortable, conversationnel.
  </div>
</div>

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(197, 159, 105, 0.06); border-left: 4px solid var(--insep-gold);">
  <span class="text-sm font-800 w-20 shrink-0" style="color: var(--insep-gold-dark, #A07D45);">Lourd</span>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    LT1/GET → CP — V̇O₂ : composante lente présente mais <strong>se STABILISE</strong> (état stable retardé, 10-15 min). Lactate : élevé mais stable (= ce que le MLSS capture). Soutenable ~30-60+ min. Subjectif : « tempo ».
  </div>
</div>

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(197, 36, 61, 0.06); border-left: 4px solid var(--insep-red);">
  <span class="text-sm font-800 w-20 shrink-0" style="color: var(--insep-red);">Sévère</span>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    CP → V̇O₂max — V̇O₂ : composante lente <strong>ne se stabilise PAS</strong> → monte vers V̇O₂max. Lactate : accumulation continue. <strong>AUCUNE variable ne se stabilise.</strong> T<sub>lim</sub> = W' / (P − CP). Subjectif : insoutenable, ~2-30 min.
  </div>
</div>

<div v-click class="flex items-start gap-3 px-4 py-2.5 rounded-lg" style="background: rgba(100, 0, 150, 0.06); border-left: 4px solid #6b21a8;">
  <span class="text-sm font-800 w-20 shrink-0" style="color: #6b21a8;">Extrême</span>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    > P<sub>max</sub> — V̇O₂max <strong>jamais atteint</strong> avant l'échec (durée trop courte). Échec périphérique/mécanique. Subjectif : maximal, tout-ou-rien. < ~2 min. Ex : 400m, certains 800m.
  </div>
</div>

</div>

<div class="text-[0.65rem] text-gray-400 mt-2">
  <a href="https://doi.org/10.1249/MSS.0000000000000939" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Poole et al. (2016), <em>Med Sci Sports Exerc</em> 48(11):2320-2334</a> ·
  <a href="https://doi.org/10.1080/17461391.2016.1249524" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Burnley & Jones (2018), <em>Eur J Sport Sci</em> 18(1):1-12</a>
</div>

---
layout: default
hide: true
---

# Critiques et limites <span class="text-base font-normal text-gray-400 ml-2">Un modèle puissant mais imparfait</span>

<div class="grid grid-cols-2 gap-4 mt-4">

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Le domaine extrême : ad hoc ?</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Simple extrémité haute du sévère où le temps est trop court pour que la cinétique se déploie ? La frontière (puissance minimale au V̇O₂max) a une <strong>fiabilité test-retest faible</strong>. Utilité pratique pour l'entraînement : limitée.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Validité écologique</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Développé en <strong>cyclisme à charge constante</strong> au labo. Translation à la course (biomécanique ≠), l'exercice intermittent (oscillation entre domaines), les sports collectifs/combat (stochastiques) — <strong>pas directe</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">La « zone grise »</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Les frontières ne sont pas des lames de couteau. CV test-retest : ~3-7%. Pour CP = 300 W → <strong>±9-21 W d'incertitude</strong>. L'exercice prescrit « au seuil » peut être dans un domaine ou l'autre selon le jour.
  </div>
</div>

</div>

<div class="flex flex-col gap-3">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Dotan (2022) — la critique la plus complète</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    CP est systématiquement <strong>trop élevée</strong> pour être soutenue (~20-40 min, pas indéfiniment). Le modèle extrapole de trials de 2-15 min vers l'infini, ignorant la déplétion en glycogène, la dérive thermique, la déshydratation.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1007/s00421-022-04922-6" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Dotan (2022), <em>Eur J Appl Physiol</em> 122(7):1559-1588</a>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border: 2px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Durabilité — la dimension temporelle manquante</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Les frontières de domaine <strong>bougent</strong> pendant l'exercice prolongé. Stevenson et al. (2022) : ↓ ~10% après 2h. Ce qui était « modéré » au km 5 du marathon peut devenir « lourd » au km 35. Le modèle statique ne capture pas ça.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1007/s40279-021-01459-0" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Maunder et al. (2021), <em>Sports Med</em> 51:1619-1628</a>
  </div>
</div>

</div>

</div>

---
layout: default
hide: true
---

# Cadres alternatifs <span class="text-base font-normal text-gray-400 ml-2">Quoi d'autre ?</span>

<div class="grid grid-cols-2 gap-4 mt-5">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Binaire : soutenable vs insoutenable</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Sous CP = état stable possible. Au-dessus = non. Maximalement <strong>parcimonieux</strong>. Perd la distinction modéré-lourd.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">Courbe puissance-durée continue</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Pas besoin de catégories. Pour une durée donnée → calculer la puissance soutenable. Évite le problème des frontières. Mais ne distingue pas modéré vs lourd.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(16, 185, 129, 0.06); border-left: 3px solid #10b981;">
  <div class="text-xs font-700 mb-1" style="color: #10b981;">Le « cadran lactate » norvégien</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Intensité comme variable <strong>continue</strong> : « s'entraîner à 2 mmol/L » ou « à 4 mmol/L ». Pas besoin d'étiquettes de domaine. Pragmatique, individualisé, intuitif.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(100, 0, 150, 0.04); border-left: 3px solid #6b21a8;">
  <div class="text-xs font-700 mb-1" style="color: #6b21a8;">Taux métabolique critique (NIRS)</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Kirby et al. (2021) : CP reformulée en balance offre/demande en O₂ musculaire. NIRS pour évaluation <strong>en temps réel</strong> du domaine. Direction future.
  </div>
</div>

</div>

<div v-click class="mt-4 rounded-xl px-5 py-3" style="background: rgba(44, 47, 101, 0.03); border: 1.5px dashed rgba(44, 47, 101, 0.15);">
  <div class="text-xs text-gray-600 text-center italic">
    « All models are wrong, some models are useful. » — George Box (1976)
  </div>
</div>

---
layout: default
hide: true
---

# Malgré les critiques — validé par l'entraînement <span class="text-base font-normal text-gray-400 ml-2">Inglis, Iannetta et al. (2024)</span>

<div class="mt-4">

<div class="rounded-xl px-6 py-5 mb-4" style="background: linear-gradient(135deg, rgba(44,47,101,0.08) 0%, rgba(197,159,105,0.06) 100%); border: 2px solid var(--insep-navy);">
  <div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Essai contrôlé randomisé — entraînement par domaine</div>
  <div class="grid grid-cols-4 gap-3 mt-3">
    <div v-click class="text-center px-2 py-2 rounded" style="background: rgba(16, 185, 129, 0.08);">
      <div class="text-[0.65rem] text-gray-500">Modéré</div>
      <div class="text-lg font-800" style="color: #10b981;">≈ 0</div>
      <div class="text-[0.6rem] text-gray-400">Δ V̇O₂max</div>
      <div class="text-[0.55rem] text-gray-400">≈ contrôle</div>
    </div>
    <div v-click class="text-center px-2 py-2 rounded" style="background: rgba(197, 159, 105, 0.08);">
      <div class="text-[0.65rem] text-gray-500">Lourd</div>
      <div class="text-lg font-800" style="color: var(--insep-gold-dark, #A07D45);">+3-4</div>
      <div class="text-[0.6rem] text-gray-400">mL/kg/min</div>
    </div>
    <div v-click class="text-center px-2 py-2 rounded" style="background: rgba(197, 36, 61, 0.08);">
      <div class="text-[0.65rem] text-gray-500">Sévère (HIIT)</div>
      <div class="text-lg font-800" style="color: var(--insep-red);">+6.2</div>
      <div class="text-[0.6rem] text-gray-400">mL/kg/min</div>
      <div class="text-[0.55rem] text-gray-400">le plus grand gain</div>
    </div>
    <div v-click class="text-center px-2 py-2 rounded" style="background: rgba(100, 0, 150, 0.08);">
      <div class="text-[0.65rem] text-gray-500">Extrême (SIT)</div>
      <div class="text-lg font-800" style="color: #6b21a8;">+3-5</div>
      <div class="text-[0.6rem] text-gray-400">mL/kg/min</div>
    </div>
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">Ce que ça valide</div>
  <div class="text-xs text-gray-600 leading-relaxed">
    Identifier correctement le <strong>domaine d'intensité</strong> contrôle le stimulus adaptatif. Différents domaines → <strong>différentes adaptations</strong>. Que le modèle soit imparfait ou non, la réalité physiologique qu'il décrit — différentes intensités produisent différents effets — est <strong>robuste</strong>.
  </div>
  <div class="text-[0.65rem] text-gray-400 mt-2">
    <a href="https://doi.org/10.1249/MSS.0000000000003406" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Inglis, Iannetta & Murias (2024), <em>Med Sci Sports Exerc</em> 56(7):1307-1316</a>
  </div>
</div>

</div>

---
layout: section
---

# Partie 4 — Adaptations à l'entraînement

<div class="text-xl text-gray-400 mt-2">Ce qui change — et de combien</div>

---
layout: default
---

# Ce qui change — et de combien <span class="text-base font-normal text-gray-400 ml-2">Ordres de grandeur pour le coach</span>

<div class="mt-2">

<div class="rounded-xl overflow-hidden mb-3" style="border: 1.5px solid rgba(44, 47, 101, 0.15);">
  <table class="w-full text-[0.65rem]">
    <thead>
      <tr style="background: var(--insep-navy); color: white;">
        <th class="px-2.5 py-2 text-left font-600">Déterminant</th>
        <th class="px-2.5 py-2 text-left font-600">Non-entraîné → Entraîné</th>
        <th class="px-2.5 py-2 text-left font-600">Déjà entraîné</th>
        <th class="px-2.5 py-2 text-left font-600">Observé par</th>
      </tr>
    </thead>
    <tbody>
      <tr style="background: rgba(44, 47, 101, 0.03);">
        <td class="px-2.5 py-1.5 font-700" style="color: var(--insep-navy);">V̇O₂max</td>
        <td class="px-2.5 py-1.5 text-gray-600"><strong>+15-25%</strong><br/><span class="text-gray-400">HERITAGE: 0 → +1000 mL/min</span></td>
        <td class="px-2.5 py-1.5 text-gray-600">+3-7% / bloc<br/><2-3%/an élite</td>
        <td class="px-2.5 py-1.5 text-gray-500">Rampe/GXT : ↑ pic V̇O₂, ↑ Pmax</td>
      </tr>
      <tr>
        <td class="px-2.5 py-1.5 font-700" style="color: var(--insep-gold-dark, #A07D45);">LT1 (% V̇O₂max)</td>
        <td class="px-2.5 py-1.5 text-gray-600">50-60% → <strong>65-80%</strong></td>
        <td class="px-2.5 py-1.5 text-gray-600">Jusqu'à 75-85%</td>
        <td class="px-2.5 py-1.5 text-gray-500">Test par paliers : même [La] à intensité ↑</td>
      </tr>
      <tr style="background: rgba(44, 47, 101, 0.03);">
        <td class="px-2.5 py-1.5 font-700" style="color: var(--insep-red);">LT2/MLSS (% V̇O₂max)</td>
        <td class="px-2.5 py-1.5 text-gray-600">65-75% → <strong>80-90%</strong></td>
        <td class="px-2.5 py-1.5 text-gray-600">85-92% (élite marathon)</td>
        <td class="px-2.5 py-1.5 text-gray-500">Shift D de la courbe lactate</td>
      </tr>
      <tr>
        <td class="px-2.5 py-1.5 font-700" style="color: var(--insep-navy);">CP / CS</td>
        <td class="px-2.5 py-1.5 text-gray-600"><strong>+5-15%</strong></td>
        <td class="px-2.5 py-1.5 text-gray-600">Suit LT2/MLSS</td>
        <td class="px-2.5 py-1.5 text-gray-500">Puissance-durée : asymptote ↑</td>
      </tr>
      <tr style="background: rgba(44, 47, 101, 0.03);">
        <td class="px-2.5 py-1.5 font-700 text-gray-500">W'</td>
        <td class="px-2.5 py-1.5 text-gray-600">Minimal (endurance)</td>
        <td class="px-2.5 py-1.5 text-gray-600">Sensible au sprint</td>
        <td class="px-2.5 py-1.5 text-gray-500">Puissance-durée : courbure stable</td>
      </tr>
      <tr>
        <td class="px-2.5 py-1.5 font-700" style="color: var(--insep-gold-dark, #A07D45);">Économie (RE)</td>
        <td class="px-2.5 py-1.5 text-gray-600"><strong>+2-8%</strong></td>
        <td class="px-2.5 py-1.5 text-gray-600">+3-5% avec force</td>
        <td class="px-2.5 py-1.5 text-gray-500">V̇O₂ sous-max à vitesse fixe ↓</td>
      </tr>
    </tbody>
  </table>
</div>

<div v-click class="rounded-lg px-4 py-2.5" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">Le cas Radcliffe — Jones (2006)</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    V̇O₂max stable (~70 mL/kg/min) pendant toute la carrière. LT2 : <strong>78% → 88% V̇O₂max</strong>. Vitesse au LT2 : 16.0 → 18.0 km/h. C'est ce shift de seuil — PAS le V̇O₂max — qui a fait passer le marathon de ~2h25 à <strong>2h15</strong>.
  </div>
</div>

</div>

---
layout: default
hide: true
---

# Quelle solidité ? <span class="text-base font-normal text-gray-400 ml-2">Les sources derrière le tableau</span>

<div class="grid grid-cols-[1.1fr_0.9fr] gap-4 mt-2">

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Niveau de preuve par ligne</div>

<div class="flex flex-col gap-1.5">

<div class="flex items-center gap-2 px-3 py-1.5 rounded" style="background: rgba(44, 47, 101, 0.03);">
  <span class="text-[0.6rem] w-3 text-center">🟡</span>
  <span class="text-[0.65rem] font-600 w-16 shrink-0" style="color: var(--insep-navy);">V̇O₂max</span>
  <span class="text-[0.6rem] text-gray-500">HERITAGE = 1 étude landmark, pas une méta-analyse. Le «0→+1000 mL/min» = variabilité inter-individuelle, pas un effet typique.</span>
</div>

<div v-click class="flex items-center gap-2 px-3 py-1.5 rounded">
  <span class="text-[0.6rem] w-3 text-center">🔴</span>
  <span class="text-[0.65rem] font-600 w-16 shrink-0" style="color: var(--insep-gold-dark, #A07D45);">LT1/LT2</span>
  <span class="text-[0.6rem] text-gray-500">Holloszy & Coyle (1984) = revue narrative, 40 ans. Données cross-sectionnelles, pas longitudinales. 25+ définitions différentes du seuil.</span>
</div>

<div v-click class="flex items-center gap-2 px-3 py-1.5 rounded" style="background: rgba(44, 47, 101, 0.03);">
  <span class="text-[0.6rem] w-3 text-center">🔴</span>
  <span class="text-[0.65rem] font-600 w-16 shrink-0" style="color: var(--insep-navy);">CP</span>
  <span class="text-[0.6rem] text-gray-500">Études surtout sur des non-entraînés. «Suit LT2/MLSS» = assertion théorique, pas démontrée empiriquement chez les entraînés.</span>
</div>

<div v-click class="flex items-center gap-2 px-3 py-1.5 rounded">
  <span class="text-[0.6rem] w-3 text-center">🟢</span>
  <span class="text-[0.65rem] font-600 w-16 shrink-0" style="color: var(--insep-gold-dark, #A07D45);">Économie</span>
  <span class="text-[0.6rem] text-gray-500">2 méta-analyses dans la population cible (Blagrove 2018, Denadai 2017). <strong>La ligne la plus solide du tableau.</strong></span>
</div>

</div>

<div v-click class="mt-2 text-[0.55rem] text-gray-400 leading-relaxed">
🟢 Méta-analyse dans la population cible · 🟡 Étude landmark ou composite · 🔴 Revue narrative / cross-sectionnel / théorique
</div>

</div>

<div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1.5" style="color: var(--insep-red);">La seule méta-analyse sur la trainabilité des seuils</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Londeree (1997) — 85 groupes, 34 études :<br/>
    Sédentaires : <strong>ES = 2,32</strong> (large, significatif)<br/>
    Déjà conditionnés : <strong>ES = 0,63</strong> (non significatif)
  </div>
  <div class="text-[0.65rem] text-gray-500 mt-1.5">
    → On <em>manque de preuves méta-analytiques</em> que les seuils se déplacent significativement chez les athlètes déjà entraînés.
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1097/00005768-199706000-00016" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">
      Londeree (1997), <em>Med Sci Sports Exerc</em> 29(6):837-843
    </a>
  </div>
</div>

<div v-click class="rounded-xl px-4 py-3" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-gold-dark, #A07D45);">Cross-sectionnel ≠ longitudinal</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Des athlètes entraînés <em>observés</em> avec des seuils élevés peuvent avoir été <strong>sélectionnés génétiquement</strong>, pas entraînés vers ces valeurs. Le cas Radcliffe (N=1) illustre mais ne prouve pas.
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-1.5">
    <a href="https://doi.org/10.1007/s40279-017-0680-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">
      Williamson et al. (2017), <em>Sports Med</em> 47(8):1501-1513
    </a>
  </div>
</div>

</div>
</div>

---
layout: default
hide: true
---

# Le piège du %V̇O₂max <span class="text-base font-normal text-gray-400 ml-2">Quand la métrique trahit la réalité</span>

<div class="mt-3">

<div class="rounded-lg px-4 py-3 mb-3" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1.5" style="color: var(--insep-navy);">L'exemple qui dérange</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Un athlète s'entraîne 3 mois. Puissance au LT2 : 250 → 300 W (<strong>+20%</strong>). V̇O₂max : 4,0 → 5,0 L/min (<strong>+25%</strong>).<br/>
    Exprimé en %V̇O₂max, le LT2 <em>baisse</em> de 75% à 72%. <strong>L'athlète a progressé — mais la métrique dit le contraire.</strong>
  </div>
  <div class="text-[0.65rem] text-gray-500 mt-1">
    Le numérateur (V̇O₂ au seuil) ET le dénominateur (V̇O₂max) changent → le ratio est mathématiquement ambigu.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1.5" style="color: var(--insep-red);">Ce que dit la littérature</div>
  <div class="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[0.65rem] text-gray-600">
    <div>
      <strong>Jamnick et al. (2020)</strong> — «Prescrire l'intensité sur un % d'ancre maximale a <em>peu de mérite</em> pour éliciter des perturbations spécifiques au domaine.»
    </div>
    <div>
      <strong>Mann et al. (2013)</strong> — Deux athlètes à 70% V̇O₂max peuvent être dans des <em>domaines d'intensité entièrement différents</em>.
    </div>
    <div>
      <strong>Bishop et al. (2025)</strong> — Consensus ACSM/ESSA : ancrer l'intensité sur les <em>seuils</em>, pas sur des % de valeurs maximales.
    </div>
    <div>
      <strong>Støren et al. (2014)</strong> — LT en %V̇O₂max prédit mal la puissance absolue au LT (<em>R = 0,39</em>).
    </div>
  </div>
  <div class="text-[0.55rem] text-gray-400 mt-2 flex flex-wrap gap-x-3">
    <a href="https://doi.org/10.1007/s40279-020-01322-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jamnick et al. (2020), <em>Sports Med</em> 50(10):1729</a>
    <a href="https://doi.org/10.1007/s40279-013-0045-x" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Mann et al. (2013), <em>Sports Med</em> 43(7):613</a>
    <a href="https://doi.org/10.1249/MSS.0000000000003795" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Bishop et al. (2025), <em>MSSE</em> 57(11):2599</a>
  </div>
</div>

<div v-click class="rounded-xl px-5 py-3" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-gold-dark, #A07D45);">Le message pour le coach</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Pour suivre l'adaptation d'un athlète, utilisez des <strong>valeurs absolues</strong> : watts, km/h, L/min au seuil. Le %V̇O₂max masque plus qu'il ne révèle. Le tableau précédent utilise le %V̇O₂max par convention — gardez cette limite en tête.
  </div>
</div>

</div>

---
layout: default
hide: true
---

# LT2 ≠ MLSS ≠ CP <span class="text-base font-normal text-gray-400 ml-2">Trois construits, trois frontières</span>

<div class="mt-2">

<div class="grid grid-cols-3 gap-3 mb-3">

<div class="rounded-lg px-3 py-2.5" style="background: rgba(44, 47, 101, 0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">LT2 / VT2 / RCP</div>
  <div class="text-[0.6rem] text-gray-600 leading-relaxed">
    Point d'inflexion d'un test <em>incrémental</em>. Dépend du protocole et de la définition (25+ méthodes — Faude 2009). Typiquement le <strong>plus bas</strong> des trois.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-2.5" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">MLSS</div>
  <div class="text-[0.6rem] text-gray-600 leading-relaxed">
    Plus haute intensité en charge constante où le lactate reste stable (≤1 mmol/L sur 25-30 min). «Gold standard» mais dépend de la durée et du critère. Nécessite <strong>plusieurs visites</strong>.
  </div>
</div>

<div v-click class="rounded-lg px-3 py-2.5" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">CP / CS</div>
  <div class="text-[0.6rem] text-gray-600 leading-relaxed">
    Asymptote mathématique de la courbe puissance-durée. Typiquement le <strong>plus haut</strong> (~5-15% > MLSS). Débat : vrai steady-state ou artefact du modèle ?
  </div>
  <div class="text-[0.55rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1007/s00421-022-04922-6" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Dotan (2022)</a> vs. <a href="https://doi.org/10.14814/phy2.14098" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Jones et al. (2019)</a>
  </div>
</div>

</div>

<div v-click class="rounded-lg px-4 py-3 mb-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1.5" style="color: var(--insep-red);">Ce que dit la méta-analyse</div>
  <div class="grid grid-cols-2 gap-3">
    <div class="text-[0.65rem] text-gray-600 leading-relaxed">
      <strong>Rioja et al. (2020)</strong> — CP et seuils métaboliques/ventilatoires diffèrent de <strong>6 à 30%</strong> selon les études. Corrélés, mais <em>pas synonymes</em>.
    </div>
    <div class="text-[0.65rem] text-gray-600 leading-relaxed">
      <strong>Caen et al. (2022)</strong> — Suivi longitudinal : les seuils évoluent de façon <strong>indépendante</strong> les uns des autres au fil du temps. Interchangeabilité remise en question.
    </div>
  </div>
  <div class="text-[0.55rem] text-gray-400 mt-2 flex flex-wrap gap-x-3">
    <a href="https://doi.org/10.1007/s40279-020-01314-8" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Rioja et al. (2020), <em>Sports Med</em> 50:1771-1783</a>
    <a href="https://doi.org/10.1007/s00421-022-04942-2" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Caen et al. (2022), <em>Eur J Appl Physiol</em> 122(7):1657</a>
  </div>
</div>

<div v-click class="rounded-xl px-5 py-3" style="background: linear-gradient(135deg, rgba(44,47,101,0.06) 0%, rgba(197,159,105,0.08) 100%); border: 1.5px solid rgba(197, 159, 105, 0.2);">
  <div class="text-xs font-600 uppercase tracking-wider mb-1.5" style="color: var(--insep-gold-dark, #A07D45);">La synthèse honnête</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Le tableau dit «CP suit LT2/MLSS». La méta-analyse dit : <strong>pas si simple</strong>. Ces trois marqueurs sont <em>ordonnés</em> (LT2 &lt; MLSS &lt; CP), <em>corrélés</em> mais <em>dissociables</em> — et ils ne répondent pas forcément en parallèle à l'entraînement.
  </div>
</div>

</div>

---
layout: default
---

# Chronologie & message pour le coach <span class="text-base font-normal text-gray-400 ml-2">Quand chaque système répond</span>

<div class="grid grid-cols-[1fr_1fr] gap-5 mt-4">

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-navy);">Timeline des adaptations</div>
<div class="flex flex-col gap-2">

<div class="flex items-start gap-2 px-3 py-2 rounded" style="background: rgba(16, 185, 129, 0.06);">
  <span class="text-xs font-800 w-14 shrink-0" style="color: #10b981;">Jours</span>
  <span class="text-[0.7rem] text-gray-600">Volume plasmatique (+8-15%), bouffées d'ARNm mitochondrial</span>
</div>

<div v-click class="flex items-start gap-2 px-3 py-2 rounded" style="background: rgba(197, 159, 105, 0.06);">
  <span class="text-xs font-800 w-14 shrink-0" style="color: var(--insep-gold-dark, #A07D45);">Semaines</span>
  <span class="text-[0.7rem] text-gray-600">Densité mitochondriale (+40-100% CS), capillarisation (+20-40%), V̇O₂max mesurable</span>
</div>

<div v-click class="flex items-start gap-2 px-3 py-2 rounded" style="background: rgba(197, 36, 61, 0.05);">
  <span class="text-xs font-800 w-14 shrink-0" style="color: var(--insep-red);">Mois</span>
  <span class="text-[0.7rem] text-gray-600">Shift LT2 substantiel, ↑ CP, remodelage cardiaque, ↑ économie</span>
</div>

<div v-click class="flex items-start gap-2 px-3 py-2 rounded" style="background: rgba(44, 47, 101, 0.06);">
  <span class="text-xs font-800 w-14 shrink-0" style="color: var(--insep-navy);">Années</span>
  <span class="text-[0.7rem] text-gray-600">Cœur d'athlète complet, économie optimisée, plafond génétique V̇O₂max</span>
</div>

</div>

<div v-click class="mt-3 rounded-lg px-3 py-2" style="background: rgba(197, 36, 61, 0.05); border: 1.5px dashed rgba(197, 36, 61, 0.2);">
  <div class="text-[0.7rem] text-gray-600"><strong>Miroir du désentraînement :</strong> ce qui se gagne vite se perd vite. Enzymes mitochondriales : −20-25% en 2-4 sem., −40% en ~8 sem. (demi-vie ≈ 12 j). Plasma : ~5 jours. Cœur et économie : résistants. <em>Après &gt;10 ans d'entraînement : stabilisation à +50% au-dessus des sédentaires.</em></div>
  <div class="text-[0.6rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1152/jappl.1984.57.6.1857" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Coyle et al. (1984), <em>J Appl Physiol</em> 57(6):1857-1864</a>
  </div>
</div>

</div>

<div>
<div class="text-xs font-600 uppercase tracking-wider mb-2" style="color: var(--insep-red);">3 messages pour le coach</div>

<div class="flex flex-col gap-2.5">

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(44, 47, 101, 0.06); border-left: 3px solid var(--insep-navy);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">1 · Le shift de seuil est roi chez l'entraîné</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Quand le V̇O₂max plafonne, l'amélioration de la performance vient de la fraction d'utilisation au LT2. C'est le paramètre le plus entraînable chez l'élite.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 159, 105, 0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">2 · L'économie s'accumule sur les années</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    Gains modestes (+2-5%) mais cumulatifs. Potentiés par le renforcement musculaire (+3-5%, Blagrove 2018). La durabilité — maintenir l'économie sur la durée — est un levier émergent.
  </div>
</div>

<div v-click class="rounded-lg px-4 py-3" style="background: rgba(197, 36, 61, 0.05); border-left: 3px solid var(--insep-red);">
  <div class="text-xs font-700 mb-1" style="color: var(--insep-red);">3 · La variabilité individuelle est énorme</div>
  <div class="text-[0.7rem] text-gray-600 leading-relaxed">
    HERITAGE : même programme → V̇O₂max de 0 à +1000 mL/min. Vos données de Session 6 = la baseline. Retester après un bloc révèle ce qui a changé pour CET athlète.
  </div>
  <div class="text-[0.6rem] text-gray-400 mt-1">
    <a href="https://doi.org/10.1152/jappl.1999.87.3.1003" target="_blank" style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">Bouchard et al. (1999), <em>J Appl Physiol</em> 87(3):1003-1008</a>
  </div>
</div>

</div>
</div>

</div>


<!-- OLD DETAILED SLIDES REMOVED — replaced by condensed version above -->
---
layout: default
---

# Et vos coaches ? <span class="text-base font-normal text-gray-400 ml-2">Où se situe chaque athlète ?</span>

<div class="mt-4">
<div class="flex flex-col gap-0 rounded-xl overflow-hidden" style="border: 1.5px solid rgba(44, 47, 101, 0.15);">
<div class="flex items-stretch">
<div class="w-full grid grid-cols-5 gap-0">
<div v-click class="px-3 py-3 border-r" style="border-color: rgba(44,47,101,0.1); background: rgba(44, 47, 101, 0.04);">
<div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">G1 — Cycliste</div>
<div class="text-[0.65rem] text-gray-600 leading-relaxed">
Course : <strong>lourd → sévère</strong> (CLM vs sprint). CP directement applicable via capteur de puissance.
</div>
<div class="mt-2 flex gap-1">
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,159,105,0.15); color: var(--insep-gold-dark);">Lourd</span>
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,36,61,0.15); color: var(--insep-red);">Sévère</span>
</div>
</div>
<div v-click class="px-3 py-3 border-r" style="border-color: rgba(44,47,101,0.1); background: rgba(197, 36, 61, 0.03);">
<div class="text-xs font-700 mb-1" style="color: var(--insep-red);">G2 — Marathon</div>
<div class="text-[0.65rem] text-gray-600 leading-relaxed">
Course en <strong>domaine lourd</strong>, sous CP. Limité par utilisation fractionnelle, économie et <strong>durabilité</strong>.
</div>
<div class="mt-2">
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,159,105,0.15); color: var(--insep-gold-dark);">Lourd</span>
</div>
</div>
<div v-click class="px-3 py-3 border-r" style="border-color: rgba(44,47,101,0.1); background: rgba(197, 159, 105, 0.04);">
<div class="text-xs font-700 mb-1" style="color: var(--insep-gold-dark, #A07D45);">G3 — Judoka</div>
<div class="text-[0.65rem] text-gray-600 leading-relaxed">
Combat ~4 min : <strong>intermittent sévère + extrême</strong>. Validité écologique du modèle : limitée pour l'activité stochastique.
</div>
<div class="mt-2 flex gap-1">
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,36,61,0.15); color: var(--insep-red);">Sévère</span>
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(100,0,150,0.15); color: #6b21a8;">Extrême</span>
</div>
</div>
<div v-click class="px-3 py-3 border-r" style="border-color: rgba(44,47,101,0.1); background: rgba(44, 47, 101, 0.04);">
<div class="text-xs font-700 mb-1" style="color: var(--insep-navy);">G4 — Rameur</div>
<div class="text-[0.65rem] text-gray-600 leading-relaxed">
2000m (~6-7 min) : <strong>domaine sévère</strong>. Gestion du W' = stratégie de course.
</div>
<div class="mt-2">
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,36,61,0.15); color: var(--insep-red);">Sévère</span>
</div>
</div>
<div v-click class="px-3 py-3" style="background: rgba(197, 36, 61, 0.03);">
<div class="text-xs font-700 mb-1" style="color: var(--insep-red);">G5 — Triathlon</div>
<div class="text-[0.65rem] text-gray-600 leading-relaxed">
CP/CS <strong>spécifique par modalité</strong>. Les frontières bougent avec l'exercice préalable (<strong>durabilité</strong>).
</div>
<div class="mt-2 flex gap-1">
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,159,105,0.15); color: var(--insep-gold-dark);">Lourd</span>
<span class="text-[0.55rem] px-1.5 py-0.5 rounded" style="background: rgba(197,36,61,0.15); color: var(--insep-red);">Sévère</span>
</div>
</div>
</div>
</div>
</div>
</div>

---
layout: cover
---

# Session 8
## Présentations orales & Synthèse du module

Jeudi 26 mars 2026

<div class="mt-12">

A. Morales

<div class="text-sm mt-1" style="color: rgba(255,255,255,0.6);">
Rapport au coach · Évaluation croisée · Synthèse
</div>

</div>

---
layout: default
---

# Derniers ajustements <span class="text-base font-normal text-gray-400 ml-2">30 min</span>

<div class="mt-6">

<div class="rounded-xl px-6 py-5" style="background: linear-gradient(135deg, rgba(197,36,61,0.06) 0%, rgba(197,159,105,0.06) 100%); border: 2px solid rgba(197, 36, 61, 0.2);">

<div class="flex items-center gap-3 mb-4">
  <div class="w-12 h-12 rounded-full flex items-center justify-center text-xl" style="background: var(--insep-red); color: white;">30'</div>
  <div>
    <div class="text-sm font-700" style="color: var(--insep-red);">Timer visible — compte à rebours</div>
    <div class="text-xs text-gray-500 mt-0.5">Ce ne sont PAS 30 minutes de travail. Ce sont 30 minutes d'ajustements finaux.</div>
  </div>
</div>

<div class="grid grid-cols-2 gap-4 text-xs text-gray-600">
  <div class="px-3 py-2 rounded-lg" style="background: rgba(44,47,101,0.04);">
    <div class="font-600 mb-1" style="color: var(--insep-navy);">Vos données doivent être :</div>
    <ul class="space-y-0.5 leading-relaxed">
      <li>Exportées et nettoyées</li>
      <li>Analysées (multi-méthodes)</li>
      <li>Interprétées pour votre coach</li>
    </ul>
  </div>
  <div class="px-3 py-2 rounded-lg" style="background: rgba(197,159,105,0.06);">
    <div class="font-600 mb-1" style="color: var(--insep-gold-dark);">Ces 30 min servent à :</div>
    <ul class="space-y-0.5 leading-relaxed">
      <li>Finaliser vos diapos</li>
      <li>Répéter votre présentation</li>
      <li>Dernières questions à l'enseignant</li>
    </ul>
  </div>
</div>

</div>

</div>

---
layout: default
---

# Aujourd'hui, vous présentez à votre coach

<div class="mt-4">

<div class="grid grid-cols-3 gap-4 mt-4">

<div v-click class="rounded-lg px-4 py-3 text-center" style="background: rgba(44,47,101,0.05); border: 1.5px solid rgba(44,47,101,0.12);">
  <div class="text-2xl font-800 mb-1" style="color: var(--insep-navy);">15'</div>
  <div class="text-xs font-600" style="color: var(--insep-navy);">Présentation</div>
  <div class="text-[0.65rem] text-gray-500 mt-1">Autonome. Tous les membres parlent.</div>
</div>

<div v-click class="rounded-lg px-4 py-3 text-center" style="background: rgba(197,159,105,0.06); border: 1.5px solid rgba(197,159,105,0.2);">
  <div class="text-2xl font-800 mb-1" style="color: var(--insep-gold-dark);">5'</div>
  <div class="text-xs font-600" style="color: var(--insep-gold-dark);">Questions des pairs</div>
  <div class="text-[0.65rem] text-gray-500 mt-1">Au moins 1 question d'un groupe travaillant sur un sport différent.</div>
</div>

<div v-click class="rounded-lg px-4 py-3 text-center" style="background: rgba(197,36,61,0.05); border: 1.5px solid rgba(197,36,61,0.15);">
  <div class="text-2xl font-800 mb-1" style="color: var(--insep-red);">5'</div>
  <div class="text-xs font-600" style="color: var(--insep-red);">Le coach vous interroge</div>
  <div class="text-[0.65rem] text-gray-500 mt-1">En personnage. Questions ciblées à des individus nommés.</div>
</div>

</div>

</div>

---
layout: default
---

# Grille d'évaluation par les pairs

<div class="mt-2">

<div class="text-xs text-gray-500 mb-3">Chaque étudiant évalue chaque autre groupe (4 fiches). La note finale combine : <strong>60% enseignant</strong> · <strong>25% pairs</strong> · <strong>15% auto-évaluation</strong>.</div>

<div style="font-size: 0.62rem; line-height: 1.4;">
<table class="w-full">
<thead>
<tr style="background: var(--insep-navy); color: white;">
  <th class="px-2 py-1.5 text-left" style="width: 18%;">Critère</th>
  <th class="px-2 py-1.5 text-center" style="width: 7%;">Poids</th>
  <th class="px-2 py-1.5 text-center" style="width: 18%; background: rgba(197,36,61,0.3);">1 — Insuffisant</th>
  <th class="px-2 py-1.5 text-center" style="width: 19%;">2 — Fragile</th>
  <th class="px-2 py-1.5 text-center" style="width: 19%;">3 — Solide</th>
  <th class="px-2 py-1.5 text-center" style="width: 19%; background: rgba(197,159,105,0.3);">4 — Excellent</th>
</tr>
</thead>
<tbody>
<tr style="background: rgba(44,47,101,0.03);">
  <td class="px-2 py-1.5 font-600">Justification du protocole</td>
  <td class="px-2 py-1.5 text-center">20%</td>
  <td class="px-2 py-1.5">Aucune justification</td>
  <td class="px-2 py-1.5">Rationale partiel</td>
  <td class="px-2 py-1.5">Lien clair besoin → protocole</td>
  <td class="px-2 py-1.5">Options multiples, choix justifié</td>
</tr>
<tr>
  <td class="px-2 py-1.5 font-600">Qualité données & analyse</td>
  <td class="px-2 py-1.5 text-center">25%</td>
  <td class="px-2 py-1.5">Erreurs, méthode unique</td>
  <td class="px-2 py-1.5">Données OK, méthode unique</td>
  <td class="px-2 py-1.5">Multi-méthodes comparées</td>
  <td class="px-2 py-1.5">Analyse systématique + critique</td>
</tr>
<tr style="background: rgba(44,47,101,0.03);">
  <td class="px-2 py-1.5 font-600">Interprétation & recommandations</td>
  <td class="px-2 py-1.5 text-center">25%</td>
  <td class="px-2 py-1.5">Pas d'interprétation</td>
  <td class="px-2 py-1.5">Recommandations génériques</td>
  <td class="px-2 py-1.5">Spécifiques, basées sur données</td>
  <td class="px-2 py-1.5">Nuancées, incertitude reconnue</td>
</tr>
<tr>
  <td class="px-2 py-1.5 font-600">Communication scientifique</td>
  <td class="px-2 py-1.5 text-center">15%</td>
  <td class="px-2 py-1.5">Confus, lit les diapos</td>
  <td class="px-2 py-1.5">Compréhensible mais désorganisé</td>
  <td class="px-2 py-1.5">Structuré, tous contribuent</td>
  <td class="px-2 py-1.5">Poli, questions difficiles gérées</td>
</tr>
<tr style="background: rgba(44,47,101,0.03);">
  <td class="px-2 py-1.5 font-600">Esprit critique</td>
  <td class="px-2 py-1.5 text-center">15%</td>
  <td class="px-2 py-1.5">Aucune limite mentionnée</td>
  <td class="px-2 py-1.5">Limites en fin de parcours</td>
  <td class="px-2 py-1.5">Discute limites + impact</td>
  <td class="px-2 py-1.5">Anticipe, envisage autrement</td>
</tr>
</tbody>
</table>
</div>

</div>

---
layout: section
---

# Présentations orales

Rapport au coach

---
layout: default
---

# Synthèse du module <span class="text-base font-normal text-gray-400 ml-2">Discussion croisée</span>

<div class="mt-4 space-y-4">

<div v-click class="rounded-lg px-5 py-3" style="background: rgba(44,47,101,0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-sm" style="color: var(--insep-navy);">
    <strong>Méthodes</strong> — Quatre groupes ont identifié des seuils, mais avec des méthodes différentes. Est-ce que ces méthodes sont interchangeables ? Qu'est-ce qui change quand on change la méthode ?
  </div>
</div>

<div v-click class="rounded-lg px-5 py-3" style="background: rgba(197,159,105,0.06); border-left: 3px solid var(--insep-gold);">
  <div class="text-sm" style="color: var(--insep-navy);">
    <strong>Facteur limitant</strong> — Trois groupes disent que le seuil est le facteur le plus entraînable. Un dit l'économie. Un autre la puissance critique. Qui a raison — ou la question est-elle mal posée ?
  </div>
</div>

<div v-click class="rounded-lg px-5 py-3" style="background: rgba(197,36,61,0.04); border-left: 3px solid var(--insep-red);">
  <div class="text-sm" style="color: var(--insep-navy);">
    <strong>VO₂max est-il encore "roi" ?</strong> — Ou est-ce que ce module vous a montré que la performance d'endurance est plus nuancée que ça ?
  </div>
</div>

<div v-click class="rounded-lg px-5 py-3" style="background: rgba(44,47,101,0.04); border-left: 3px solid var(--insep-navy);">
  <div class="text-sm" style="color: var(--insep-navy);">
    <strong>Et dans 6 mois ?</strong> — Si vous retestez votre athlète après un programme d'entraînement, qu'est-ce que vous mesurez en premier et pourquoi ?
  </div>
</div>

</div>

---
layout: default
---

# Le coach a répondu

<div class="mt-2 space-y-2.5" style="font-size: 0.7rem; line-height: 1.5;">

<div v-click class="rounded-lg px-4 py-2.5" style="background: rgba(44,47,101,0.04); border: 1px solid rgba(44,47,101,0.1);">
  <div class="flex items-center gap-2 mb-1">
    <span class="font-700" style="color: var(--insep-navy);">Patrick Renaud</span>
    <span class="text-[0.6rem] px-1.5 py-0.5 rounded" style="background: rgba(44,47,101,0.08); color: var(--insep-navy);">G1 — Cyclisme</span>
  </div>
  <div class="text-gray-600"><em>"Merci pour l'analyse. On recale les zones de Julien. Question pour votre rapport : si ses seuils ont baissé pendant la blessure, comment savoir quand il a retrouvé son niveau pré-blessure ? Quel marqueur suivre ?"</em></div>
</div>

<div v-click class="rounded-lg px-4 py-2.5" style="background: rgba(197,159,105,0.04); border: 1px solid rgba(197,159,105,0.15);">
  <div class="flex items-center gap-2 mb-1">
    <span class="font-700" style="color: var(--insep-gold-dark);">Nadia Belkacem</span>
    <span class="text-[0.6rem] px-1.5 py-0.5 rounded" style="background: rgba(197,159,105,0.1); color: var(--insep-gold-dark);">G2 — Marathon</span>
  </div>
  <div class="text-gray-600"><em>"J'apprécie la rigueur. Le plateau de Leïla m'inquiétait. Pour votre rapport : comment ses seuils évolueraient pendant un marathon ? C'est ce qui m'intéresse pour la stratégie de course."</em></div>
</div>

<div v-click class="rounded-lg px-4 py-2.5" style="background: rgba(44,47,101,0.04); border: 1px solid rgba(44,47,101,0.1);">
  <div class="flex items-center gap-2 mb-1">
    <span class="font-700" style="color: var(--insep-navy);">Thierry Marchand</span>
    <span class="text-[0.6rem] px-1.5 py-0.5 rounded" style="background: rgba(44,47,101,0.08); color: var(--insep-navy);">G3 — Judo</span>
  </div>
  <div class="text-gray-600"><em>"Vos données de labo sont intéressantes, même si je reste sceptique. Pour votre rapport : proposez-moi un test de terrain que je pourrais faire au dojo sans renvoyer Kenzo au labo."</em></div>
</div>

<div v-click class="rounded-lg px-4 py-2.5" style="background: rgba(197,159,105,0.04); border: 1px solid rgba(197,159,105,0.15);">
  <div class="flex items-center gap-2 mb-1">
    <span class="font-700" style="color: var(--insep-gold-dark);">Clément Vasseur</span>
    <span class="text-[0.6rem] px-1.5 py-0.5 rounded" style="background: rgba(197,159,105,0.1); color: var(--insep-gold-dark);">G4 — Aviron</span>
  </div>
  <div class="text-gray-600"><em>"Exactement ce dont j'avais besoin. Pour votre rapport : Maxime a une régate dans 3 semaines — comment gérer les 500 derniers mètres en fonction du W' restant ? Stratégie chiffrée."</em></div>
</div>

<div v-click class="rounded-lg px-4 py-2.5" style="background: rgba(197,36,61,0.03); border: 1px solid rgba(197,36,61,0.1);">
  <div class="flex items-center gap-2 mb-1">
    <span class="font-700" style="color: var(--insep-red);">Isabelle Morin</span>
    <span class="text-[0.6rem] px-1.5 py-0.5 rounded" style="background: rgba(197,36,61,0.08); color: var(--insep-red);">G5 — Triathlon</span>
  </div>
  <div class="text-gray-600"><em>"La question de l'extrapolation entre modalités reste ouverte — honnête de votre part. Pour votre rapport : si budget illimité en temps de test, quel protocole multi-modal proposeriez-vous ?"</em></div>
</div>

</div>

---
layout: default
---

# Rapport écrit & Clôture

<div class="grid grid-cols-[1.3fr_1fr] gap-6 mt-4">

<div>
  <div class="rounded-xl px-5 py-4" style="background: linear-gradient(135deg, rgba(44,47,101,0.05) 0%, rgba(197,159,105,0.06) 100%); border: 1.5px solid rgba(197,159,105,0.2);">
    <div class="text-sm font-700 mb-3" style="color: var(--insep-navy);">Rapport "Coach Feedback"</div>
    <div class="space-y-2 text-xs text-gray-600">
      <div class="flex items-start gap-2">
        <span class="font-700 shrink-0" style="color: var(--insep-gold-dark);">Date :</span>
        <span>9 avril 2026 (2 semaines)</span>
      </div>
      <div class="flex items-start gap-2">
        <span class="font-700 shrink-0" style="color: var(--insep-gold-dark);">Format :</span>
        <span>Briefing concis pour le coach — PAS une thèse</span>
      </div>
      <div class="flex items-start gap-2">
        <span class="font-700 shrink-0" style="color: var(--insep-gold-dark);">Longueur :</span>
        <span><strong>2–3 pages</strong>. Synthèse &gt; volume.</span>
      </div>
    </div>
    <div class="mt-3 pt-3" style="border-top: 1px solid rgba(197,159,105,0.15);">
      <div class="text-xs font-600 mb-1.5" style="color: var(--insep-navy);">Contenu attendu :</div>
      <ul class="text-xs text-gray-600 space-y-1 leading-relaxed">
        <li>Résultats clés & comparaison multi-méthodes</li>
        <li>Interprétation pour CET athlète spécifique</li>
        <li>Recommandations d'entraînement actionnables</li>
        <li>Réponse à la question de suivi du coach</li>
      </ul>
    </div>
  </div>
</div>

<div class="space-y-3">
  <div class="rounded-lg px-4 py-3" style="background: rgba(44,47,101,0.04); border: 1px solid rgba(44,47,101,0.1);">
    <div class="text-xs font-600 mb-1" style="color: var(--insep-navy);">Log d'interaction IA</div>
    <div class="text-[0.65rem] text-gray-500 leading-relaxed">À soumettre avec le rapport. Pas de restriction — transparence sur l'utilisation.</div>
  </div>

</div>

</div>

---
layout: center
---

<div class="text-center max-w-2xl mx-auto">

<div class="text-lg mb-6" style="color: var(--insep-navy); line-height: 1.6;">
  <em>Pendant 8 séances, vous avez accompagné Patrick, Nadia, Thierry, Clément et Isabelle et leurs atheltes</em>
</div>

<div v-click class="text-sm text-gray-600 mb-6 leading-relaxed">
  J'espere que chaque échange vous a forcé à réfléchir comme des <strong>professionnels</strong>, pas comme des étudiants qui cherchent la bonne réponse.
</div>

<div v-click class="text-sm text-gray-600 mb-8 leading-relaxed">
  Ce module visait à <strong>déclencher des questions</strong>, pas à fournir des réponses. Les questions que vous posez maintenant sont plus riches que celles que vous posiez il y a trois semaines. C'est ça, la progression.
</div>

<div v-click>
  <div class="inline-block px-6 py-3 rounded-xl" style="background: linear-gradient(135deg, var(--insep-navy) 0%, rgba(44,47,101,0.85) 100%);">
    <div class="text-white text-sm font-600">Merci & bonne rédaction</div>
    <div class="text-xs mt-1" style="color: rgba(255,255,255,0.6);">Rapport dû le 9 avril 2026</div>
  </div>
</div>

</div>