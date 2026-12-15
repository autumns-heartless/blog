<template>
  <svg
    class="setup-art"
    width="360"
    height="240"
    viewBox="0 0 360 240"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="#23345d" stroke-width="3.5" stroke-linejoin="round">
      <ellipse cx="188" cy="212" rx="145" ry="13" fill="#4367bb" stroke="none" opacity=".16" />
      <path d="M251 170c73 0 29 31 61 31 23 0 19-26 2-26h-9" stroke-linecap="round" />
      <rect x="104" y="137" width="130" height="30" rx="7" fill="#99add6" />
      <rect x="70" y="24" width="212" height="131" rx="14" fill="#b1c5e7" />
      <rect x="55" y="24" width="207" height="131" rx="14" fill="#f5f4e8" />
      <rect x="69" y="37" width="176" height="101" rx="9" fill="#8097c0" />
      <rect x="75" y="43" width="170" height="95" rx="7" fill="#253769" />
      <path d="M83 53h150" stroke="#455e99" stroke-linecap="round" />
      <path fill="#ffbf47" d="M112 119V70h31l9 9h45v40z" />
      <path fill="#fff4ce" d="M124 110V84l57-15 10 40z" />
      <path fill="#ffda69" d="M112 119l10-32h86l-10 32z" />
      <g class="fall">
        <path fill="#65efdb" d="M156 57h15v15h12l-19 19-20-19h12z" />
      </g>
      <path d="M277 60v38m-7-38v38M81 145h18" stroke-width="3" stroke-linecap="round" />
      <rect x="49" y="161" width="240" height="37" rx="6" fill="#a7bbde" />
      <rect x="41" y="161" width="226" height="37" rx="6" fill="#f5f4e8" />
      <path d="M64 175h30m-30 8h30m66-8h86" stroke-linecap="round" />
      <circle cx="115" cy="179" r="6" fill="#63d9c3" />
      <path fill="#b1c5e7" d="M85 198h143l15 18v7H67v-7z" />
      <path fill="#f5f4e8" d="M85 196h143l15 20H67z" />
      <path
        d="M90 203h133m-140 7h65m10 0h73"
        stroke-width="3"
        stroke-linecap="round"
        stroke-dasharray="5 5"
      />
      <g transform="rotate(10 277 144)">
        <path fill="#4c73fc" d="M236 104h68l11 11v70h-79z" />
        <path fill="#f9f9ee" d="M247 104h44v30h-44z" />
        <path fill="#23345d" d="M272 107h11v21h-11z" />
        <path fill="#ecefff" d="M247 185v-38h56v38z" />
        <path d="M254 158h42m-42 9h29" stroke="#8398dd" stroke-width="2.5" />
      </g>
    </g>
    <path
      fill="#5482ff"
      d="M25 73h5v8h8v5h-8v8h-5v-8h-8v-5h8zm282-37h5v8h8v5h-8v8h-5v-8h-8v-5h8z"
    />
    <path fill="#ffb638" d="M33 115h6v6h-6zm288-42h7v7h-7zM95 12h5v5h-5z" />
  </svg>
</template>

<style scoped>
.setup-art {
  display: block;
  height: auto;
}
@media (prefers-reduced-motion: no-preference) {
  .fall {
    animation: boot 1s ease-out;
  }
}
@keyframes boot {
  from {
    transform: translateY(-16px);
    opacity: 0;
  }
  60% {
    transform: translateY(5px);
  }
}
</style>
