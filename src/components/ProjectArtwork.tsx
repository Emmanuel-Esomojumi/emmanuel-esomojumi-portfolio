interface ProjectArtworkProps {
  projectId: string;
  compact?: boolean;
}

export function ProjectArtwork({ projectId, compact = false }: ProjectArtworkProps) {
  const heightClass = compact ? "h-36 sm:h-40" : "h-48 sm:h-56";

  if (projectId === "tetris") {
    return (
      <div aria-hidden="true" className={`relative flex ${heightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,rgba(56,189,248,0.17),transparent_65%),linear-gradient(135deg,#0b1424,#11152b)]`}>
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.16)_1px,transparent_1px)] [background-size:24px_24px]" />
        <svg viewBox="0 0 340 190" className="relative h-full max-w-full" fill="none">
          <g stroke="#38bdf8" strokeOpacity=".2">
            <rect x="102" y="12" width="136" height="166" rx="8" />
            {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${102 + (i + 1) * 22.66} 12V178`} />)}
            {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M102 ${12 + (i + 1) * 20.75}H238`} />)}
          </g>
          <g stroke="#06111f" strokeWidth="2">
            <rect x="124" y="116" width="21" height="21" rx="3" fill="#22d3ee" />
            <rect x="146" y="116" width="21" height="21" rx="3" fill="#22d3ee" />
            <rect x="168" y="116" width="21" height="21" rx="3" fill="#22d3ee" />
            <rect x="168" y="94" width="21" height="21" rx="3" fill="#22d3ee" />
            <rect x="190" y="138" width="21" height="21" rx="3" fill="#a78bfa" />
            <rect x="168" y="138" width="21" height="21" rx="3" fill="#a78bfa" />
            <rect x="146" y="138" width="21" height="21" rx="3" fill="#a78bfa" />
            <rect x="124" y="160" width="21" height="18" rx="3" fill="#f472b6" />
            <rect x="146" y="160" width="21" height="18" rx="3" fill="#f472b6" />
            <rect x="168" y="160" width="21" height="18" rx="3" fill="#f472b6" />
            <rect x="190" y="160" width="21" height="18" rx="3" fill="#f472b6" />
            <rect x="190" y="50" width="21" height="21" rx="3" fill="#facc15" />
            <rect x="190" y="72" width="21" height="21" rx="3" fill="#facc15" />
            <rect x="212" y="72" width="21" height="21" rx="3" fill="#facc15" />
            <rect x="168" y="72" width="21" height="21" rx="3" fill="#facc15" />
          </g>
          <path d="M266 49h35M266 57h23M266 65h30" stroke="#67e8f9" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="280" cy="128" r="19" stroke="#a78bfa" strokeOpacity=".5" />
          <path d="M271 128h18M280 119v18" stroke="#a78bfa" strokeOpacity=".7" strokeWidth="2" />
        </svg>
        <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[.25em] text-cyan-200/70">Arcade / 01</span>
      </div>
    );
  }

  if (projectId === "ipay-naija") {
    const ipayHeightClass = compact ? "h-48 sm:h-52" : "h-64 sm:h-72";
    return (
      <div aria-hidden="true" className={`relative flex ${ipayHeightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,rgba(45,212,191,.16),transparent_60%),linear-gradient(135deg,#0b1722,#101b2b)]`}>
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-teal-300/10" />
        <div className="absolute -right-3 -top-9 h-32 w-32 rounded-full border border-teal-300/10" />
        <div className="relative flex h-[88%] aspect-[9/19] w-auto max-w-[42%] flex-col rounded-[1.8rem] border border-slate-500/60 bg-slate-950/90 p-2.5 shadow-2xl shadow-black/50">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-700" />
          <div className="flex items-center justify-between text-[8px] text-slate-400"><span>ipay naija</span><span>•••</span></div>
          <div className="mt-2 rounded-xl border border-teal-300/20 bg-teal-300/10 p-2.5">
            <span className="text-[8px] text-teal-200/70">Available balance</span>
            <div className="mt-1 text-lg font-semibold tracking-tight text-white">₦ •••••</div>
            <div className="mt-2 h-1 w-12 rounded bg-teal-300/50" />
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {["↗", "▦", "＋"].map((item) => <span key={item} className="flex h-7 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-xs text-teal-200">{item}</span>)}
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2 w-2/3 rounded bg-slate-700" />
            <div className="h-2 w-full rounded bg-slate-800" />
            <div className="h-2 w-4/5 rounded bg-slate-800" />
          </div>
        </div>
        <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[.25em] text-teal-200/70">Everyday digital / 02</span>
      </div>
    );
  }

  if (projectId === "keeptabs") {
    const keeptabsHeightClass = compact ? "h-36 sm:h-40" : "h-48 sm:h-52";
    return (
      <div aria-hidden="true" className={`relative flex ${keeptabsHeightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_72%_22%,rgba(201,164,109,.2),transparent_56%),linear-gradient(135deg,#111b23,#23323a)]`}>
        <div className="absolute -right-10 -top-16 h-44 w-44 rounded-full border border-amber-100/10" />
        <div className="absolute -right-1 -top-7 h-28 w-28 rounded-full border border-amber-100/10" />
        <div className="relative w-[78%] max-w-md rounded-lg border border-[#e6e1d7] bg-[#f5f2ea] p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center justify-between"><div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-md bg-[#e5e7e1]"><span className="h-2.5 w-2.5 rounded-sm border border-[#73858a]" /></span><span className="text-[9px] font-bold tracking-tight text-[#42565a]">keeptabs</span></div><span className="font-mono text-[6px] tracking-[.12em] text-[#96968b]">THE SHARING LEDGER</span></div>
          <div className="mt-3 flex items-end justify-between border-b border-[#e3e0d6] pb-2"><div><span className="block text-[6px] font-semibold tracking-[.12em] text-[#97968b]">COMING BACK SOON</span><strong className="mt-1 block font-serif text-xl font-medium text-[#40575d] sm:text-2xl">A few good things</strong></div><span className="mb-1 rounded-full bg-[#f4e8dc] px-2 py-1 text-[6px] text-[#a8755d]">2 due</span></div>
          <div className="mt-2 space-y-1.5">
            {[["▤", "The Wild Robot", "With Ada", "#e5ebea", "#627e80"], ["⌁", "Cordless drill", "With Kelechi", "#f2e7dc", "#ab785e"]].map(([icon, item, person, bg, color]) => <div key={item} className="flex items-center gap-1.5 rounded border border-[#e6e4dc] bg-white px-1.5 py-1"><span className="grid h-5 w-5 place-items-center rounded-md text-[8px]" style={{ background: bg, color }}>{icon}</span><span className="min-w-0 flex-1"><b className="block truncate text-[7px] font-medium text-[#53676a]">{item}</b><small className="mt-0.5 block text-[5px] text-[#a1a096]">{person}</small></span><span className="rounded-full bg-[#f5e9df] px-1.5 py-1 text-[5px] text-[#aa765f]">soon</span></div>)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 rounded bg-[#e8ece8] px-2 py-1.5"><span className="grid h-4 w-4 place-items-center rounded-full bg-[#6c8988] text-[7px] text-white">↗</span><span className="text-[6px] text-[#72807d]">Lend a little. Keep a note.</span></div>
        </div>
        <span className="absolute bottom-3 left-4 font-mono text-[8px] uppercase tracking-[.22em] text-amber-100/70 sm:bottom-4 sm:left-5 sm:text-[10px]">Everyday sharing / 07</span>
      </div>
    );
  }

  if (projectId === "tendhome") {
    const tendhomeHeightClass = compact ? "h-36 sm:h-40" : "h-48 sm:h-52";
    return (
      <div aria-hidden="true" className={`relative flex ${tendhomeHeightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_25%,rgba(219,170,95,.25),transparent_55%),linear-gradient(135deg,#27264b,#47428b)]`}>
        <div className="absolute -right-8 -top-14 h-40 w-40 rounded-full border border-violet-100/15" />
        <div className="absolute -right-1 -top-7 h-28 w-28 rounded-full border border-violet-100/15" />
        <div className="relative w-[78%] max-w-md rounded-lg border border-[#dfdcef] bg-[#f5f2ff] p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center justify-between"><div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-md bg-[#e1e9df]"><svg viewBox="0 0 20 20" className="h-3 w-3" fill="none"><path d="M3 9 10 3l7 6M5 8v8h10V8M8 16v-5h4v5" stroke="#628273" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="font-semibold text-[9px] tracking-tight text-[#365448]">TendHome</span></div><span className="font-mono text-[6px] tracking-[.12em] text-[#929b91]">HOME CARE BOARD</span></div>
          <div className="mt-3 flex items-center justify-between border-b border-[#e2e6dd] pb-2"><div><span className="block text-[6px] font-semibold tracking-[.12em] text-[#929b91]">NEXT UP AROUND HOME</span><strong className="mt-1 block font-sans text-sm font-semibold tracking-tight text-[#37564a] sm:text-base">Wash the bedding</strong></div><span className="rounded-full bg-[#f3e8dd] px-2 py-1 text-[6px] text-[#b1785f]">2 days</span></div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[["✳", "Plants", "weekly", "#e5eee1", "#648168"], ["◒", "Kettle", "monthly", "#f2eadc", "#a98160"], ["⌂", "Fridge", "monthly", "#e7edf0", "#68838a"]].map(([icon, name, repeat, bg, color]) => <div key={name} className="flex items-center gap-1 rounded border border-[#e5e8df] bg-white px-1.5 py-1.5"><span className="grid h-5 w-5 place-items-center rounded-md text-[8px]" style={{ background: bg, color }}>{icon}</span><span className="min-w-0"><b className="block truncate text-[6px] font-medium text-[#52685a]">{name}</b><small className="mt-0.5 block text-[5px] text-[#a0a69e]">{repeat}</small></span></div>)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 rounded bg-[#e8ede5] px-2 py-1.5"><span className="grid h-4 w-4 place-items-center rounded-full bg-[#789579] text-[7px] text-white">✓</span><span className="text-[6px] text-[#738275]">Small routines, all in one place.</span></div>
        </div>
        <span className="absolute bottom-3 left-4 font-mono text-[8px] uppercase tracking-[.22em] text-teal-100/70 sm:bottom-4 sm:left-5 sm:text-[10px]">Everyday care / 06</span>
      </div>
    );
  }

  if (projectId === "shelfwise") {
    const shelfwiseHeightClass = compact ? "h-36 sm:h-40" : "h-48 sm:h-52";
    return (
      <div aria-hidden="true" className={`relative flex ${shelfwiseHeightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_72%_24%,rgba(245,186,66,.34),transparent_45%),linear-gradient(135deg,#512f22,#a3422d)]`}>
        <div className="absolute -left-16 -top-20 h-52 w-52 rounded-full border border-amber-100/10" />
        <div className="relative w-[78%] max-w-md rounded-lg border border-[#ead8b9] bg-[#fff5df] p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center justify-between"><div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#e3e8d6] font-serif text-[12px] text-[#68805d]">s</span><span className="font-serif text-[10px] text-[#465a42]">Shelfwise</span></div><span className="font-mono text-[6px] tracking-[.12em] text-[#929385]">YOUR PANTRY</span></div>
          <div className="mt-3 flex items-end justify-between border-b border-[#e1dece] pb-2"><div><span className="block text-[6px] font-semibold tracking-[.12em] text-[#929385]">USE THESE NEXT</span><strong className="mt-1 block font-serif text-xl font-medium text-[#415640] sm:text-2xl">3 little things</strong></div><span className="mb-1 rounded-full bg-[#f3e8d9] px-2 py-1 text-[6px] text-[#a36f52]">soon</span></div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[["✿", "Spinach", "today", "#e8eddf", "#6b835d"], ["◒", "Avocado", "tomorrow", "#edf0df", "#788152"], ["◒", "Fresh milk", "2 days", "#e7edef", "#68838a"]].map(([icon, name, date, bg, color]) => <div key={name} className="flex items-center gap-1 rounded border border-[#e6e3d7] bg-white/80 px-1.5 py-1.5"><span className="grid h-5 w-5 place-items-center rounded-full text-[9px]" style={{ background: bg, color }}>{icon}</span><span className="min-w-0"><b className="block truncate font-serif text-[7px] font-medium text-[#51624c]">{name}</b><small className="mt-0.5 block text-[5px] text-[#a09d8e]">{date}</small></span></div>)}
          </div>
          <div className="mt-2 flex items-center justify-between rounded bg-[#e9ebde] px-2 py-1.5"><span className="text-[6px] text-[#718066]">On your next shop</span><span className="font-mono text-[6px] text-[#63765c]">Oats · Lemons · Oil</span></div>
        </div>
        <span className="absolute bottom-3 right-4 font-mono text-[8px] uppercase tracking-[.22em] text-amber-100/70 sm:bottom-4 sm:right-5 sm:text-[10px]">Home & pantry / 05</span>
      </div>
    );
  }

  if (projectId === "smallchange") {
    const smallchangeHeightClass = compact ? "h-36 sm:h-40" : "h-48 sm:h-52";
    return (
      <div aria-hidden="true" className={`relative flex ${smallchangeHeightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_68%_25%,rgba(214,232,114,.22),transparent_55%),linear-gradient(135deg,#111c35,#344c94)]`}>
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-lime-100/10" />
        <div className="absolute -right-5 -top-9 h-32 w-32 rounded-full border border-lime-100/10" />
        <div className="relative w-[78%] max-w-md rounded-xl border border-white/80 bg-[#f7f7ef] p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-md bg-[#dce9c8] text-[11px] font-bold text-[#3c694b]">s</span><span className="text-[9px] font-semibold tracking-tight text-[#254637]">smallchange</span></div>
            <span className="rounded-full bg-[#e8eee3] px-2 py-1 font-mono text-[6px] tracking-wide text-[#608066]">MONTHLY VIEW</span>
          </div>
          <div className="mt-3 flex items-end justify-between border-b border-[#e5e9df] pb-2.5">
            <div><span className="block text-[6px] font-semibold tracking-[.12em] text-[#849287]">AVAILABLE TO SPEND</span><strong className="mt-1 block font-mono text-xl tracking-tight text-[#214332] sm:text-2xl">₦96,300</strong></div>
            <span className="mb-1 rounded-md bg-[#e8f0e5] px-2 py-1 text-[6px] font-medium text-[#688469]">this month</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[6px] text-[#879187]"><span>Budget used</span><span className="font-mono text-[#52775c]">46.5%</span></div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#e2e5ee]"><div className="h-full w-[47%] rounded-full bg-[#d6e872]" /></div>
          <div className="mt-3 grid grid-cols-[1fr_auto] items-end gap-4">
            <div className="grid grid-cols-7 items-end gap-1.5">
              {[32, 53, 38, 75, 48, 63, 44].map((height, index) => <span key={index} className={`rounded-t-sm ${index === 5 ? "bg-[#617de0]" : "bg-[#c9d2f0]"}`} style={{ height: `${height * .35}px` }} />)}
            </div>
            <div className="rounded-lg border border-[#e7ebe2] bg-white px-2 py-1.5"><span className="block text-[5px] tracking-wide text-[#9aa397]">THIS WEEK</span><b className="mt-1 block font-mono text-[8px] text-[#385b43]">₦18,200</b></div>
          </div>
        </div>
        <span className="absolute bottom-3 left-4 font-mono text-[8px] uppercase tracking-[.22em] text-lime-100/70 sm:bottom-4 sm:left-5 sm:text-[10px]">Everyday clarity / 04</span>
      </div>
    );
  }

  if (projectId === "automotive-platform") {
    return (
      <div aria-hidden="true" className={`relative flex ${heightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_70%,rgba(56,189,248,.16),transparent_58%),linear-gradient(135deg,#111827,#0b1220)]`}>
        <div className="absolute inset-x-10 bottom-7 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />
        <svg viewBox="0 0 360 180" className="relative w-[88%] max-w-lg" fill="none">
          <path d="M65 111l18-37c4-8 11-13 20-15l48-10c11-2 22-1 32 4l45 23 48 8c11 2 20 10 23 21l5 15H58z" fill="#1e293b" stroke="#7dd3fc" strokeOpacity=".8" strokeWidth="2" />
          <path d="M111 76l44-9c9-2 18-1 26 3l34 18H98z" fill="#0b1726" stroke="#38bdf8" strokeOpacity=".55" />
          <path d="M218 91h52c9 0 17 6 20 14l2 7h-74z" fill="#0b1726" stroke="#38bdf8" strokeOpacity=".55" />
          <path d="M62 117h248" stroke="#bae6fd" strokeOpacity=".55" strokeWidth="2" />
          <circle cx="111" cy="126" r="18" fill="#090d16" stroke="#94a3b8" strokeWidth="5" />
          <circle cx="267" cy="126" r="18" fill="#090d16" stroke="#94a3b8" strokeWidth="5" />
          <circle cx="111" cy="126" r="5" fill="#38bdf8" />
          <circle cx="267" cy="126" r="5" fill="#38bdf8" />
          <path d="M73 101h18M293 104h14" stroke="#f8fafc" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[.25em] text-sky-200/70">Automotive / 03</span>
      </div>
    );
  }

  const label = projectId === "matchup" ? "DISCOVERY / 04" : projectId === "eko-chamber" ? "COMMUNITY / 05" : "CATALOGUE / 06";
  return (
    <div aria-hidden="true" className={`relative flex ${heightClass} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_25%,rgba(56,189,248,.13),transparent_60%),linear-gradient(135deg,#101827,#0b1220)]`}>
      <div className="grid w-44 grid-cols-3 gap-2 opacity-80">
        {Array.from({ length: 9 }).map((_, i) => <span key={i} className={`h-10 rounded-lg border ${i === 4 ? "border-sky-300/40 bg-sky-300/15" : "border-slate-700 bg-slate-800/60"}`} />)}
      </div>
      <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[.25em] text-sky-200/70">{label}</span>
    </div>
  );
}
