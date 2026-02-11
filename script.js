/* ============================================================
   TEYVAT DESTINY WHEEL – SCRIPT.JS
   Authentic Genshin Impact Challenge Spinner
   ============================================================ */

// ==================== CHALLENGE DATABASE ====================
// Each challenge tagged with difficulty: "easy" | "normal" | "hard"
// {t: text, d: difficulty}

const CHALLENGES = {

    mixed: [
        // --- Easy ---
        { t: "Complete 4 Daily Commissions using any team you like", d: "easy" },
        { t: "Cook 10 different dishes you've never cooked before", d: "easy" },
        { t: "Open 15 chests you haven't found before", d: "easy" },
        { t: "Photograph 10 different wildlife species", d: "easy" },
        { t: "Fish for 20 minutes straight – no other activities", d: "easy" },
        { t: "Collect 30 local specialties from a random region", d: "easy" },
        { t: "Play through a Story Quest and read all dialogue", d: "easy" },
        // --- Normal ---
        { t: "Defeat 20 Hilichurls using only Charged Attacks", d: "normal" },
        { t: "Build a team around the last character you pulled", d: "normal" },
        { t: "Complete a Ley Line Blossom using only one character", d: "normal" },
        { t: "Use Resin to farm a talent book domain 5 times in a row", d: "normal" },
        { t: "Kill a Ruin Guard without getting hit once", d: "normal" },
        { t: "Complete a Domain of Forgery without using Elemental Bursts", d: "normal" },
        { t: "Challenge a friend to co-op PvP in a domain", d: "normal" },
        // --- Hard ---
        { t: "Solo Stormterror Dvalin without using food or shields", d: "hard" },
        { t: "Clear a Trounce Domain using only free characters", d: "hard" },
        { t: "Defeat an Abyss Herald with only Physical damage", d: "hard" },
        { t: "Defeat Azhdaha without any character dying", d: "hard" },
        { t: "Attempt the current Spiral Abyss Floor 12 with a meme team", d: "hard" },
        { t: "Climb to the highest point in Liyue without stamina food", d: "hard" },
    ],

    combat: [
        // --- Easy ---
        { t: "Defeat any Regisvine using a full party", d: "easy" },
        { t: "Kill 15 Hilichurls using only Plunging Attacks", d: "easy" },
        { t: "Clear a Lawachurl camp with a full meta team", d: "easy" },
        { t: "Defeat Andrius (Lupus Boreas) without any character dying", d: "easy" },
        { t: "Beat any Hypostasis using its elemental weakness", d: "easy" },
        { t: "Kill 20 Slimes using only reactions", d: "easy" },
        { t: "Defeat a Ruin Guard by only attacking weak points", d: "easy" },
        // --- Normal ---
        { t: "Solo the Cryo Regisvine with a Cryo DPS", d: "normal" },
        { t: "Kill the Primo Geovishap without using a shield character", d: "normal" },
        { t: "Kill an Oceanid without any party member falling below 50% HP", d: "normal" },
        { t: "Clear a Lawachurl camp in Dragonspine at night", d: "normal" },
        { t: "Kill 30 enemies using only Plunging Attacks", d: "normal" },
        { t: "Kill a Geovishap Hatchling without it rolling away", d: "normal" },
        { t: "Beat the Thunder Manifestation using only Electro characters", d: "normal" },
        // --- Hard ---
        { t: "Solo the Golden Wolflord with a melee-only team", d: "hard" },
        { t: "Defeat all 3 Maguu Kenki in under 90 seconds", d: "hard" },
        { t: "Beat Raiden Shogun weekly boss without dodge-rolling", d: "hard" },
        { t: "Defeat Childe weekly boss in all 3 phases without food", d: "hard" },
        { t: "Defeat the Electro Hypostasis without taking any damage", d: "hard" },
        { t: "Beat any World Boss using only Normal Attacks – no Skills or Bursts", d: "hard" },
        { t: "Defeat Dvalin in a single damage phase", d: "hard" },
    ],

    exploration: [
        // --- Easy ---
        { t: "Find and activate 3 Seelie in any region", d: "easy" },
        { t: "Glide from the top of Qingyun Peak to the base", d: "easy" },
        { t: "Find 5 hidden chests in Mondstadt", d: "easy" },
        { t: "Place 10 Custom Waypoints and visit them all", d: "easy" },
        { t: "Photograph every type of enemy in Mondstadt", d: "easy" },
        { t: "Find and complete 1 hidden quest you've never done", d: "easy" },
        { t: "Swim across Starfell Lake without stamina food", d: "easy" },
        // --- Normal ---
        { t: "Visit every Statue of The Seven in one region without teleporting", d: "normal" },
        { t: "Solve 5 world puzzles in Inazuma you haven't solved yet", d: "normal" },
        { t: "Complete a time-trial challenge in Natlan on first attempt", d: "normal" },
        { t: "Discover 3 hidden achievements through exploration alone", d: "normal" },
        { t: "Clear all Fog in Tsurumi Island in one sitting", d: "normal" },
        { t: "Speedrun from Mondstadt Cathedral to Liyue Harbor on foot", d: "normal" },
        { t: "Find and complete 3 hidden quests you've never done", d: "normal" },
        // --- Hard ---
        { t: "Climb the peak of Dragonspine without using warming mechanics", d: "hard" },
        { t: "Navigate the Sacred Sakura Cleansing Ritual without a guide", d: "hard" },
        { t: "Complete the full Enkanomiya exploration without a guide", d: "hard" },
        { t: "Traverse the entire Chasm underground without dying", d: "hard" },
        { t: "Collect every Oculus in a sub-region without using guides", d: "hard" },
        { t: "Explore every underwater cave in Fontaine's Court region", d: "hard" },
    ],

    team: [
        // --- Easy ---
        { t: "Clear a domain using only characters from Mondstadt", d: "easy" },
        { t: "Use only Bow users for the next 30 minutes", d: "easy" },
        { t: "Make a team of 4 healers and clear any domain", d: "easy" },
        { t: "Build a team around the last character you pulled", d: "easy" },
        { t: "Only use characters shorter than Xiao for 20 minutes", d: "easy" },
        { t: "Create a team with no character above Friendship 6", d: "easy" },
        { t: "Use only characters you've gotten from Standard Banner", d: "easy" },
        // --- Normal ---
        { t: "Make a team where every character shares the same weapon type", d: "normal" },
        { t: "Build a mono-Geo team and clear any Lvl 90 domain", d: "normal" },
        { t: "Build a team around Elemental Reactions only – no raw DPS", d: "normal" },
        { t: "Create a full Inazuma team and complete a Sumeru domain", d: "normal" },
        { t: "Use only Fontaine characters and defeat a World Boss", d: "normal" },
        { t: "Play with a team all using the same artifact set", d: "normal" },
        { t: "Use 4 different element characters and chain triple reactions", d: "normal" },
        // --- Hard ---
        { t: "Play for 1 hour using only Starter characters (Traveler, Amber, Kaeya, Lisa)", d: "hard" },
        { t: "Use only 4★ characters and 3★ weapons for the next hour", d: "hard" },
        { t: "Use your 4 lowest-level characters for the next 3 domains", d: "hard" },
        { t: "Build a 'National Team' variant and 36-star a floor", d: "hard" },
        { t: "Build a Physical-only team – no Elemental DMG allowed", d: "hard" },
        { t: "Run a team where no character has a leveled Burst talent", d: "hard" },
    ],

    element: [
        // --- Easy ---
        { t: "Trigger 20 Overloaded reactions in the open world", d: "easy" },
        { t: "Use only Electro-Charged teams for 15 minutes", d: "easy" },
        { t: "Complete commissions using only Anemo Swirl reactions", d: "easy" },
        { t: "Trigger Crystallize 15 times in one fight", d: "easy" },
        { t: "Clear a domain using only Pyro characters", d: "easy" },
        { t: "Build a Hydro team and complete Daily Commissions", d: "easy" },
        { t: "Use only Geo characters for the next 20 minutes", d: "easy" },
        // --- Normal ---
        { t: "Trigger 50 Vaporize reactions in a single domain run", d: "normal" },
        { t: "Freeze-lock a boss for the entire fight", d: "normal" },
        { t: "Cause 20 Superconduct reactions without a Cryo Main DPS", d: "normal" },
        { t: "Trigger Bloom, Hyperbloom, and Burgeon in a single fight", d: "normal" },
        { t: "Melt an enemy using both Forward and Reverse Melt in one rotation", d: "normal" },
        { t: "Run a full Dendro team and trigger every Dendro reaction type", d: "normal" },
        { t: "Create 10 Dendro Cores in one fight without detonating them", d: "normal" },
        // --- Hard ---
        { t: "Beat a Hydro boss using only Hydro characters", d: "hard" },
        { t: "Run a mono-Cryo team against Cryo-immune enemies", d: "hard" },
        { t: "Win a fight using only Swirl to deal damage – no direct attacks", d: "hard" },
        { t: "Clear the Crimson Witch domain using only Pyro characters", d: "hard" },
        { t: "Run a triple-reaction team: Aggravate + Spread + Quicken", d: "hard" },
        { t: "Use Shatter as your primary damage source for 3 fights", d: "hard" },
    ],

    abyss: [
        // --- Easy ---
        { t: "Clear Spiral Abyss Floor 9 with any team", d: "easy" },
        { t: "Speedrun Spiral Abyss Floor 9 – aim for under 5 minutes", d: "easy" },
        { t: "Clear a floor using only characters you pulled in the last month", d: "easy" },
        { t: "Clear Abyss Floor 10 with only 3 characters per half", d: "easy" },
        { t: "Beat Floor 12 with at least 2 off-meta characters", d: "easy" },
        { t: "Beat Floor 12 using only characters released in the last 3 patches", d: "easy" },
        // --- Normal ---
        { t: "Clear Floor 11 with zero deaths across all chambers", d: "normal" },
        { t: "Use a different team for every single chamber (no repeating characters)", d: "normal" },
        { t: "Use only Bow and Catalyst users for a Floor 12 run", d: "normal" },
        { t: "Rush Floor 9 through 12 – see how fast you can go", d: "normal" },
        { t: "Use only Sumeru characters for a full Abyss Floor 12 run", d: "normal" },
        { t: "Beat Abyss with characters all using 4-piece Noblesse Oblige", d: "normal" },
        { t: "Clear Floor 12 with all characters sharing the same element", d: "normal" },
        // --- Hard ---
        { t: "36-star Spiral Abyss Floor 12 with only 4★ characters", d: "hard" },
        { t: "Clear Floor 12 Chamber 1 in under 60 seconds", d: "hard" },
        { t: "Beat Floor 12 without using any Elemental Bursts", d: "hard" },
        { t: "Clear Floor 9-12 in one sitting without retrying any chamber", d: "hard" },
        { t: "Full-star Floor 12 without any healer or shielder", d: "hard" },
        { t: "No-swap challenge: use only 1 character per half in Floor 11", d: "hard" },
        { t: "Complete a Floor 12 chamber using only Normal and Charged Attacks", d: "hard" },
    ],

    farming: [
        // --- Easy ---
        { t: "Use Parametric Transformer and see what you get", d: "easy" },
        { t: "Gather 50 Sunsettia manually from trees", d: "easy" },
        { t: "Complete all 3 weekly bosses in one play session", d: "easy" },
        { t: "Craft 5 Condensed Resin", d: "easy" },
        { t: "Fish until you clear out an entire fishing spot", d: "easy" },
        { t: "Farm 10 rounds of a weapon material domain", d: "easy" },
        { t: "Collect all regional materials for your newest character", d: "easy" },
        // --- Normal ---
        { t: "Farm the Crimson Witch domain 10 times – count usable pieces", d: "normal" },
        { t: "Collect 100 Crystal Chunk ore in one session", d: "normal" },
        { t: "Farm 500,000 Mora using only Ley Lines", d: "normal" },
        { t: "Complete all available daily Elite enemy routes", d: "normal" },
        { t: "Farm 50 enemy drops from a specific enemy type", d: "normal" },
        { t: "Mine every ore node in The Chasm surface", d: "normal" },
        { t: "Buy out an entire NPC shop's stock in one region", d: "normal" },
        // --- Hard ---
        { t: "Spend all your Fragile Resin on a single artifact domain", d: "hard" },
        { t: "Farm enough material to triple-crown one character's talents", d: "hard" },
        { t: "Gather every ingredient for a 5★ dish from scratch", d: "hard" },
        { t: "Farm the Emblem domain until you get a Crit Rate circlet", d: "hard" },
        { t: "Collect all available Oculi in a sub-region you skipped", d: "hard" },
        { t: "Craft 20 Condensed Resin over the next few days", d: "hard" },
    ],

    meme: [
        // --- Easy ---
        { t: "Speed-cook every recipe in your cookbook", d: "easy" },
        { t: "Play co-op and only use emotes to communicate", d: "easy" },
        { t: "Try to kill a Dendro Slime by burning the grass", d: "easy" },
        { t: "Navigate using only Mona/Ayaka sprint for 10 minutes", d: "easy" },
        { t: "Attempt to befriend a Seelie using photo mode", d: "easy" },
        { t: "Give your support character your DPS's artifacts and vice versa", d: "easy" },
        { t: "Use only food for healing – bring 0 healers to a domain", d: "easy" },
        // --- Normal ---
        { t: "Bring Barbara to the Pyro Regisvine and heal-tank it", d: "normal" },
        { t: "Fight the Electro Hypostasis but only move by jumping", d: "normal" },
        { t: "Equip your DPS with a 1★ weapon and clear any domain", d: "normal" },
        { t: "Use only Jean's Skill to yeet enemies off cliffs for 15 min", d: "normal" },
        { t: "Try to defeat a Lawachurl using only auto attacks with a healer", d: "normal" },
        { t: "Challenge a Ruin Hunter but only attack when it's flying", d: "normal" },
        { t: "Use only Kaeya's Burst and sprint in circles for a boss fight", d: "normal" },
        // --- Hard ---
        { t: "Fight a World Boss using only Amber – no food allowed", d: "hard" },
        { t: "Unequip all artifacts and fight a Regisvine", d: "hard" },
        { t: "Play the entire session in elemental sight first-person view", d: "hard" },
        { t: "Clear a domain while your character is permanently on fire", d: "hard" },
        { t: "Fight an Oceanid but you can only stand on one platform", d: "hard" },
        { t: "Solo a World Boss with a Level 1 character – no food", d: "hard" },
    ],
};

// ==================== Wheel Segment Colors ==================== 
// Genshin-inspired muted but rich colors

const SEGMENT_PALETTES = {
    mixed: ["#c97b3a", "#4a80b4", "#8b6caf", "#5a9e6f", "#c25d5d", "#3d8a8a", "#b89040", "#6b7fb3"],
    combat: ["#c44040", "#d46a2e", "#b33e5e", "#9e3535", "#d45c2e", "#a8442e", "#c75050", "#d4783a", "#b34848", "#cc5c3a",
        "#a03030", "#d06040", "#b83838", "#c46838", "#a84040", "#cc5050", "#b84830", "#c44848", "#d05838", "#b04040"],
    exploration: ["#4a9e7a", "#5aaa88", "#3d8a6e", "#6eb89a", "#4a8a70", "#78bca0", "#3a7a5e", "#5aa888", "#4e9478", "#68b090",
        "#3c7c5c", "#52a07e", "#448e6a", "#5eac8c", "#3e8060", "#6ab492", "#4c9274", "#58a684", "#408468", "#62ae8e"],
    team: ["#6b7fb3", "#5a7aaa", "#7888bb", "#4e6e9e", "#8090c0", "#5878a8", "#6a80b5", "#4c6c9c", "#7a8abc", "#5676a6",
        "#6878b0", "#4a6a9a", "#7c8cc0", "#5474a4", "#6676ae", "#486898", "#7e8ec2", "#5272a2", "#6474ac", "#466696"],
    element: ["#ef7938", "#4cc2f1", "#9fd6e3", "#b08fc2", "#a5c83b", "#74c2a8", "#f0b232", "#ef7938", "#4cc2f1", "#9fd6e3",
        "#b08fc2", "#a5c83b", "#74c2a8", "#f0b232", "#ef7938", "#4cc2f1", "#9fd6e3", "#b08fc2", "#a5c83b", "#74c2a8"],
    abyss: ["#5c3d8f", "#7050a8", "#4a3080", "#8060b8", "#6848a0", "#9070c0", "#5838a0", "#7c58b0", "#5040a0", "#8868b8",
        "#5c3890", "#7450aa", "#4e3488", "#8460ba", "#6c4ca8", "#9474c4", "#5c3ca4", "#805cb4", "#5444a4", "#8c6cbc"],
    farming: ["#b89040", "#c8a050", "#a88030", "#d0a858", "#c09848", "#d8b060", "#a07828", "#c4a04c", "#b89038", "#d0a854",
        "#a47c2c", "#c89c48", "#b48c34", "#cca450", "#bc9440", "#d4ac58", "#a88028", "#c09848", "#b08834", "#c8a04c"],
    meme: ["#c25d8e", "#d06a9a", "#b45080", "#d878a8", "#c86090", "#e080b0", "#a84878", "#d470a0", "#c05888", "#dc78a8",
        "#b04c7c", "#d46c9c", "#b85484", "#dc7aaa", "#cc6494", "#e484b4", "#ac4c7c", "#d86ea0", "#c45c8c", "#e07cac"],
};

// Difficulty flavor text
const DIFF_LABELS = {
    easy: "★ Adventurer Rank – Relaxed",
    normal: "★★ Champion Rank – Balanced",
    hard: "★★★ Archon Rank – No Mercy",
};

// 1% Rare event
const RARE_EVENT = "✨ Fate smiles upon you! Make a Wish right now! ✨";

// ==================== STATE ====================

let currentMode = "mixed";
let currentDifficulty = "normal";
let isSpinning = false;
let currentRotation = 0;
let customChallenges = [];
let spinHistory = [];

// ==================== DOM ====================

const starCanvas = document.getElementById("starCanvas");
const starCtx = starCanvas.getContext("2d");
const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");
const wheelCanvas = document.getElementById("wheelCanvas");
const wheelCtx = wheelCanvas.getContext("2d");

const spinBtn = document.getElementById("spinBtn");
const resetBtn = document.getElementById("resetBtn");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");
const resultLabel = document.getElementById("resultLabel");
const resultDiff = document.getElementById("resultDiff");
const shareBtn = document.getElementById("shareBtn");
const modeGrid = document.getElementById("modeGrid");
const diffRow = document.getElementById("diffRow");
const customToggleBtn = document.getElementById("customToggleBtn");
const customBody = document.getElementById("customBody");
const customInput = document.getElementById("customInput");
const customAddBtn = document.getElementById("customAddBtn");
const customItems = document.getElementById("customItems");
const historyEntries = document.getElementById("historyEntries");
const wheelFrame = document.getElementById("wheelFrame");

// Modal elements
const modalOverlay = document.getElementById("modalOverlay");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalChallenge = document.getElementById("modalChallenge");
const modalLabel = document.getElementById("modalLabel");
const modalDiff = document.getElementById("modalDiff");
const modalModeTag = document.getElementById("modalModeTag");
const modalShareBtn = document.getElementById("modalShareBtn");
const modalAcceptBtn = document.getElementById("modalAcceptBtn");

// ==================== CANVAS SIZING ====================

function resizeCanvases() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
resizeCanvases();
window.addEventListener("resize", resizeCanvases);

// ==================== STARFIELD BACKGROUND ====================

const stars = [];
const STAR_COUNT = 90;

class Star {
    constructor() { this.reset(true); }
    reset(initial) {
        this.x = Math.random() * starCanvas.width;
        this.y = initial ? Math.random() * starCanvas.height : starCanvas.height + 10;
        this.size = Math.random() * 1.8 + 0.3;
        this.vy = -(Math.random() * 0.2 + 0.05);
        this.vx = (Math.random() - 0.5) * 0.1;
        this.baseOpacity = Math.random() * 0.5 + 0.15;
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * 0.015 + 0.005;
        // Mix of gold and cool-blue tints
        const r = Math.random();
        if (r < 0.4) this.hue = 38 + Math.random() * 10;       // gold
        else if (r < 0.7) this.hue = 210 + Math.random() * 20;  // blue
        else this.hue = 270 + Math.random() * 20;                // purple
        this.sat = 30 + Math.random() * 40;
    }
    update() {
        this.y += this.vy;
        this.x += this.vx;
        this.twinklePhase += this.twinkleSpeed;
        if (this.y < -5 || this.x < -5 || this.x > starCanvas.width + 5) this.reset(false);
    }
    draw(ctx) {
        const op = this.baseOpacity + Math.sin(this.twinklePhase) * 0.2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, ${this.sat}%, 80%, ${Math.max(0, op)})`;
        ctx.fill();
    }
}

for (let i = 0; i < STAR_COUNT; i++) stars.push(new Star());

function animateStars() {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    stars.forEach(s => { s.update(); s.draw(starCtx); });
    requestAnimationFrame(animateStars);
}
animateStars();

// ==================== AUDIO (Web Audio API) ====================

let audioCtx = null;
function getAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

function playTick(pitch) {
    try {
        const c = getAudio(), o = c.createOscillator(), g = c.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(500 * pitch, c.currentTime);
        g.gain.setValueAtTime(0.06, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.05);
        o.connect(g).connect(c.destination);
        o.start(); o.stop(c.currentTime + 0.05);
    } catch (_) { }
}

function playChime() {
    try {
        const c = getAudio();
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            const o = c.createOscillator(), g = c.createGain();
            o.type = "sine";
            o.frequency.setValueAtTime(f, c.currentTime + i * 0.1);
            g.gain.setValueAtTime(0.1, c.currentTime + i * 0.1);
            g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.1 + 0.5);
            o.connect(g).connect(c.destination);
            o.start(c.currentTime + i * 0.1);
            o.stop(c.currentTime + i * 0.1 + 0.5);
        });
    } catch (_) { }
}

function playRareChime() {
    try {
        const c = getAudio();
        [783.99, 987.77, 1174.66, 1318.51, 1567.98].forEach((f, i) => {
            const o = c.createOscillator(), g = c.createGain();
            o.type = "sine";
            o.frequency.setValueAtTime(f, c.currentTime + i * 0.07);
            g.gain.setValueAtTime(0.13, c.currentTime + i * 0.07);
            g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.07 + 0.55);
            o.connect(g).connect(c.destination);
            o.start(c.currentTime + i * 0.07);
            o.stop(c.currentTime + i * 0.07 + 0.55);
        });
    } catch (_) { }
}

// ==================== CONFETTI ====================

const confetti = [];
let confettiActive = false;

class Confetto {
    constructor() {
        this.x = Math.random() * confettiCanvas.width;
        this.y = -15 - Math.random() * 80;
        this.w = Math.random() * 8 + 3;
        this.h = Math.random() * 4 + 2;
        this.vy = Math.random() * 2.5 + 1.5;
        this.vx = (Math.random() - 0.5) * 3.5;
        this.rot = Math.random() * 360;
        this.rotV = (Math.random() - 0.5) * 10;
        this.op = 1;
        this.decay = Math.random() * 0.004 + 0.002;
        const palette = ["#d4b68c", "#f5e6c8", "#ef7938", "#4cc2f1", "#b08fc2", "#a5c83b", "#74c2a8", "#f0b232", "#ff8ec8", "#7ecbff"];
        this.color = palette[~~(Math.random() * palette.length)];
    }
    update() {
        this.y += this.vy;
        this.x += this.vx;
        this.rot += this.rotV;
        this.op -= this.decay;
        this.vx *= 0.99;
    }
    draw(ctx) {
        if (this.op <= 0) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot * Math.PI / 180);
        ctx.globalAlpha = this.op;
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
        ctx.restore();
    }
    dead() { return this.op <= 0 || this.y > confettiCanvas.height + 20; }
}

function launchConfetti(n = 100) {
    for (let i = 0; i < n; i++) confetti.push(new Confetto());
    if (!confettiActive) { confettiActive = true; animateConfetti(); }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confetti.length - 1; i >= 0; i--) {
        confetti[i].update(); confetti[i].draw(confettiCtx);
        if (confetti[i].dead()) confetti.splice(i, 1);
    }
    if (confetti.length > 0) requestAnimationFrame(animateConfetti);
    else { confettiActive = false; confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height); }
}

// ==================== WHEEL DRAWING ====================

function getSegments() {
    // Filter challenges by current difficulty
    const filtered = CHALLENGES[currentMode]
        .filter(c => c.d === currentDifficulty)
        .map(c => c.t);
    // Add custom challenges in mixed mode
    if (currentMode === "mixed") {
        customChallenges.forEach(c => filtered.push(c));
    }
    return filtered;
}

function drawWheel(angle) {
    const W = wheelCanvas.width, H = wheelCanvas.height;
    const cx = W / 2, cy = H / 2, R = cx - 12;
    const segs = getSegments();
    const colors = SEGMENT_PALETTES[currentMode];
    const n = segs.length;
    const arc = (2 * Math.PI) / n;

    wheelCtx.clearRect(0, 0, W, H);

    // Background circle
    wheelCtx.save();
    wheelCtx.beginPath();
    wheelCtx.arc(cx, cy, R + 4, 0, Math.PI * 2);
    wheelCtx.fillStyle = "rgba(10, 12, 25, 0.9)";
    wheelCtx.fill();
    wheelCtx.restore();

    // Draw segments
    for (let i = 0; i < n; i++) {
        const sa = angle + i * arc, ea = sa + arc;

        wheelCtx.save();
        wheelCtx.beginPath();
        wheelCtx.moveTo(cx, cy);
        wheelCtx.arc(cx, cy, R, sa, ea);
        wheelCtx.closePath();

        // Gradient per segment
        const ma = sa + arc / 2;
        const gx = cx + Math.cos(ma) * R * 0.6;
        const gy = cy + Math.sin(ma) * R * 0.6;
        const grad = wheelCtx.createRadialGradient(cx, cy, 28, gx, gy, R);
        const baseCol = colors[i % colors.length];
        grad.addColorStop(0, adjustBright(baseCol, 20));
        grad.addColorStop(0.8, baseCol);
        grad.addColorStop(1, adjustBright(baseCol, -25));
        wheelCtx.fillStyle = grad;
        wheelCtx.fill();

        // Subtle inner border
        wheelCtx.strokeStyle = "rgba(255,255,255,0.08)";
        wheelCtx.lineWidth = 1;
        wheelCtx.stroke();
        wheelCtx.restore();

        // --- Text ---
        wheelCtx.save();
        wheelCtx.translate(cx, cy);
        wheelCtx.rotate(sa + arc / 2);
        wheelCtx.textAlign = "right";
        wheelCtx.fillStyle = "rgba(255,255,255,0.92)";
        wheelCtx.shadowColor = "rgba(0,0,0,0.6)";
        wheelCtx.shadowBlur = 3;

        const fontSize = n > 15 ? 8.5 : n > 10 ? 9.5 : n > 7 ? 10.5 : 12;
        wheelCtx.font = `600 ${fontSize}px 'Quicksand', sans-serif`;

        const maxW = R - 50;
        const words = segs[i].split(" ");
        let lines = [], curr = words[0];
        for (let w = 1; w < words.length; w++) {
            const test = curr + " " + words[w];
            if (wheelCtx.measureText(test).width > maxW) { lines.push(curr); curr = words[w]; }
            else curr = test;
        }
        lines.push(curr);
        // Limit to 3 lines
        if (lines.length > 3) { lines = lines.slice(0, 3); lines[2] = lines[2].slice(0, -3) + "..."; }

        const lh = fontSize + 2;
        const startY = -(lines.length - 1) * lh / 2;
        lines.forEach((line, li) => {
            wheelCtx.fillText(line, R - 16, startY + li * lh + fontSize / 3);
        });
        wheelCtx.restore();
    }

    // Outer ring
    wheelCtx.save();
    wheelCtx.beginPath();
    wheelCtx.arc(cx, cy, R, 0, Math.PI * 2);
    wheelCtx.strokeStyle = "rgba(212, 182, 140, 0.5)";
    wheelCtx.lineWidth = 2.5;
    wheelCtx.stroke();
    wheelCtx.restore();

    // Second outer ring
    wheelCtx.save();
    wheelCtx.beginPath();
    wheelCtx.arc(cx, cy, R + 4, 0, Math.PI * 2);
    wheelCtx.strokeStyle = "rgba(212, 182, 140, 0.15)";
    wheelCtx.lineWidth = 1;
    wheelCtx.stroke();
    wheelCtx.restore();

    // Inner circle
    wheelCtx.save();
    wheelCtx.beginPath();
    wheelCtx.arc(cx, cy, 30, 0, Math.PI * 2);
    wheelCtx.fillStyle = "rgba(20, 24, 42, 0.95)";
    wheelCtx.shadowColor = "rgba(0,0,0,0.5)";
    wheelCtx.shadowBlur = 8;
    wheelCtx.fill();
    wheelCtx.strokeStyle = "rgba(212, 182, 140, 0.6)";
    wheelCtx.lineWidth = 2;
    wheelCtx.stroke();
    wheelCtx.restore();

    // Tick marks on outer ring
    wheelCtx.save();
    for (let i = 0; i < n; i++) {
        const a = angle + i * arc;
        const x1 = cx + Math.cos(a) * (R - 6);
        const y1 = cy + Math.sin(a) * (R - 6);
        const x2 = cx + Math.cos(a) * R;
        const y2 = cy + Math.sin(a) * R;
        wheelCtx.beginPath();
        wheelCtx.moveTo(x1, y1);
        wheelCtx.lineTo(x2, y2);
        wheelCtx.strokeStyle = "rgba(212, 182, 140, 0.35)";
        wheelCtx.lineWidth = 1.5;
        wheelCtx.stroke();
    }
    wheelCtx.restore();
}

function adjustBright(hex, amt) {
    hex = hex.replace("#", "");
    let r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amt));
    let g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amt));
    let b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amt));
    return `rgb(${r},${g},${b})`;
}

// Initial draw
drawWheel(0);

// ==================== SPIN LOGIC ====================

function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.disabled = true;
    resultBox.classList.add("hidden");
    wheelFrame.classList.add("wheel-spinning");

    const segs = getSegments();
    const n = segs.length;
    const arc = (2 * Math.PI) / n;

    const targetIdx = Math.floor(Math.random() * n);
    const isRare = Math.random() < 0.01;

    const extraTurns = Math.floor(Math.random() * 4) + 5;
    const targetAngle = -Math.PI / 2 - targetIdx * arc - arc / 2;
    const totalRot = extraTurns * 2 * Math.PI + (targetAngle - (currentRotation % (2 * Math.PI)));

    const startRot = currentRotation;
    const endRot = startRot + totalRot;
    const dur = 5500 + Math.random() * 2000;
    const startT = performance.now();
    let lastSeg = -1;

    function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

    function tick(now) {
        const elapsed = now - startT;
        const t = Math.min(elapsed / dur, 1);
        const et = easeOutQuart(t);

        currentRotation = startRot + totalRot * et;
        drawWheel(currentRotation);

        // Tick detection
        const norm = ((currentRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const seg = Math.floor(norm / arc) % n;
        if (seg !== lastSeg) { lastSeg = seg; playTick(0.7 + (1 - et) * 0.8); }

        if (t < 1) requestAnimationFrame(tick);
        else { wheelFrame.classList.remove("wheel-spinning"); onComplete(targetIdx, isRare); }
    }

    requestAnimationFrame(tick);
}

function onComplete(idx, isRare) {
    const segs = getSegments();
    let challenge;

    if (isRare) {
        challenge = RARE_EVENT;
        playRareChime();
        resultText.classList.add("rare");
        resultLabel.textContent = "⭐ Legendary Fate ⭐";
    } else {
        challenge = segs[idx];
        playChime();
        resultText.classList.remove("rare");
        resultLabel.textContent = "Your Destiny";
    }

    resultText.textContent = challenge;
    resultDiff.textContent = DIFF_LABELS[currentDifficulty];
    resultDiff.className = "gi-result-diff " + currentDifficulty;
    resultBox.classList.remove("hidden");

    launchConfetti(isRare ? 220 : 100);
    addHistory(challenge, currentMode);
    saveState(challenge);

    // Show the popup modal
    showModal(challenge, isRare);

    setTimeout(() => { isSpinning = false; spinBtn.disabled = false; }, 3000);
}

// ==================== POPUP MODAL ====================

const MODE_DISPLAY_NAMES = {
    mixed: "Mixed Challenge",
    combat: "Combat Challenge",
    exploration: "Exploration Challenge",
    team: "Team Comp Challenge",
    element: "Elemental Challenge",
    abyss: "Spiral Abyss Challenge",
    farming: "Farming Challenge",
    meme: "Meme Run Challenge",
};

function showModal(challenge, isRare) {
    // Set modal content
    if (isRare) {
        modalLabel.textContent = "⭐ Legendary Fate ⭐";
        modalChallenge.textContent = challenge;
        modalChallenge.classList.add("rare");
    } else {
        modalLabel.textContent = "✦ Your Destiny ✦";
        modalChallenge.textContent = challenge;
        modalChallenge.classList.remove("rare");
    }

    modalDiff.textContent = DIFF_LABELS[currentDifficulty];
    modalDiff.className = "modal-diff " + currentDifficulty;
    modalModeTag.textContent = MODE_DISPLAY_NAMES[currentMode] || currentMode;

    // Show overlay
    modalOverlay.classList.remove("hidden");
    modalOverlay.classList.remove("closing");
}

function closeModal() {
    modalOverlay.classList.add("closing");
    setTimeout(() => {
        modalOverlay.classList.add("hidden");
        modalOverlay.classList.remove("closing");
    }, 350);
}

function shareFromModal() {
    const ch = modalChallenge.textContent;
    if (!ch) return;
    const txt = `🎮 Teyvat Destiny Wheel\n\n⚔️ My Challenge: ${ch}\n🏅 Difficulty: ${currentDifficulty.toUpperCase()}\n📂 Mode: ${MODE_DISPLAY_NAMES[currentMode]}\n\nSpin your fate at Teyvat Destiny Wheel!`;
    if (navigator.share) {
        navigator.share({ title: "Teyvat Destiny Wheel", text: txt }).catch(() => { });
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(txt).then(() => showToast("Copied to clipboard! 📋")).catch(() => showToast("Could not copy."));
    } else {
        showToast("Share not available.");
    }
}

// ==================== HISTORY ====================

function addHistory(challenge, mode) {
    spinHistory.unshift({ challenge, mode, ts: Date.now() });
    if (spinHistory.length > 20) spinHistory.pop();
    renderHistory();
}

function renderHistory() {
    if (!spinHistory.length) {
        historyEntries.innerHTML = '<p class="history-placeholder">No spins yet. The stars await your decision...</p>';
        return;
    }
    historyEntries.innerHTML = spinHistory.slice(0, 10).map(h =>
        `<div class="history-entry">
      <span>${h.challenge}</span>
      <span class="history-entry-mode">${h.mode}</span>
    </div>`
    ).join("");
}

// ==================== LOCAL STORAGE ====================

function saveState(challenge) {
    try {
        localStorage.setItem("tw_last", challenge);
        localStorage.setItem("tw_history", JSON.stringify(spinHistory));
        localStorage.setItem("tw_custom", JSON.stringify(customChallenges));
    } catch (_) { }
}

function loadState() {
    try {
        const last = localStorage.getItem("tw_last");
        if (last) {
            resultText.textContent = last;
            resultDiff.textContent = DIFF_LABELS[currentDifficulty];
            resultDiff.className = "gi-result-diff " + currentDifficulty;
            resultBox.classList.remove("hidden");
            if (last === RARE_EVENT) { resultText.classList.add("rare"); resultLabel.textContent = "⭐ Legendary Fate ⭐"; }
        }
        const hist = localStorage.getItem("tw_history");
        if (hist) { spinHistory = JSON.parse(hist); renderHistory(); }
        const cust = localStorage.getItem("tw_custom");
        if (cust) { customChallenges = JSON.parse(cust); renderCustom(); drawWheel(currentRotation); }
    } catch (_) { }
}

// ==================== CUSTOM CHALLENGES ====================

function addCustom() {
    const t = customInput.value.trim();
    if (!t) return;
    if (customChallenges.length >= 10) { showToast("Maximum 10 custom challenges!"); return; }
    customChallenges.push(t);
    customInput.value = "";
    renderCustom();
    drawWheel(currentRotation);
    saveState("");
}

function removeCustom(i) {
    customChallenges.splice(i, 1);
    renderCustom();
    drawWheel(currentRotation);
    saveState("");
}

function renderCustom() {
    if (!customChallenges.length) { customItems.innerHTML = ""; return; }
    customItems.innerHTML = customChallenges.map((c, i) =>
        `<div class="custom-item">
      <span>${c}</span>
      <button class="custom-item-remove" onclick="removeCustom(${i})" title="Remove">✕</button>
    </div>`
    ).join("");
}

// ==================== SHARE ====================

function shareResult() {
    const ch = resultText.textContent;
    if (!ch) return;
    const txt = `🎮 Teyvat Destiny Wheel\n\n⚔️ My Challenge: ${ch}\n🏅 Difficulty: ${currentDifficulty.toUpperCase()}\n\nSpin your fate at Teyvat Destiny Wheel!`;
    if (navigator.share) {
        navigator.share({ title: "Teyvat Destiny Wheel", text: txt }).catch(() => { });
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(txt).then(() => showToast("Copied to clipboard! 📋")).catch(() => showToast("Could not copy."));
    } else {
        showToast("Share not available.");
    }
}

// ==================== TOAST ====================

function showToast(msg) {
    const old = document.querySelector(".gi-toast");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = "gi-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 350); }, 2500);
}

// ==================== RESET ====================

function resetAll() {
    resultBox.classList.add("hidden");
    resultText.textContent = "";
    resultText.classList.remove("rare");
    resultLabel.textContent = "Your Destiny";
    spinHistory = [];
    renderHistory();
    try { localStorage.removeItem("tw_last"); localStorage.removeItem("tw_history"); } catch (_) { }
    currentRotation = 0;
    drawWheel(0);
    showToast("Fate has been reset ✦");
}

// ==================== EVENT LISTENERS ====================

spinBtn.addEventListener("click", spinWheel);
resetBtn.addEventListener("click", resetAll);

modeGrid.addEventListener("click", e => {
    const btn = e.target.closest(".gi-mode-btn");
    if (!btn || isSpinning) return;
    document.querySelectorAll(".gi-mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
    currentRotation = 0;
    drawWheel(0);
});

diffRow.addEventListener("click", e => {
    const btn = e.target.closest(".gi-diff-btn");
    if (!btn || isSpinning) return;
    document.querySelectorAll(".gi-diff-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentDifficulty = btn.dataset.diff;
    // Redraw wheel with challenges matching the new difficulty
    currentRotation = 0;
    drawWheel(0);
});

customToggleBtn.addEventListener("click", () => customBody.classList.toggle("hidden"));
customAddBtn.addEventListener("click", addCustom);
customInput.addEventListener("keydown", e => { if (e.key === "Enter") addCustom(); });
shareBtn.addEventListener("click", shareResult);

// Modal listeners
modalAcceptBtn.addEventListener("click", closeModal);
modalShareBtn.addEventListener("click", shareFromModal);
modalBackdrop.addEventListener("click", closeModal);

// Close modal on Escape key
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modalOverlay.classList.contains("hidden")) {
        closeModal();
    }
});

// ==================== INIT ====================
loadState();
