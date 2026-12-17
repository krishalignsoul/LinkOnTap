import { QRCodeSVG } from "qrcode.react";
import { demo, vCard } from "@/constants/LandingPanel/Home/hero";

// Only the forearms change direction on narrow screens.
function ArmPath({ desktop, mobile, hand }: { desktop: string; mobile: string; hand: string }) {
  return (
    <>
      <path className="arm-desktop" d={hand + desktop} />
      <path className="arm-mobile" d={hand + mobile} />
    </>
  );
}

export default function CardIllustration() {
  return (
    <svg className="art" preserveAspectRatio="xMaxYMax meet" viewBox="0 0 700 860" role="img" aria-label="A scanned business card with labels and a note alongside the digital contact on a phone">
      <g fill="var(--color-sky)" stroke="var(--color-navy)" strokeWidth="2.5" strokeLinejoin="round">
        <ArmPath hand="M600 -55Q552 15 490 38L380 74C344 83 356 119 389 119L319 154C288 174 320 217 352 194L382 183L369 228Q366 277 458 319Q544 392 609 292L669 204L750 161"
          desktop="L1100 -1900H420L600 -55"
          mobile="L860 100L840 -160Q710 -110 600 -55" />
        <path fill="var(--color-navy)" stroke="none" d="M700 112Q677 176 632 211T578 301L555 339Q597 316 618 278L700 176Z"/>
      </g>
      <g transform="translate(276 96) rotate(-10)">
        <rect x="1" y="6" width="335" height="188" rx="18" fill="var(--color-sky)" stroke="var(--color-sky)" strokeWidth="2"/>
        <rect width="335" height="188" rx="18" fill="var(--color-white)" stroke="var(--color-sky)" strokeWidth="2"/>
        <path d="M24 47V25H46M289 25H311V47M24 141V163H46M289 163H311V141" stroke="var(--color-navy)" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <text x="46" y="61" fontSize="24" fontWeight="800">{demo.company}</text>
        <text x="46" y="88" fontSize="14">{demo.name} · {demo.role}</text>
        {demo.labels.map((label, i) => <g key={label} transform={`translate(${46+i*82} 102)`}>
          <rect width="74" height="25" rx="12" fill={i ? "var(--color-sky)" : "var(--color-paper)"}/>
          <text x="37" y="17" textAnchor="middle" fontSize="14" fontWeight="700">{label}</text>
        </g>)}
        <text x="46" y="151" fontSize="15">{demo.note}</text>
      </g>
      <g fill="var(--color-sky)" stroke="var(--color-navy)" strokeWidth="2.5">
        <path d="M654 74C628 110 600 99 576 138C553 175 543 194 522 210C490 240 519 280 552 262Q607 236 639 189"/>
        <path d="M508 240Q546 232 528 209Q514 208 508 240Z" fill="var(--color-paper)"/>
      </g>
      <g fill="var(--color-navy)" stroke="var(--color-ink)" strokeWidth="2.6">
        <path className="arm-desktop" d="M-22 755Q12 665 85 616Q132 582 163 491C179 448 206 446 244 428L450 418Q504 456 478 526L423 670L366 760L288 875Q236 960 288 1130L540 2050H224L-22 1000Z" />
        <path className="arm-mobile" d="M-5 755Q45 682 108 610Q138 575 163 491C179 448 206 446 244 428L450 418Q504 456 478 526L423 670L330 765L248 795L-25 1180H-336L-5 755Z" />
        <path d="M413 497C487 467 517 500 483 534L431 569C479 549 487 607 443 625C474 651 417 695 383 679L310 629Z" fill="var(--color-ink)"/>
      </g>
      <g transform="translate(231 227) rotate(12)">
        <rect x="6" y="2" width="295" height="555" rx="49" fill="var(--color-sky)" stroke="var(--color-navy)" strokeWidth="2.5"/>
        <rect width="295" height="555" rx="49" fill="var(--color-ivory)" stroke="var(--color-navy)" strokeWidth="2.5"/>
        <rect x="109" y="14" width="77" height="17" rx="9" fill="var(--color-ink)"/>
        <circle cx="174" cy="22" r="4" fill="var(--color-sky)"/>
        <text x="147" y="74" fontSize="29" fontFamily="var(--font-heading)" fontWeight="var(--font-weight-heading)" textAnchor="middle">My digital card</text>
        <rect x="20" y="95" width="255" height="382" rx="22" fill="var(--color-white)" stroke="var(--color-paper)" strokeWidth="2"/>
        <path d="M20 180V117Q20 95 42 95H253Q275 95 275 117V180Z" fill="var(--color-sky)"/>
        <path d="M132 180Q183 160 204 95H253Q275 95 275 117V180Z" fill="var(--color-navy)"/>
        <path d="M198 180Q250 155 275 119V180Z" fill="var(--color-paper)"/>
        <g transform="translate(84 174)">
          <circle r="43" fill="var(--color-paper)" stroke="var(--color-white)" strokeWidth="6"/>
          <path d="M-31 19C-28 2 -40 -30 -10 -34Q25 -43 26 -9L32 19Q0 54 -31 19" fill="var(--color-ink)"/>
          <path d="M-8 5V18L-21 24Q0 44 20 24L9 17V3" fill="var(--color-sky)"/>
          <path d="M-17 -12Q-5 -10 4 -25Q12 -12 19 -11C20 24 -17 24 -17 -12" fill="var(--color-paper)"/>
          <path d="M-7 4Q0 10 6 4" fill="none" stroke="var(--color-navy)" strokeWidth="1.6"/>
          <circle cx="-8" cy="-6" r="1.8"/><circle cx="9" cy="-6" r="1.8"/>
          <path d="M-28 27L-13 18Q0 29 14 18L28 27Q0 53 -28 27" fill="var(--color-navy)"/>
        </g>
        <text x="39" y="250" fontWeight="800" fontSize="27">{demo.name}</text>
        <text x="39" y="273" fontSize="11.5">{demo.role} · {demo.company}</text>
        <g transform="translate(70 285)">
          <QRCodeSVG fgColor="var(--color-ink)" bgColor="var(--color-white)" value={vCard} size={155} marginSize={3}/>
        </g>
        <text x="148" y="455" textAnchor="middle" fontWeight="700" fontSize="16">Scan to save</text>
      </g>
      <g fill="var(--color-navy)" stroke="var(--color-ink)" strokeWidth="2.5">
        <path className="arm-desktop" d="M93 610Q128 579 148 510L171 435C181 390 201 387 214 418C237 471 183 514 207 583Q228 654 195 705L174 875Q152 1020 195 1190L310 2050H224L-22 1000V755Q12 665 85 616" />
        <path className="arm-mobile" stroke="none" d="M93 610Q128 579 148 510L171 435C181 390 201 387 214 418C237 471 183 514 207 583Q228 654 195 705Q172 748 145 785L-20 1020L-130 940L-5 755Q45 682 93 610Z" />
        <path className="arm-mobile" fill="none" strokeLinecap="round" d="M93 610Q128 579 148 510L171 435C181 390 201 387 214 418C237 471 183 514 207 583Q228 654 195 705Q172 748 145 785" />
        <path d="M177 415Q196 398 189 433L174 462Q162 458 177 415" fill="var(--color-sky)"/>
        <path d="M487 534C494 551 461 576 435 575C407 574 405 534 432 528Q477 507 487 534ZM462 603C467 630 414 641 397 620C378 588 450 569 462 603ZM441 653C442 688 371 687 378 654Q385 631 416 637Q437 638 441 653Z"/>
        <path fill="var(--color-sky)" d="M432 532Q461 521 451 547Q443 564 420 559Q412 543 432 532ZM397 610Q400 583 425 595Q431 617 397 610ZM383 656Q391 635 408 646Q415 666 383 656Z"/>
      </g>
    </svg>
  );
}
