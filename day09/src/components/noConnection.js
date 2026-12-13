

const NoConnection=()=>{


    return ( <main class="offline-container" role="main" aria-labelledby="offline-heading">
 
    <div class="status-badge" role="status">
      <span class="status-dot" aria-hidden="true"></span>
      <span>No Internet Connection</span>
    </div>

    {/* <!-- Custom Pure-CSS Animated SVG Disconnected Plug & Radar Pulse Illustration --> */}
    <div class="illustration-wrapper" aria-hidden="true">
      <div class="illustration-glow"></div>
      <svg class="plug-svg" viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cableGradLeft" x1="0" y1="60" x2="95" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#6366f1" stop-opacity="0.1" />
            <stop offset="100%" stop-color="#6366f1" />
          </linearGradient>
          <linearGradient id="cableGradRight" x1="125" y1="60" x2="220" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f43f5e" />
            <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.1" />
          </linearGradient>
        </defs>

        {/* <!-- Subtle Pulsing Radar Rings at Center Gap --> */}
        <circle class="radar-ring" cx="110" cy="60" r="24" stroke="#6366f1" stroke-width="1.2" />
        <circle class="radar-ring radar-ring-delay" cx="110" cy="60" r="24" stroke="#f43f5e" stroke-width="1.2" />

        {/* <!-- Left Cable & Male Plug --> */}
        <g class="plug-left">
          <path d="M 4 60 C 30 60, 42 60, 62 60" stroke="url(#cableGradLeft)" stroke-width="5" stroke-linecap="round" />
          <rect x="56" y="51" width="10" height="18" rx="3" fill="#4f46e5" />
          <rect x="64" y="43" width="26" height="34" rx="7" fill="#1e2436" stroke="#818cf8" stroke-width="2.5" />
          <rect x="90" y="50" width="12" height="4.5" rx="2" fill="#cbd5e1" />
          <rect x="90" y="65.5" width="12" height="4.5" rx="2" fill="#cbd5e1" />
        </g>

        {/* <!-- Center Disconnection Sparks -->/ */}
        <g class="sparks">
          <path class="spark" d="M 110 34 L 110 42" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" />
          <path class="spark spark-delay" d="M 103 39 L 106 44" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" />
          <path class="spark spark-delay" d="M 117 39 L 114 44" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" />
          <path class="spark" d="M 110 78 L 110 86" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" />
        </g>

        {/* <!-- Right Cable & Female Socket --> */}
        <g class="socket-right">
          <path d="M 158 60 C 178 60, 190 60, 216 60" stroke="url(#cableGradRight)" stroke-width="5" stroke-linecap="round" />
          <rect x="154" y="51" width="10" height="18" rx="3" fill="#e11d48" />
          <rect x="128" y="43" width="28" height="34" rx="7" fill="#1e2436" stroke="#fb7185" stroke-width="2.5" />
          <rect x="133" y="50" width="7" height="4.5" rx="1.5" fill="#090b10" />
          <rect x="133" y="65.5" width="7" height="4.5" rx="1.5" fill="#090b10" />
        </g>
      </svg>
    </div>

    {/* <!-- Headline & Helpful Subtext --> */}
    <div class="text-content">
      <h1 id="offline-heading">You lost your internet connection</h1>
      <p class="subtitle">
        It looks like your device is currently offline. Check your Wi-Fi or mobile data connection, then reload the page to continue.
      </p>
    </div>

    {/* <!-- Pure HTML & CSS Reload Button --> */}
    <div class="actions-row">
      <a href="" class="btn-retry" role="button">
        <svg class="btn-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="23 4 23 10 17 10"></polyline>
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
        </svg>
        <span>Try Again</span>
      </a>
    </div>

   
    <p class="error-meta">ERR_INTERNET_DISCONNECTED</p>
  </main>)
}

export default NoConnection;