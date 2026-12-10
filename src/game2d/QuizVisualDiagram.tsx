import React from 'react';
import { ActivityQuestion } from '../types/game';

interface QuizVisualDiagramProps {
  visualKey?: string;
  visualDiagram?: ActivityQuestion['visualDiagram'];
  caption?: string;
}

function wrapSvgLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.length > maxChars ? word.slice(0, maxChars) : word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) break;
      current = word.length > maxChars ? word.slice(0, maxChars) : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

export const QuizVisualDiagram: React.FC<QuizVisualDiagramProps> = ({
  visualKey,
  visualDiagram,
  caption,
}) => {
  const flowLines = visualDiagram
    ? wrapSvgLines(
        visualDiagram.flowLabel ||
          'Amati keterkaitan antarkomponen visual di atas untuk mengidentifikasi konsep yang tepat',
        66,
        2
      )
    : [];

  return (
    <div className="rounded-xl border border-[#54BCEB]/55 bg-[#F0F8FF] p-3 space-y-2">
      <div className="w-full overflow-hidden rounded-lg bg-[#070D1D] border border-[#B6DFF4]">
        {visualDiagram && (
          <svg
            viewBox="0 0 360 166"
            className="w-full h-40 sm:h-44"
            role="img"
            aria-label={visualDiagram.title}
          >
            <rect width="360" height="166" fill="#081427" />
            <text
              x="180"
              y="17"
              textAnchor="middle"
              fill="#67E8F9"
              fontSize="9.2"
              fontWeight="bold"
            >
              {visualDiagram.title.slice(0, 60)}
            </text>
            {visualDiagram.subtitle && (
              <text x="180" y="29" textAnchor="middle" fill="#94A3B8" fontSize="6.9">
                {visualDiagram.subtitle.slice(0, 84)}
              </text>
            )}
            {(() => {
              const nodes = visualDiagram.nodes.slice(0, 3);
              const count = Math.max(1, nodes.length);
              const gap = 14;
              const sidePad = 14;
              const totalWidth = 360 - sidePad * 2 - gap * (count - 1);
              const boxW = Math.floor(totalWidth / count);
              const yTop = visualDiagram.subtitle ? 38 : 30;
              const boxH = 84;

              return nodes.map((node, idx) => {
                const x = sidePad + idx * (boxW + gap);
                const cx = x + boxW / 2;
                const fill = node.highlight ? '#1E1B4B' : '#0F2744';
                const stroke = node.highlight ? '#FACC15' : '#38BDF8';
                const titleColor = node.highlight ? '#FEF08A' : '#E0F2FE';
                const detailColor = node.highlight ? '#FDE68A' : '#93C5FD';
                const labelLines = wrapSvgLines(node.label, 18, 2);
                const detailLines = node.detail ? wrapSvgLines(node.detail, 22, 3) : [];
                const detailStartY = labelLines.length > 1 ? yTop + 37 : yTop + 33;

                return (
                  <g key={`${node.label}_${idx}`}>
                    <rect
                      x={x}
                      y={yTop}
                      width={boxW}
                      height={boxH}
                      rx="7"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={node.highlight ? '2' : '1.4'}
                    />
                    {labelLines.map((line, lIdx) => (
                      <text
                        key={`lbl_${lIdx}`}
                        x={cx}
                        y={yTop + 18 + lIdx * 10}
                        textAnchor="middle"
                        fill={titleColor}
                        fontSize="7.8"
                        fontWeight="bold"
                      >
                        {line}
                      </text>
                    ))}
                    {detailLines.map((line, dIdx) => (
                      <text
                        key={`det_${dIdx}`}
                        x={cx}
                        y={detailStartY + dIdx * 10}
                        textAnchor="middle"
                        fill={detailColor}
                        fontSize="6.7"
                      >
                        {line}
                      </text>
                    ))}
                    {idx < count - 1 && (
                      <>
                        <line
                          x1={x + boxW + 2}
                          y1={yTop + boxH / 2}
                          x2={x + boxW + gap - 5}
                          y2={yTop + boxH / 2}
                          stroke="#38BDF8"
                          strokeWidth="2"
                        />
                        <polygon
                          points={`${x + boxW + gap - 6},${yTop + boxH / 2 - 4} ${x + boxW + gap - 1},${yTop + boxH / 2} ${x + boxW + gap - 6},${yTop + boxH / 2 + 4}`}
                          fill="#38BDF8"
                        />
                      </>
                    )}
                  </g>
                );
              });
            })()}
            {flowLines.map((line, fIdx) => (
              <text
                key={`flow_${fIdx}`}
                x="180"
                y={flowLines.length > 1 ? 142 + fIdx * 10 : 146}
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize="7"
              >
                {line}
              </text>
            ))}
          </svg>
        )}

        {!visualDiagram && visualKey === 'l1_food_web' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Rantai Makanan Lembah">
            <rect width="360" height="150" fill="#071124" />
            <text x="180" y="18" textAnchor="middle" fill="#67E8F9" fontSize="10" fontWeight="bold">
              ALIRAN ENERGI LEMBAH NUSANTARA (ATURAN 10%)
            </text>
            {/* Sun */}
            <circle cx="34" cy="48" r="16" fill="#FACC15" />
            <text x="34" y="51" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="bold">SURYA</text>
            <path d="M 52 54 L 74 68" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 2" />
            {/* Nodes */}
            <rect x="72" y="52" width="58" height="34" rx="6" fill="#065F46" stroke="#34D399" strokeWidth="1.5" />
            <text x="101" y="67" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">Rumput</text>
            <text x="101" y="79" textAnchor="middle" fill="#A7F3D0" fontSize="7">10.000 kkal</text>

            <path d="M 132 69 L 150 69" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="150,65 157,69 150,73" fill="#38BDF8" />

            <rect x="158" y="52" width="58" height="34" rx="6" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="187" y="67" textAnchor="middle" fill="#EFF6FF" fontSize="8" fontWeight="bold">Belalang</text>
            <text x="187" y="79" textAnchor="middle" fill="#BFDBFE" fontSize="7">1.000 kkal</text>

            <path d="M 218 69 L 236 69" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="236,65 243,69 236,73" fill="#38BDF8" />

            <rect x="244" y="52" width="58" height="34" rx="6" fill="#7C2D12" stroke="#FB923C" strokeWidth="1.5" />
            <text x="273" y="67" textAnchor="middle" fill="#FFF7ED" fontSize="8" fontWeight="bold">Katak</text>
            <text x="273" y="79" textAnchor="middle" fill="#FED7AA" fontSize="7">100 kkal</text>

            <path d="M 273 88 L 273 102" stroke="#FACC15" strokeWidth="2" />
            <polygon points="269,102 273,108 277,102" fill="#FACC15" />

            <rect x="220" y="109" width="110" height="30" rx="6" fill="#311042" stroke="#FACC15" strokeWidth="2" />
            <text x="275" y="122" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">ELANG (Trofik IV)</text>
            <text x="275" y="133" textAnchor="middle" fill="#FDE047" fontSize="8">Energi: ? kkal</text>

            <rect x="20" y="108" width="175" height="30" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="1" />
            <text x="107" y="121" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">Pengurai (Jamur &amp; Bakteri)</text>
            <text x="107" y="132" textAnchor="middle" fill="#94A3B8" fontSize="7">Mengembalikan unsur hara ke tanah</text>
          </svg>
        )}

        {visualKey === 'l2_water_cycle' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Siklus Air Perkebunan">
            <rect width="360" height="150" fill="#071926" />
            <text x="180" y="17" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="bold">
              SIKLUS HIDROLOGI &amp; IRIGASI PERKEBUNAN
            </text>
            {/* Sun */}
            <circle cx="40" cy="40" r="14" fill="#FBBF24" />
            {/* Cloud */}
            <rect x="175" y="26" width="88" height="24" rx="12" fill="#CBD5E1" />
            <text x="219" y="41" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="bold">B: Kondensasi</text>
            {/* Rain */}
            <line x1="196" y1="54" x2="192" y2="74" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="218" y1="54" x2="214" y2="74" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="240" y1="54" x2="236" y2="74" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
            <text x="275" y="67" fill="#7DD3FC" fontSize="8" fontWeight="bold">C: Presipitasi</text>
            {/* River & Orchard */}
            <rect x="12" y="102" width="110" height="36" rx="4" fill="#0284C7" />
            <text x="67" y="123" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="bold">Sungai Kebun</text>
            {/* Evaporation arrows labeled A */}
            <path d="M 65 98 L 65 62" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 2" />
            <polygon points="61,64 65,56 69,64" fill="#FDE047" />
            <rect x="74" y="64" width="82" height="20" rx="4" fill="#1E293B" stroke="#FACC15" />
            <text x="115" y="77" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">Proses A: ?</text>
            {/* Soil & Orchard */}
            <rect x="130" y="96" width="216" height="42" rx="4" fill="#14532D" />
            <rect x="130" y="118" width="216" height="20" fill="#78350F" />
            <circle cx="176" cy="84" r="14" fill="#22C55E" />
            <rect x="173" y="92" width="6" height="14" fill="#78350F" />
            <text x="260" y="111" textAnchor="middle" fill="#BBF7D0" fontSize="8" fontWeight="bold">D: Infiltrasi ke Akar</text>
            <text x="260" y="131" textAnchor="middle" fill="#FDE68A" fontSize="7.5">Cadangan Air Tanah Kebun</text>
          </svg>
        )}

        {visualKey === 'l3_acid_rain' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Pembentukan Hujan Asam dan Skala pH">
            <rect width="360" height="150" fill="#091512" />
            <text x="180" y="16" textAnchor="middle" fill="#4ADE80" fontSize="9.5" fontWeight="bold">
              SKEMA HUJAN ASAM &amp; SKALA pH PERAIRAN
            </text>
            {/* Factory */}
            <rect x="18" y="88" width="48" height="34" fill="#334155" />
            <rect x="28" y="62" width="12" height="26" fill="#475569" />
            <text x="42" y="109" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontWeight="bold">Emisi</text>
            <text x="78" y="62" fill="#FCA5A5" fontSize="8" fontWeight="bold">SO₂ + NOₓ</text>
            <path d="M 38 58 Q 55 40 96 42" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 2" />
            {/* Toxic Cloud */}
            <rect x="102" y="26" width="110" height="28" rx="12" fill="#3F3F46" stroke="#84CC16" strokeWidth="1.5" />
            <text x="157" y="43" textAnchor="middle" fill="#BEF264" fontSize="8" fontWeight="bold">H₂SO₄ &amp; HNO₃</text>
            {/* Acid Drops */}
            <line x1="126" y1="58" x2="120" y2="88" stroke="#4ADE80" strokeWidth="2" />
            <line x1="154" y1="58" x2="148" y2="88" stroke="#4ADE80" strokeWidth="2" />
            <line x1="182" y1="58" x2="176" y2="88" stroke="#4ADE80" strokeWidth="2" />
            {/* Acid Lake */}
            <rect x="100" y="102" width="124" height="32" rx="4" fill="#14532D" stroke="#22C55E" />
            <text x="162" y="121" textAnchor="middle" fill="#86EFAC" fontSize="8" fontWeight="bold">Sungai Asam (pH 4,1)</text>
            {/* pH Scale Box */}
            <rect x="236" y="30" width="112" height="106" rx="6" fill="#0F172A" stroke="#334155" />
            <text x="292" y="45" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontWeight="bold">SKALA pH</text>
            <rect x="246" y="54" width="92" height="12" rx="3" fill="#EF4444" />
            <text x="292" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold">pH &lt; 5,6 : Hujan Asam</text>
            <rect x="246" y="72" width="92" height="12" rx="3" fill="#22C55E" />
            <text x="292" y="81" textAnchor="middle" fill="#052E16" fontSize="7" fontWeight="bold">pH 7,0 : Netral</text>
            <rect x="246" y="90" width="92" height="12" rx="3" fill="#3B82F6" />
            <text x="292" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold">pH &gt; 7,0 : Basa</text>
            <text x="292" y="122" textAnchor="middle" fill="#FDE047" fontSize="7.5" fontWeight="bold">Penetral: CaCO₃ (Kapur)</text>
          </svg>
        )}

        {visualKey === 'l4_meteor_impact' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Hujan Meteor, Gesekan Atmosfer, dan Kawah Vulkanik">
            <rect width="360" height="150" fill="#120816" />
            <text x="180" y="16" textAnchor="middle" fill="#FB923C" fontSize="9.5" fontWeight="bold">
              PENAMPANG METEOROID → METEOR → METEORIT &amp; KRATER
            </text>
            {/* Outer Space Zone */}
            <rect x="14" y="24" width="106" height="44" rx="5" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.2" />
            <text x="67" y="40" textAnchor="middle" fill="#E0E7FF" fontSize="8" fontWeight="bold">1. Luar Atmosfer</text>
            <text x="67" y="54" textAnchor="middle" fill="#A5B4FC" fontSize="7.5">Meteoroid (Batu Dingin)</text>
            {/* Atmospheric Friction Zone */}
            <path d="M 122 46 L 142 56" stroke="#F97316" strokeWidth="2.5" />
            <polygon points="140,51 148,59 137,59" fill="#F97316" />
            <rect x="148" y="34" width="112" height="44" rx="5" fill="#431407" stroke="#F97316" strokeWidth="1.5" />
            <text x="204" y="50" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">2. Gesekan Atmosfer</text>
            <text x="204" y="64" textAnchor="middle" fill="#FDBA74" fontSize="7.5">Meteor Bercahaya (Ablasi)</text>
            {/* Impact Crater */}
            <path d="M 244 82 L 266 98" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="3 2" />
            <rect x="18" y="96" width="324" height="42" rx="4" fill="#292524" stroke="#57534E" />
            <path d="M 226 96 L 246 122 L 296 122 L 316 96 Z" fill="#1C1917" stroke="#EA580C" strokeWidth="1.5" />
            <circle cx="271" cy="113" r="8" fill="#F97316" />
            <circle cx="271" cy="113" r="4" fill="#FEF08A" />
            <text x="114" y="114" textAnchor="middle" fill="#FED7AA" fontSize="8" fontWeight="bold">3. Sisa Tiba di Permukaan = METEORIT</text>
            <text x="114" y="128" textAnchor="middle" fill="#FCA5A5" fontSize="7.5">Membentuk kawah tumbukan &amp; gelombang kejut</text>
          </svg>
        )}

        {visualKey === 'l4_canopy_layers' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Stratifikasi Hutan Kanopi Zamrud">
            <rect width="360" height="150" fill="#051B14" />
            <text x="180" y="16" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="bold">
              LAPISAN HUTAN KANOPI ZAMRUD &amp; INTENSITAS CAHAYA
            </text>
            <rect x="20" y="26" width="320" height="24" rx="4" fill="#065F46" stroke="#34D399" />
            <text x="180" y="41" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">1. Lapisan Emergen (&gt;40m · Cahaya 100%)</text>
            <rect x="20" y="54" width="320" height="26" rx="4" fill="#047857" stroke="#10B981" />
            <text x="180" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">2. Lapisan Kanopi Utama (25-40m · Menyerap 80% Cahaya)</text>
            <rect x="20" y="84" width="320" height="24" rx="4" fill="#115E59" stroke="#2DD4BF" />
            <text x="180" y="99" textAnchor="middle" fill="#CCFBF1" fontSize="8" fontWeight="bold">3. Lapisan Understory (Tumbuhan Tahan Teduh)</text>
            <rect x="20" y="112" width="320" height="26" rx="4" fill="#292524" stroke="#A8A29E" />
            <text x="180" y="128" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="bold">4. Lantai Hutan (&lt;2% Cahaya · Serasah &amp; Jamur)</text>
          </svg>
        )}

        {visualKey === 'l5_solar_coast' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Pesisir Mercusuar Surya">
            <rect width="360" height="150" fill="#171024" />
            <text x="180" y="17" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="bold">
              ALUR KONVERSI ENERGI MERCUSUAR SURYA PESISIR
            </text>
            <circle cx="44" cy="64" r="18" fill="#FACC15" />
            <text x="44" y="67" textAnchor="middle" fill="#0F172A" fontSize="7.5" fontWeight="bold">Foton</text>
            <path d="M 65 64 L 84 64" stroke="#FDE047" strokeWidth="2" />
            <rect x="86" y="42" width="70" height="44" rx="5" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="121" y="61" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="bold">Panel Surya</text>
            <text x="121" y="73" textAnchor="middle" fill="#7DD3FC" fontSize="7">Arus DC</text>
            <path d="M 158 64 L 176 64" stroke="#38BDF8" strokeWidth="2" />
            <rect x="178" y="42" width="76" height="44" rx="5" fill="#312E81" stroke="#FBBF24" strokeWidth="1.5" />
            <text x="216" y="61" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">Komponen X</text>
            <text x="216" y="73" textAnchor="middle" fill="#FDE68A" fontSize="7">DC → AC</text>
            <path d="M 256 64 L 274 64" stroke="#34D399" strokeWidth="2" />
            <rect x="276" y="42" width="68" height="44" rx="5" fill="#065F46" stroke="#34D399" strokeWidth="1.5" />
            <text x="310" y="61" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">Lampu</text>
            <text x="310" y="73" textAnchor="middle" fill="#A7F3D0" fontSize="7">Mercusuar</text>
            <rect x="20" y="104" width="324" height="30" rx="5" fill="#0F172A" stroke="#334155" />
            <text x="182" y="123" textAnchor="middle" fill="#CBD5E1" fontSize="8">
              Baterai menyimpan energi siang hari untuk penerangan malam di pesisir
            </text>
          </svg>
        )}

        {visualKey === 'l6_prism_crystal' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Dispersi Cahaya Prisma Kristal Kuarsa">
            <rect width="360" height="150" fill="#110921" />
            <text x="180" y="17" textAnchor="middle" fill="#D8B4FE" fontSize="9.5" fontWeight="bold">
              DISPERSI CAHAYA PADA PRISMA KRISTAL KUARSA
            </text>
            <line x1="20" y1="88" x2="146" y2="74" stroke="#FFFFFF" strokeWidth="4" />
            <text x="72" y="72" textAnchor="middle" fill="#F8FAFC" fontSize="8">Cahaya Putih</text>
            <polygon points="180,34 130,118 230,118" fill="#4C1D95" fillOpacity="0.6" stroke="#C084FC" strokeWidth="2" />
            <line x1="204" y1="74" x2="325" y2="54" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="206" y1="77" x2="325" y2="68" stroke="#FACC15" strokeWidth="2.5" />
            <line x1="208" y1="80" x2="325" y2="82" stroke="#22C55E" strokeWidth="2.5" />
            <line x1="210" y1="83" x2="325" y2="96" stroke="#3B82F6" strokeWidth="2.5" />
            <line x1="212" y1="86" x2="325" y2="112" stroke="#A855F7" strokeWidth="2.5" />
            <text x="332" y="57" fill="#FCA5A5" fontSize="8" fontWeight="bold">Merah (Deviasi Min)</text>
            <text x="332" y="114" fill="#E9D5FF" fontSize="8" fontWeight="bold">Ungu (Deviasi Maks)</text>
          </svg>
        )}

        {visualKey === 'l7_observatory_orbit' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Orbit Elips Planet Observatorium">
            <rect width="360" height="150" fill="#090D24" />
            <text x="180" y="17" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" fontWeight="bold">
              LINTASAN ORBIT ELIPS PLANET (HUKUM KEPLER)
            </text>
            <ellipse cx="180" cy="84" rx="135" ry="44" fill="none" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="115" cy="84" r="16" fill="#FACC15" />
            <text x="115" y="87" textAnchor="middle" fill="#0F172A" fontSize="7.5" fontWeight="bold">Matahari</text>
            <circle cx="45" cy="84" r="7" fill="#38BDF8" />
            <text x="45" y="104" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontWeight="bold">Titik A (Terdekat)</text>
            <circle cx="315" cy="84" r="7" fill="#34D399" />
            <text x="315" y="104" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontWeight="bold">Titik B (Terjauh)</text>
            <text x="180" y="142" textAnchor="middle" fill="#CBD5E1" fontSize="8">
              Kecepatan orbit planet paling tinggi saat melintas dekat Matahari
            </text>
          </svg>
        )}

        {visualKey === 'l8_smart_grid' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Smart Grid Kota Kaca Harmoni">
            <rect width="360" height="150" fill="#061621" />
            <text x="180" y="17" textAnchor="middle" fill="#22D3EE" fontSize="9.5" fontWeight="bold">
              ARSITEKTUR SMART GRID KOTA KACA HARMONI
            </text>
            <rect x="20" y="34" width="90" height="36" rx="5" fill="#0F172A" stroke="#FACC15" />
            <text x="65" y="50" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">PLTS Atap</text>
            <text x="65" y="62" textAnchor="middle" fill="#CBD5E1" fontSize="7">Pembangkit Terdistribusi</text>
            <rect x="135" y="34" width="90" height="36" rx="5" fill="#0F172A" stroke="#22D3EE" />
            <text x="180" y="50" textAnchor="middle" fill="#67E8F9" fontSize="8" fontWeight="bold">Meter Dua Arah</text>
            <text x="180" y="62" textAnchor="middle" fill="#CBD5E1" fontSize="7">Kirim &amp; Terima Daya</text>
            <rect x="250" y="34" width="90" height="36" rx="5" fill="#0F172A" stroke="#34D399" />
            <text x="295" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontWeight="bold">Baterai Kota</text>
            <text x="295" y="62" textAnchor="middle" fill="#CBD5E1" fontSize="7">Penyeimbang Beban</text>
            <line x1="110" y1="52" x2="135" y2="52" stroke="#38BDF8" strokeWidth="2" />
            <line x1="225" y1="52" x2="250" y2="52" stroke="#34D399" strokeWidth="2" />
            <rect x="65" y="92" width="230" height="40" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
            <text x="180" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">Pusat Kendali Sensor AI</text>
            <text x="180" y="123" textAnchor="middle" fill="#BAE6FD" fontSize="7.5">Menyalurkan surplus daya secara otomatis ke zona puncak</text>
          </svg>
        )}

        {visualKey === 'l9_southern_stars' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Navigasi Rasi Bintang Selatan">
            <rect width="360" height="150" fill="#140D1E" />
            <text x="180" y="17" textAnchor="middle" fill="#FDBA74" fontSize="9.5" fontWeight="bold">
              PETA BINTANG PELAYARAN NUSANTARA — RASI CRUX
            </text>
            {/* Crux Diamond Stars */}
            <circle cx="155" cy="40" r="4" fill="#FEF08A" />
            <circle cx="155" cy="88" r="4.5" fill="#FACC15" />
            <circle cx="132" cy="62" r="4" fill="#FDE047" />
            <circle cx="180" cy="60" r="4" fill="#FDE047" />
            <line x1="155" y1="40" x2="155" y2="128" stroke="#FB923C" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="132" y1="62" x2="180" y2="60" stroke="#FB923C" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="155" y="141" textAnchor="middle" fill="#FDBA74" fontSize="8.5" fontWeight="bold">
              ↓ Memanjang 4,5x ke Titik Kaki Langit Selatan
            </text>
            <rect x="218" y="42" width="124" height="62" rx="6" fill="#1E1B4B" stroke="#FB923C" />
            <text x="280" y="61" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">Rasi Pari / Gubuk Penceng</text>
            <text x="280" y="76" textAnchor="middle" fill="#CBD5E1" fontSize="7.5">Penunjuk arah mata angin</text>
            <text x="280" y="89" textAnchor="middle" fill="#FDBA74" fontSize="7.5">bagi pelaut tradisional</text>
          </svg>
        )}

        {visualKey === 'l10_carbon_cycle' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Siklus Karbon Global">
            <rect width="360" height="150" fill="#111008" />
            <text x="180" y="17" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="bold">
              KESEIMBANGAN SIKLUS KARBON GLOBAL (CO₂)
            </text>
            <rect x="115" y="26" width="130" height="26" rx="5" fill="#1E293B" stroke="#FACC15" />
            <text x="180" y="42" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">Atmosfer (Reservoir CO₂)</text>
            <rect x="22" y="86" width="96" height="44" rx="5" fill="#064E3B" stroke="#34D399" />
            <text x="70" y="105" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">Hutan &amp; Fitoplankton</text>
            <text x="70" y="118" textAnchor="middle" fill="#A7F3D0" fontSize="7">Menyerap CO₂ (Sink)</text>
            <rect x="132" y="86" width="96" height="44" rx="5" fill="#0C4A6E" stroke="#38BDF8" />
            <text x="180" y="105" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="bold">Samudra Dalam</text>
            <text x="180" y="118" textAnchor="middle" fill="#BAE6FD" fontSize="7">Penyangga Karbonat</text>
            <rect x="242" y="86" width="96" height="44" rx="5" fill="#7F1D1D" stroke="#F87171" />
            <text x="290" y="105" textAnchor="middle" fill="#FEF2F2" fontSize="8" fontWeight="bold">Pembakaran Fosil</text>
            <text x="290" y="118" textAnchor="middle" fill="#FECACA" fontSize="7">Emisi Berlebih (Source)</text>
            <path d="M 128 54 L 74 84" stroke="#34D399" strokeWidth="2" />
            <path d="M 180 54 L 180 84" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 290 84 L 234 54" stroke="#F87171" strokeWidth="2" />
          </svg>
        )}

        {visualKey === 'l5_desert_adaptation' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Adaptasi Flora dan Fauna Gurun">
            <rect width="360" height="150" fill="#1C1408" />
            <text x="180" y="16" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="bold">
              ADAPTASI BIOMA GURUN MESIR (KAKTUS, ULAR &amp; BURUNG BANGKAI)
            </text>
            {/* Cactus Box */}
            <rect x="16" y="26" width="104" height="110" rx="6" fill="#064E3B" stroke="#34D399" />
            <rect x="61" y="42" width="14" height="44" rx="4" fill="#22C55E" />
            <rect x="49" y="52" width="10" height="14" rx="2" fill="#22C55E" />
            <rect x="77" y="48" width="10" height="14" rx="2" fill="#22C55E" />
            <text x="68" y="102" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">Kaktus Gurun</text>
            <text x="68" y="114" textAnchor="middle" fill="#A7F3D0" fontSize="7">Daun → Duri (Hemat Air)</text>
            <text x="68" y="125" textAnchor="middle" fill="#FDE047" fontSize="7">Batang Sukulen</text>
            {/* Desert Snake Box */}
            <rect x="128" y="26" width="104" height="110" rx="6" fill="#451A03" stroke="#F59E0B" />
            <path d="M 146 72 Q 165 54 180 72 T 212 68" fill="none" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
            <circle cx="212" cy="67" r="4" fill="#F59E0B" />
            <text x="180" y="102" textAnchor="middle" fill="#FEF3C7" fontSize="8" fontWeight="bold">Ular Gurun</text>
            <text x="180" y="114" textAnchor="middle" fill="#FDE68A" fontSize="7">Bersembunyi di Pasir</text>
            <text x="180" y="125" textAnchor="middle" fill="#FB923C" fontSize="7">Sisik Pelindung Penguapan</text>
            {/* Vulture Box */}
            <rect x="240" y="26" width="104" height="110" rx="6" fill="#1E293B" stroke="#94A3B8" />
            <path d="M 262 62 Q 292 42 322 62 Q 292 56 262 62 Z" fill="#475569" stroke="#CBD5E1" />
            <circle cx="292" cy="64" r="5" fill="#78350F" />
            <text x="292" y="102" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="bold">Burung Bangkai</text>
            <text x="292" y="114" textAnchor="middle" fill="#CBD5E1" fontSize="7">Sayap Lebar Melayang</text>
            <text x="292" y="125" textAnchor="middle" fill="#FDE047" fontSize="7">Pengurai Bangkai Gurun</text>
          </svg>
        )}

        {visualKey === 'l5_nile_civilization' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Peradaban Sungai Nil dan Piramida">
            <rect width="360" height="150" fill="#2A1C0A" />
            <text x="180" y="16" textAnchor="middle" fill="#FACC15" fontSize="9.5" fontWeight="bold">
              GEOGRAFI PERADABAN MESIR KUNO &amp; SUNGAI NIL
            </text>
            {/* Desert & Nile */}
            <rect x="18" y="28" width="324" height="106" rx="6" fill="#78350F" stroke="#D97706" />
            <path d="M 150 134 C 155 100 136 74 148 28 L 176 28 C 166 74 186 100 180 134 Z" fill="#0284C7" />
            <path d="M 142 134 L 150 134 L 148 28 L 136 28 Z" fill="#15803D" />
            <path d="M 180 134 L 190 134 L 188 28 L 176 28 Z" fill="#15803D" />
            {/* Pyramids */}
            <polygon points="74,98 104,50 134,98" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.2" />
            <polygon points="44,104 66,68 88,104" fill="#D97706" />
            <text x="86" y="118" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Piramida Giza</text>
            <rect x="206" y="42" width="122" height="78" rx="5" fill="#0F172A" stroke="#38BDF8" />
            <text x="267" y="59" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontWeight="bold">Manfaat Luapan Nil</text>
            <text x="267" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="7">1. Lumpur Aluvial Subur</text>
            <text x="267" y="87" textAnchor="middle" fill="#E2E8F0" fontSize="7">2. Irigasi Lahan Gandum</text>
            <text x="267" y="100" textAnchor="middle" fill="#E2E8F0" fontSize="7">3. Jalur Kapal Logistik</text>
          </svg>
        )}

        {visualKey === 'l5_pyramid_geometry' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Geometri dan Pusat Massa Piramida">
            <rect width="360" height="150" fill="#1B1307" />
            <text x="180" y="16" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="bold">
              STRUKTUR GEOMETRI &amp; KESTABILAN PIRAMIDA MESIR
            </text>
            <polygon points="48,124 128,34 208,124" fill="#D97706" stroke="#FEF08A" strokeWidth="1.8" />
            <line x1="128" y1="34" x2="128" y2="124" stroke="#FEF08A" strokeDasharray="3 2" strokeWidth="1.5" />
            <circle cx="128" cy="100" r="6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="128" y="138" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="bold">Alas Persegi Luas (Pondasi Kuat)</text>
            <rect x="220" y="38" width="124" height="84" rx="6" fill="#0F172A" stroke="#F59E0B" />
            <text x="282" y="56" textAnchor="middle" fill="#FACC15" fontSize="8" fontWeight="bold">Titik Merah: Pusat Massa</text>
            <text x="282" y="72" textAnchor="middle" fill="#E2E8F0" fontSize="7.2">Berada di ~1/4 tinggi dasar</text>
            <text x="282" y="88" textAnchor="middle" fill="#A7F3D0" fontSize="7.2">Beban batu menekan rata</text>
            <text x="282" y="101" textAnchor="middle" fill="#A7F3D0" fontSize="7.2">Tahan getaran &amp; badai pasir</text>
          </svg>
        )}

        {visualKey === 'l5_mirage_optics' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Optika Fatamorgana di Gurun Pasir">
            <rect width="360" height="150" fill="#0B1628" />
            <text x="180" y="16" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="bold">
              PEMBELOKAN CAHAYA &amp; FATAMORGANA DI ATAS PASIR PANAS
            </text>
            {/* Sky cool layer */}
            <rect x="20" y="26" width="320" height="38" fill="#0C4A6E" />
            <text x="180" y="42" textAnchor="middle" fill="#E0F2FE" fontSize="7.5">Udara Lebih Sejuk (Indeks Bias Lebih Besar)</text>
            {/* Hot sand layer */}
            <rect x="20" y="64" width="320" height="36" fill="#7C2D12" />
            <text x="180" y="79" textAnchor="middle" fill="#FED7AA" fontSize="7.5">Lapisan Udara Sangat Panas (Kerapatan Rendah)</text>
            <rect x="20" y="100" width="320" height="36" fill="#D97706" />
            <text x="180" y="122" textAnchor="middle" fill="#FEFCE8" fontSize="8" fontWeight="bold">Permukaan Pasir Gurun Terik (&gt;55°C)</text>
            {/* Curved Light Ray */}
            <path d="M 48 40 Q 175 104 304 54" fill="none" stroke="#FACC15" strokeWidth="2.5" />
            <line x1="175" y1="90" x2="304" y2="54" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="308" cy="52" r="7" fill="#E2E8F0" />
            <text x="308" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold">Pengamat</text>
          </svg>
        )}

        {visualKey === 'l5_sandstorm_erosion' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Profil Ketinggian Badai Pasir dan Tempat Berlindung">
            <rect width="360" height="150" fill="#1C1206" />
            <text x="180" y="16" textAnchor="middle" fill="#FDBA74" fontSize="9.5" fontWeight="bold">
              PROFIL BADAI PASIR MENERJANG &amp; ZONA BERLINDUNG TINGGI
            </text>
            {/* 3-tier platform visual */}
            <rect x="20" y="114" width="320" height="24" fill="#92400E" />
            <rect x="130" y="78" width="84" height="12" fill="#B45309" stroke="#FDE68A" />
            <rect x="224" y="40" width="110" height="14" fill="#10B981" stroke="#ECFDF5" strokeWidth="1.5" />
            <text x="279" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="7.5" fontWeight="bold">PLATFORM TERTINGGI (AMAN)</text>
            {/* Dense Saltation Zone at Bottom/Mid */}
            <rect x="24" y="56" width="194" height="56" fill="#F59E0B" fillOpacity="0.32" stroke="#F59E0B" strokeDasharray="4 2" />
            <path d="M 190 86 L 52 86" stroke="#FEF08A" strokeWidth="2.5" />
            <polygon points="54,81 42,86 54,91" fill="#FEF08A" />
            <path d="M 195 104 L 48 104" stroke="#FB923C" strokeWidth="2.5" />
            <polygon points="50,99 38,104 50,109" fill="#FB923C" />
            <text x="120" y="71" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Zona Saltasi Pasir Padat (Bahaya)</text>
          </svg>
        )}

        {visualKey === 'l5_nile_trade' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Arah Angin dan Arus Sungai Nil dalam Perdagangan Kuno">
            <rect width="360" height="150" fill="#101827" />
            <text x="180" y="16" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="bold">
              NAVIGASI DUA ARAH PERDAGANGAN SUNGAI NIL KUNO
            </text>
            <rect x="24" y="34" width="144" height="96" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
            <text x="96" y="50" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="bold">Utara (Delta / Hilir)</text>
            <text x="96" y="122" textAnchor="middle" fill="#FDE047" fontSize="8" fontWeight="bold">Selatan (Nubia / Hulu)</text>
            <path d="M 62 108 L 62 64" stroke="#38BDF8" strokeWidth="3" />
            <polygon points="57,66 62,56 67,66" fill="#38BDF8" />
            <text x="40" y="88" fill="#BAE6FD" fontSize="7" fontWeight="bold">Arus</text>
            <path d="M 130 60 L 130 104" stroke="#FACC15" strokeWidth="3" />
            <polygon points="125,102 130,112 135,102" fill="#FACC15" />
            <text x="148" y="88" fill="#FEF08A" fontSize="7" fontWeight="bold">Angin</text>
            <rect x="182" y="34" width="154" height="96" rx="6" fill="#1E293B" stroke="#F59E0B" />
            <text x="259" y="55" textAnchor="middle" fill="#FDE047" fontSize="8" fontWeight="bold">Sistem Pelayaran</text>
            <text x="259" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="7.2">Ke Utara: Ikuti arus sungai</text>
            <text x="259" y="92" textAnchor="middle" fill="#E2E8F0" fontSize="7.2">Ke Selatan: Bentangkan layar</text>
            <text x="259" y="109" textAnchor="middle" fill="#A7F3D0" fontSize="7.2">ditiup angin utara-ke-selatan</text>
          </svg>
        )}

        {visualKey === 'l5_radiocarbon_decay' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Kurva Peluruhan Radiokarbon C-14 Artefak Mesir">
            <rect width="360" height="150" fill="#0B1220" />
            <text x="180" y="16" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontWeight="bold">
              KURVA PELURUHAN RADIOKARBON C-14 (t½ ≈ 5.730 TAHUN)
            </text>
            <line x1="48" y1="30" x2="48" y2="122" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="48" y1="122" x2="326" y2="122" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M 48 38 Q 112 84 185 103 T 320 119" fill="none" stroke="#FACC15" strokeWidth="2.5" />
            <circle cx="48" cy="38" r="4" fill="#38BDF8" />
            <text x="72" y="42" fill="#BAE6FD" fontSize="7.5">100% (t = 0)</text>
            <circle cx="116" cy="79" r="4.5" fill="#EF4444" stroke="#FFFFFF" />
            <line x1="48" y1="79" x2="116" y2="79" stroke="#F87171" strokeDasharray="3 2" />
            <line x1="116" y1="79" x2="116" y2="122" stroke="#F87171" strokeDasharray="3 2" />
            <text x="176" y="76" fill="#FCA5A5" fontSize="8" fontWeight="bold">50% C-14 Tersisa = 1 × t½</text>
            <text x="116" y="135" textAnchor="middle" fill="#FDE047" fontSize="7.5" fontWeight="bold">5.730 th</text>
            <text x="202" y="135" textAnchor="middle" fill="#94A3B8" fontSize="7.5">11.460 th (25%)</text>
          </svg>
        )}

        {visualKey === 'l5_muon_pyramid' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Pemindaian Muon Piramida Besar">
            <rect width="360" height="150" fill="#130D1E" />
            <text x="180" y="16" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="bold">
              MUOGRAFI PIRAMIDA: DETEKSI RONGGA TANPA MERUSAK BATU
            </text>
            <polygon points="70,128 165,30 260,128" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
            <rect x="148" y="78" width="44" height="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="170" y="90" textAnchor="middle" fill="#7DD3FC" fontSize="7" fontWeight="bold">Rongga</text>
            {/* Cosmic muons */}
            <line x1="112" y1="22" x2="112" y2="128" stroke="#F87171" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="170" y1="22" x2="170" y2="128" stroke="#34D399" strokeWidth="2.5" />
            <rect x="92" y="130" width="150" height="12" fill="#1E293B" stroke="#34D399" />
            <text x="167" y="139" textAnchor="middle" fill="#A7F3D0" fontSize="7" fontWeight="bold">Detektor Muon (Fluks Tinggi di Garis Hijau)</text>
            <rect x="266" y="42" width="84" height="72" rx="5" fill="#0F172A" stroke="#475569" />
            <text x="308" y="60" textAnchor="middle" fill="#F87171" fontSize="7">Batu Padat:</text>
            <text x="308" y="71" textAnchor="middle" fill="#CBD5E1" fontSize="6.8">Banyak Muon Terserap</text>
            <text x="308" y="90" textAnchor="middle" fill="#34D399" fontSize="7">Rongga Udara:</text>
            <text x="308" y="101" textAnchor="middle" fill="#CBD5E1" fontSize="6.8">Lebih Banyak Lolos</text>
          </svg>
        )}

        {visualKey === 'l5_desert_socioecon' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Hidropolitik Sungai Nil dan Ketahanan Wilayah Gurun">
            <rect width="360" height="150" fill="#081520" />
            <text x="180" y="16" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontWeight="bold">
              HIDROPOLITIK CEKUNGAN SUNGAI NIL LINTAS NEGARA
            </text>
            <rect x="22" y="34" width="94" height="50" rx="6" fill="#1E3A8A" stroke="#60A5FA" />
            <text x="69" y="54" textAnchor="middle" fill="#EFF6FF" fontSize="8" fontWeight="bold">Negara Hulu</text>
            <text x="69" y="68" textAnchor="middle" fill="#BFDBFE" fontSize="7">Bendungan &amp; PLTA</text>
            <path d="M 118 59 L 152 59" stroke="#38BDF8" strokeWidth="3" />
            <polygon points="150,54 159,59 150,64" fill="#38BDF8" />
            <rect x="160" y="34" width="86" height="50" rx="6" fill="#0F172A" stroke="#FACC15" />
            <text x="203" y="54" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">Traktat Air</text>
            <text x="203" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="7">Kuota &amp; Data Debit</text>
            <path d="M 248 59 L 272 59" stroke="#34D399" strokeWidth="3" />
            <polygon points="270,54 279,59 270,64" fill="#34D399" />
            <rect x="280" y="34" width="64" height="50" rx="6" fill="#065F46" stroke="#34D399" />
            <text x="312" y="54" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">Hilir (Mesir)</text>
            <text x="312" y="68" textAnchor="middle" fill="#A7F3D0" fontSize="7">Pangan &amp; Kota</text>
            <rect x="22" y="98" width="322" height="36" rx="5" fill="#1E293B" stroke="#334155" />
            <text x="183" y="119" textAnchor="middle" fill="#E2E8F0" fontSize="8">
              Kerja sama hulu-hilir mencegah krisis air, menjaga panen pangan, &amp; stabilitas regional
            </text>
          </svg>
        )}

        {visualKey === 'l6_blood_moon' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Gerhana Bulan Merah dan Hamburan Rayleigh">
            <rect width="360" height="150" fill="#070514" />
            <text x="180" y="16" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="bold">
              PEMBIASAN ATMOSFER BUMI SAAT GERHANA BULAN MERAH (BLOOD MOON)
            </text>
            {/* Sun */}
            <circle cx="38" cy="76" r="18" fill="#FACC15" />
            <text x="38" y="106" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Matahari</text>
            {/* Sun rays split around Earth atmosphere */}
            <line x1="56" y1="68" x2="150" y2="54" stroke="#FDE047" strokeWidth="2" />
            <line x1="56" y1="84" x2="150" y2="98" stroke="#FDE047" strokeWidth="2" />
            {/* Blue scattered out in atmosphere */}
            <line x1="154" y1="54" x2="178" y2="34" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="195" y="34" fill="#7DD3FC" fontSize="7">Biru Terhambur</text>
            {/* Red bent into umbra toward Moon */}
            <line x1="158" y1="56" x2="292" y2="76" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="158" y1="96" x2="292" y2="76" stroke="#EF4444" strokeWidth="2.5" />
            {/* Earth + Atmosphere ring */}
            <circle cx="152" cy="76" r="22" fill="#38BDF8" fillOpacity="0.28" stroke="#7DD3FC" strokeDasharray="3 2" />
            <circle cx="152" cy="76" r="16" fill="#0284C7" stroke="#34D399" strokeWidth="1.5" />
            <text x="152" y="112" textAnchor="middle" fill="#BAE6FD" fontSize="7.5" fontWeight="bold">Bumi + Atmosfer</text>
            {/* Umbra cone shading */}
            <polygon points="164,58 318,64 318,88 164,94" fill="#0F172A" fillOpacity="0.45" />
            {/* Blood Moon inside Umbra */}
            <circle cx="292" cy="76" r="14" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="1.5" />
            <text x="292" y="106" textAnchor="middle" fill="#FCA5A5" fontSize="7.5" fontWeight="bold">Bulan di Umbra</text>
            <text x="180" y="138" textAnchor="middle" fill="#E2E8F0" fontSize="7.2">
              Gelombang merah (λ panjang) dibiaskan atmosfer masuk ke bayangan umbra Bumi
            </text>
          </svg>
        )}

        {visualKey === 'l6_pendulum_energy' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Energi Mekanik Bandul Kampak Ayun">
            <rect width="360" height="150" fill="#0D0818" />
            <text x="180" y="16" textAnchor="middle" fill="#F87171" fontSize="9.5" fontWeight="bold">
              KEKEKALAN ENERGI MEKANIK PADA AYUNAN KAMPAK BANDUL
            </text>
            {/* Pivot */}
            <rect x="166" y="24" width="28" height="8" fill="#64748B" />
            <circle cx="180" cy="30" r="4" fill="#EF4444" />
            {/* Arc */}
            <path d="M 92 78 Q 180 132 268 78" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Left extreme */}
            <line x1="180" y1="30" x2="96" y2="80" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="96" cy="80" r="10" fill="#DC2626" stroke="#FCA5A5" />
            <text x="64" y="66" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Titik A (Maks)</text>
            <text x="64" y="102" textAnchor="middle" fill="#FDBA74" fontSize="7">Ep Maks · Ek = 0</text>
            {/* Lowest bottom */}
            <line x1="180" y1="30" x2="180" y2="108" stroke="#CBD5E1" strokeWidth="2.2" />
            <circle cx="180" cy="108" r="11" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="180" y="132" textAnchor="middle" fill="#6EE7B7" fontSize="7.5" fontWeight="bold">Titik B (Terendah): Ek Maks · Laju Tertinggi</text>
            {/* Right extreme */}
            <line x1="180" y1="30" x2="264" y2="80" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="264" cy="80" r="10" fill="#DC2626" stroke="#FCA5A5" />
            <text x="298" y="66" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Titik C (Maks)</text>
            <text x="298" y="102" textAnchor="middle" fill="#FDBA74" fontSize="7">Ep Maks · Ek = 0</text>
          </svg>
        )}

        {visualKey === 'l7_winter_thermodynamics' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Anomali Air Danau Beku Musim Dingin">
            <rect width="360" height="150" fill="#061224" />
            <text x="180" y="16" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="bold">
              ANOMALI AIR &amp; LAPISAN ES DANAU MUSIM DINGIN
            </text>
            {/* Cold Winter Air */}
            <rect x="20" y="24" width="320" height="22" rx="4" fill="#0F294A" />
            <text x="180" y="38" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="bold">
              Udara Musim Dingin (-10°C)
            </text>
            {/* Floating Surface Ice */}
            <rect x="20" y="48" width="320" height="20" fill="#BAE6FD" stroke="#F8FAFC" strokeWidth="1.5" />
            <text x="180" y="61" textAnchor="middle" fill="#0C4A6E" fontSize="8" fontWeight="bold">
              Lapisan Es Mengapung (0°C · ρ ≈ 0,917 g/cm³)
            </text>
            {/* Liquid Water layers */}
            <rect x="20" y="68" width="320" height="28" fill="#0369A1" />
            <text x="180" y="85" textAnchor="middle" fill="#E0F2FE" fontSize="8">
              Air Permukaan Bawah Es (1°C – 2°C)
            </text>
            <rect x="20" y="96" width="320" height="36" fill="#082F49" />
            <text x="180" y="114" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontWeight="bold">
              Dasar Danau Tetap Cair (4°C · Massa Jenis Air Maksimum)
            </text>
            <text x="180" y="143" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Es mengapung berfungsi sebagai isolator panas sehingga biota air bertahan hidup
            </text>
          </svg>
        )}

        {visualKey === 'l7_fuji_orography' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Gradien Suhu Ketinggian Gunung Fuji">
            <rect width="360" height="150" fill="#050E22" />
            <text x="180" y="16" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontWeight="bold">
              LAPSE RATE SUHU &amp; SALJU ABADI GUNUNG FUJI (3.776 m)
            </text>
            {/* Mountain silhouette */}
            <polygon points="40,128 158,34 202,34 320,128" fill="#1E3A5F" stroke="#475569" />
            {/* Snow cap */}
            <polygon points="105,76 158,34 202,34 255,76 232,70 205,78 180,69 152,78 128,70" fill="#F8FAFC" />
            {/* Altitude markers */}
            <line x1="25" y1="36" x2="155" y2="36" stroke="#38BDF8" strokeDasharray="3 2" />
            <text x="28" y="33" fill="#67E8F9" fontSize="7.5" fontWeight="bold">Puncak ~3.776 m (-8°C)</text>
            <line x1="25" y1="78" x2="105" y2="78" stroke="#94A3B8" strokeDasharray="3 2" />
            <text x="28" y="75" fill="#E2E8F0" fontSize="7.5">Batas Salju ~2.500 m (0°C)</text>
            <line x1="25" y1="124" x2="46" y2="124" stroke="#64748B" strokeDasharray="3 2" />
            <text x="28" y="120" fill="#A7F3D0" fontSize="7.5">Kaki Desa ~500 m (+12°C)</text>
            <text x="180" y="143" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Penurunan suhu udara rata-rata ~0,6°C setiap kenaikan ketinggian 100 meter di troposfer
            </text>
          </svg>
        )}

        {visualKey === 'l8_autumn_pigments' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Perubahan Pigmen Daun Musim Gugur">
            <rect width="360" height="150" fill="#1E0D06" />
            <text x="180" y="17" textAnchor="middle" fill="#FDBA74" fontSize="9.5" fontWeight="bold">
              PERUBAHAN PIGMEN DAUN SAAT MUSIM GUGUR (SENESENSI)
            </text>
            {/* Stage 1: Summer Green */}
            <rect x="16" y="30" width="96" height="92" rx="6" fill="#064E3B" stroke="#10B981" />
            <ellipse cx="64" cy="60" rx="22" ry="14" fill="#16A34A" />
            <text x="64" y="88" textAnchor="middle" fill="#D1FAE5" fontSize="8" fontWeight="bold">Klorofil Dominan</text>
            <text x="64" y="100" textAnchor="middle" fill="#6EE7B7" fontSize="7">Siang panjang &amp; hangat</text>
            <text x="64" y="112" textAnchor="middle" fill="#A7F3D0" fontSize="7">(Hijau Fotosintesis)</text>

            <path d="M 116 74 L 128 74" stroke="#FBBF24" strokeWidth="2" />
            <polygon points="128,70 134,74 128,78" fill="#FBBF24" />

            {/* Stage 2: Early Autumn */}
            <rect x="134" y="30" width="96" height="92" rx="6" fill="#451A03" stroke="#F59E0B" />
            <ellipse cx="182" cy="60" rx="22" ry="14" fill="#F59E0B" />
            <text x="182" y="88" textAnchor="middle" fill="#FEF3C7" fontSize="8" fontWeight="bold">Klorofil Terurai</text>
            <text x="182" y="100" textAnchor="middle" fill="#FDE047" fontSize="7">Karotenoid &amp; Xantofil</text>
            <text x="182" y="112" textAnchor="middle" fill="#FDBA74" fontSize="7">(Kuning - Jingga Tampak)</text>

            <path d="M 234 74 L 246 74" stroke="#F87171" strokeWidth="2" />
            <polygon points="246,70 252,74 246,78" fill="#F87171" />

            {/* Stage 3: Late Autumn Red & Absisi */}
            <rect x="252" y="30" width="96" height="92" rx="6" fill="#450A0A" stroke="#EF4444" />
            <ellipse cx="300" cy="60" rx="22" ry="14" fill="#DC2626" />
            <text x="300" y="88" textAnchor="middle" fill="#FEE2E2" fontSize="8" fontWeight="bold">Antosianin &amp; Absisi</text>
            <text x="300" y="100" textAnchor="middle" fill="#FCA5A5" fontSize="7">Gula terperangkap &amp; etilen</text>
            <text x="300" y="112" textAnchor="middle" fill="#FECACA" fontSize="7">(Merah -&gt; Daun Gugur)</text>

            <text x="180" y="139" textAnchor="middle" fill="#FDE68A" fontSize="7.2">
              Hari memendek &amp; suhu dingin memicu lapisan gabus (absisi) agar pohon hemat air selama musim dingin
            </text>
          </svg>
        )}

        {visualKey === 'l8_seasonal_tilt' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Kemiringan Sumbu Bumi dan Ekuinoks Musim Gugur">
            <rect width="360" height="150" fill="#120906" />
            <text x="180" y="17" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="bold">
              REVOLUSI BUMI (23,5°) &amp; EKUINOKS MUSIM GUGUR
            </text>
            {/* Sun center */}
            <circle cx="180" cy="76" r="20" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
            <text x="180" y="79" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="bold">MATAHARI</text>
            {/* Orbit */}
            <ellipse cx="180" cy="76" rx="118" ry="42" fill="none" stroke="#9A3412" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Left Earth (June) */}
            <circle cx="62" cy="76" r="12" fill="#0284C7" stroke="#E0F2FE" />
            <line x1="56" y1="62" x2="68" y2="90" stroke="#FACC15" strokeWidth="1.5" />
            <text x="62" y="105" textAnchor="middle" fill="#7DD3FC" fontSize="7.2">Juni (Panas Utara)</text>
            {/* Top Earth (Sept Autumn Equinox) */}
            <circle cx="180" cy="34" r="12" fill="#EA580C" stroke="#FEF08A" strokeWidth="1.5" />
            <text x="242" y="37" fill="#FDBA74" fontSize="8" fontWeight="bold">~22-23 Sept: Ekuinoks Gugur</text>
            {/* Right Earth (Dec) */}
            <circle cx="298" cy="76" r="12" fill="#38BDF8" stroke="#E0F2FE" />
            <line x1="292" y1="62" x2="304" y2="90" stroke="#FACC15" strokeWidth="1.5" />
            <text x="298" y="105" textAnchor="middle" fill="#BAE6FD" fontSize="7.2">Desember (Dingin Utara)</text>
            <text x="180" y="138" textAnchor="middle" fill="#FDE68A" fontSize="7.2">
              Saat ekuinoks musim gugur, matahari tepat di khatulistiwa sehingga lama siang &amp; malam ~12 jam
            </text>
          </svg>
        )}

        {visualKey === 'l9_black_eclipse' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Gerhana dan Lintasan Bayangan Umbra Penumbra">
            <rect width="360" height="150" fill="#040814" />
            <text x="180" y="16" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontWeight="bold">
              POSISI MATAHARI – BUMI – BULAN &amp; BAYANGAN UMBRA
            </text>
            {/* Sun */}
            <circle cx="42" cy="76" r="22" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
            <text x="42" y="108" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">MATAHARI</text>
            {/* Umbra cone rays */}
            <polygon points="42,54 156,64 292,70 292,82 156,88 42,98" fill="rgba(45, 212, 191, 0.1)" />
            <polygon points="156,64 295,71 295,81 156,88" fill="#020617" opacity="0.88" />
            {/* Earth */}
            <circle cx="156" cy="76" r="14" fill="#0EA5E9" stroke="#99F6E4" strokeWidth="1.5" />
            <text x="156" y="103" textAnchor="middle" fill="#7DD3FC" fontSize="7.5" fontWeight="bold">BUMI</text>
            {/* Eclipsed Moon in Umbra */}
            <circle cx="268" cy="76" r="11" fill="#030712" stroke="#5EEAD4" strokeWidth="2" />
            <text x="268" y="102" textAnchor="middle" fill="#99F6E4" fontSize="7.5" fontWeight="bold">BULAN (Umbra)</text>
            <text x="225" y="57" textAnchor="middle" fill="#CBD5E1" fontSize="7">Bayangan Inti (Umbra)</text>
            <text x="180" y="136" textAnchor="middle" fill="#A7F3D0" fontSize="7.2">
              Saat posisi sejajar, Bumi menghalangi cahaya matahari langsung sehingga piringan Bulan masuk bayangan umbra
            </text>
          </svg>
        )}

        {visualKey === 'l9_aurora_magnetosphere' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Pembentukan Aurora Borealis di Kutub Magnet Bumi">
            <rect width="360" height="150" fill="#030916" />
            <text x="180" y="16" textAnchor="middle" fill="#2DD4BF" fontSize="9.5" fontWeight="bold">
              MEKANISME AURORA BOREALIS (ANGIN SURYA &amp; MAGNETOSFER)
            </text>
            {/* Solar wind particles */}
            <line x1="18" y1="54" x2="112" y2="62" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1="18" y1="76" x2="108" y2="76" stroke="#FBBF24" strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1="18" y1="98" x2="112" y2="90" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="58" y="42" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Angin Surya (Ion &amp; e⁻)</text>
            {/* Magnetosphere lines */}
            <ellipse cx="220" cy="76" rx="84" ry="44" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 3" />
            <ellipse cx="220" cy="76" rx="54" ry="30" fill="none" stroke="#14B8A6" strokeWidth="1.2" />
            {/* Earth */}
            <circle cx="220" cy="76" r="22" fill="#1D4ED8" stroke="#99F6E4" strokeWidth="1.4" />
            {/* North Pole Aurora ring */}
            <ellipse cx="220" cy="54" rx="14" ry="5" fill="none" stroke="#34D399" strokeWidth="3" />
            <ellipse cx="220" cy="51" rx="10" ry="3.5" fill="none" stroke="#A855F7" strokeWidth="2" />
            <text x="296" y="46" textAnchor="middle" fill="#6EE7B7" fontSize="7.5" fontWeight="bold">O₂ → Hijau-Teal</text>
            <text x="296" y="58" textAnchor="middle" fill="#D8B4FE" fontSize="7.5" fontWeight="bold">N₂ → Biru-Ungu</text>
            <text x="180" y="137" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Medan magnet Bumi mengarahkan partikel bermuatan surya ke kutub hingga mengeksitasi gas atmosfer atas
            </text>
          </svg>
        )}

        {visualKey === 'l9_fog_condensation' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Terjadinya Kabut Radiasi Malam Hari">
            <rect width="360" height="150" fill="#06121A" />
            <text x="180" y="16" textAnchor="middle" fill="#99F6E4" fontSize="9.5" fontWeight="bold">
              PEMBENTUKAN KABUT RADIASI &amp; TITIK EMBUN MALAM HARI
            </text>
            {/* Cold ground */}
            <rect x="20" y="106" width="320" height="22" rx="4" fill="#134E4A" />
            <text x="180" y="120" textAnchor="middle" fill="#CCFBF1" fontSize="8" fontWeight="bold">
              Permukaan Hutan Melepas Kalor Malam Hari (Suhu Turun ≤ Titik Embun)
            </text>
            {/* Fog droplets band */}
            <rect x="24" y="64" width="312" height="38" rx="10" fill="rgba(153, 246, 228, 0.18)" stroke="#2DD4BF" strokeDasharray="3 2" />
            <circle cx="88" cy="83" r="6" fill="#5EEAD4" opacity="0.7" />
            <circle cx="135" cy="78" r="7" fill="#99F6E4" opacity="0.75" />
            <circle cx="182" cy="85" r="6" fill="#5EEAD4" opacity="0.7" />
            <circle cx="228" cy="79" r="7" fill="#99F6E4" opacity="0.75" />
            <circle cx="274" cy="84" r="6" fill="#5EEAD4" opacity="0.7" />
            <text x="180" y="54" textAnchor="middle" fill="#A7F3D0" fontSize="8" fontWeight="bold">
              Uap Air Terkondensasi Menjadi Tetes Air Mikro (Kabut / RH ≈ 100%)
            </text>
            <text x="180" y="142" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Kabut menghamburkan cahaya lentera (Efek Tyndall) sehingga jarak pandang menurun
            </text>
          </svg>
        )}

        {visualKey === 'l10_carbon_cycle' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Keseimbangan Siklus Karbon Global">
            <rect width="360" height="150" fill="#0A061C" />
            <text x="180" y="16" textAnchor="middle" fill="#FACC15" fontSize="9.5" fontWeight="bold">
              SIKLUS KARBON GLOBAL: SOURCE (EMISI) VS SINK (PENYERAP)
            </text>
            {/* Atmosphere Box */}
            <rect x="115" y="25" width="130" height="24" rx="5" fill="#312E81" stroke="#A78BFA" />
            <text x="180" y="40" textAnchor="middle" fill="#F5F3FF" fontSize="8" fontWeight="bold">
              Atmosfer (CO₂ &amp; CH₄)
            </text>
            {/* Source (Fossil & Volcano) */}
            <rect x="20" y="76" width="102" height="44" rx="5" fill="#7F1D1D" stroke="#F87171" />
            <text x="71" y="95" textAnchor="middle" fill="#FEE2E2" fontSize="8" fontWeight="bold">Source (Pelepasan)</text>
            <text x="71" y="109" textAnchor="middle" fill="#FECACA" fontSize="7">Fosil &amp; Respirasi</text>
            <line x1="71" y1="75" x2="128" y2="50" stroke="#F97316" strokeWidth="2.4" />
            <polygon points="124,47 134,47 129,56" fill="#F97316" />
            {/* Forest Sink */}
            <rect x="132" y="76" width="96" height="44" rx="5" fill="#065F46" stroke="#34D399" />
            <text x="180" y="95" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="bold">Sink Darat (Hutan)</text>
            <text x="180" y="109" textAnchor="middle" fill="#A7F3D0" fontSize="7">Fotosintesis CO₂</text>
            <line x1="180" y1="50" x2="180" y2="74" stroke="#34D399" strokeWidth="2.4" />
            <polygon points="175,70 185,70 180,77" fill="#34D399" />
            {/* Ocean Sink */}
            <rect x="238" y="76" width="102" height="44" rx="5" fill="#0C4A6E" stroke="#38BDF8" />
            <text x="289" y="95" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="bold">Sink Laut (Samudra)</text>
            <text x="289" y="109" textAnchor="middle" fill="#BAE6FD" fontSize="7">Fitoplankton &amp; Karbonat</text>
            <line x1="236" y1="49" x2="286" y2="74" stroke="#38BDF8" strokeWidth="2.4" />
            <polygon points="282,76 290,76 289,68" fill="#38BDF8" />
            <text x="180" y="138" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Jika Source melebihi kapasitas Sink, CO₂ atmosfer menumpuk memicu pemanasan &amp; pengasaman laut
            </text>
          </svg>
        )}

        {visualKey === 'l10_crystal_refraction' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Dispersi dan Pembiasan Cahaya pada Prisma Kristal">
            <rect width="360" height="150" fill="#0B0720" />
            <text x="180" y="16" textAnchor="middle" fill="#C4B5FD" fontSize="9.5" fontWeight="bold">
              DISPERSI &amp; PEMBIASAN CAHAYA MELALUI KRISTAL KERAJAAN NAGA
            </text>
            {/* Incoming White Ray */}
            <line x1="24" y1="78" x2="146" y2="68" stroke="#FFFFFF" strokeWidth="3" />
            <text x="72" y="62" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="bold">Cahaya Putih</text>
            {/* Crystal Prism */}
            <polygon points="180,30 132,110 228,110" fill="rgba(167, 139, 250, 0.25)" stroke="#A855F7" strokeWidth="2" />
            <text x="180" y="102" textAnchor="middle" fill="#DDD6FE" fontSize="7.5" fontWeight="bold">Kristal (n &gt; 1)</text>
            {/* Refracted & Dispersed Rays */}
            <line x1="205" y1="68" x2="322" y2="56" stroke="#EF4444" strokeWidth="2.4" />
            <line x1="207" y1="74" x2="322" y2="75" stroke="#FACC15" strokeWidth="2.2" />
            <line x1="209" y1="80" x2="322" y2="94" stroke="#38BDF8" strokeWidth="2.2" />
            <line x1="211" y1="85" x2="322" y2="112" stroke="#A855F7" strokeWidth="2.4" />
            <text x="304" y="48" textAnchor="end" fill="#FCA5A5" fontSize="7.2" fontWeight="bold">Merah (Deviasi Min)</text>
            <text x="304" y="124" textAnchor="end" fill="#E9D5FF" fontSize="7.2" fontWeight="bold">Ungu (Deviasi Maks)</text>
            <text x="180" y="140" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Frekuensi tinggi (ungu/biru) memiliki indeks bias lebih besar sehingga dibelokkan paling tajam
            </text>
          </svg>
        )}

        {visualKey === 'l10_phoenix_thermodynamics' && (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40" role="img" aria-label="Diagram Konveksi Termal dan Perpindahan Kalor">
            <rect width="360" height="150" fill="#14081E" />
            <text x="180" y="16" textAnchor="middle" fill="#FDBA74" fontSize="9.5" fontWeight="bold">
              MEKANISME ARUS KONVEKSI UDARA PANAS &amp; RADIASI TERMAL
            </text>
            {/* Heat Source */}
            <ellipse cx="180" cy="116" rx="76" ry="12" fill="#DC2626" opacity="0.85" />
            <text x="180" y="120" textAnchor="middle" fill="#FEF08A" fontSize="8" fontWeight="bold">
              Sumber Kalor (Udara Memuai · Massa Jenis Turun)
            </text>
            {/* Rising Warm Current */}
            <path d="M 180 102 L 180 44" stroke="#F97316" strokeWidth="3.2" />
            <polygon points="174,48 186,48 180,36" fill="#FACC15" />
            <text x="180" y="31" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">Udara Panas Naik</text>
            {/* Sinking Cooler Currents */}
            <path d="M 164 40 Q 95 44 95 82 Q 95 106 132 108" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeDasharray="4 2" />
            <polygon points="90,82 100,82 95,91" fill="#38BDF8" />
            <path d="M 196 40 Q 265 44 265 82 Q 265 106 228 108" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeDasharray="4 2" />
            <polygon points="260,82 270,82 265,91" fill="#38BDF8" />
            <text x="58" y="76" textAnchor="middle" fill="#BAE6FD" fontSize="7.2" fontWeight="bold">Udara Dingin</text>
            <text x="58" y="86" textAnchor="middle" fill="#BAE6FD" fontSize="7.2">Turun (ρ Besar)</text>
            <text x="302" y="76" textAnchor="middle" fill="#BAE6FD" fontSize="7.2" fontWeight="bold">Udara Dingin</text>
            <text x="302" y="86" textAnchor="middle" fill="#BAE6FD" fontSize="7.2">Turun (ρ Besar)</text>
            <text x="180" y="141" textAnchor="middle" fill="#CBD5E1" fontSize="7.2">
              Perbedaan massa jenis akibat pemanasan menciptakan aliran udara konveksi yang berkesinambungan
            </text>
          </svg>
        )}
      </div>
      {caption && <p className="text-[11px] font-medium text-[#1D82BA] text-center">{caption}</p>}
    </div>
  );
};
