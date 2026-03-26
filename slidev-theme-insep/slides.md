---
theme: ./
title: INSEP Theme Preview
---

# Qualités Aérobies

## Master INSEP — Promotion 2026

Dr. A. Morales

---

# Default Layout

Standard content slide with **INSEP branding**.

- Gold bullet markers
- Navy headings with gold underline accent
- Geometric sans-serif typography (Jost)

### Subtitle in gold

Here is a [link example](https://www.insep.fr) styled with gold accent.

---

## Code Example

Inline code: `VO2max = 85 mL/kg/min`

```python
import numpy as np

def calculate_vo2max(speed, grade):
    """Estimate VO2 from treadmill parameters."""
    vo2 = 3.5 + (speed * 0.2) + (speed * grade * 0.9)
    return vo2

result = calculate_vo2max(16, 0.01)
print(f"VO2max: {result:.1f} mL/kg/min")
```

---

## Tables

| Parameter | Value | Unit |
|-----------|-------|------|
| VO2max | 72.3 | mL/kg/min |
| VMA | 21.5 | km/h |
| FC max | 192 | bpm |
| Lactate seuil | 4.0 | mmol/L |

---
layout: two-cols
---

# Two Columns

Left column with content and a gold vertical divider.

- Point A
- Point B
- Point C

::right::

### Right Side

This is the right column content.

You can put images, lists, or any content here.

---
layout: image-right
image: https://images.unsplash.com/photo-1461896836934-bd45ba24e441?w=800
---

# Image Right

Content on the left with a full-bleed image on the right.

- Athletic performance
- Endurance training
- Physiological testing

---
layout: image-left
image: https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800
---

# Image Left

Full-bleed image on the left, content on the right.

Perfect for showcasing:

- Lab environments
- Training sessions
- Research facilities

---
layout: fact
---

# 85.0
## mL/kg/min

Record de VO2max chez un athlète d'endurance élite

---
layout: section
---

# Physiologie de l'Exercice

Mécanismes de la performance aérobie

---
layout: quote
---

> "La VO2max n'est pas le seul déterminant de la performance en endurance — l'économie de course et le seuil lactique jouent un rôle tout aussi crucial."
>
> — *Veronique Billat*

---
layout: center
---

# Centered Content

This layout centers everything horizontally and vertically.

Perfect for single key messages.

---

# Blockquote on Default

> "L'entraînement est un processus d'adaptation biologique."

Regular content continues below the blockquote with normal styling.

---
layout: end
---

# Merci

Questions & Discussion
