// supabase-client.js — S1
// ⚠️ Mete valè pwojè Supabase NOUVO a (Settings > API).
const SUPABASE_URL = "https://xjbwyboytoabdmdfmpbd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_sWi3WMWwcto_MrLlLQCdYw_WPQhmi7g";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const MAX_CONTACTS = 30000;

// Prefix selon sèks: M = gason, F = fi
const PREFIX = { M: "S1👹😈", F: "S1💖🌸" };
const PREFIX_RE = /^S1(👹😈|💖🌸)\s*/;
function withPrefix(name, gender) {
  const clean = (name || "").trim().replace(PREFIX_RE, "");
  return `${PREFIX[gender] || PREFIX.M} ${clean}`;
}

function downloadVCF(contacts, filename = "s1-contacts.vcf") {
  let vcf = "";
  contacts.slice(0, MAX_CONTACTS).forEach((c) => {
    const n = withPrefix(c.name, c.gender);
    vcf += `BEGIN:VCARD\r\nVERSION:3.0\r\nFN:${n}\r\nN:${n};;;;\r\nTEL;TYPE=CELL:${c.phone}\r\nEND:VCARD\r\n`;
  });
  const url = URL.createObjectURL(new Blob([vcf], { type: "text/vcard;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}
