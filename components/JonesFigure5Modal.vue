<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);

interface Panel {
  id: string;
  label: string;
  unit: string;
  mean: number;
  min: number;
  max: number;
  values: number[];
}

// Data approximated from Jones et al. (2021) Figure 5
const panels: Panel[] = [
  {
    id: "vo2peak",
    label: "VO₂peak",
    unit: "mL/kg/min",
    mean: 71.0,
    min: 58,
    max: 88,
    values: [60, 62, 64, 65, 65, 67, 68, 70, 71, 73, 75, 75, 77, 80, 84],
  },
  {
    id: "fracutil",
    label: "%VO₂peak au LTP",
    unit: "%",
    mean: 92,
    min: 83,
    max: 99,
    values: [85, 87, 88, 88, 89, 90, 90, 91, 92, 93, 94, 94, 95, 96, 98],
  },
  {
    id: "o2cost",
    label: "Coût en O₂",
    unit: "mL/kg/km",
    mean: 191,
    min: 155,
    max: 225,
    values: [165, 170, 175, 178, 180, 183, 185, 186, 188, 190, 192, 195, 198, 200, 210, 218],
  },
];

function yPos(value: number, min: number, max: number): number {
  const h = 200;
  const top = 20;
  return top + h - ((value - min) / (max - min)) * h;
}

function xJitter(index: number): number {
  const center = 60;
  const spread = 18;
  return center + ((index % 3) - 1) * spread * 0.5 + (index % 2 === 0 ? -3 : 3);
}
</script>

<template>
  <!-- Trigger button -->
  <button class="modal-trigger" @click="open = true">
    <span class="trigger-icon">📊</span>
    <span class="trigger-text">Jones et al. (2021) — Figure 5</span>
  </button>

  <!-- Modal overlay -->
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal-overlay" @click.self="open = false">
        <div class="modal-container">
          <button class="modal-close" @click="open = false">✕</button>

          <div class="modal-header">
            <div class="modal-title">Caractéristiques physiologiques des marathoniens d'élite</div>
            <div class="modal-subtitle">
              <a href="https://doi.org/10.1249/MSS.0000000000002351" target="_blank"
                style="color: inherit; text-decoration: underline; text-underline-offset: 2px;">
                Jones et al. (2021), <em>Med Sci Sports Exerc</em> 53(9):1885–1893
              </a>
              &nbsp;— n = 16 marathoniens sub-2:10
            </div>
          </div>

          <div class="panels">
            <div
              v-for="(panel, pi) in panels"
              :key="panel.id"
              class="panel"
            >
              <div class="panel-letter">{{ ['A', 'B', 'C'][pi] }}</div>
              <svg viewBox="0 0 120 260" class="chart">
                <!-- Y axis -->
                <line x1="30" y1="16" x2="30" y2="224" stroke="#bbb" stroke-width="0.8" />

                <!-- Tick marks and labels -->
                <template v-for="i in 6" :key="i">
                  <line
                    :x1="26"
                    :y1="yPos(panel.min + ((panel.max - panel.min) / 5) * (i - 1), panel.min, panel.max)"
                    :x2="30"
                    :y2="yPos(panel.min + ((panel.max - panel.min) / 5) * (i - 1), panel.min, panel.max)"
                    stroke="#bbb"
                    stroke-width="0.8"
                  />
                  <text
                    :x="24"
                    :y="yPos(panel.min + ((panel.max - panel.min) / 5) * (i - 1), panel.min, panel.max) + 1.5"
                    text-anchor="end"
                    class="tick-label"
                  >
                    {{ Math.round(panel.min + ((panel.max - panel.min) / 5) * (i - 1)) }}
                  </text>
                </template>

                <!-- Individual data points -->
                <circle
                  v-for="(val, vi) in panel.values"
                  :key="vi"
                  :cx="xJitter(vi)"
                  :cy="yPos(val, panel.min, panel.max)"
                  r="4"
                  fill="none"
                  stroke="#555"
                  stroke-width="1.2"
                  class="data-point"
                  :style="{ animationDelay: `${vi * 40 + pi * 150}ms` }"
                />

                <!-- Mean line (red) -->
                <line
                  :x1="40"
                  :y1="yPos(panel.mean, panel.min, panel.max)"
                  :x2="80"
                  :y2="yPos(panel.mean, panel.min, panel.max)"
                  stroke="#C5243D"
                  stroke-width="2.5"
                  class="mean-line"
                  :style="{ animationDelay: `${pi * 150 + 600}ms` }"
                />

                <!-- Mean value label -->
                <text
                  :x="85"
                  :y="yPos(panel.mean, panel.min, panel.max) + 1.5"
                  class="mean-label"
                  :style="{ animationDelay: `${pi * 150 + 700}ms` }"
                >
                  {{ panel.mean }}
                </text>
              </svg>
              <div class="panel-label" v-html="panel.label"></div>
              <div class="panel-unit">({{ panel.unit }})</div>
            </div>
          </div>

          <div class="modal-footer">
            Chaque cercle = 1 athlète · Ligne rouge = moyenne du groupe
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* Trigger button */
.modal-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border: 2px solid rgba(44, 47, 101, 0.15);
  border-radius: 8px;
  background: rgba(44, 47, 101, 0.04);
  color: var(--insep-navy, #2C2F65);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.modal-trigger:hover {
  background: rgba(44, 47, 101, 0.1);
  border-color: rgba(44, 47, 101, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(44, 47, 101, 0.12);
}
.trigger-icon {
  font-size: 1.1rem;
}

/* Modal overlay */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

/* Modal container */
.modal-container {
  position: relative;
  background: #fff;
  border-radius: 16px;
  padding: 2rem 2.5rem;
  max-width: 720px;
  width: 90vw;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

.modal-close {
  position: absolute;
  top: 0.8rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.3rem;
  color: #999;
  cursor: pointer;
  line-height: 1;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  transition: color 0.2s;
}
.modal-close:hover {
  color: #333;
}

/* Header */
.modal-header {
  text-align: center;
  margin-bottom: 1.5rem;
}
.modal-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--insep-navy, #2C2F65);
  margin-bottom: 0.3rem;
}
.modal-subtitle {
  font-size: 0.75rem;
  color: #888;
}

/* Panels */
.panels {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  align-items: flex-end;
  padding: 0 1rem;
}

.panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  max-width: 200px;
  animation: panelFadeIn 0.5s ease both;
}
.panel:nth-child(2) { animation-delay: 0.15s; }
.panel:nth-child(3) { animation-delay: 0.3s; }

.panel-letter {
  font-weight: 800;
  font-size: 1rem;
  color: #333;
  align-self: flex-start;
  margin-left: 1.8rem;
  margin-bottom: 0.1rem;
}

.chart {
  width: 100%;
  max-height: 260px;
}

.tick-label {
  font-size: 5.5px;
  fill: #666;
  font-family: system-ui, sans-serif;
}

.data-point {
  animation: dotFadeIn 0.3s ease both;
}

.mean-line {
  animation: dotFadeIn 0.4s ease both;
}

.mean-label {
  font-size: 5px;
  fill: #C5243D;
  font-weight: 700;
  font-family: system-ui, sans-serif;
  animation: dotFadeIn 0.4s ease both;
}

.panel-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #333;
  text-align: center;
  margin-top: 0.15rem;
  line-height: 1.2;
}

.panel-unit {
  font-size: 0.65rem;
  color: #888;
  text-align: center;
}

/* Footer */
.modal-footer {
  text-align: center;
  font-size: 0.7rem;
  color: #aaa;
  margin-top: 1rem;
  padding-top: 0.8rem;
  border-top: 1px solid #eee;
}

/* Animations */
@keyframes panelFadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes dotFadeIn {
  from { opacity: 0; transform: scale(0.5); }
  to { opacity: 1; transform: scale(1); }
}

/* Modal transition */
.modal-enter-active { transition: opacity 0.25s ease; }
.modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from,
.modal-leave-to { opacity: 0; }
.modal-enter-active .modal-container {
  animation: modalSlideIn 0.3s ease;
}
@keyframes modalSlideIn {
  from { transform: scale(0.95) translateY(10px); opacity: 0; }
  to { transform: scale(1) translateY(0); opacity: 1; }
}
</style>
