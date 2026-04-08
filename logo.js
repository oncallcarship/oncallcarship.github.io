document.querySelectorAll(".logo").forEach(el => {
    el.innerHTML = `
    <svg width="170" height="40" viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg">

        <path d="M20 34 
                 C10 25, 12 15, 20 8 
                 C22 14, 30 18, 26 26 
                 C24 30, 22 32, 20 34 Z" 
              fill="#00aaff"/>

        <path d="M20 30 
                 C15 24, 17 18, 20 14 
                 C22 18, 25 21, 23 26 
                 C22 28, 21 29, 20 30 Z" 
              fill="#00d4ff"/>

        <text x="45" y="18"
              font-family="Arial, sans-serif"
              font-size="14"
              font-weight="700"
              fill="white"
              letter-spacing="2">
            GAS
        </text>

        <text x="45" y="34"
              font-family="Arial, sans-serif"
              font-size="14"
              font-weight="400"
              fill="#00aaff"
              letter-spacing="3">
            ENERGY
        </text>

        <line x1="45" y1="21" x2="160" y2="21"
              stroke="rgba(255,255,255,0.2)" stroke-width="0.5"/>
    </svg>
    `;
});