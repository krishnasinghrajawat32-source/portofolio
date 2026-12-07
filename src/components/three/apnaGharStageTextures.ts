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

function drawAppNavbar(ctx: CanvasRenderingContext2D, w: number, activeLabel: string) {
  ctx.fillStyle = "#F5F5F5";
  ctx.fillRect(0, 0, w, 86);
  ctx.fillStyle = "#DCE2EC";
  ctx.fillRect(0, 85, w, 1.5);

  // Apna Ghar House Roof Icon
  ctx.fillStyle = "#080F1C";
  roundRect(ctx, 56, 19, 48, 48, 11);
  ctx.fill();

  ctx.strokeStyle = "#F5F5F5";
  ctx.lineWidth = 3.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(66, 42);
  ctx.lineTo(80, 29);
  ctx.lineTo(94, 42);
  ctx.stroke();

  ctx.strokeStyle = "#F5B923";
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(71, 47);
  ctx.lineTo(80, 38);
  ctx.lineTo(89, 47);
  ctx.stroke();

  ctx.fillStyle = "#080F1C";
  ctx.font = "800 26px system-ui, sans-serif";
  ctx.fillText("Apna Ghar", 118, 52);

  // Navbar items matching actual platform
  ctx.fillStyle = "#334155";
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.fillText("Find Stays", 940, 50);
  ctx.fillText("Mess Plans", 1072, 50);
  ctx.fillText("Trust Passport", 1210, 50);

  ctx.fillStyle = "#F5B923";
  roundRect(ctx, 1375, 22, 170, 42, 21);
  ctx.fill();
  ctx.fillStyle = "#080F1C";
  ctx.font = "700 15px monospace";
  ctx.fillText(activeLabel, 1398, 48);
}

function drawStage1Intro(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawAppNavbar(ctx, w, "HAR SHEHAR");

  // Main Hero Banner matching Apna Ghar
  const grad = ctx.createRadialGradient(w * 0.78, h * 0.35, 30, w * 0.78, h * 0.35, 680);
  grad.addColorStop(0, "rgba(57, 139, 255, 0.25)");
  grad.addColorStop(0.5, "rgba(245, 185, 35, 0.12)");
  grad.addColorStop(1, "rgba(8, 15, 28, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 86, w, h - 86);

  ctx.fillStyle = "rgba(245, 185, 35, 0.14)";
  roundRect(ctx, 72, 146, 360, 40, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(245, 185, 35, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#F5B923";
  ctx.font = "700 15px monospace";
  ctx.fillText("STAGE 01 • PROJECT INTRODUCTION", 94, 172);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 68px system-ui, sans-serif";
  ctx.fillText("Har Shehar", 72, 272);
  ctx.fillStyle = "#F5B923";
  ctx.fillText("Apna Ghar.", 72, 352);

  ctx.fillStyle = "#B7C1CF";
  ctx.font = "400 24px system-ui, sans-serif";
  ctx.fillText("Find Your Stay. Find Your Food. Feel at Home in a New City.", 72, 412);

  // Search bar
  ctx.fillStyle = "#F5F5F5";
  roundRect(ctx, 72, 466, 860, 78, 16);
  ctx.fill();
  ctx.fillStyle = "#475569";
  ctx.font = "500 21px system-ui, sans-serif";
  ctx.fillText("Search PG, Hostels, Rooms, Flats or Nearby Mess...", 108, 513);

  ctx.fillStyle = "#F5B923";
  roundRect(ctx, 756, 478, 162, 54, 12);
  ctx.fill();
  ctx.fillStyle = "#080F1C";
  ctx.font = "800 19px system-ui, sans-serif";
  ctx.fillText("Explore", 802, 512);

  // Right preview panel
  ctx.fillStyle = "#111C2D";
  roundRect(ctx, 1004, 146, 520, 400, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(57, 139, 255, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#398BFF";
  ctx.font = "700 15px monospace";
  ctx.fillText("DEPLOYED PLATFORM", 1044, 198);
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "700 32px system-ui, sans-serif";
  ctx.fillText("Student Discovery Hub", 1044, 246);

  const pills = ["PGs & Hostels", "Rooms & Flats", "Nearby Mess", "Trust Passport"];
  pills.forEach((p, idx) => {
    const py = 286 + idx * 58;
    ctx.fillStyle = "#172B46";
    roundRect(ctx, 1044, py, 440, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#F5B923";
    ctx.beginPath();
    ctx.arc(1070, py + 22, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "600 18px system-ui, sans-serif";
    ctx.fillText(p, 1092, py + 28);
  });

  // Bottom bar
  ctx.fillStyle = "#111C2D";
  roundRect(ctx, 72, 608, 1452, 290, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(245, 185, 35, 0.3)";
  ctx.stroke();

  ctx.fillStyle = "#F5B923";
  ctx.font = "700 17px monospace";
  ctx.fillText("PLATFORM OVERVIEW", 112, 662);
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "600 25px system-ui, sans-serif";
  ctx.fillText(
    "Connecting relocating students with verified stays, mess meals & direct visits.",
    112,
    714
  );

  const badges = ["Next.js", "NestJS", "MongoDB", "Redis", "Node.js", "REST APIs"];
  badges.forEach((b, idx) => {
    const bx = 112 + idx * 218;
    ctx.fillStyle = "#172B46";
    roundRect(ctx, bx, 770, 198, 56, 14);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 18px monospace";
    ctx.fillText(b, bx + 28, 804);
  });
}

function drawStage2ProblemSolution(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "WHY APNA GHAR");

  ctx.fillStyle = "#398BFF";
  ctx.font = "700 16px monospace";
  ctx.fillText("STAGE 02 • PROBLEM & SOLUTION", 72, 154);
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 46px system-ui, sans-serif";
  ctx.fillText("Solving Student Relocation Friction", 72, 214);

  // Left Card: The Student Problems
  ctx.fillStyle = "#111C2D";
  roundRect(ctx, 72, 268, 700, 636, 26);
  ctx.fill();
  ctx.strokeStyle = "rgba(57, 139, 255, 0.4)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#7EB6FF";
  ctx.font = "700 18px monospace";
  ctx.fillText("CHALLENGES STUDENTS FACE", 114, 326);

  const problems = [
    ["Unverified Listings", "Hard to trust room photos & amenities remotely"],
    ["Fragmented Brokers", "Scattered PG & hostel details across cities"],
    ["Mess & Food Gaps", "No combined view of nearby student meal services"],
    ["Booking Uncertainty", "Risk of double-booked beds during visit trips"],
  ];
  problems.forEach(([title, sub], i) => {
    const py = 374 + i * 124;
    ctx.fillStyle = "#172B46";
    roundRect(ctx, 114, py, 616, 102, 16);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 22px system-ui, sans-serif";
    ctx.fillText(title, 142, py + 42);
    ctx.fillStyle = "#B7C1CF";
    ctx.font = "400 18px system-ui, sans-serif";
    ctx.fillText(sub, 142, py + 76);
  });

  // Right Card: Apna Ghar Solution (Warm off-white contrast)
  ctx.fillStyle = "#F5F5F5";
  roundRect(ctx, 828, 268, 700, 636, 26);
  ctx.fill();

  ctx.fillStyle = "#9E6E04";
  ctx.font = "700 18px monospace";
  ctx.fillText("THE APNA GHAR SOLUTION", 870, 326);

  const solutions = [
    ["Trust Passport", "Verification workflows & AI-assisted photo checks"],
    ["Unified Discovery", "PGs, hostels, rooms & flats filtered in one flow"],
    ["Nearby Mess Discovery", "Discover local mess & meal options beside stays"],
    ["Redis Bed Holds", "Temporary bed reservations & scheduled property visits"],
  ];
  solutions.forEach(([title, sub], i) => {
    const py = 374 + i * 124;
    ctx.fillStyle = "#FFFFFF";
    roundRect(ctx, 870, py, 616, 102, 16);
    ctx.fill();
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#080F1C";
    ctx.font = "700 22px system-ui, sans-serif";
    ctx.fillText(title, 898, py + 42);
    ctx.fillStyle = "#475569";
    ctx.font = "400 18px system-ui, sans-serif";
    ctx.fillText(sub, 898, py + 76);
  });
}

function drawStage3Features(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "CORE FEATURES");

  ctx.fillStyle = "#F5B923";
  ctx.font = "700 16px monospace";
  ctx.fillText("STAGE 03 • MAIN FEATURES", 72, 154);
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 46px system-ui, sans-serif";
  ctx.fillText("Built Around Real Student Needs", 72, 214);

  const features = [
    ["PG & Hostel Discovery", "Structured filters for student stays near campuses"],
    ["Room & Flat Listings", "Clear rent, room type, and property disclosures"],
    ["Nearby Mess Options", "Discover daily food & mess plans near accommodations"],
    ["Trust Passport", "Platform verification & AI image authenticity checks"],
    ["Real Property Info", "Transparent photos and details before visiting"],
    ["Visits & Bookings", "Schedule visits, chat directly, and reserve beds"],
  ];

  features.forEach(([title, desc], idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const cx = 72 + col * 495;
    const cy = 276 + row * 316;

    ctx.fillStyle = "#111C2D";
    roundRect(ctx, cx, cy, 462, 282, 22);
    ctx.fill();
    ctx.strokeStyle = idx === 3 ? "#F5B923" : "rgba(57, 139, 255, 0.4)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = idx === 3 ? "#F5B923" : "#398BFF";
    roundRect(ctx, cx + 32, cy + 32, 54, 54, 14);
    ctx.fill();

    ctx.fillStyle = "#080F1C";
    ctx.font = "800 20px monospace";
    ctx.fillText(`0${idx + 1}`, cx + 46, cy + 66);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 25px system-ui, sans-serif";
    ctx.fillText(title, cx + 32, cy + 136);

    ctx.fillStyle = "#B7C1CF";
    ctx.font = "400 19px system-ui, sans-serif";
    const words = desc.split(" ");
    let line = "";
    let lineY = cy + 180;
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 395) {
        ctx.fillText(line, cx + 32, lineY);
        line = word;
        lineY += 30;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, cx + 32, lineY);
  });
}

function drawStage4Architecture(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "ARCHITECTURE");

  ctx.fillStyle = "#398BFF";
  ctx.font = "700 16px monospace";
  ctx.fillText("STAGE 04 • TECHNOLOGY ARCHITECTURE", 72, 154);
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 46px system-ui, sans-serif";
  ctx.fillText("Backend-First Engineering Stack", 72, 214);

  const nodes = [
    ["Next.js Frontend", "App Router UI, search views & responsive client state", "#398BFF"],
    ["NestJS REST APIs", "Modular controllers, services, DTO validation & guards", "#F5B923"],
    ["MongoDB Database", "Persistent schemas for stays, mess listings & bookings", "#47A248"],
    ["Redis Bed Holds", "TTL-backed temporary bed locks preventing race conditions", "#F5B923"],
    ["Role Auth Flows", "JWT-based auth & multi-role access permissions", "#398BFF"],
  ];

  nodes.forEach(([title, sub, color], idx) => {
    const ny = 276 + idx * 126;
    ctx.fillStyle = "#111C2D";
    roundRect(ctx, 72, ny, 1456, 104, 20);
    ctx.fill();
    ctx.strokeStyle = "rgba(183, 193, 207, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = color;
    roundRect(ctx, 102, ny + 26, 52, 52, 12);
    ctx.fill();
    ctx.fillStyle = "#080F1C";
    ctx.font = "800 18px monospace";
    ctx.fillText(`L${idx + 1}`, 116, ny + 58);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 26px system-ui, sans-serif";
    ctx.fillText(title, 184, ny + 48);

    ctx.fillStyle = "#B7C1CF";
    ctx.font = "400 20px system-ui, sans-serif";
    ctx.fillText(sub, 184, ny + 82);
  });
}

function drawStage5Experience(ctx: CanvasRenderingContext2D, w: number) {
  drawAppNavbar(ctx, w, "3 USER ROLES");

  ctx.fillStyle = "#F5B923";
  ctx.font = "700 16px monospace";
  ctx.fillText("STAGE 05 • USER EXPERIENCE", 72, 154);
  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 46px system-ui, sans-serif";
  ctx.fillText("Dedicated Workflows for Every Participant", 72, 214);

  const roles = [
    [
      "STUDENT",
      "Discovery & Booking",
      ["Search verified PGs, hostels & flats", "Explore nearby mess & meal plans", "Schedule visits & message owners", "Hold beds safely during booking"],
      "#398BFF",
    ],
    [
      "PROPERTY OWNER",
      "Listings & Verification",
      ["Publish real property photos & pricing", "Complete Trust Passport verification", "Respond to student visit requests", "Manage room & bed occupancy"],
      "#F5B923",
    ],
    [
      "MESS PARTNER",
      "Food & Meal Plans",
      ["List nearby student mess services", "Share daily meal details & timings", "Reach students relocating nearby", "Coordinate transparent mess plans"],
      "#5FA04E",
    ],
  ] as const;

  roles.forEach(([badge, title, items, accent], idx) => {
    const rx = 72 + idx * 498;
    ctx.fillStyle = "#111C2D";
    roundRect(ctx, rx, 276, 462, 624, 24);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = accent;
    roundRect(ctx, rx + 32, 314, 196, 38, 19);
    ctx.fill();
    ctx.fillStyle = "#080F1C";
    ctx.font = "800 15px monospace";
    ctx.fillText(badge, rx + 52, 339);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 28px system-ui, sans-serif";
    ctx.fillText(title, rx + 32, 404);

    items.forEach((item, j) => {
      const iy = 458 + j * 102;
      ctx.fillStyle = "#172B46";
      roundRect(ctx, rx + 32, iy, 398, 82, 14);
      ctx.fill();
      ctx.fillStyle = "#F5F5F5";
      ctx.font = "500 18px system-ui, sans-serif";
      ctx.fillText(item, rx + 54, iy + 48);
    });
  });
}

function drawStage6Final(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawAppNavbar(ctx, w, "LIVE DEPLOYMENT");

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.55, 20, w * 0.5, h * 0.55, 700);
  glow.addColorStop(0, "rgba(245, 185, 35, 0.2)");
  glow.addColorStop(0.55, "rgba(57, 139, 255, 0.14)");
  glow.addColorStop(1, "rgba(8, 15, 28, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 86, w, h - 86);

  ctx.fillStyle = "#F5B923";
  ctx.font = "700 17px monospace";
  ctx.fillText("STAGE 06 • FINAL PROJECT PRESENTATION", 72, 166);

  ctx.fillStyle = "#F5F5F5";
  ctx.font = "800 62px system-ui, sans-serif";
  ctx.fillText("Apna Ghar — Har Shehar Apna Ghar", 72, 246);

  ctx.fillStyle = "#B7C1CF";
  ctx.font = "400 24px system-ui, sans-serif";
  ctx.fillText(
    "Full stack student accommodation & nearby mess platform engineered by Krishna Singh.",
    72,
    304
  );

  ctx.fillStyle = "#F5F5F5";
  roundRect(ctx, 72, 372, 1456, 360, 28);
  ctx.fill();

  ctx.fillStyle = "#080F1C";
  ctx.font = "800 30px system-ui, sans-serif";
  ctx.fillText("Production Stack & Deployed Capabilities", 120, 442);

  const stack = [
    "Next.js Frontend",
    "NestJS Modular Backend",
    "MongoDB Schemas",
    "Redis Temporary Holds",
    "Trust Passport",
    "Multi-Role Auth",
  ];
  stack.forEach((s, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const sx = 120 + col * 462;
    const sy = 486 + row * 102;
    ctx.fillStyle = "#111C2D";
    roundRect(ctx, sx, sy, 434, 78, 16);
    ctx.fill();
    ctx.fillStyle = "#F5B923";
    ctx.beginPath();
    ctx.arc(sx + 32, sy + 39, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "600 21px system-ui, sans-serif";
    ctx.fillText(s, sx + 56, sy + 46);
  });

  ctx.fillStyle = "#F5B923";
  roundRect(ctx, 72, 782, 470, 74, 37);
  ctx.fill();
  ctx.fillStyle = "#080F1C";
  ctx.font = "800 22px monospace";
  ctx.fillText("apna-ghar-xgqu.vercel.app", 122, 827);
}

export function drawApnaGharStageCanvas(
  canvas: HTMLCanvasElement,
  stageIndex: number
) {
  const w = 1600;
  const h = 1000;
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
