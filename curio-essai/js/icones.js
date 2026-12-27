/* Curio · Icônes de l'interface et logo Curio « Horizon » */
/* ---------- Icônes (même trait que MonBudget) ---------- */
const IC={home:'<path d="M2.7 11.5 11.1 4.4a1.4 1.4 0 0 1 1.8 0l8.4 7.1"/><path d="M5.3 9.5v8.3a1.9 1.9 0 0 0 1.9 1.9h9.6a1.9 1.9 0 0 0 1.9-1.9V9.5"/><path d="M9.8 19.7v-4.5a.9.9 0 0 1 .9-.9h2.6a.9.9 0 0 1 .9.9v4.5"/>',route:'<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>',chart:'<path d="M5 20v-8M12 20V4M19 20v-5"/>',sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',flame:'<path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',right:'<path d="M9 5l7 7-7 7"/>',left:'<path d="M15 5l-7 7 7 7"/>',book:'<path d="M4 5c3-1 6-1 8 1v13c-2-2-5-2-8-1z"/><path d="M20 5c-3-1-6-1-8 1v13c2-2 5-2 8-1z"/>',play:'<path d="M8 5v14l11-7z"/>',pause:'<path d="M8 5v14M16 5v14"/>',sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',redo:'<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/>'};
const ic=(n,s)=>'<svg class="ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';
const BMONO='<svg width="16" height="23" viewBox="44 26 116 168" aria-hidden="true"><path fill="currentColor" d="M50 30H100A30 30 0 0 1 100 90H50Z"/><path fill="currentColor" d="M50 100H108A45 45 0 0 1 108 190H50Z"/></svg>';
/* Logo Curio « Horizon » : trois arches imbriquées (passé, présent, futur) */
const HZ='<path d="M14 80A36 36 0 0 1 86 80H78A28 28 0 0 0 22 80Z" opacity=".5"/><path d="M28 80A22 22 0 0 1 72 80H64A14 14 0 0 0 36 80Z" opacity=".78"/><path d="M42 80A8 8 0 0 1 58 80Z"/>';
const mono=s=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 180 180" aria-hidden="true"><defs><linearGradient id="bci" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#2f2873"/><stop offset=".6" stop-color="#16133a"/><stop offset="1" stop-color="#0d0c1c"/></linearGradient><radialGradient id="bcw" cx=".25" cy="0" r=".9"><stop offset="0" stop-color="#7b6cf6" stop-opacity=".55"/><stop offset="1" stop-color="#7b6cf6" stop-opacity="0"/></radialGradient></defs><rect width="180" height="180" rx="40" fill="url(#bci)"/><rect width="180" height="180" rx="40" fill="url(#bcw)"/><path fill="rgba(255,255,255,.45)" d="M22.0 124.0A68.0 68.0 0 0 1 158.0 124.0H144.4A54.4 54.4 0 0 0 35.6 124.0Z"/><path fill="rgba(255,255,255,.75)" d="M49.2 124.0A40.8 40.8 0 0 1 130.8 124.0H117.2A27.2 27.2 0 0 0 62.8 124.0Z"/><path fill="#fff" d="M76.4 124.0A13.6 13.6 0 0 1 103.6 124.0Z"/></svg>';
const logoBig=s=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor" transform="translate(0 -12)">'+HZ+'</g></svg>';
Object.assign(IC,{
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 chat:'<path d="M5 18l-1 3 4-2h9a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v7"/><path d="M8 10h8M8 13.5h5"/>',
 news:'<rect x="3.5" y="5" width="13" height="14" rx="2"/><path d="M16.5 9H20v8a2 2 0 0 1-2 2h-1.5M7 9h6M7 12.5h6M7 16h4"/>',
 school:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11M21.5 9v5"/>',
 bag:'<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 13h17"/>',
 users:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M16 14.6c2.3.1 4 1.5 4.5 4"/>',
 scale:'<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7zM19 7l-2.5 6a3 3 0 0 0 5 0L19 7z"/>',
 star:'<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8-4.3-4.1 5.9-.8z"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
 hour:'<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.5 8 4.5 8 8.5s-8 4-8 8.5M16 3.5c0 4.5-8 4.5-8 8.5s8 4 8 8.5"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
 rocket:'<path d="M12 3c3.5 2 5.5 5.5 5 10l-2.5 3h-5L7 13c-.5-4.5 1.5-8 5-10z"/><circle cx="12" cy="9.5" r="1.8"/><path d="M9.5 16 8 20.5l4-2 4 2-1.5-4.5"/>',
 abc:'<path d="M3.5 17 7 7l3.5 10M4.8 13.5h4.4M13 7v10h3.2a2.6 2.6 0 0 0 0-5.2H13M13 11.8h2.7a2.4 2.4 0 0 0 0-4.8H13"/><path d="M21 8.2A3.6 3.6 0 1 0 21 15.8"/>',
 quote:'<path d="M5 17c2.5-1 3.5-3 3.5-6H5V6.5h5V11c0 4-2 6.5-5 7.5M14 17c2.5-1 3.5-3 3.5-6H14V6.5h5V11c0 4-2 6.5-5 7.5"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'
});
/* ---------- v0.10 : icônes revues ---------- */
Object.assign(IC,{
 abc:'<path d="M3 18.5 8 5.5l5 13M4.9 14h6.2"/><circle cx="17.6" cy="15.6" r="2.9"/><path d="M20.5 12.2v6.3"/>',
 temple:'<path d="M3.5 9 12 4l8.5 5"/><path d="M4.5 9h15M6.5 9.5v8M10 9.5v8M14 9.5v8M17.5 9.5v8M4 20h16M5 17.5h14"/>',
 globe2:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
 rocket:'<path d="M12 2.8c3.6 1.9 5.6 5.6 5 10.2l-2.4 3.2H9.4L7 13c-.6-4.6 1.4-8.3 5-10.2z"/><circle cx="12" cy="9.6" r="1.9"/><path d="M7.2 13.4 4.6 17l3.6.4M16.8 13.4l2.6 3.6-3.6.4M10.5 19.3l1.5 2 1.5-2"/>'
});
IC.down='<path d="M6 9l6 6 6-6"/>';
IC.share='<path d="M12 3.5v11"/><path d="M8 7.2l4-3.7 4 3.7"/><path d="M8.5 10.5H6.5v9.5h11v-9.5h-2"/>';
