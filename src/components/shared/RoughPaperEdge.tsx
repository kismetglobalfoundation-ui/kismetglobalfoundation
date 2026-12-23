export type PaperEdgeTone = 'parchment' | 'ivory' | 'warm' | 'indigo' | 'dark';

const FILL_BY_TONE: Record<PaperEdgeTone, string> = {
  parchment: 'var(--kgf-edge-parchment)',
  ivory: 'var(--kgf-edge-ivory)',
  warm: 'var(--kgf-edge-warm)',
  indigo: '#18244B',
  dark: '#101936',
};

const TORN_PATHS = {
  1: {
    shadow:
      'M0,0 L1440,0 L1440,22 L1412,27 L1382,19 L1351,31 L1318,22 L1284,34 L1250,23 L1214,29 L1181,18 L1146,32 L1110,24 L1076,35 L1041,21 L1004,29 L968,20 L934,33 L898,22 L862,36 L825,24 L790,30 L754,19 L719,34 L682,22 L646,31 L610,18 L573,33 L537,21 L501,35 L466,23 L429,30 L392,19 L357,33 L320,22 L285,35 L249,21 L212,29 L176,18 L140,32 L104,23 L68,31 L34,20 L0,27 Z',
    edge:
      'M0,0 L1440,0 L1440,21 L1416,25 L1396,17 L1372,26 L1347,29 L1322,19 L1297,27 L1278,32 L1255,20 L1231,26 L1207,28 L1184,16 L1158,29 L1132,22 L1106,25 L1079,33 L1052,19 L1026,27 L1001,24 L973,18 L948,30 L921,21 L895,25 L866,34 L839,22 L813,27 L786,26 L759,17 L731,31 L704,21 L678,24 L650,29 L622,16 L595,27 L568,31 L542,19 L514,33 L487,22 L461,25 L433,28 L405,17 L379,29 L351,21 L325,24 L296,33 L269,20 L243,26 L216,27 L189,16 L161,30 L135,21 L108,24 L81,29 L53,18 L27,25 L0,24 Z',
  },
  2: {
    shadow:
      'M0,0 L1440,0 L1440,26 L1406,19 L1371,33 L1334,23 L1298,35 L1261,21 L1225,30 L1189,18 L1152,34 L1116,22 L1079,31 L1043,19 L1005,34 L969,23 L932,32 L895,18 L858,33 L822,21 L785,35 L748,22 L712,30 L674,19 L638,34 L601,23 L564,31 L527,18 L490,35 L454,22 L416,32 L380,20 L343,34 L306,21 L270,31 L233,18 L196,33 L160,22 L123,32 L86,20 L49,33 L18,22 L0,26 Z',
    edge:
      'M0,0 L1440,0 L1440,24 L1412,18 L1388,28 L1360,31 L1332,20 L1305,29 L1281,33 L1254,19 L1228,27 L1201,29 L1175,17 L1147,31 L1120,21 L1093,26 L1065,33 L1038,18 L1010,28 L984,23 L956,19 L929,31 L901,22 L874,27 L846,34 L818,20 L792,28 L764,25 L736,18 L709,32 L681,21 L654,25 L626,31 L598,17 L571,29 L543,32 L516,19 L488,33 L460,21 L434,26 L406,30 L378,18 L351,31 L323,20 L296,25 L268,33 L241,19 L213,27 L186,28 L158,17 L131,31 L103,21 L76,25 L48,30 L21,19 L0,23 Z',
  },
} as const;

/**
 * Hand-Torn Deckle / Rough Watercolor Paper Edge Divider
 * Creates authentic paint-brushy rough-paper depth between textured walls
 * and automatically adapts its fill token across Light and Dark modes.
 */
export function RoughPaperEdge({
  position = 'top',
  tone = 'parchment',
  seed = 1,
  className = '',
}: {
  position?: 'top' | 'bottom';
  tone?: PaperEdgeTone;
  seed?: 1 | 2;
  className?: string;
}) {
  const fill = FILL_BY_TONE[tone];
  const isTop = position === 'top';
  const paths = TORN_PATHS[seed];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-x-0 z-20 overflow-hidden leading-none ${
        isTop ? '-top-[1px]' : '-bottom-[1px]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 46"
        preserveAspectRatio="none"
        className={`block w-full h-[22px] sm:h-[30px] md:h-[38px] ${
          isTop ? '' : 'rotate-180'
        }`}
      >
        {/* Subtle translucent deckle shadow tooth for tactile layered paper depth */}
        <path d={paths.shadow} fill="rgba(16, 25, 54, 0.14)" transform="translate(0, 4)" />
        {/* Crisp organic torn-paper deckle silhouette */}
        <path d={paths.edge} fill={fill} />
      </svg>
    </div>
  );
}
