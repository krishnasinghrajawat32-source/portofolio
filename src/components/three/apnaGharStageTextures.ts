import { APNA_GHAR_STAGES } from "@/data/portfolio";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currY = y;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = word;
      currY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
  }
}

function drawAppNavbar(ctx: CanvasRenderingContext2D, w: number, activeBadge: string) {
  ctx.fillStyle = "#F5F5F5";
  ctx.fillRect(0, 0, w, 118);
  ctx.fillStyle = "#D5DCE7";
  ctx.fillRect(0, 116, w, 2);

  // Brand emblem
  ctx.fillStyle = "#080F1C";
  roundRect(ctx, 72, 24, 68, 68, 16);
  ctx.fill();

  ctx.strokeStyle = "#F5F5F5";
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(86, 60);
  ctx.lineTo(106, 40);
  ctx.lineTo(126, 60);
  ctx.stroke();

  ctx.strokeStyle = "#F5B923";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(94, 68);
  ctx.lineTo(106, 54);
  ctx.lineTo(118, 68);
  ctx.stroke();

  ctx.fillStyle = "#080F1C";
  ctx.font = "800 40px system-ui, sans-serif";
  ctx.fillText("Apna Ghar", 160, 72);

  // Crisp nav labels
  ctx.fillStyle = "#243654";
  ctx.font = "700 28px system-ui, sans-serif";
  ctx.fillText("Find Stays", 1130, 68);
  ctx.fillText("Mess Plans", 1320, 68);
  ctx.fillText("Trust", 1525, 68);

  // Active Pill
  ctx.fillStyle = "#F5B923";
  roundRect(ctx, 1650, 28, 326, 60, 30);
  ctx.fill();
  ctx.fillStyle = "#080F1C";
  ctx.font = "800 24px monospace";
  ctx.fillText(activeBadge, 1685, 67);
}

function drawStage1Intro(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawAppNavbar(ctx, w, "HAR SHEHAR");

  const grad = ctx.createRadialGradient(w * 0.78, h * 0.36, 40, w * 0.78, h * 0.36, 860);
  grad.addColorStop(0, "rgba(57, 139, 255, 0.28)");
  grad.addColorStop(0.55, "rgba(245, 185, 35, 0.14)");
  grad.addColorStop(1, "rgba(8, 15, 28, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 118, w, h - 118);

  // Stage Pill
  ctx.fillStyle = "rgba(245, 185, 35, 0.18)";
  roundRect(ctx, 84, 178, 590, 52, 26);
  ctx.fill();
  ctx.strokeStyle = "#F5B923";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#F5B923";
  ctx.font = "800 24px monospace";
  ctx.fillText("STAGE 01 • PROJECT INTRODUCTION", 116, 212);

  // Bold Main Display Headline
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 98px system-ui, sans-serif";
  ctx.fillText("Har Shehar", 84, 344);
  ctx.fillStyle = "#F5B923";
  ctx.fillText("Apna Ghar.", 84, 452);

  ctx.fillStyle = "#E2E8F0";
  ctx.font = "500 34px system-ui, sans-serif";
  ctx.fillText("Student Accommodation & Nearby Mess Discovery.", 84, 526);

  // Crisp Search Input Bar
  ctx.fillStyle = "#F5F5F5";
  roundRect(ctx, 84, 590, 1120, 106, 22);
  ctx.fill();
  ctx.fillStyle = "#334155";
  ctx.font = "600 30px system-ui, sans-serif";
  ctx.fillText("Search PG, Hostels, Rooms, Flats or Mess...", 124, 654);

  ctx.fillStyle = "#F5B923";
  roundRect(ctx, 976, 606, 210, 74, 16);
  ctx.fill();
  ctx.fillStyle = "#080F1C";
  ctx.font = "800 28px system-ui, sans-serif";
  ctx.fillText("Explore", 1030, 654);

  // Right Discovery Hub Card
  ctx.fillStyle = "#111C2D";
  roundRect(ctx, 1272, 178, 692, 518, 30);
  ctx.fill();
  ctx.strokeStyle = "#398BFF";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#7EB6FF";
  ctx.font = "800 24px monospace";
  ctx.fillText("LIVE DEPLOYMENT", 1320, 240);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 42px system-ui, sans-serif";
  ctx.fillText("Student Platform", 1320, 300);

  const items = ["PGs & Hostels", "Rooms & Flats", "Nearby Mess", "Trust Passport"];
  items.forEach((label, idx) => {
    const iy = 344 + idx * 82;
    ctx.fillStyle = "#172B46";
    roundRect(ctx, 1320, iy, 596, 66, 16);
    ctx.fill();
    ctx.fillStyle = "#F5B923";
    ctx.beginPath();
    ctx.arc(1358, iy + 33, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 29px system-ui, sans-serif";
    ctx.fillText(label, 1390, iy + 43);
  });

  // Bottom Tech Strip
  ctx.fillStyle = "#111C2D";
  roundRect(ctx, 84, 756, 1880, 444, 30);
  ctx.fill();
  ctx.strokeStyle = "rgba(245, 185, 35, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#F5B923";
  ctx.font = "800 26px monospace";
  ctx.fillText("PLATFORM OVERVIEW", 136, 826);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "700 38px system-ui, sans-serif";
  ctx.fillText(
    "Connecting relocating students with verified stays, mess meals & visits.",
    136,
    892
  );

  const stack = ["Next.js", "NestJS", "MongoDB", "Redis", "Node.js", "REST APIs"];
  stack.forEach((tech, idx) => {
    const sx = 136 + idx * 296;
    ctx.fillStyle = "#172B46";
    roundRect(ctx, sx, 964, 272, 92, 18);
    ctx.fill();
    ctx.strokeStyle = "rgba(57, 139, 255, 0.45)";
    ctx.stroke();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "800 30px monospace";
    ctx.fillText(tech, sx + 42, 1022);
  });

  ctx.fillStyle = "#B7C1CF";
  ctx.font = "600 26px monospace";
  ctx.fillText("Live URL: https://apna-ghar-xgqu.vercel.app", 136, 1138);
}

function drawStage2ProblemSolution(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "WHY APNA GHAR");

  ctx.fillStyle = "#7EB6FF";
  ctx.font = "800 26px monospace";
  ctx.fillText("STAGE 02 • PROBLEM & SOLUTION", 84, 198);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 62px system-ui, sans-serif";
  ctx.fillText("Solving Student Relocation Friction", 84, 278);

  // Left: Challenges
  ctx.fillStyle = "#111C2D";
  roundRect(ctx, 84, 336, 908, 864, 32);
  ctx.fill();
  ctx.strokeStyle = "#398BFF";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#7EB6FF";
  ctx.font = "800 28px monospace";
  ctx.fillText("STUDENT CHALLENGES", 136, 412);

  const problems = [
    ["Unverified Listings", "Hard to verify room photos & details remotely"],
    ["Fragmented Brokers", "Scattered PG & hostel information across cities"],
    ["Mess Discovery Gap", "No unified view of nearby student meal options"],
    ["Booking Conflicts", "Risk of double-booked beds during visit trips"],
  ];
  problems.forEach(([title, desc], i) => {
    const py = 468 + i * 172;
    ctx.fillStyle = "#172B46";
    roundRect(ctx, 136, py, 804, 142, 20);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "800 33px system-ui, sans-serif";
    ctx.fillText(title, 174, py + 58);
    ctx.fillStyle = "#CBD5E1";
    ctx.font = "500 26px system-ui, sans-serif";
    ctx.fillText(desc, 174, py + 106);
  });

  // Right: Warm Contrast Solution Panel
  ctx.fillStyle = "#F5F5F5";
  roundRect(ctx, 1056, 336, 908, 864, 32);
  ctx.fill();

  ctx.fillStyle = "#9E6E04";
  ctx.font = "800 28px monospace";
  ctx.fillText("APNA GHAR SOLUTION", 1108, 412);

  const solutions = [
    ["Trust Passport", "Verification checks & AI photo authenticity"],
    ["Stay Discovery", "PGs, hostels, rooms & flats in one search"],
    ["Nearby Mess Plans", "Local student mess & tiffin options nearby"],
    ["Redis Bed Holds", "Temporary room holds & scheduled visits"],
  ];
  solutions.forEach(([title, desc], i) => {
    const py = 468 + i * 172;
    ctx.fillStyle = "#FFFFFF";
    roundRect(ctx, 1108, py, 804, 142, 20);
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#080F1C";
    ctx.font = "800 33px system-ui, sans-serif";
    ctx.fillText(title, 1146, py + 58);
    ctx.fillStyle = "#334155";
    ctx.font = "500 26px system-ui, sans-serif";
    ctx.fillText(desc, 1146, py + 106);
  });
}

function drawStage3Features(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "CORE FEATURES");

  ctx.fillStyle = "#F5B923";
  ctx.font = "800 26px monospace";
  ctx.fillText("STAGE 03 • MAIN FEATURES", 84, 198);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 62px system-ui, sans-serif";
  ctx.fillText("Built Around Real Student Needs", 84, 278);

  const features = [
    ["PG & Hostel Discovery", "Search student accommodations near campuses"],
    ["Rooms & Flat Listings", "Clear rent, room type & transparent info"],
    ["Nearby Mess Options", "Find daily mess meals close to your stay"],
    ["Trust Passport", "Verification checks & AI image authenticity"],
    ["Real Property Info", "Honest photos and disclosures before visits"],
    ["Visits & Bookings", "Schedule property visits & message directly"],
  ];

  features.forEach(([title, desc], idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const cx = 84 + col * 638;
    const cy = 344 + row * 430;

    ctx.fillStyle = "#111C2D";
    roundRect(ctx, cx, cy, 604, 392, 28);
    ctx.fill();
    ctx.strokeStyle = idx === 3 ? "#F5B923" : "#398BFF";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = idx === 3 ? "#F5B923" : "#398BFF";
    roundRect(ctx, cx + 40, cy + 40, 76, 76, 18);
    ctx.fill();

    ctx.fillStyle = "#080F1C";
    ctx.font = "800 30px monospace";
    ctx.fillText(`0${idx + 1}`, cx + 58, cy + 89);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "800 36px system-ui, sans-serif";
    ctx.fillText(title, cx + 40, cy + 186);

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "500 28px system-ui, sans-serif";
    drawWrappedText(ctx, desc, cx + 40, cy + 246, 524, 42);
  });
}

function drawStage4Architecture(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "ARCHITECTURE");

  ctx.fillStyle = "#7EB6FF";
  ctx.font = "800 26px monospace";
  ctx.fillText("STAGE 04 • TECHNOLOGY ARCHITECTURE", 84, 198);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 62px system-ui, sans-serif";
  ctx.fillText("Backend-First Full Stack System", 84, 278);

  const layers = [
    ["Next.js Frontend", "App Router UI, search filtering & responsive dashboards", "#398BFF"],
    ["NestJS REST APIs", "Modular controllers, services, DTO validation & guards", "#F5B923"],
    ["MongoDB Database", "Persistent schemas for stays, mess plans & bookings", "#47A248"],
    ["Redis Bed Holds", "TTL-backed temporary bed holds preventing double booking", "#F5B923"],
    ["Role-Based Auth", "Dedicated flows for Student, Property Owner & Mess Partner", "#398BFF"],
  ];

  layers.forEach(([title, sub, color], idx) => {
    const ny = 340 + idx * 174;
    ctx.fillStyle = "#111C2D";
    roundRect(ctx, 84, ny, 1880, 146, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(183, 193, 207, 0.3)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = color;
    roundRect(ctx, 124, ny + 34, 78, 78, 18);
    ctx.fill();
    ctx.fillStyle = "#080F1C";
    ctx.font = "800 28px monospace";
    ctx.fillText(`L${idx + 1}`, 144, ny + 83);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "800 36px system-ui, sans-serif";
    ctx.fillText(title, 242, ny + 66);

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "500 28px system-ui, sans-serif";
    ctx.fillText(sub, 242, ny + 114);
  });
}

function drawStage5Experience(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "3 USER ROLES");

  ctx.fillStyle = "#F5B923";
  ctx.font = "800 26px monospace";
  ctx.fillText("STAGE 05 • USER EXPERIENCE", 84, 198);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 62px system-ui, sans-serif";
  ctx.fillText("Dedicated Workflows for Each Role", 84, 278);

  const roles = [
    [
      "STUDENT",
      "Discovery & Booking",
      [
        "Search verified PGs & hostels",
        "Explore nearby mess food",
        "Schedule visits & chat",
        "Reserve beds securely",
      ],
      "#398BFF",
    ],
    [
      "OWNER",
      "Listings & Verification",
      [
        "Publish real room photos",
        "Complete Trust Passport",
        "Review visit bookings",
        "Manage bed availability",
      ],
      "#F5B923",
    ],
    [
      "MESS PARTNER",
      "Meals & Discovery",
      [
        "List nearby mess facilities",
        "Share daily meal plans",
        "Connect with students",
        "Keep menu info clear",
      ],
      "#5FA04E",
    ],
  ] as const;

  roles.forEach(([badge, title, items, accent], idx) => {
    const rx = 84 + idx * 638;
    ctx.fillStyle = "#111C2D";
    roundRect(ctx, rx, 344, 604, 856, 30);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = accent;
    roundRect(ctx, rx + 40, 390, 290, 54, 27);
    ctx.fill();
    ctx.fillStyle = "#080F1C";
    ctx.font = "800 24px monospace";
    ctx.fillText(badge, rx + 70, 426);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "800 40px system-ui, sans-serif";
    ctx.fillText(title, rx + 40, 514);

    items.forEach((item, j) => {
      const iy = 576 + j * 144;
      ctx.fillStyle = "#172B46";
      roundRect(ctx, rx + 40, iy, 524, 114, 18);
      ctx.fill();
      ctx.fillStyle = "#F5F5F5";
      ctx.font = "600 28px system-ui, sans-serif";
      ctx.fillText(item, rx + 70, iy + 68);
    });
  });
}

function drawStage6Final(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawAppNavbar(ctx, w, "LIVE PLATFORM");

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.55, 30, w * 0.5, h * 0.55, 860);
  glow.addColorStop(0, "rgba(245, 185, 35, 0.22)");
  glow.addColorStop(0.55, "rgba(57, 139, 255, 0.16)");
  glow.addColorStop(1, "rgba(8, 15, 28, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 118, w, h - 118);

  ctx.fillStyle = "#F5B923";
  ctx.font = "800 26px monospace";
  ctx.fillText("STAGE 06 • FINAL PROJECT PRESENTATION", 84, 212);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 76px system-ui, sans-serif";
  ctx.fillText("Apna Ghar — Har Shehar Apna Ghar", 84, 314);

  ctx.fillStyle = "#E2E8F0";
  ctx.font = "500 32px system-ui, sans-serif";
  ctx.fillText(
    "Full stack student stay & food discovery platform by Krishna Singh.",
    84,
    384
  );

  ctx.fillStyle = "#F5F5F5";
  roundRect(ctx, 84, 464, 1880, 496, 34);
  ctx.fill();

  ctx.fillStyle = "#080F1C";
  ctx.font = "800 40px system-ui, sans-serif";
  ctx.fillText("Deployed Technology Stack", 142, 548);

  const stack = [
    "Next.js Frontend",
    "NestJS Modular API",
    "MongoDB Database",
    "Redis Bed Holds",
    "Trust Passport",
    "Multi-Role Auth",
  ];
  stack.forEach((s, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const sx = 142 + col * 594;
    const sy = 602 + row * 148;
    ctx.fillStyle = "#111C2D";
    roundRect(ctx, sx, sy, 560, 116, 20);
    ctx.fill();
    ctx.fillStyle = "#F5B923";
    ctx.beginPath();
    ctx.arc(sx + 44, sy + 58, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 32px system-ui, sans-serif";
    ctx.fillText(s, sx + 78, sy + 70);
  });

  ctx.fillStyle = "#F5B923";
  roundRect(ctx, 84, 1030, 680, 104, 52);
  ctx.fill();
  ctx.fillStyle = "#080F1C";
  ctx.font = "800 32px monospace";
  ctx.fillText("apna-ghar-xgqu.vercel.app", 150, 1094);
}

export function drawApnaGharStageCanvas(
  canvas: HTMLCanvasElement,
  stageIndex: number
) {
  const w = 2048;
  const h = 1280;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#080F1C";
  ctx.fillRect(0, 0, w, h);

  const safeIndex = Math.max(0, Math.min(APNA_GHAR_STAGES.length - 1, stageIndex));

  switch (safeIndex) {
    case 0:
      drawStage1Intro(ctx, w, h);
      break;
    case 1:
      drawStage2ProblemSolution(ctx, w);
      break;
    case 2:
      drawStage3Features(ctx, w);
      break;
    case 3:
      drawStage4Architecture(ctx, w);
      break;
    case 4:
      drawStage5Experience(ctx, w);
      break;
    default:
      drawStage6Final(ctx, w, h);
      break;
  }
}
