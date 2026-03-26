<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { glycolysisSteps, type PathwayStep } from './metabolismData'

const props = withDefaults(
  defineProps<{
    step?: number
    entryPoint?: 'glucose' | 'glycogen'
  }>(),
  { step: 0, entryPoint: 'glucose' },
)

// --------------- Entry point toggle ---------------
const entry = ref<'glucose' | 'glycogen'>(props.entryPoint)

// --------------- Enzyme popover state ---------------
const activeEnzyme = ref<string | null>(null)
function toggleEnzyme(id: string) {
  activeEnzyme.value = activeEnzyme.value === id ? null : id
}
function closePopover() {
  activeEnzyme.value = null
}

// --------------- Step reveal logic ---------------
// revealGroup 1 = steps 1-3 (investment), 2 = steps 4-5 (split), 3 = steps 6-10 (payoff)
function isStepVisible(s: PathwayStep): boolean {
  return props.step >= s.revealGroup
}

// --------------- ATP counter with animation ---------------
const cumulativeAtp = computed(() => {
  let total = 0
  const perStep: number[] = []
  for (const s of glycolysisSteps) {
    if (!isStepVisible(s)) {
      perStep.push(total)
      continue
    }
    // Steps 6-10 produce ×2 (two 3-carbon molecules)
    const multiplier = s.stepNumber >= 6 ? 2 : 1
    total += s.atpChange * multiplier
    perStep.push(total)
  }
  return { total, perStep }
})

// Net ATP: glucose = +2, glycogen = +3 (skip hexokinase ATP cost)
const netAtp = computed(() => {
  if (props.step < 3) {
    // Only count visible steps
    let total = 0
    for (const s of glycolysisSteps) {
      if (!isStepVisible(s)) continue
      const multiplier = s.stepNumber >= 6 ? 2 : 1
      total += s.atpChange * multiplier
    }
    if (entry.value === 'glycogen' && props.step >= 1) total += 1 // skip HK cost
    return total
  }
  return entry.value === 'glycogen' ? 3 : 2
})

// --------------- NAD+/NADH gauge ---------------
const NAD_POOL = 6
const nadhProduced = computed(() => {
  if (props.step < 3) return 0
  return 2 // step 6 ×2 molecules
})
const nadAvailable = computed(() => NAD_POOL - nadhProduced.value)

// --------------- Animated ATP display ---------------
const displayAtp = ref(0)
const atpFrame = ref<number | null>(null)

function animateAtp(goal: number) {
  if (atpFrame.value !== null) cancelAnimationFrame(atpFrame.value)
  const start = displayAtp.value
  const t0 = performance.now()
  const dur = 500
  function tick(now: number) {
    const t = Math.min((now - t0) / dur, 1)
    const ease = 1 - Math.pow(1 - t, 3)
    displayAtp.value = start + (goal - start) * ease
    if (t < 1) atpFrame.value = requestAnimationFrame(tick)
    else { displayAtp.value = goal; atpFrame.value = null }
  }
  if (typeof requestAnimationFrame !== 'undefined') atpFrame.value = requestAnimationFrame(tick)
  else displayAtp.value = goal
}

// Watch step changes via computed
const _atpGoal = computed(() => netAtp.value)
let _lastGoal = 0
const _checkAtp = computed(() => {
  const g = _atpGoal.value
  if (g !== _lastGoal) { _lastGoal = g; animateAtp(g) }
  return g
})
// Force evaluation
void _checkAtp.value

onUnmounted(() => {
  if (atpFrame.value !== null) cancelAnimationFrame(atpFrame.value)
})

// --------------- SVG layout ---------------
const SVG_W = 440
const SVG_H = 620
const COL_X = SVG_W / 2
const START_Y = 28
const STEP_H = 52
const BOX_W = 130
const BOX_H = 26
const ENZYME_R = 11

// Metabolite positions
const metabolites = computed(() => {
  const items: { id: string; name: string; x: number; y: number; carbons: number; visible: boolean }[] = []

  // Entry: glucose or glycogen
  items.push({
    id: 'entry',
    name: entry.value === 'glucose' ? 'Glucose' : 'Glycogen',
    x: COL_X, y: START_Y,
    carbons: 6,
    visible: true,
  })

  // After each step
  for (let i = 0; i < glycolysisSteps.length; i++) {
    const s = glycolysisSteps[i]
    const y = START_Y + (i + 1) * STEP_H
    let name = s.product
    let carbons = 6
    if (s.stepNumber <= 3) carbons = 6
    else if (s.stepNumber === 4) { name = 'DHAP + G3P'; carbons = 3 }
    else if (s.stepNumber === 5) { name = '2 × G3P'; carbons = 3 }
    else { carbons = 3; name = `2 × ${s.product}` }
    if (s.stepNumber === 10) name = '2 × Pyruvate'

    items.push({
      id: `step${s.stepNumber}`,
      name,
      x: COL_X,
      y,
      carbons,
      visible: isStepVisible(s),
    })
  }
  return items
})

// Phase colors
function phaseColor(s: PathwayStep): string {
  if (s.isInvestmentPhase) return 'var(--insep-red, #C5243D)'
  if (s.stepNumber >= 6) return '#43A047'
  return 'var(--insep-gold-dark, #B38D52)'
}

function phaseBg(s: PathwayStep): string {
  if (s.isInvestmentPhase) return 'rgba(197, 36, 61, 0.06)'
  if (s.stepNumber >= 6) return 'rgba(67, 160, 71, 0.06)'
  return 'rgba(197, 159, 105, 0.06)'
}

function enzymeHighlight(s: PathwayStep): string {
  if (s.enzyme.isRateLimiting) return 'var(--insep-red, #C5243D)'
  if (s.enzyme.id === 'hk' || s.enzyme.id === 'pk') return 'var(--insep-navy, #2C2F65)'
  return 'rgba(44, 47, 101, 0.5)'
}

// Active enzyme data for popover
const activeEnzymeData = computed(() => {
  if (!activeEnzyme.value) return null
  for (const s of glycolysisSteps) {
    if (s.enzyme.id === activeEnzyme.value) return { enzyme: s.enzyme, step: s }
  }
  return null
})
</script>

<template>
  <div class="gp-container" @click="closePopover">
    <!-- Header row: title + entry toggle + ATP counter -->
    <div class="gp-header">
      <div class="gp-title">Glycolysis — 10-step pathway</div>
      <div class="gp-toggle">
        <button
          class="gp-toggle-btn"
          :class="{ 'gp-toggle-active': entry === 'glucose' }"
          @click.stop="entry = 'glucose'"
        >Glucose</button>
        <button
          class="gp-toggle-btn"
          :class="{ 'gp-toggle-active': entry === 'glycogen' }"
          @click.stop="entry = 'glycogen'"
        >Glycogen</button>
      </div>
    </div>

    <!-- Main content -->
    <div class="gp-main">
      <!-- SVG pathway -->
      <div class="gp-svg-wrap">
        <svg :viewBox="`0 0 ${SVG_W} ${SVG_H}`" class="gp-svg">
          <!-- Phase labels (left side) -->
          <text x="18" :y="START_Y + STEP_H * 1.5" class="gp-phase-label" fill="var(--insep-red, #C5243D)">INVESTMENT</text>
          <text x="18" :y="START_Y + STEP_H * 1.5 + 10" class="gp-phase-sub" fill="var(--insep-red, #C5243D)">−2 ATP</text>

          <text x="18" :y="START_Y + STEP_H * 4.5" class="gp-phase-label" fill="var(--insep-gold-dark, #B38D52)"
            :opacity="step >= 2 ? 1 : 0.15">SPLIT</text>
          <text x="18" :y="START_Y + STEP_H * 4.5 + 10" class="gp-phase-sub" fill="var(--insep-gold-dark, #B38D52)"
            :opacity="step >= 2 ? 1 : 0.15">6C → 2×3C</text>

          <text x="18" :y="START_Y + STEP_H * 8" class="gp-phase-label" fill="#43A047"
            :opacity="step >= 3 ? 1 : 0.15">PAYOFF</text>
          <text x="18" :y="START_Y + STEP_H * 8 + 10" class="gp-phase-sub" fill="#43A047"
            :opacity="step >= 3 ? 1 : 0.15">+4 ATP, +2 NADH</text>

          <!-- Entry point annotation -->
          <g v-if="entry === 'glucose'" class="gp-entry-note" :opacity="step >= 1 ? 0.6 : 0.2">
            <text :x="COL_X + BOX_W/2 + 8" :y="START_Y + 2" class="gp-note-text">GLUT4</text>
          </g>
          <g v-else class="gp-entry-note" :opacity="step >= 1 ? 0.6 : 0.2">
            <text :x="COL_X + BOX_W/2 + 8" :y="START_Y + 2" class="gp-note-text">Glycogen phosphorylase</text>
            <text :x="COL_X + BOX_W/2 + 8" :y="START_Y + 12" class="gp-note-text gp-note-small">Enters at G6P (skips step 1)</text>
          </g>

          <!-- Metabolite boxes + arrows + enzymes -->
          <template v-for="(s, i) in glycolysisSteps" :key="s.stepNumber">
            <!-- Arrow from previous metabolite to this one -->
            <line
              :x1="COL_X" :y1="START_Y + i * STEP_H + BOX_H / 2 + 2"
              :x2="COL_X" :y2="START_Y + (i + 1) * STEP_H - BOX_H / 2 - 2"
              stroke="var(--insep-navy, #2C2F65)"
              :stroke-width="isStepVisible(s) ? 1.2 : 0.4"
              :opacity="isStepVisible(s) ? 0.5 : 0.1"
              marker-end="url(#arrowhead)"
              class="gp-arrow"
            />

            <!-- Skip indicator for glycogen entry -->
            <g v-if="entry === 'glycogen' && s.stepNumber === 1 && step >= 1">
              <line
                :x1="COL_X - BOX_W/2 - 12" :y1="START_Y + STEP_H/2"
                :x2="COL_X - BOX_W/2 - 12" :y2="START_Y + STEP_H + BOX_H/2"
                stroke="var(--insep-gold-dark, #B38D52)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.5"
              />
              <text :x="COL_X - BOX_W/2 - 16" :y="START_Y + STEP_H * 0.8" class="gp-skip-text"
                text-anchor="end">skip</text>
            </g>

            <!-- Enzyme circle (clickable) -->
            <g
              class="gp-enzyme-group"
              :class="{
                'gp-enzyme-visible': isStepVisible(s),
                'gp-enzyme-rate-limiting': s.enzyme.isRateLimiting && isStepVisible(s),
                'gp-enzyme-clickable': isStepVisible(s),
              }"
              @click.stop="isStepVisible(s) && toggleEnzyme(s.enzyme.id)"
            >
              <circle
                :cx="COL_X - BOX_W/2 - 28"
                :cy="START_Y + i * STEP_H + STEP_H / 2"
                :r="ENZYME_R"
                :fill="isStepVisible(s) ? (s.enzyme.isRateLimiting ? 'var(--insep-red, #C5243D)' : 'var(--insep-navy, #2C2F65)') : '#e5e7eb'"
                :opacity="isStepVisible(s) ? 1 : 0.3"
                :stroke="activeEnzyme === s.enzyme.id ? 'var(--insep-gold, #C59F69)' : 'white'"
                :stroke-width="activeEnzyme === s.enzyme.id ? 2 : 1"
                class="gp-enzyme-circle"
              />
              <text
                :x="COL_X - BOX_W/2 - 28"
                :y="START_Y + i * STEP_H + STEP_H / 2 + 1"
                text-anchor="middle"
                dominant-baseline="central"
                :fill="isStepVisible(s) ? 'white' : '#bbb'"
                class="gp-enzyme-abbr"
              >{{ s.enzyme.abbreviation }}</text>
            </g>

            <!-- ATP/NADH annotations (right side) -->
            <g v-if="isStepVisible(s) && (s.atpChange !== 0 || s.nadhChange !== 0)">
              <text
                v-if="s.atpChange !== 0"
                :x="COL_X + BOX_W/2 + 12"
                :y="START_Y + i * STEP_H + STEP_H / 2 - (s.nadhChange !== 0 ? 4 : 0)"
                class="gp-atp-label"
                :fill="s.atpChange < 0 ? 'var(--insep-red, #C5243D)' : '#43A047'"
              >{{ s.atpChange > 0 ? '+' : '' }}{{ s.stepNumber >= 6 ? s.atpChange * 2 : s.atpChange }} ATP</text>
              <text
                v-if="s.nadhChange !== 0"
                :x="COL_X + BOX_W/2 + 12"
                :y="START_Y + i * STEP_H + STEP_H / 2 + (s.atpChange !== 0 ? 8 : 0)"
                class="gp-nadh-label"
              >+{{ s.stepNumber >= 6 ? s.nadhChange * 2 : s.nadhChange }} NADH</text>
            </g>

            <!-- Metabolite box (product of this step) -->
            <rect
              :x="COL_X - BOX_W/2"
              :y="START_Y + (i + 1) * STEP_H - BOX_H/2"
              :width="BOX_W" :height="BOX_H"
              rx="4"
              :fill="isStepVisible(s) ? phaseBg(s) : '#fafafa'"
              :stroke="isStepVisible(s) ? phaseColor(s) : '#e5e7eb'"
              :stroke-width="isStepVisible(s) ? 1.5 : 0.8"
              :opacity="isStepVisible(s) ? 1 : 0.35"
              class="gp-metabolite-box"
            />
            <text
              :x="COL_X"
              :y="START_Y + (i + 1) * STEP_H + 1"
              text-anchor="middle"
              dominant-baseline="central"
              :fill="isStepVisible(s) ? 'var(--insep-navy, #2C2F65)' : '#ccc'"
              class="gp-metabolite-name"
            >{{ isStepVisible(s) ? metabolites[i + 1]?.name : '???' }}</text>
          </template>

          <!-- Entry metabolite box (always visible) -->
          <rect
            :x="COL_X - BOX_W/2" :y="START_Y - BOX_H/2"
            :width="BOX_W" :height="BOX_H"
            rx="4"
            fill="rgba(44, 47, 101, 0.06)"
            stroke="var(--insep-navy, #2C2F65)"
            stroke-width="1.5"
          />
          <text
            :x="COL_X" :y="START_Y + 1"
            text-anchor="middle" dominant-baseline="central"
            fill="var(--insep-navy, #2C2F65)"
            class="gp-metabolite-name gp-metabolite-entry"
          >{{ entry === 'glucose' ? 'Glucose (C₆)' : 'Glycogen (C₆)' }}</text>

          <!-- Split marker at step 4-5 -->
          <g v-if="step >= 2" class="gp-split-marker">
            <text :x="COL_X + BOX_W/2 + 12" :y="START_Y + 4.5 * STEP_H" class="gp-split-text">
              ✂ C₆ → 2 × C₃
            </text>
          </g>

          <!-- Arrow marker definition -->
          <defs>
            <marker id="arrowhead" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
              <polygon points="0 0, 6 2.5, 0 5" fill="var(--insep-navy, #2C2F65)" opacity="0.4" />
            </marker>
          </defs>

          <!-- PFK glow animation -->
          <circle
            v-if="step >= 1"
            :cx="COL_X - BOX_W/2 - 28"
            :cy="START_Y + 2 * STEP_H + STEP_H / 2"
            :r="ENZYME_R + 4"
            fill="none"
            stroke="var(--insep-red, #C5243D)"
            stroke-width="1.5"
            class="gp-pfk-glow"
          />
        </svg>
      </div>

      <!-- Right panel: ATP counter + NAD gauge + enzyme info -->
      <div class="gp-panel">
        <!-- ATP counter -->
        <div class="gp-counter">
          <div class="gp-counter-label">NET ATP</div>
          <div class="gp-counter-value" :class="{ 'gp-counter-negative': displayAtp < 0, 'gp-counter-positive': displayAtp > 0 }">
            {{ displayAtp >= 0 ? '+' : '' }}{{ Math.round(displayAtp) }}
          </div>
          <div class="gp-counter-sub">
            {{ entry === 'glucose' ? 'from glucose' : 'from glycogen (+1)' }}
          </div>
        </div>

        <!-- NAD+/NADH gauge -->
        <div class="gp-nad-gauge">
          <div class="gp-nad-title">NAD⁺ / NADH pool</div>
          <div class="gp-nad-bar-wrap">
            <div class="gp-nad-bar-bg">
              <div class="gp-nad-bar-fill"
                :style="{ width: (nadAvailable / NAD_POOL * 100) + '%' }"
              />
            </div>
            <div class="gp-nad-labels">
              <span class="gp-nad-avail">NAD⁺: {{ nadAvailable }}</span>
              <span class="gp-nad-used">NADH: {{ nadhProduced }}</span>
            </div>
          </div>
          <div v-if="step >= 3" class="gp-nad-warning">
            NAD⁺ depleting → LDH must regenerate it!
          </div>
        </div>

        <!-- Enzyme popover -->
        <div v-if="activeEnzymeData" class="gp-popover" @click.stop>
          <div class="gp-popover-header">
            <span class="gp-popover-name">{{ activeEnzymeData.enzyme.name }}</span>
            <span class="gp-popover-step">Step {{ activeEnzymeData.step.stepNumber }}</span>
          </div>
          <div v-if="activeEnzymeData.enzyme.isRateLimiting" class="gp-popover-badge">
            Rate-limiting enzyme
          </div>
          <div class="gp-popover-desc">{{ activeEnzymeData.step.description }}</div>

          <div v-if="activeEnzymeData.enzyme.activators.length" class="gp-popover-section">
            <div class="gp-popover-section-title gp-popover-act">Activators</div>
            <div v-for="a in activeEnzymeData.enzyme.activators" :key="a.molecule" class="gp-popover-item">
              <span class="gp-popover-mol gp-popover-mol-act">{{ a.molecule }}</span>
              <span class="gp-popover-ctx">{{ a.exerciseContext }}</span>
            </div>
          </div>

          <div v-if="activeEnzymeData.enzyme.inhibitors.length" class="gp-popover-section">
            <div class="gp-popover-section-title gp-popover-inh">Inhibitors</div>
            <div v-for="a in activeEnzymeData.enzyme.inhibitors" :key="a.molecule" class="gp-popover-item">
              <span class="gp-popover-mol gp-popover-mol-inh">{{ a.molecule }}</span>
              <span class="gp-popover-ctx">{{ a.exerciseContext }}</span>
            </div>
          </div>

          <div v-if="activeEnzymeData.enzyme.thresholdRelevance" class="gp-popover-threshold">
            {{ activeEnzymeData.enzyme.thresholdRelevance }}
          </div>
        </div>

        <!-- Legend -->
        <div class="gp-legend">
          <div class="gp-legend-item">
            <span class="gp-legend-swatch" style="background: var(--insep-red, #C5243D);"></span>
            <span>Investment (ATP consumed)</span>
          </div>
          <div class="gp-legend-item">
            <span class="gp-legend-swatch" style="background: var(--insep-gold-dark, #B38D52);"></span>
            <span>Splitting phase</span>
          </div>
          <div class="gp-legend-item">
            <span class="gp-legend-swatch" style="background: #43A047;"></span>
            <span>Payoff (ATP + NADH produced)</span>
          </div>
          <div class="gp-legend-item gp-legend-click">
            Click enzyme circles for regulation details
          </div>
        </div>
      </div>
    </div>

    <!-- Reference -->
    <div class="gp-ref">Based on Gleeson, Fig. 4.4 — Glycolytic pathway</div>
  </div>
</template>

<style scoped>
.gp-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 0.3rem;
  font-family: inherit;
  padding: 0.15rem 0;
}

/* ---- Header ---- */
.gp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.25rem 0.5rem;
  background: rgba(44, 47, 101, 0.04);
  border-radius: 0.4rem;
}

.gp-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--insep-navy, #2C2F65);
}

.gp-toggle {
  display: flex;
  gap: 0.2rem;
}

.gp-toggle-btn {
  padding: 0.15rem 0.45rem;
  font-size: 0.52rem;
  font-weight: 600;
  border: 1.5px solid var(--insep-navy, #2C2F65);
  border-radius: 1rem;
  background: transparent;
  color: var(--insep-navy, #2C2F65);
  cursor: pointer;
  transition: all 0.2s ease;
}

.gp-toggle-active {
  background: var(--insep-navy, #2C2F65);
  color: white;
}

/* ---- Main layout ---- */
.gp-main {
  flex: 1;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 0.5rem;
  min-height: 0;
  overflow: hidden;
}

/* ---- SVG ---- */
.gp-svg-wrap {
  overflow-y: auto;
  overflow-x: hidden;
}

.gp-svg {
  width: 100%;
  height: auto;
  min-height: 100%;
}

/* SVG text classes */
.gp-phase-label {
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.gp-phase-sub {
  font-size: 5.5px;
  font-weight: 600;
}

.gp-note-text {
  font-size: 5px;
  fill: var(--insep-navy, #2C2F65);
}

.gp-note-small {
  font-size: 4px;
  opacity: 0.6;
}

.gp-skip-text {
  font-size: 5px;
  fill: var(--insep-gold-dark, #B38D52);
  font-style: italic;
}

.gp-metabolite-name {
  font-size: 7px;
  font-weight: 600;
}

.gp-metabolite-entry {
  font-size: 7.5px;
  font-weight: 700;
}

.gp-enzyme-abbr {
  font-size: 5px;
  font-weight: 700;
}

.gp-atp-label {
  font-size: 6px;
  font-weight: 700;
}

.gp-nadh-label {
  font-size: 5.5px;
  font-weight: 600;
  fill: #1565C0;
}

.gp-split-text {
  font-size: 6px;
  fill: var(--insep-gold-dark, #B38D52);
  font-weight: 600;
}

/* ---- Enzyme interaction ---- */
.gp-enzyme-clickable {
  cursor: pointer;
}

.gp-enzyme-circle {
  transition: all 0.2s ease;
}

.gp-enzyme-clickable:hover .gp-enzyme-circle {
  filter: brightness(1.2);
}

/* PFK animated glow */
.gp-pfk-glow {
  opacity: 0;
  animation: pfk-pulse 2s ease-in-out infinite;
}

@keyframes pfk-pulse {
  0%, 100% { opacity: 0; r: 13; }
  50% { opacity: 0.4; r: 17; }
}

/* ---- Arrows ---- */
.gp-arrow {
  transition: opacity 0.4s ease, stroke-width 0.4s ease;
}

.gp-metabolite-box {
  transition: all 0.4s ease;
}

/* ---- Right panel ---- */
.gp-panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: flex-start;
  padding-top: 0.5rem;
}

/* ---- ATP counter ---- */
.gp-counter {
  text-align: center;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background: rgba(44, 47, 101, 0.04);
  border: 1.5px solid rgba(44, 47, 101, 0.12);
}

.gp-counter-label {
  font-size: 0.55rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--insep-navy, #2C2F65);
  opacity: 0.6;
}

.gp-counter-value {
  font-size: 1.8rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--insep-navy, #2C2F65);
  line-height: 1.1;
  transition: color 0.3s ease;
}

.gp-counter-negative {
  color: var(--insep-red, #C5243D) !important;
}

.gp-counter-positive {
  color: #43A047 !important;
}

.gp-counter-sub {
  font-size: 0.48rem;
  opacity: 0.5;
  margin-top: 0.1rem;
}

/* ---- NAD gauge ---- */
.gp-nad-gauge {
  padding: 0.4rem;
  border-radius: 0.4rem;
  background: rgba(21, 101, 192, 0.04);
  border: 1px solid rgba(21, 101, 192, 0.12);
}

.gp-nad-title {
  font-size: 0.55rem;
  font-weight: 600;
  color: #1565C0;
  margin-bottom: 0.25rem;
}

.gp-nad-bar-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.gp-nad-bar-bg {
  height: 8px;
  background: rgba(21, 101, 192, 0.12);
  border-radius: 4px;
  overflow: hidden;
}

.gp-nad-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #1565C0, #42A5F5);
  border-radius: 4px;
  transition: width 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.gp-nad-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.48rem;
  font-weight: 600;
}

.gp-nad-avail { color: #1565C0; }
.gp-nad-used { color: #E65100; }

.gp-nad-warning {
  margin-top: 0.2rem;
  font-size: 0.48rem;
  font-weight: 600;
  color: #E65100;
  animation: nad-blink 1.5s ease-in-out infinite;
}

@keyframes nad-blink {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* ---- Enzyme popover ---- */
.gp-popover {
  background: white;
  border: 1.5px solid var(--insep-navy, #2C2F65);
  border-radius: 0.5rem;
  padding: 0.5rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  animation: gp-pop-in 0.2s ease-out;
}

@keyframes gp-pop-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

.gp-popover-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.2rem;
}

.gp-popover-name {
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--insep-navy, #2C2F65);
}

.gp-popover-step {
  font-size: 0.48rem;
  opacity: 0.5;
}

.gp-popover-badge {
  display: inline-block;
  font-size: 0.45rem;
  font-weight: 700;
  color: white;
  background: var(--insep-red, #C5243D);
  padding: 0.08rem 0.3rem;
  border-radius: 0.8rem;
  margin-bottom: 0.2rem;
}

.gp-popover-desc {
  font-size: 0.5rem;
  color: #555;
  margin-bottom: 0.3rem;
  line-height: 1.4;
}

.gp-popover-section {
  margin-bottom: 0.25rem;
}

.gp-popover-section-title {
  font-size: 0.48rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.1rem;
}

.gp-popover-act { color: #43A047; }
.gp-popover-inh { color: var(--insep-red, #C5243D); }

.gp-popover-item {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.15rem;
  padding-left: 0.3rem;
  border-left: 2px solid #e5e7eb;
}

.gp-popover-mol {
  font-size: 0.5rem;
  font-weight: 600;
}

.gp-popover-mol-act { color: #43A047; }
.gp-popover-mol-inh { color: var(--insep-red, #C5243D); }

.gp-popover-ctx {
  font-size: 0.45rem;
  color: #777;
  line-height: 1.3;
}

.gp-popover-threshold {
  margin-top: 0.25rem;
  padding: 0.3rem;
  background: rgba(44, 47, 101, 0.04);
  border-left: 3px solid var(--insep-gold, #C59F69);
  border-radius: 0.2rem;
  font-size: 0.48rem;
  color: var(--insep-navy, #2C2F65);
  line-height: 1.4;
  font-weight: 500;
}

/* ---- Legend ---- */
.gp-legend {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  margin-top: auto;
}

.gp-legend-item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.48rem;
  color: #6b7280;
}

.gp-legend-swatch {
  width: 10px;
  height: 6px;
  border-radius: 2px;
  display: inline-block;
  flex-shrink: 0;
}

.gp-legend-click {
  font-style: italic;
  opacity: 0.6;
  margin-top: 0.1rem;
}

/* ---- Reference ---- */
.gp-ref {
  text-align: center;
  font-size: 0.45rem;
  opacity: 0.4;
  font-style: italic;
}
</style>
