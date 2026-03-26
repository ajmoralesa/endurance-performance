<template>
  <div class="slidev-layout two-cols h-full grid grid-cols-2">
    <div class="col-left flex flex-col justify-center pr-8 pl-10 py-8 border-r-2 border-[#C59F69]/30">
      <slot name="default" />
    </div>
    <div class="col-right flex flex-col justify-center pl-8 pr-10 py-8">
      <slot name="right" />
    </div>
  </div>
</template>
