import type { ReactElement } from "react";
import type { Locale } from "@/lib/i18n";
import type { ProjectKey } from "@/lib/routes";
import { Box, ink, Line, Text, Window } from "./parts";

type Scene = (props: { locale: Locale }) => ReactElement;
const pick = (locale: Locale, tr: string, en: string) => (locale === "tr" ? tr : en);

const Beauty: Scene = ({ locale }) => {
  const days = locale === "tr" ? ["Pzt", "Sal", "Çar", "Per"] : ["Mon", "Tue", "Wed", "Thu"];
  const slots: [number, number, number, boolean][] = [
    [0, 0, 1, false],
    [0, 2, 2, false],
    [1, 1, 1, false],
    [2, 0, 2, false],
    [2, 3, 1, true],
    [3, 1, 1, false],
    [3, 3, 1, false],
  ];
  return (
    <>
      <Window title={pick(locale, "Randevular", "Appointments")} x={236} y={36} w={440}>
        {days.map((day, d) => (
          <g key={day}>
            <Text x={300 + d * 88} y={112} size={14} fill={ink.sub} anchor="middle">
              {day}
            </Text>
            <path d={`M${256 + d * 88} 126V420`} stroke={ink.soft} strokeWidth={2} />
          </g>
        ))}
        {slots.map(([d, row, span, isNew]) => (
          <g key={`${d}-${row}`}>
            <Box x={262 + d * 88} y={134 + row * 66} w={76} h={span * 66 - 8} fill={isNew ? ink.blue : ink.soft} />
            {isNew ? (
              <>
                <Text x={272 + d * 88} y={134 + row * 66 + 24} size={14} fill="#fff" weight={650}>
                  15.00
                </Text>
                <Line x={272 + d * 88} y={134 + row * 66 + 36} w={44} fill="#9db8ff" h={6} />
              </>
            ) : (
              <>
                <Line x={272 + d * 88} y={134 + row * 66 + 14} w={46} fill={ink.mid} h={6} />
                <Line x={272 + d * 88} y={134 + row * 66 + 28} w={32} h={6} />
              </>
            )}
          </g>
        ))}
      </Window>
      <g>
        <Box x={36} y={76} w={232} h={400} r={26} fill={ink.darker} stroke="#3a414c" />
        <Text x={152} y={112} size={15} fill="#fff" weight={650} anchor="middle">
          {pick(locale, "Asistan", "Assistant")}
        </Text>
        <path d="M36 130H268" stroke="#2a2f37" />
        <Box x={52} y={148} w={168} h={62} r={14} fill={ink.dark} />
        <Text x={66} y={174} size={14} fill="#fff">
          {pick(locale, "Çarşamba 15.00", "Is Wednesday")}
        </Text>
        <Text x={66} y={194} size={14} fill="#fff">
          {pick(locale, "uygun mu?", "15.00 free?")}
        </Text>
        <Box x={84} y={226} w={168} h={62} r={14} fill={ink.blue} />
        <Text x={98} y={252} size={14} fill="#fff">
          {pick(locale, "Evet, uygun.", "Yes, it is.")}
        </Text>
        <Text x={98} y={272} size={14} fill="#fff">
          {pick(locale, "Ayırayım mı?", "Shall I book it?")}
        </Text>
        <Box x={52} y={304} w={92} h={42} r={14} fill={ink.dark} />
        <Text x={66} y={331} size={14} fill="#fff">
          {pick(locale, "Lütfen", "Please")}
        </Text>
        <Box x={84} y={362} w={168} h={44} r={14} fill={ink.blue} />
        <Text x={98} y={389} size={14} fill="#fff">
          {pick(locale, "Randevunuz hazır.", "You're booked.")}
        </Text>
      </g>
    </>
  );
};

const Remote: Scene = ({ locale }) => (
  <Window title={pick(locale, "Uzak Masaüstü", "Remote Desktop")} dark>
    <Box x={400} y={48} w={182} h={26} r={13} fill={ink.blue} />
    <Text x={491} y={66} size={13} fill="#fff" weight={600} anchor="middle">
      {pick(locale, "Uçtan uca şifreli", "End-to-end encrypted")}
    </Text>
    {/* Remote screen */}
    <Box x={60} y={104} w={350} h={228} r={8} fill="#dfe6f2" />
    <Box x={84} y={126} w={196} h={136} r={8} fill="#fff" />
    <Box x={84} y={126} w={196} h={24} r={8} fill={ink.mid} />
    <Line x={100} y={168} w={120} />
    <Line x={100} y={186} w={150} />
    <Line x={100} y={204} w={96} />
    <Box x={226} y={196} w={160} h={104} r={8} fill={ink.dark} />
    <Line x={242} y={216} w={84} fill="#5c6675" />
    <Line x={242} y={234} w={112} fill="#5c6675" />
    <Line x={242} y={252} w={64} fill={ink.blue} />
    <Box x={60} y={310} w={350} h={22} r={0} fill={ink.mid} />
    <path d="M300 170l0 24 6-6 5 11 6-3-5-10 9-1z" fill={ink.darker} stroke="#fff" strokeWidth={1.5} />
    {/* Tool bar */}
    {[pick(locale, "Ekran", "Screen"), pick(locale, "Ses", "Audio"), pick(locale, "Dosya", "Files")].map((label, i) => (
      <g key={label}>
        <Box x={60 + i * 120} y={350} w={110} h={42} fill={i === 0 ? ink.blue : ink.dark} />
        <Text x={115 + i * 120} y={376} size={15} fill="#fff" anchor="middle">
          {label}
        </Text>
      </g>
    ))}
    {/* Chat */}
    <Box x={428} y={104} w={152} h={288} r={8} fill={ink.dark} />
    <Text x={444} y={132} size={15} fill="#fff" weight={650}>
      {pick(locale, "Sohbet", "Chat")}
    </Text>
    <Box x={440} y={150} w={108} h={44} r={12} fill="#343a44" />
    <Line x={452} y={164} w={80} fill={ink.mid} h={6} />
    <Line x={452} y={176} w={54} fill={ink.mid} h={6} />
    <Box x={468} y={206} w={100} h={32} r={12} fill={ink.blue} />
    <Line x={480} y={219} w={72} fill="#c4d4ff" h={6} />
    <Box x={440} y={250} w={92} h={32} r={12} fill="#343a44" />
    <Line x={452} y={263} w={62} fill={ink.mid} h={6} />
    <Box x={440} y={346} w={128} h={34} r={8} fill={ink.darker} />
  </Window>
);

const Research: Scene = ({ locale }) => {
  const steps =
    locale === "tr"
      ? ["İşletmeleri araştır", "Eksikleri belirle", "Örnek site hazırla", "Mesaj taslağı yaz"]
      : ["Research businesses", "Identify gaps", "Prepare sample site", "Draft message"];
  const gaps =
    locale === "tr"
      ? ["Web sitesi yok", "Profil güncel değil", "Randevu linki yok"]
      : ["No website", "Outdated profile", "No booking link"];
  return (
    <>
      <path d="M69 84V396" stroke={ink.blue} strokeWidth={3} />
      {steps.map((step, i) => (
        <g key={step}>
          <circle cx={69} cy={92 + i * 96} r={15} fill={ink.blue} />
          <path d={`M62 ${92 + i * 96}l5 5 9-10`} stroke="#fff" strokeWidth={2.5} fill="none" />
          <Text x={100} y={98 + i * 96} size={18} fill="#fff" weight={600}>
            {step}
          </Text>
        </g>
      ))}
      <Window title={pick(locale, "Sabah raporu", "Morning report")} x={326} y={56} w={270} h={380}>
        <Text x={348} y={138} size={18} weight={650}>
          {pick(locale, "Yerel işletme", "Local business")}
        </Text>
        {gaps.map((gap, i) => (
          <g key={gap}>
            <circle cx={355} cy={167 + i * 32} r={5} fill={ink.blue} />
            <Text x={370} y={172 + i * 32} size={16} fill={ink.sub}>
              {gap}
            </Text>
          </g>
        ))}
        <Box x={348} y={262} w={226} h={62} />
        <Line x={362} y={278} w={180} fill={ink.mid} />
        <Line x={362} y={298} w={128} fill={ink.mid} />
        <Box x={348} y={340} w={226} h={44} fill={ink.blue} />
        <Text x={461} y={368} size={16} fill="#fff" weight={650} anchor="middle">
          {pick(locale, "Örnek siteyi aç", "Open sample site")}
        </Text>
      </Window>
    </>
  );
};

const Novatech: Scene = ({ locale }) => {
  const branches =
    locale === "tr"
      ? [
          ["Ürün", "Yanıtla"],
          ["Sipariş", "Yanıtla"],
          ["Destek", "Kayıt aç"],
        ]
      : [
          ["Product", "Answer"],
          ["Order", "Answer"],
          ["Support", "Open ticket"],
        ];
  return (
    <>
      <defs>
        <pattern id="nova-grid" width={20} height={20} patternUnits="userSpaceOnUse">
          <circle cx={2} cy={2} r={1.2} fill="rgb(255 255 255 / 0.25)" />
        </pattern>
      </defs>
      <rect width={640} height={420} fill="url(#nova-grid)" />
      {branches.map(([name, action], i) => {
        const y = 90 + i * 120;
        const isTicket = i === 2;
        return (
          <g key={name}>
            <path
              d={`M306 210C345 210 330 ${y} 366 ${y}`}
              stroke={isTicket ? ink.blue : "#ffffff"}
              strokeWidth={3}
              fill="none"
            />
            <path d={`M462 ${y}H496`} stroke={isTicket ? ink.blue : "#ffffff"} strokeWidth={3} />
            <Box x={366} y={y - 28} w={96} h={56} r={10} fill="#fff" />
            <Text x={414} y={y + 6} size={16} weight={600} anchor="middle">
              {name}
            </Text>
            <Box
              x={496}
              y={y - 28}
              w={118}
              h={56}
              r={10}
              fill={isTicket ? ink.blue : ink.dark}
              stroke={isTicket ? undefined : "#ffffff"}
            />
            <Text x={555} y={y + 6} size={16} fill="#fff" weight={600} anchor="middle">
              {action}
            </Text>
          </g>
        );
      })}
      <path d="M142 210H182" stroke={ink.blue} strokeWidth={3} />
      <Box x={26} y={176} w={116} h={68} r={12} fill={ink.blue} />
      <Text x={84} y={216} size={17} fill="#fff" weight={650} anchor="middle">
        {pick(locale, "Mesaj", "Message")}
      </Text>
      <Box x={182} y={176} w={124} h={68} r={12} fill="#fff" />
      <Text x={244} y={216} size={17} weight={650} anchor="middle">
        {pick(locale, "Sınıflandır", "Classify")}
      </Text>
    </>
  );
};

/** Coordinates are rounded so server and browser render identical markup. */
const polar = (cx: number, cy: number, r: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180;
  return [Math.round((cx + r * Math.cos(a)) * 10) / 10, Math.round((cy + r * Math.sin(a)) * 10) / 10] as const;
};

const Astrology: Scene = ({ locale }) => {
  const bodies = [18, 74, 131, 163, 222, 287, 325];
  const aspects = [
    [0, 2],
    [1, 4],
    [2, 5],
    [0, 4],
    [3, 6],
    [1, 5],
  ];
  const names =
    locale === "tr" ? ["Güneş", "Ay", "Merkür", "Venüs", "Mars"] : ["Sun", "Moon", "Mercury", "Venus", "Mars"];
  return (
    <>
      <g fill="none">
        <circle cx={206} cy={210} r={170} stroke="#fff" strokeWidth={2} />
        <circle cx={206} cy={210} r={138} stroke="rgb(255 255 255 / 0.65)" strokeWidth={1.5} />
        <circle cx={206} cy={210} r={92} stroke="rgb(255 255 255 / 0.65)" strokeWidth={1.5} />
        {Array.from({ length: 12 }, (_, i) => {
          const [x1, y1] = polar(206, 210, 92, i * 30);
          const [x2, y2] = polar(206, 210, 170, i * 30);
          return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="rgb(255 255 255 / 0.65)" strokeWidth={1.5} />;
        })}
        {Array.from({ length: 72 }, (_, i) => {
          const [x1, y1] = polar(206, 210, 162, i * 5);
          const [x2, y2] = polar(206, 210, 170, i * 5);
          return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#ffffff" />;
        })}
        {aspects.map(([a, b]) => {
          const [x1, y1] = polar(206, 210, 92, bodies[a]);
          const [x2, y2] = polar(206, 210, 92, bodies[b]);
          return <path key={`${a}${b}`} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#ffd21f" strokeWidth={2.5} />;
        })}
      </g>
      {bodies.map((degrees, i) => {
        const [x, y] = polar(206, 210, 115, degrees);
        return <circle key={degrees} cx={x} cy={y} r={i === 0 ? 11 : 8} fill={i === 0 ? "#ffd21f" : "#fff"} />;
      })}
      <Window title={pick(locale, "Konumlar", "Positions")} x={416} y={66} w={194} h={288}>
        {names.map((name, i) => (
          <g key={name}>
            <Text x={436} y={148 + i * 44} size={16}>
              {name}
            </Text>
            <Line x={514} y={138 + i * 44} w={40} />
            <path d={`M572 ${142 + i * 44}l5 5 10-11`} stroke={ink.blue} strokeWidth={3} fill="none" />
          </g>
        ))}
        <Text x={436} y={364} size={14} fill={ink.sub}>
          {pick(locale, "JPL ile karşılaştırıldı", "Checked against JPL")}
        </Text>
      </Window>
    </>
  );
};

const Toolbox: Scene = ({ locale }) => {
  const groups =
    locale === "tr" ? ["Sistem bakımı", "Ağ", "Güvenlik testi"] : ["Maintenance", "Network", "Security testing"];
  return (
    <Window title="IT-ToolBox">
      <Text x={578} y={67} size={15} fill={ink.sub} anchor="end">
        {pick(locale, "51 fonksiyon", "51 functions")}
      </Text>
      <Box x={40} y={85} w={164} h={335} r={0} fill={ink.soft} />
      {groups.map((group, i) => (
        <g key={group}>
          {i === 0 && <Box x={52} y={101} w={140} h={42} fill={ink.blue} />}
          <Text x={66} y={128 + i * 52} size={15} fill={i === 0 ? "#fff" : ink.text} weight={600}>
            {group}
          </Text>
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 222 + (i % 3) * 122;
        const y = 103 + Math.floor(i / 3) * 82;
        return (
          <g key={i}>
            <Box x={x} y={y} w={112} h={70} fill="#fff" stroke={ink.line} />
            <Box x={x + 12} y={y + 12} w={20} h={20} r={5} fill={i === 4 ? ink.blue : ink.pale} />
            <Line x={x + 12} y={y + 46} w={[70, 54, 82, 62, 76, 48, 58, 80, 66][i]} fill={ink.mid} />
          </g>
        );
      })}
      <Box x={222} y={350} w={356} h={70} fill={ink.darker} />
      <Line x={240} y={368} w={150} fill={ink.blue} />
      <Line x={240} y={388} w={226} fill="#5c6675" />
    </Window>
  );
};

const Network: Scene = ({ locale }) => {
  const nodes: [number, number, string, boolean][] = [
    [90, 96, pick(locale, "Bilgisayar", "Computer"), false],
    [300, 88, pick(locale, "Yazıcı", "Printer"), false],
    [84, 320, pick(locale, "Telefon", "Phone"), false],
    [304, 326, pick(locale, "Sunucu", "Server"), true],
  ];
  return (
    <>
      {nodes.map(([x, y, , flagged]) => (
        <path
          key={`${x}${y}`}
          d={`M196 208L${x} ${y}`}
          stroke={flagged ? "#ffd21f" : "#ffffff"}
          strokeWidth={flagged ? 4 : 2.5}
          strokeDasharray={flagged ? undefined : "6 6"}
        />
      ))}
      <circle cx={196} cy={208} r={44} fill="#fff" />
      <Text x={196} y={214} size={16} weight={650} anchor="middle">
        {pick(locale, "Ağ", "Network")}
      </Text>
      {nodes.map(([x, y, name, flagged]) => (
        <g key={name}>
          <circle
            cx={x}
            cy={y}
            r={28}
            fill={flagged ? ink.blue : ink.dark}
            stroke={flagged ? "#fff" : "#8a94a3"}
            strokeWidth={2}
          />
          <Box x={x - 11} y={y - 9} w={22} h={15} r={3} fill="#fff" />
          <Line x={x - 6} y={y + 9} w={12} h={3} fill="#fff" />
          <Text x={x} y={y + 52} size={15} fill="#fff" anchor="middle">
            {name}
          </Text>
        </g>
      ))}
      <Window title={pick(locale, "Tarama raporu", "Scan report")} x={384} y={48} w={230} h={390}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box x={402} y={114 + i * 72} w={194} h={60} fill={i === 3 ? ink.pale : ink.soft} />
            <Line x={418} y={130 + i * 72} w={[96, 82, 90, 104][i]} fill={ink.mid} />
            <Text x={418} y={162 + i * 72} size={14} fill={i === 3 ? ink.blue : ink.sub} weight={i === 3 ? 650 : 500}>
              {i === 3 ? pick(locale, "Açık bulundu", "Vulnerability found") : pick(locale, "İncelendi", "Reviewed")}
            </Text>
          </g>
        ))}
      </Window>
    </>
  );
};

const Payment: Scene = ({ locale }) => {
  const labels = locale === "tr" ? ["Kart üzerindeki isim", "Kart numarası"] : ["Name on card", "Card number"];
  return (
    <>
      <Window title={pick(locale, "Ödeme formu", "Payment form")} x={36} y={40} w={310} h={400}>
        {labels.map((label, i) => (
          <g key={label}>
            <Text x={58} y={122 + i * 82} size={15} fill={ink.sub}>
              {label}
            </Text>
            <Box x={58} y={132 + i * 82} w={266} h={42} fill="#fff" stroke={i === 1 ? ink.blue : ink.line} />
          </g>
        ))}
        <Text x={74} y={241} size={16} fill={ink.mid}>
          0000 0000 0000 0000
        </Text>
        <Box x={58} y={280} w={126} h={42} fill="#fff" stroke={ink.line} />
        <Box x={198} y={280} w={126} h={42} fill="#fff" stroke={ink.line} />
        <Box x={58} y={344} w={266} h={48} fill={ink.blue} />
        <Text x={191} y={374} size={16} fill="#fff" weight={650} anchor="middle">
          {pick(locale, "Simülasyonu çalıştır", "Run simulation")}
        </Text>
      </Window>
      {[
        ["XSS", "<script>"],
        ["SQL Injection", "' OR 1=1"],
      ].map(([name, input], i) => (
        <g key={name}>
          <Box x={378} y={92 + i * 126} w={230} h={108} r={12} fill={ink.darker} stroke="#3a414c" />
          <Text x={398} y={124 + i * 126} size={17} fill="#fff" weight={650}>
            {name}
          </Text>
          <Text x={398} y={150 + i * 126} size={15} fill={ink.mid}>
            {input}
          </Text>
          <circle cx={405} cy={174 + i * 126} r={7} fill={ink.blue} />
          <Text x={420} y={179 + i * 126} size={15} fill="#fff">
            {pick(locale, "Engellendi", "Blocked")}
          </Text>
        </g>
      ))}
    </>
  );
};

export const scenes: Record<ProjectKey, Scene> = {
  beauty: Beauty,
  remote: Remote,
  research: Research,
  novatech: Novatech,
  astrology: Astrology,
  toolbox: Toolbox,
  network: Network,
  payment: Payment,
};
