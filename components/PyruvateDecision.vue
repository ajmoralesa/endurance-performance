<script setup lang="ts">
import { ref, computed, watch, onUnmounted, type Ref } from 'vue'
import { ldhInfo, pdhInfo, zoneDescriptions, type ThresholdZone } from './metabolismData'

const props = withDefaults(
  defineProps<{
    step?: number
    lt1?: number
    lt2?: number
  }>(),
  { step: 0, lt1: 55, lt2: 80 },
)

// --------------- Intensity state ---------------
const intensity = ref(40)

function onIntensity(e: Event) {
  intensity.value = parseFloat((e.target as HTMLInputElement).value)
}

// --------------- Zone computation ---------------
const currentZone = computed<ThresholdZone>(() => {
  if (intensity.value < props.lt1) return 'below_lt1'
  if (intensity.value < props.lt2) return 'between'
  return 'above_lt2'
})

const zoneInfo = computed(() => zoneDescriptions[currentZone.value])

// --------------- Flow balance ---------------
// Aerobic fraction: 1.0 at rest → ~0.2 at max
const aerobicFraction = computed(() => {
  const i = intensity.value
  if (i <= props.lt1) return 0.85 + (1 - i / props.lt1) * 0.1 // 0.85-0.95
  if (i <= props.lt2) {
    const t = (i - props.lt1) / (props.lt2 - props.lt1)
    return 0.85 - t * 0.45 // 0.85 → 0.40
  }
  const t = Math.min((i - props.lt2) / (100 - props.lt2), 1)
  return 0.40 - t * 0.25 // 0.40 → 0.15
})

const lactateFraction = computed(() => 1 - aerobicFraction.value)

// --------------- Animated display values ---------------
const displayAerobic = ref(aerobicFraction.value)
const displayLactate = ref(lactateFraction.value)
const displayIntensity = ref(intensity.value)

const activeFrames = new Map<string, number>()

function animateTo(key: string, target: Ref<number>, goal: number, duration = 400) {
  if (activeFrames.has(key)) {
    cancelAnimationFrame(activeFrames.get(key)!)
    activeFrames.delete(key)
  }
  const startVal = target.value
  const startTime = performance.now()
  function tick(now: number) {
    const elapsed = now - startTime
    const t = Math.min(elapsed / duration, 1)
    const ease = 1 - Math.pow(1 - t, 3)
    target.value = startVal + (goal - startVal) * ease
    if (t < 1) activeFrames.set(key, requestAnimationFrame(tick))
    else { target.value = goal; activeFrames.delete(key) }
  }
  if (typeof requestAnimationFrame !== 'undefined') activeFrames.set(key, requestAnimationFrame(tick))
  else target.value = goal
}

watch(
  () => [aerobicFraction.value, lactateFraction.value, intensity.value],
  () => {
    animateTo('aero', displayAerobic, aerobicFraction.value)
    animateTo('lac', displayLactate, lactateFraction.value)
    animateTo('int', displayIntensity, intensity.value)
  },
  { immediate: true },
)

onUnmounted(() => {
  for (const id of activeFrames.values()) cancelAnimationFrame(id)
  activeFrames.clear()
})

// --------------- NAD+ balance visualization ---------------
const nadBalance = computed(() => {
  // 0 = all NAD+, 1 = all NADH (crisis)
  return Math.min(lactateFraction.value * 1.3, 1)
})

// --------------- Enzyme popover ---------------
const activeEnzyme = ref<'ldh' | 'pdh' | null>(null)
function toggleEnzyme(id: 'ldh' | 'pdh') {
  activeEnzyme.value = activeEnzyme.value === id ? null : id
}
const activeEnzymeData = computed(() => {
  if (activeEnzyme.value === 'ldh') return ldhInfo
  if (activeEnzyme.value === 'pdh') return pdhInfo
  return null
})

// --------------- Why lactate toggle ---------------
const showWhyLactate = ref(false)

// --------------- SVG layout constants ---------------
const SVG_W = 500
const SVG_H = 340
const PYR_X = SVG_W / 2
const PYR_Y = 50
const BRANCH_Y = 140
const END_Y = 280

// Arrow path computations
const lactateArrowWidth = computed(() => 2 + displayLactate.value * 8)
const aerobicArrowWidth = computed(() => 2 + displayAerobic.value * 8)

// Zone background color for slider
const zoneColor = computed(() => {
  if (currentZone.value === 'below_lt1') return '#43A047'
  if (currentZone.value === 'between') return 'var(--insep-gold-dark, #B38D52)'
  return 'var(--insep-red, #C5243D)'
})

// Particle animation for flow visualization
const particleOffset = ref(0)
let particleFrame: number | null = null

function animateParticles() {
  particleOffset.value = (particleOffset.value + 1) % 40
  particleFrame = requestAnimationFrame(animateParticles)
}

if (typeof requestAnimationFrame !== 'undefined') {
  particleFrame = requestAnimationFrame(animateParticles)
}

onUnmounted(() => {
  if (particleFrame !== null) cancelAnimationFrame(particleFrame)
})
</script>

<template>
  <div class="pd-container" @click="activeEnzyme = null; showWhyLactate = false">
    <!-- Header -->
    <div class="pd-header">
      <div class="pd-title">Pyruvate decision — the threshold anchor</div>
      <div class="pd-subtitle">Based on Gleeson Fig. 4.5</div>
    </div>

    <div class="pd-main">
      <!-- Left: SVG fork diagram -->
      <div class="pd-svg-wrap">
        <svg :viewBox="`0 0 ${SVG_W} ${SVG_H}`" class="pd-svg">
          <!-- Background zone coloring -->
          <rect x="0" y="0" :width="SVG_W" :height="SVG_H" rx="6"
            :fill="currentZone === 'below_lt1' ? 'rgba(67,160,71,0.03)' :
                   currentZone === 'between' ? 'rgba(197,159,105,0.04)' :
                   'rgba(197,36,61,0.04)'"
            class="pd-zone-bg" />

          <!-- Pyruvate central node -->
          <rect :x="PYR_X - 55" :y="PYR_Y - 16" width="110" height="32" rx="5"
            fill="var(--insep-navy, #2C2F65)" />
          <text :x="PYR_X" :y="PYR_Y" text-anchor="middle" dominant-baseline="central"
            fill="white" class="pd-node-text">PYRUVATE</text>
          <text :x="PYR_X" :y="PYR_Y + 12" text-anchor="middle"
            fill="white" opacity="0.5" class="pd-node-sub">C₃ (from glycolysis ×2)</text>

          <!-- Branch arrows -->
          <!-- Left: Lactate path -->
          <path :d="`M${PYR_X - 20} ${PYR_Y + 16} Q${PYR_X - 80} ${BRANCH_Y} ${PYR_X - 130} ${END_Y - 20}`"
            fill="none"
            :stroke="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'"
            :stroke-width="lactateArrowWidth"
            stroke-linecap="round"
            :opacity="0.3 + displayLactate.value * 0.7"
            class="pd-flow-arrow" />

          <!-- Animated particles on lactate path -->
          <circle v-for="p in 5" :key="'lp'+p"
            :r="1 + displayLactate.value * 1.5"
            :fill="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'"
            :opacity="displayLactate.value * 0.7">
            <animateMotion
              :dur="(2 - displayLactate.value * 0.8) + 's'"
              repeatCount="indefinite"
              :begin="(p * 0.4) + 's'"
              :path="`M${PYR_X - 20} ${PYR_Y + 16} Q${PYR_X - 80} ${BRANCH_Y} ${PYR_X - 130} ${END_Y - 20}`"
            />
          </circle>

          <!-- Right: Aerobic path -->
          <path :d="`M${PYR_X + 20} ${PYR_Y + 16} Q${PYR_X + 80} ${BRANCH_Y} ${PYR_X + 130} ${END_Y - 20}`"
            fill="none"
            stroke="#43A047"
            :stroke-width="aerobicArrowWidth"
            stroke-linecap="round"
            :opacity="0.3 + displayAerobic.value * 0.7"
            class="pd-flow-arrow" />

          <!-- Animated particles on aerobic path -->
          <circle v-for="p in 5" :key="'ap'+p"
            :r="1 + displayAerobic.value * 1.5"
            fill="#43A047"
            :opacity="displayAerobic.value * 0.7">
            <animateMotion
              :dur="(2 - displayAerobic.value * 0.8) + 's'"
              repeatCount="indefinite"
              :begin="(p * 0.4) + 's'"
              :path="`M${PYR_X + 20} ${PYR_Y + 16} Q${PYR_X + 80} ${BRANCH_Y} ${PYR_X + 130} ${END_Y - 20}`"
            />
          </circle>

          <!-- Mitochondrial membrane boundary (right side) -->
          <rect :x="PYR_X + 60" :y="BRANCH_Y - 10" width="180" :height="END_Y - BRANCH_Y + 30" rx="8"
            fill="none" stroke="#43A047" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.3" />
          <text :x="PYR_X + 150" :y="BRANCH_Y - 2" text-anchor="middle"
            class="pd-membrane-label" fill="#43A047">MITOCHONDRIA</text>

          <!-- Cytoplasm label (left side) -->
          <text :x="PYR_X - 150" :y="BRANCH_Y - 2" text-anchor="middle"
            class="pd-membrane-label" fill="var(--insep-gold-dark, #B38D52)">CYTOPLASM</text>

          <!-- LDH enzyme node (clickable) -->
          <g class="pd-enzyme-node" @click.stop="toggleEnzyme('ldh')">
            <circle :cx="PYR_X - 65" :cy="BRANCH_Y + 10" r="16"
              :fill="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'"
              :stroke="activeEnzyme === 'ldh' ? 'var(--insep-gold, #C59F69)' : 'white'"
              :stroke-width="activeEnzyme === 'ldh' ? 2.5 : 1.5"
              class="pd-enzyme-circle" />
            <text :x="PYR_X - 65" :y="BRANCH_Y + 11" text-anchor="middle"
              dominant-baseline="central" fill="white" class="pd-enzyme-text">LDH</text>
          </g>

          <!-- PDH enzyme node (clickable) -->
          <g class="pd-enzyme-node" @click.stop="toggleEnzyme('pdh')">
            <circle :cx="PYR_X + 75" :cy="BRANCH_Y + 10" r="16"
              fill="#43A047"
              :stroke="activeEnzyme === 'pdh' ? 'var(--insep-gold, #C59F69)' : 'white'"
              :stroke-width="activeEnzyme === 'pdh' ? 2.5 : 1.5"
              class="pd-enzyme-circle" />
            <text :x="PYR_X + 75" :y="BRANCH_Y + 11" text-anchor="middle"
              dominant-baseline="central" fill="white" class="pd-enzyme-text">PDH</text>
          </g>

          <!-- Lactate end node -->
          <rect :x="PYR_X - 185" :y="END_Y - 14" width="110" height="28" rx="5"
            :fill="currentZone === 'above_lt2' ? 'rgba(197,36,61,0.1)' : 'rgba(197,159,105,0.08)'"
            :stroke="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'"
            stroke-width="1.5" />
          <text :x="PYR_X - 130" :y="END_Y" text-anchor="middle" dominant-baseline="central"
            :fill="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'"
            class="pd-end-text">LACTATE</text>

          <!-- Lactate annotations -->
          <text :x="PYR_X - 130" :y="END_Y + 18" text-anchor="middle"
            class="pd-annotation" fill="#888">Regenerates NAD⁺</text>
          <text :x="PYR_X - 130" :y="END_Y + 27" text-anchor="middle"
            class="pd-annotation" fill="#888">No O₂ required</text>

          <!-- MCT annotation -->
          <g v-if="step >= 2" opacity="0.5">
            <text :x="PYR_X - 185" :y="END_Y + 40" class="pd-mct-text" fill="#888">
              MCT4 → blood → MCT1 (oxidative fibers, heart, liver)
            </text>
          </g>

          <!-- Acetyl-CoA end node -->
          <rect :x="PYR_X + 75" :y="END_Y - 14" width="110" height="28" rx="5"
            fill="rgba(67,160,71,0.08)"
            stroke="#43A047" stroke-width="1.5" />
          <text :x="PYR_X + 130" :y="END_Y" text-anchor="middle" dominant-baseline="central"
            fill="#43A047" class="pd-end-text">ACETYL-CoA</text>

          <!-- Aerobic annotations -->
          <text :x="PYR_X + 130" :y="END_Y + 18" text-anchor="middle"
            class="pd-annotation" fill="#888">→ TCA cycle → 36 ATP</text>
          <text :x="PYR_X + 130" :y="END_Y + 27" text-anchor="middle"
            class="pd-annotation" fill="#888">Requires O₂</text>

          <!-- NAD+ regeneration annotations on arrows -->
          <text :x="PYR_X - 115" :y="BRANCH_Y + 50" text-anchor="middle"
            class="pd-arrow-label" :fill="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'"
            :opacity="0.5 + displayLactate.value * 0.5">
            NADH → NAD⁺
          </text>
          <text :x="PYR_X + 140" :y="BRANCH_Y + 50" text-anchor="middle"
            class="pd-arrow-label" fill="#43A047"
            :opacity="0.5 + displayAerobic.value * 0.5">
            CO₂ + NADH
          </text>

          <!-- Flow percentage labels -->
          <text :x="PYR_X - 130" :y="BRANCH_Y - 20" text-anchor="middle"
            class="pd-flow-pct"
            :fill="currentZone === 'above_lt2' ? 'var(--insep-red, #C5243D)' : 'var(--insep-gold-dark, #B38D52)'">
            {{ Math.round(displayLactate * 100) }}%
          </text>
          <text :x="PYR_X + 130" :y="BRANCH_Y - 20" text-anchor="middle"
            class="pd-flow-pct" fill="#43A047">
            {{ Math.round(displayAerobic * 100) }}%
          </text>
        </svg>
      </div>

      <!-- Right panel: controls + info -->
      <div class="pd-panel">
        <!-- Intensity slider -->
        <div class="pd-intensity" v-if="step >= 1">
          <div class="pd-intensity-label">
            Exercise intensity
            <span class="pd-intensity-value" :style="{ color: zoneColor }">
              {{ Math.round(displayIntensity) }}% V̇O₂max
            </span>
          </div>
          <div class="pd-slider-wrap">
            <input type="range" class="pd-range"
              min="0" max="100" step="1"
              :value="intensity" @input="onIntensity"
              :style="{
                '--slider-color': zoneColor,
              }"
            />
            <!-- LT1/LT2 markers -->
            <div class="pd-threshold-marks">
              <div class="pd-lt-mark pd-lt1-mark" :style="{ left: lt1 + '%' }">
                <span class="pd-lt-label">LT1</span>
              </div>
              <div class="pd-lt-mark pd-lt2-mark" :style="{ left: lt2 + '%' }">
                <span class="pd-lt-label">LT2</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Zone info panel -->
        <div class="pd-zone-panel" v-if="step >= 1">
          <div class="pd-zone-title" :style="{ color: zoneInfo.color }">{{ zoneInfo.title }}</div>
          <div class="pd-zone-text">{{ zoneInfo.text }}</div>
          <div class="pd-zone-nad">{{ zoneInfo.nadText }}</div>
        </div>

        <!-- NAD+/NADH balance bar -->
        <div class="pd-nad-balance" v-if="step >= 1">
          <div class="pd-nad-label">NAD⁺ / NADH balance</div>
          <div class="pd-nad-bar">
            <div class="pd-nad-aerobic" :style="{ width: (displayAerobic * 100) + '%' }">
              <span v-if="displayAerobic > 0.3">NAD⁺ (ETC)</span>
            </div>
            <div class="pd-nad-anaerobic" :style="{ width: (displayLactate * 100) + '%' }">
              <span v-if="displayLactate > 0.3">NAD⁺ (LDH)</span>
            </div>
          </div>
        </div>

        <!-- Enzyme info popover -->
        <div v-if="activeEnzymeData" class="pd-popover" @click.stop>
          <div class="pd-popover-header">
            <span class="pd-popover-name">{{ activeEnzymeData.name }}</span>
            <span class="pd-popover-abbr">{{ activeEnzymeData.abbreviation }}</span>
          </div>
          <div v-if="activeEnzymeData.isRateLimiting" class="pd-popover-badge">Rate-limiting</div>

          <div v-if="activeEnzymeData.activators.length" class="pd-popover-section">
            <div class="pd-popover-stitle pd-act">Activators</div>
            <div v-for="a in activeEnzymeData.activators" :key="a.molecule" class="pd-popover-item">
              <span class="pd-popover-mol pd-act">{{ a.molecule }}</span>
              <span class="pd-popover-ctx">{{ a.exerciseContext }}</span>
            </div>
          </div>

          <div v-if="activeEnzymeData.inhibitors.length" class="pd-popover-section">
            <div class="pd-popover-stitle pd-inh">Inhibitors</div>
            <div v-for="a in activeEnzymeData.inhibitors" :key="a.molecule" class="pd-popover-item">
              <span class="pd-popover-mol pd-inh">{{ a.molecule }}</span>
              <span class="pd-popover-ctx">{{ a.exerciseContext }}</span>
            </div>
          </div>

          <div v-if="activeEnzymeData.thresholdRelevance" class="pd-popover-threshold">
            {{ activeEnzymeData.thresholdRelevance }}
          </div>
        </div>

        <!-- "Why lactate?" toggle -->
        <button v-if="step >= 2" class="pd-why-btn" @click.stop="showWhyLactate = !showWhyLactate">
          {{ showWhyLactate ? 'Hide' : 'Why lactate?' }}
        </button>

        <div v-if="showWhyLactate" class="pd-why-box" @click.stop>
          <div class="pd-why-text">
            Lactate formation is <strong>NOT</strong> because O₂ is absent. It's because the rate of pyruvate production
            by glycolysis exceeds the rate at which mitochondria can oxidize it via PDH.
            The LDH reaction is a <strong>NAD⁺ regeneration mechanism</strong> that allows glycolysis to continue.
          </div>
          <div class="pd-why-ref">Brooks (2018), <em>Cell Metab</em></div>
        </div>

        <!-- Legend -->
        <div class="pd-legend">
          <span>Click enzyme circles for regulation details</span>
        </div>
      </div>
    </div>

    <!-- Reference -->
    <div class="pd-ref">Gleeson Fig. 4.5 · Brooks (2018) · Spriet (2014)</div>
  </div>
</template>

<style scoped>
.pd-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 0.3rem;
  font-family: inherit;
  padding: 0.15rem 0;
}

/* ---- Header ---- */
.pd-header {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  padding: 0.25rem 0.5rem;
  background: rgba(44, 47, 101, 0.04);
  border-radius: 0.4rem;
}

.pd-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--insep-navy, #2C2F65);
}

.pd-subtitle {
  font-size: 0.5rem;
  opacity: 0.5;
}

/* ---- Main layout ---- */
.pd-main {
  flex: 1;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 0.5rem;
  min-height: 0;
}

/* ---- SVG ---- */
.pd-svg-wrap {
  display: flex;
  align-items: center;
}

.pd-svg {
  width: 100%;
  height: auto;
}

.pd-zone-bg {
  transition: fill 0.4s ease;
}

.pd-node-text {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.pd-node-sub {
  font-size: 5px;
}

.pd-membrane-label {
  font-size: 5.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.pd-enzyme-text {
  font-size: 6.5px;
  font-weight: 700;
}

.pd-enzyme-node {
  cursor: pointer;
}

.pd-enzyme-circle {
  transition: all 0.2s ease;
}

.pd-enzyme-node:hover .pd-enzyme-circle {
  filter: brightness(1.15);
}

.pd-end-text {
  font-size: 8px;
  font-weight: 700;
}

.pd-annotation {
  font-size: 4.5px;
}

.pd-mct-text {
  font-size: 4px;
  font-style: italic;
}

.pd-arrow-label {
  font-size: 5px;
  font-weight: 600;
  transition: opacity 0.3s ease;
}

.pd-flow-pct {
  font-size: 9px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.pd-flow-arrow {
  transition: stroke-width 0.4s ease, opacity 0.4s ease;
}

/* ---- Right panel ---- */
.pd-panel {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  justify-content: center;
}

/* ---- Intensity slider ---- */
.pd-intensity {
  padding: 0.35rem 0.4rem;
  background: rgba(44, 47, 101, 0.03);
  border-radius: 0.4rem;
}

.pd-intensity-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 0.55rem;
  font-weight: 600;
  color: var(--insep-navy, #2C2F65);
  margin-bottom: 0.2rem;
}

.pd-intensity-value {
  font-size: 0.75rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  transition: color 0.3s ease;
}

.pd-slider-wrap {
  position: relative;
  padding-bottom: 1rem;
}

.pd-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: linear-gradient(90deg,
    #43A047 0%, #43A047 var(--lt1-pct, 55%),
    var(--insep-gold, #C59F69) var(--lt1-pct, 55%), var(--insep-gold, #C59F69) var(--lt2-pct, 80%),
    var(--insep-red, #C5243D) var(--lt2-pct, 80%), var(--insep-red, #C5243D) 100%
  );
  outline: none;
  cursor: pointer;
  --lt1-pct: v-bind(lt1 + '%');
  --lt2-pct: v-bind(lt2 + '%');
}

.pd-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  border: 3px solid var(--slider-color, var(--insep-navy));
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.3s ease;
}

.pd-range::-webkit-slider-thumb:hover {
  transform: scale(1.15);
}

.pd-range::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  border: 3px solid var(--slider-color, var(--insep-navy));
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  cursor: pointer;
}

.pd-threshold-marks {
  position: absolute;
  top: 12px;
  left: 0;
  right: 0;
  height: 20px;
  pointer-events: none;
}

.pd-lt-mark {
  position: absolute;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pd-lt-mark::before {
  content: '';
  width: 2px;
  height: 8px;
  border-radius: 1px;
}

.pd-lt1-mark::before {
  background: var(--insep-navy, #2C2F65);
}

.pd-lt2-mark::before {
  background: var(--insep-red, #C5243D);
}

.pd-lt-label {
  font-size: 0.45rem;
  font-weight: 700;
  margin-top: 1px;
  color: var(--insep-navy, #2C2F65);
}

.pd-lt2-mark .pd-lt-label {
  color: var(--insep-red, #C5243D);
}

/* ---- Zone panel ---- */
.pd-zone-panel {
  padding: 0.4rem;
  border-radius: 0.4rem;
  border-left: 3px solid;
  border-left-color: var(--zone-color);
  background: rgba(44, 47, 101, 0.03);
  transition: border-color 0.3s ease;
}

.pd-zone-title {
  font-size: 0.6rem;
  font-weight: 700;
  margin-bottom: 0.15rem;
  transition: color 0.3s ease;
}

.pd-zone-text {
  font-size: 0.5rem;
  color: #555;
  line-height: 1.4;
  margin-bottom: 0.15rem;
}

.pd-zone-nad {
  font-size: 0.45rem;
  color: #1565C0;
  font-style: italic;
}

/* ---- NAD balance bar ---- */
.pd-nad-balance {
  padding: 0.3rem 0.4rem;
  border-radius: 0.4rem;
  background: rgba(21, 101, 192, 0.03);
}

.pd-nad-label {
  font-size: 0.5rem;
  font-weight: 600;
  color: #1565C0;
  margin-bottom: 0.15rem;
}

.pd-nad-bar {
  display: flex;
  height: 16px;
  border-radius: 8px;
  overflow: hidden;
  background: #e5e7eb;
}

.pd-nad-aerobic {
  background: linear-gradient(90deg, #43A047, #66BB6A);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  overflow: hidden;
}

.pd-nad-aerobic span {
  font-size: 0.4rem;
  font-weight: 600;
  color: white;
  white-space: nowrap;
}

.pd-nad-anaerobic {
  background: linear-gradient(90deg, var(--insep-gold, #C59F69), var(--insep-red, #C5243D));
  display: flex;
  align-items: center;
  justify-content: center;
  transition: width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  overflow: hidden;
}

.pd-nad-anaerobic span {
  font-size: 0.4rem;
  font-weight: 600;
  color: white;
  white-space: nowrap;
}

/* ---- Enzyme popover ---- */
.pd-popover {
  background: white;
  border: 1.5px solid var(--insep-navy, #2C2F65);
  border-radius: 0.5rem;
  padding: 0.45rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  animation: pd-pop-in 0.2s ease-out;
}

@keyframes pd-pop-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

.pd-popover-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.15rem;
}

.pd-popover-name {
  font-size: 0.6rem;
  font-weight: 700;
  color: var(--insep-navy, #2C2F65);
}

.pd-popover-abbr {
  font-size: 0.5rem;
  opacity: 0.5;
}

.pd-popover-badge {
  display: inline-block;
  font-size: 0.42rem;
  font-weight: 700;
  color: white;
  background: var(--insep-red, #C5243D);
  padding: 0.06rem 0.25rem;
  border-radius: 0.8rem;
  margin-bottom: 0.15rem;
}

.pd-popover-section {
  margin-bottom: 0.2rem;
}

.pd-popover-stitle {
  font-size: 0.45rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.08rem;
}

.pd-act { color: #43A047; }
.pd-inh { color: var(--insep-red, #C5243D); }

.pd-popover-item {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.1rem;
  padding-left: 0.25rem;
  border-left: 2px solid #e5e7eb;
}

.pd-popover-mol {
  font-size: 0.48rem;
  font-weight: 600;
}

.pd-popover-ctx {
  font-size: 0.42rem;
  color: #777;
  line-height: 1.3;
}

.pd-popover-threshold {
  margin-top: 0.2rem;
  padding: 0.25rem;
  background: rgba(44, 47, 101, 0.04);
  border-left: 3px solid var(--insep-gold, #C59F69);
  border-radius: 0.2rem;
  font-size: 0.45rem;
  color: var(--insep-navy, #2C2F65);
  line-height: 1.4;
  font-weight: 500;
}

/* ---- Why lactate button & box ---- */
.pd-why-btn {
  align-self: flex-start;
  padding: 0.2rem 0.5rem;
  font-size: 0.52rem;
  font-weight: 600;
  border: 1.5px solid var(--insep-gold, #C59F69);
  border-radius: 1rem;
  background: transparent;
  color: var(--insep-navy, #2C2F65);
  cursor: pointer;
  transition: all 0.2s ease;
}

.pd-why-btn:hover {
  background: var(--insep-gold-pale, #F9E9CA);
}

.pd-why-box {
  padding: 0.4rem;
  background: linear-gradient(135deg, rgba(197,159,105,0.06) 0%, rgba(44,47,101,0.04) 100%);
  border: 1.5px solid rgba(197, 159, 105, 0.2);
  border-radius: 0.4rem;
  animation: pd-pop-in 0.25s ease-out;
}

.pd-why-text {
  font-size: 0.5rem;
  color: var(--insep-navy, #2C2F65);
  line-height: 1.5;
}

.pd-why-ref {
  font-size: 0.42rem;
  opacity: 0.5;
  margin-top: 0.15rem;
  font-style: italic;
}

/* ---- Legend ---- */
.pd-legend {
  font-size: 0.45rem;
  color: #999;
  font-style: italic;
  margin-top: auto;
}

/* ---- Reference ---- */
.pd-ref {
  text-align: center;
  font-size: 0.45rem;
  opacity: 0.4;
  font-style: italic;
}
</style>
