# Pandora's Redemption — Game Design Document & Showcase

![Pandora's Redemption Arena Colonnade](./assets/images/pcg_out.webp)

> *"There was one more thing in the box. It was the most dangerous of all. Hope."*

**Pandora's Redemption** is a 3D third-person psychological fantasy **bullet-heaven roguelite** inspired by Greek mythology's Pandora's Box legend, developed solo as a Digital Game Design graduation project in **Unreal Engine (C++ & Blueprints + PCG)**.

---

## Quick Links

- **Live Steam Storefront Showcase (Trailer, Gameplay & Capsules):** [semihgul.github.io/pandorasredemption](https://semihgul.github.io/pandorasredemption/) *(source: [`index.html`](./index.html))*
- **Editorial GDD Archive View:** [semihgul.github.io/pandorasredemption/gdd.html](https://semihgul.github.io/pandorasredemption/gdd.html) *(source: [`gdd.html`](./gdd.html))*
- **Gameplay Teaser Trailer (MP4):** [`PRTrailer.mp4`](./PRTrailer.mp4)
- **Live Combat Gameplay Capture (MP4):** [`PRGameplay.mp4`](./PRGameplay.mp4)
- **Full Game Design Document (PDF):** [`SemihGul_Final_GDD.pdf`](./SemihGul_Final_GDD.pdf)
- **GitHub Repository:** [github.com/semihgul/pandorasredemption](https://github.com/semihgul/pandorasredemption)
- **Developer Portfolio Page:** [semihgll.space/game/pandoras-redemption](https://semihgll.space/game/pandoras-redemption)

> **Tip for inline video in GitHub README:** GitHub Pages (`index.html`) plays `./PRTrailer.mp4` natively with a custom cinema frame. If you also want an inline playable video directly inside this `README.md` on GitHub.com, edit `README.md` on GitHub and drag-and-drop `PRTrailer.mp4` here to generate a GitHub `user-attachments` video URL.

---

## At a Glance

| Field | Details |
| :--- | :--- |
| **Genre** | Top-Down Bullet-Heaven Shooter · Roguelite · Psychological Fantasy Action |
| **Engine & Tech** | Unreal Engine (Hybrid Blueprints + C++, Procedural Content Generation / PCG) |
| **Target Platform** | PC (Steam) |
| **Session Structure** | 15–25 min runs · 3–4 Arenas · 3–4 Mini-Bosses + 1 Act Boss |
| **Comparable Titles** | *Vampire Survivors*, *Hades*, *Megabonk* |
| **Developer** | Semih Gül (Solo Student Graduation Project) |

---

## Story & Theme — Mneme Therapy

**Pandora** is a young woman carrying unresolved modern-world traumas. When traditional therapies fail, psychotherapist **Epimetheus** enrolls her in an experimental procedure called **Mneme Therapy**, transporting her into a mythological realm inside her subconscious — **The World of Elpis** — where the evils of Pandora's Box have taken physical form.

| Real-World Trauma | Elpis Manifestation | Boss Form |
| :--- | :--- | :--- |
| Loss & Grief | Ponos' Skeletons | **Thanatos** *(God of Death)* |
| Financial Hardship | Limos' Greedy Spirits | **Penia** *(Goddess of Poverty)* |
| Chronic Illness | Algos' Corrupted Creatures | **Nosos** *(Demon of Disease)* |
| Inner Emptiness | Ania's Shadows | **Oizys** *(Goddess of Misery)* |
| Ego & Loneliness | Hybris' Corrupted Knights | **Nemesis** *(Goddess of Revenge)* |
| Jealousy & Inadequacy | Phthonos' Poisonous Harpies | **Zelus** *(God of Competition)* |
| Identity Crisis | Dysnomia's Chaos Beings | **Eris** *(Goddess of Discord)* |

---

## Weapons & Evolutions

| Weapon | Tier | Element | Evolution |
| :--- | :--- | :--- | :--- |
| **Thyrsus** *(Dionysus' Staff)* | Starter | Nature / Poison | **→ Keryx** *(+50% speed, Teleport Strike)* |
| **Kentauros Bow** | Starter | Physical | **→ Apollo's Golden Bow** *(Sun arrows, +2 pierce, burn DoT)* |
| **Xiphos** *(Spartan Short Sword)* | Starter | Physical | **→ Harpe** *(Every 3rd hit triggers Medusa petrify)* |
| **Hekate's Torch** | Magical | Fire | **→ Prometheus' Eternal Flame** *(Permanent burning zones)* |
| **Zeus' Lightning** | Magical | Lightning | **→ Keraunos** *(Screen-wide lightning storm)* |
| **Khrysomallos Staff** | Magical | Chaos | **→ Tyche's Fate** *(Crit explosions, triple-damage proc)* |

---

## Steam Storefront Kit & In-Engine Stills

| Main Capsule (`616×353`) | Header Capsule (`460×215`) |
| :---: | :---: |
| ![Steam Main Capsule](./assets/images/steam_main_capsule.webp) | ![Steam Header Capsule](./assets/images/steam_header_capsule.webp) |

| Winged Sandal Monument | Elpis Horde Encounter |
| :---: | :---: |
| ![Winged Sandal Monument](./assets/images/steam_shot_2.webp) | ![Elpis Horde Encounter](./assets/images/steam_shot_4.webp) |

| Planted Blade & Shrine Auras | Ember-Rooted Statue | Colonnade & Slash VFX |
| :---: | :---: | :---: |
| ![Planted Blade](./assets/images/steam_shot_1.webp) | ![Ember-Rooted Statue](./assets/images/steam_shot_3.webp) | ![Colonnade VFX](./assets/images/steam_shot_5.webp) |

---

## Visual Showcase

| Procedural Arena Overview | Main Menu UI |
| :---: | :---: |
| ![Arena Overview](./assets/images/pcg_overview.webp) | ![Main Menu](./assets/images/main_menu.webp) |

| Pandora (3D Model) | Kryo Skeletos | Osteon Warrior | Psyche (Ψ) Rune Stone |
| :---: | :---: | :---: | :---: |
| ![Pandora](./assets/images/character.webp) | ![Kryo Skeletos](./assets/images/enemy_ice.webp) | ![Osteon Warrior](./assets/images/enemy_2.webp) | ![Psyche Stone](./assets/images/stone.webp) |

### Latest Devlog (`v0.2.1` — 10 April 2026)
**Environment Element Design with Procedural Content Generation (PCG):** Built spline-driven Unreal Engine PCG graphs (`PCG_Bridge`) for modular Greek colonnades, elevated walkways, and arena perimeters.

| Elevated Walkway | Unreal Engine PCG Graph |
| :---: | :---: |
| ![PCG Walkway](./assets/images/pcg_2.webp) | ![PCG Graph](./assets/images/pcg_graph.webp) |

---

## Publishing on GitHub Pages

1. Push all files in this folder to [`https://github.com/semihgul/pandorasredemption.git`](https://github.com/semihgul/pandorasredemption).
2. Open **Repository → Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Within 1–2 minutes, the live GDD archive will be available at [https://semihgul.github.io/pandorasredemption/](https://semihgul.github.io/pandorasredemption/).
