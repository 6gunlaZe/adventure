
/// wishlist(23,"fury",2000000000,0,3)
// send_mail('CrownMerch', '1000 mint', 'nice', true)

const MERCHANT = "MuaBan";
const LEADER = "haiz";

// Danh sách item rác sẽ tự động bán
const TRASH_ITEMS = [
"basher", "beewings", "blade1111", "broom", "bunnyelixir","cake", "candycandesword", "cape", "carrotsword", "carrotsword1111", "cave_reedscythe","homecominghelm","homecomingcoat","homecomingcape",
  "cclaw", "coat", "coat1", "crabclaw", "cupid", "dagger", "daggerofthedead11", "dstones", "eears", "ecape11", "eggnog","elixirdex0", "elixirdex1", "elixirdex2", "elixirint0", "elixirint1", "elixirint2",
  "elixirpnres", "elixirstr0", "elixirstr1", "elixirstr2", "elixirvit0", "elixirvit1","elixirvit2", "epyjamas", "eslippers", "fieldgen0", "fireblade1111", "firecrackers","candleward",
  "frankypants", "frogt", "gbow", "gloves", "gloves1", "gphelmet", "hammer","harmor", "hboots", "hgloves", "hhelmet", "hpamulet", "hpants", "hpbelt","mcape","lantern","candycanesword",
  "lostearring", "lspores", "maceofthedead", "merry", "mittens", "mittens1111","helmet1","helmet","shield","bowofthedead","cave_locktooth","glolipop","woodensword","hbow",
  "mushroomstaff", "oozingterror", "ornamentstaff", "pants", "pants1", "partyhat","pclaw", "phelmet", "pinkie", "pmace", "pmaceofthedead", "poker", "pouchbow111","gcape",
  "pumpkinspice", "quiver", "rednose", "reefglass", "rfangs", "ringsj","santasbelt", "seashell", "shoes", "shoes1", "skates", "skullamulet", "slimestaff","iceskates",
  "smoke", "smush", "snowball", "snowflakes", "spear", "spikedhelmet","sshield", "sstinger", "staffofthedead", "stinger", "svenom","dexring","intring","strring","sweaterhs",
  "swifty", "sword", "swordofthedead", "t2bow", "t2quiver", "talkingskull", "throwingstars","tombkey", "tshirt0", "tshirt1", "tshirt2", "tshirt3", "vboots", "vgloves", "vitring",
  "vitscroll", "wbasher", "wcap", "wbreeches", "wgloves", "whiteegg", "wshoes","wattire", "warmscarf", "xmace", "xmashat", "xmaspants", "xmasshoes", "xmassweater"
];


// ==========================================
// CẤU HÌNH LẤY MÓN ĐỒ MỤC TIÊU RA KHỎI BANK KHI ĐANG RẢNH
// ==========================================
const ITEMS_TO_RETRIEVE = [
    //{ name: "goldnugget", qty: 999, minEsize: 1 },  // Rất quan trọng: chỉ cần 1 ô trống là rút ngay, hiện tại đang hết hàng nên để 999
    //{ name: "essenceoffire", qty: 180, minEsize: 10 },    // không quan trọng, rút khi thật sự dư time
    //{ name: "bronzeingot", qty: 50, minEsize: 1 },      // Bình thường: cần trống ít nhất 17 ô
];
const IDLE_TIME_LIMIT = 6000; // 6s không hoạt động nâng cấp gì sẽ rút



// 1. Khai báo danh sách các món đồ ưu tiên chế tạo : fireblade firestaff wingedboots
const craftList = ["gloampendant","computer", "cloverstud","carrotsword","basketofeggs","windbelt","mossheart","rod","ratworkcoat",];

//Danh sách đổi quà tự động
const EXCHANGE = { anniversarygift: 1, armorbox: 1, basketofeggs: 1, brownenvelope: 1, candycane1111: 1, candypop: 10, candy0: 1, marketparcel: 1, candy1: 1,
				  gem0: 1, gem1: 1, gift0: 1, goldenegg: 1, lostearring: 1, mistletoe111: 1, ornament111: 20, seashell: 20, troll: 1, weaponbox: 1, xbox: 1 };

// Danh sách các item KHÔNG ĐƯỢC RÚT TỪ BANK để chế (chỉ dùng nếu có sẵn trong túi)
 const blackListCraftFromBank = ["essenceoffire", "smoke", "mbones","spidersilk"];

//  Luôn giữ lại các vật phẩm quan trọng trên túi đồ
const IMPORTANT_ITEMS = [
        "scroll0", "scroll1", "scroll2","stand0","stand1","rod","marketparcel","cipherdraught","offering",
        "cscroll0", "cscroll1", "cscroll2", "offeringp","anniversarygift","cryptkey","candy0",
        "tracker", "computer", "supercomputer","bronzeingot","essenceoffire","goldnugget"
    ];

//TỰ ĐỘNG  MAKE SHINY
const shinyList = {
    "ololipop": { maxLevel: 1, rules: { 0: { scroll: "scroll0", offering: null } } },
   // "glolipop": { maxLevel: 1, rules: { 0: { scroll: "scroll0", offering: null } } },
   // "pouchbow": { maxLevel: 1, rules: { 0: { scroll: "scroll0", offering: null } } },
};


//TỰ ĐỘNG SOI HÀNG TRÊN THỊ TRƯỜNG
const autoSellToMerchItems = [
    { name: "tombkey", price: 2300000 },
    { name: "platinumingot", price: 799000000 },
   // { name: "vhammer", price: 399900000 },
    { name: "alloyquiver", price: 990000 },
	
];
const autoBuyFromMerchItems = [   
    { name: "offeringp", price: 3600000 },
    { name: "monstertoken", price: 500005 },
	
    { name: "slice_nightberry", price: 170000 },
    { name: "slice_blueberry", price: 170000 },
    { name: "slice_honey", price: 320000 },
    { name: "slice_citrus", price: 170000 },
    { name: "slice_strawberry", price: 170000 },
    { name: "carrot", price: 20000 },
    { name: "marketparcel", price: 120000 },
    { name: "ololipop", price: 220000 },
];


// TỰ ĐỘNG BÁN NẾU SỐ LƯỢNG TRONG TÚI VƯỢT QUÁ => TRÁNH LAG 
const ITEMS_TO_SELL = [
    ["bow", 1], 
    ["blade", 1], 
    ["snowball", 1],
    ["shoes", 1], 
    ["rod", 1], 
    ["throwingstars", 5]
];
// TỰ ĐỘNG MUA KHI BỊ DƯỚI SỐ LƯỢNG
const ITEMS_TO_BUY = [
    ["scroll0", 5000, 3000],
    ["scroll1", 150, 200],
    ["cscroll0", 50, 300],
    ["cscroll1", 50, 300],
    ["scroll2", 25, 60]
];

// ============================================================
// CONFIG
// ============================================================
map_key("A", "toggle_run_code");

const CONFIG = {
    ARRIVE_DELAY: 500,
    SERVICE_DELAY: 700,
    MAX_QUEUE: 30,
    DEFAULT_TIMEOUT: 300000,

    HOME_LOCATION: {
        map: "main",
        x: -48,
        y: -55
    }
};

// ============================================================
// LOCATIONS
// ============================================================

const LOCATIONS = {
    shop: { map: "main", x: 0, y: 0 },
    storage: { map: "bank", x: 0, y: -150 },
    upgrade: { map: "main", x: 0, y: 0 },
    fishing: { map: "main", x: -1366, y: -14 },
    gem: { map: "main", x: 0, y: 0 }
};

// ============================================================
// SERVICES
// ============================================================

const SERVICES = {
    hp: { priority: 10, target: "player", timeout: 150000, handler: service_hp },
    mp: { priority: 70, target: "player", timeout: 150000, handler: service_mp },
    full: { priority: 60, target: "player", timeout: 150000, handler: service_full },
    buy: { priority: 70, target: "shop", timeout: 55000, handler: service_buy },
    sell: { priority: 70, target: "shop", timeout: 55000, handler: service_sell },
    retrieve: { priority: 50, target: "storage", timeout: 55000, handler: service_retrieve },
    storage: { priority: 100, target: "storage", timeout: 250000, handler: service_storage },
    cleanup: { priority: 30, target: "storage", timeout: 15000, handler: service_cleanup },
    upgrade: { priority: 20, target: "upgrade", timeout: 60000, handler: service_upgrade },
    fishing: { priority: 20, target: "fishing", timeout: 300000, handler: service_fishing },
    compound: { priority: 20, target: "upgrade", timeout: 60000, handler: service_compound },
    craft: { priority: 20, target: "upgrade", timeout: 60000, handler: service_craft },
    lure: { priority: 20, target: "player", timeout: 600000, handler: service_lure },
    gem: { priority: 10, target: "gem", timeout: 65000, handler: service_gem }
};

// ============================================================
// STATE
// ============================================================

let busy = false;
let service = null;
let queue1 = [];
let serviceTimer = null;


// ============================================================
// AUTO UPGRADE RULES & WHITELIST  
// ============================================================

// 1️⃣ Khai báo rule cho từng nhóm (mẫu nâng cấp)
var upgradeGroups = {
	group_basic: [ // đồ shiny olilop
		{ levels: [1,2], scroll: 1, offering: 0 },
		{ levels: [3,4,5], scroll: 1, offering: 0 },
		{ levels: [6],     scroll: 1, offering: 1 },
		{ levels: [7],     scroll: 1, offering: 1 },
		{ levels: [8],       scroll: 2, offering: 1 }
	],
	group_basic00: [ // đồ rác olilop
		{ levels: [0,1,2], scroll: 1, offering: 0 },
		{ levels: [3,4,5,6], scroll: 1, offering: 0 },
		{ levels: [7],     scroll: 1, offering: 1 },
		{ levels: [8],       scroll: 2, offering: 1 }
	],
	group_basic01: [ // đồ rác
		{ levels: [0,1,2,3,4,5,6,], scroll: 1, offering: 0 },
	//	{ levels: [7],     scroll: 2, offering: 1 },
	//	{ levels: [8],       scroll: 2, offering: 1 }
	//	{ levels: [9],       scroll: 2, offering: 2 }

	],
	group_basic02: [ // đồ rác
		{ levels: [0,1,2,3,4,5,6], scroll: 1, offering: 0 },
		{ levels: [7],     scroll: 2, offering: 1 },
	//	{ levels: [8],       scroll: 2, offering: 2 }
	],

	group_basic03: [ // đồ rác
		{ levels: [0,], scroll: 0, offering: 0 },
		{ levels: [1,2,3],     scroll: 1, offering: 0 },
		{ levels: [4,5],       scroll: 2, offering: 1 },
	//	{ levels: [6,7],       scroll: 2, offering: 1 },
	//	{ levels: [8],       scroll: 2, offering: 2 },

	],	
	
	group_basic04: [ // đồ rác
		{ levels: [0,1,2,3,4,5], scroll: 1, offering: 0 },
		{ levels: [6],     scroll: 2, offering: 0 },
		{ levels: [7],       scroll: 2, offering: 1 }
	],	
	
	group_basic05: [ // đồ rác
		{ levels: [0,1,], scroll: 0, offering: 0 },
		{ levels: [2,3,4,5],     scroll: 1, offering: 0 },
		{ levels: [6,7,],       scroll: 2, offering: 1 },
	//	{ levels: [8],     scroll: 2, offering: 2 },
	//	{ levels: [9],       scroll: 3, offering: 2 }
	],	
	
	group_basic06: [ // đồ rác
		{ levels: [0,1,2,3,4,5,6], scroll: 0, offering: 0 },
	//	{ levels: [7,8],     scroll: 1, offering: 0 },
	//	{ levels: [9],       scroll: 2, offering: 1 }
	],
	
	group_basic07: [ // đồ rác
		{ levels: [1,2], scroll: 1, offering: 0 },
		{ levels: [3,4,5,6],     scroll: 1, offering: 0 },
		{ levels: [6,7],       scroll: 1, offering: 1 },
		{ levels: [8],       scroll: 2, offering: 1 },
//		{ levels: [9],       scroll: 2, offering: 2 },
	],	

	group_basic08: [ // đồ rác
		{ levels: [0,1,2,3,4], scroll: 1, offering: 0 },
		{ levels: [5],     scroll: 2, offering: 0 },
		{ levels: [6],     scroll: 2, offering: 1 },
		{ levels: [7],       scroll: 2, offering: 1 }
	//	{ levels: [8],       scroll: 2, offering: 2 }
	],
	
	group_weapon: [ // vũ khí & trang bị tấn công
		{ levels: [0,1,2,3,4], scroll: 1, offering: 0 },
		{ levels: [5],     scroll: 2, offering: 0 },
		{ levels: [6],       scroll: 2, offering: 1 }
	],

	group_weapon1: [ // vũ khí & trang bị tấn công
		{ levels: [0,1,2,3], scroll: 1, offering: 0 },
		{ levels: [4,5,6],     scroll: 2, offering: 0 },
	//	{ levels: [7,8],       scroll: 2, offering: 1 }
	],

	group_weapon2: [ // vũ khí & trang bị tấn công
		{ levels: [0,1,2,3,4], scroll: 2, offering: 0 },
	//	{ levels: [5,],     scroll: 2, offering: 1 },  //36% 
	//	{ levels: [6,7],       scroll: 2, offering: 2 }  //46% //26%
	],

	group_weapon3: [ // vũ khí & trang bị tấn công
		{ levels: [0,1,2], scroll: 1, offering: 0 },
		{ levels: [3,], scroll: 1, offering: 1 },
	//	{ levels: [4,], scroll: 2, offering: 0 }, //58
	//	{ levels: [5,],     scroll: 2, offering: 1 },  //43% 
	//	{ levels: [6,7],       scroll: 2, offering: 2 }  //48% //27%
	],

	group_weapon4: [ // vũ khí & trang bị tấn công
		{ levels: [0,1,], scroll: 1, offering: 0 },
		{ levels: [2,3], scroll: 2, offering: 0 },
		{ levels: [4,], scroll: 2, offering: 1 },
		{ levels: [5,], scroll: 2, offering: 0 },
		{ levels: [6,],     scroll: 2, offering: 1 },  
	//	{ levels: [7],       scroll: 2, offering: 2 }, 
	//	{ levels: [8],       scroll: 3, offering: 2 }   //18%
	],
	
	group_weapon5: [ // vũ khí & trang bị tấn công
		{ levels: [0,1,2,4,5], scroll: 1, offering: 0 },
		{ levels: [6],  scroll: 2, offering: 0 },  
	//	{ levels: [7],  scroll: 2, offering: 1 },  
	//	{ levels: [9],  scroll: 2, offering: 2 },  

	],
	group_rare1: [ // đồ quý, phụ kiện hiếm // không dùng cho level cao vì cần phải "stacks" hủy bằng offeringp nữa mà để tăng rate
		{ levels: [0,1,2,3,4], scroll: 2, offering: 0 },
		// { levels: [8], scroll: 2, offering: 1 },
	],
	
	group_rare2: [ 
		 { levels: [0,1,2,3,4], scroll: 1, offering: 0 },
	     { levels: [5,], scroll: 2, offering: 0 },
		 { levels: [6,], scroll: 2, offering: 1 },
		// { levels: [7,8], scroll: 2, offering: 2 },
	],	
	
	
	
	group_rare: [ // đồ quý, phụ kiện hiếm // không dùng cho level cao vì cần phải "stacks" hủy bằng offeringp nữa mà để tăng rate
		{ levels: [0,1,2], scroll: 2, offering: 0 },
		{ levels: [3], scroll: 2, offering: 1 },
	],
	group_vip: [ // đồ quý, phụ kiện hiếm
		{ levels: [0], scroll: 2, offering: 0 },
		{ levels: [1,2,3], scroll: 2, offering: 1 },
	],
	group_vip1: [ // đồ quý, phụ kiện hiếm
		{ levels: [0], scroll: 2, offering: 0 },
		{ levels: [1,2,3], scroll: 2, offering: 1 },
	],	
	group_vip2: [ // đồ quý, phụ kiện hiếm
		{ levels: [0,1], scroll: 2, offering: 0 },
		{ levels: [2,3], scroll: 2, offering: 1 },
	],	
	group_vip3: [ // đồ quý, phụ kiện hiếm
		{ levels: [0,1,2,3,4], scroll: 1, offering: 0 },
		{ levels: [5,6], scroll: 2, offering: 0 },
		{ levels: [7], scroll: 2, offering: 1 },

	],	
	group_vip4: [ // đồ quý, phụ kiện hiếm
		{ levels: [0,1,2,3], scroll: 1, offering: 0 },
		{ levels: [4,], scroll: 2, offering: 0 },
		{ levels: [5,6], scroll: 2, offering: 1 },
	],
group_vip5: [ 
	{ levels: [0,1,2], scroll: 1, offering: 0 },
	{ levels: [3,4,5], scroll: 2, offering: 0 },
	{ levels: [6],     scroll: 2, offering: 1 },
	//{ levels: [7],     scroll: 2, offering: 2 }
],
group_vip6: [ 
	{ levels: [0,1,2,3], scroll: 1, offering: 0 },
	{ levels: [4,5], scroll: 2, offering: 0 },
],
group_vip7: [ 
	{ levels: [1,2], scroll: 2, offering: 0 },
	{ levels: [3,4,5], scroll: 2, offering: 1 },
	//{ levels: [6],     scroll: 2, offering: 1 },
	//{ levels: [7],     scroll: 2, offering: 2 },
	//{ levels: [8],     scroll: 3, offering: 2 },

],
	

	
	group_Supervip: [ // đồ quý, phụ kiện hiếm
		{ levels: [0], scroll: 2, offering: 0 },
		{ levels: [1,2,], scroll: 2, offering: 1 },
		//{ levels: [3], scroll: 2, offering: 2 },
	],
	
};

// 2️⃣ Gán item vào nhóm, các item bên dưới đều sẽ mua tự động tại ponty
var upgradeWhitelistVIPP = {
	group_basic: ["ololipop",],
	group_basic00: ["ololipop111","broom11"],
	group_basic01: ["firebow11","fireblade","firestaff","cave_mothsteps","cave_counterweight"],	
	group_basic02: ["gcape111","eslippers11","ecape","cave_tunnelaxe111","ratworkcoat"],	
	group_basic03: ["mittens111","shield111",],	
	group_basic04: ["angelwings11","froststaff11","daggerofthedead","tshirt4"],
	group_basic05: ["wingedboots"],	
	group_basic06: ["pants","coat","blade11","helmet1111","waxe"],
	group_basic07: ["pouchbow"],	
	group_basic08: ["ecape11","woodensword11"],	
	group_weapon: ["bowofthedead1111","crossbow","oozingterror11111"],
	group_weapon1: ["firestars"],
	group_weapon2: ["spikedhelmet11"],
	group_weapon3: ["bcape111"],
	group_weapon4: ["alloyquiver"],
	group_weapon5: ["bataxe"],

	group_rare1: ["handofmidas","hdagger","xboots","xgloves",],
	group_rare2: ["sparkstaff",],
	group_rare: ["xarmor111","t3bow","lmace"],
	group_vip: ["vattire","vstaff"],
	group_vip1: ["starkillers1111","vdagger","xhelmet"],
	group_vip2: ["supermittens",],
	group_vip3: ["harbringer","homecominghelm1","homecomingcoat1","homecomingcape1",],
	group_vip4: ["candleward1",],
	group_vip5: ["reunionbow","djinncrown"],
	group_vip6: ["paradequiver1",],
	group_vip7: ["covemantle",],
	group_Supervip: ["vhammer",],

	

};

const COMPOUND_RULES = [  
    { items: ["dexamulet","stramulet","intamulet","orbofstr","orbofdex"], rules: [{ levels: [0,], scroll: null, offering: null }, { levels: [1,2], scroll: "cscroll1", offering: null }, { levels: [3], scroll: "cscroll1", offering: "offeringp" },  ] },
    { items: ["vitearring","dexbelt","intearring"], rules: [{ levels: [0], scroll: null, offering: null }, { levels: [1], scroll: "cscroll1", offering: null }, ] },
    //{ items: ["dexring","intring","strring",], rules: [{ levels: [0], scroll: null, offering: null }, { levels: [1,2,3], scroll: "cscroll1", offering: null }, ] },
    { items: ["emberseal","glacierseal","venomband"], rules: [{ levels: [0,], scroll: null, offering: null }, { levels: [1], scroll: "cscroll1", offering: null },  ] },
    { items: ["cring","cearring"], rules: [{ levels: [0], scroll: "cscroll1", offering: null },  { levels: [1], scroll: "cscroll1", offering: null }, { levels: [2,3], scroll: "cscroll1", offering: "offeringp" },   ] },
    { items: ["wbookhs"], rules: [{ levels: [0], scroll: "cscroll1", offering: null }, { levels: [1], scroll: "cscroll1", offering: "offeringp" }, { levels: [2], scroll: "cscroll2", offering: "offering" },  ] },
    { items: ["dexearring","strbelt","intbelt","strearring"], rules: [{ levels: [0], scroll: null, offering: null }, { levels: [1,2], scroll: "cscroll1", offering: null }, { levels: [3], scroll: "cscroll1", offering: "offeringp" },  ] },
    { items: ["wbook0"], rules: [{ levels: [0, 1, 2, 3], scroll: "cscroll1", offering: null },  ] },
    { items: ["cloverstud","moonshardearring","windbelt"], rules: [{ levels: [0], scroll: null, offering: null }, { levels: [1], scroll: "cscroll1", offering: "offeringp" }, ] },
    { items: ["spookyamulet","ftrinket"], rules: [{ levels: [0, 1, 2,], scroll: "cscroll1", offering: null }, { levels: [3], scroll: "cscroll2", offering: "offeringp" },  ] },
    { items: ["mossheart"], rules: [{ levels: [0,], scroll: "cscroll1", offering: null }, { levels: [1,], scroll: "cscroll1", offering: "offeringp" },  ] },
    { items: ["keepsakependant","guestbook",], rules: [{ levels: [0,1], scroll: "cscroll1", offering: null },  ] },
    { items: ["jacko"], rules: [{ levels: [0,1], scroll: null, offering: null }, { levels: [2,3], scroll: "cscroll1", offering: null }, { levels: [4], scroll: "cscroll2", offering: "offeringp" },  ] },
    { items: ["lantern111"], rules: [{ levels: [0,], scroll: "cscroll2", offering: null }, { levels: [1,2], scroll: "cscroll2", offering: "offeringp" },  ] },
    { items: ["exoarm"], rules: [{ levels: [0,], scroll: "cscroll2", offering: "offeringp" }, { levels: [1,2], scroll: "cscroll2", offering: "offering" },   ] },


];


// Item thêm thủ công mua ponty
const PONTY_EXTRA_ITEMS = [
  "anniversarygift", "bataxe", "bcandle", "bfangamulet", "bwing","candy0", "candy1", "candycane", "carrot", "cdarktristone", "confetti","ashleaf","rattail","essenceoffrost",
  "crossbow", "cryptkey", "cshell", "dexbelt", "dexearring", "ectoplasm", "egg0","egg1", "egg2", "egg3", "egg4", "egg5", "egg6", "egg7", "egg8", "embercore",
  "essenceofether", "essenceofgreed", "fallen", "fireblade", "firecrackers", "fury", "gem0", "gslime", "harbringer", "ijx", "ink", "intbelt",
  "mistletoe", "ololipop", "ornament", "powerglove", "rabbitsfoot", "scythe","slice_blueberry", "slice_citrus", "slice_honey", "slice_nightberry", "slice_strawberry",
  "snakefang", "starkillers", "strbelt", "suckerpunch", "supermittens", "tshirt9", "vdagger", "vhammer", "vitearring", "voidthread","mbones",
  "weaponbox", "wbookhs", "x0", "x1", "x2", "x3", "x4", "x5", "x6", "x7", "x8","xarmor", "xgloves", "xhelmet","snakeoil","bandages","pstem","scroll4","canopener","scorpionseal"
];

// Giới hạn từng item mua của ponty
const itemLimits = {
    snowball: 1,
    smoke: 1,
};

const PONTY_EXCLUDE_ITEMS = [
    "wcap","wbreeches","wgloves","wshoes",

];

const metalsByGrade = {
    0: ["bronzeingot", "goldnugget"],
    1: ["goldingot"],
    2: ["platinumingot"]
};


// ============================================================
// NHẬN CODE MESSAGE
// ============================================================
let sharedDungeonInstance = null; // 🔑 Biến lưu mã instance hầm ngục nhận từ Leader qua CM


function on_cm(sender, data) {
    if (character.name !== MERCHANT) return;
    if (!data) return;

    const name = sender; // Chuẩn hóa name từ sender

    // =========================================================================
    // 1. XỬ LÝ DỮ LIỆU DẠNG CHUỖI (String - Forwarding & Dẫn quái ENT)
    // =========================================================================
    if (typeof data === "string") {
        
        // --- Logic Forwarding: Chuyển tiếp lệnh từ Haiz cho các thành viên trong party_list ---
        if (name === "haiz" ) {
            if (parent.party_list && parent.party_list.length > 0) {
                for (let member of parent.party_list) {
                    // Lọc bỏ Merchant, Haiz và Ynhi
                    if (member !== character.name && member !== "haiz" && member !== "Ynhi") {
                        send_cm(member, data);
                    }
                }
            }
        }

        // --- Logic dẫn quái ent về farm --- nên cho vào  HÀNG CHỜ QUEUE
      //  if ((name === "Ynhi" || name === "haiz") && data === "ent" && (character.map === "main" || !startLure)) {
      //      runLure();
     //   }

        return; 
    }

    // =========================================================================
    // 2. XỬ LÝ DỮ LIỆU DẠNG ĐỐI TƯỢNG (Kích hoạt chiến thuật / Instance Key)
    // =========================================================================
    if (typeof data === "object" && data !== null) {
        if (data.command) {
        game_log("Người gửi: " + sender + " | Lệnh: " + data.command);
        }

        // Bắt mã instance hầm ngục do Leader gửi tới
        if (data.type === "DungeonInstance" && name === LEADER) {
            sharedDungeonInstance = data.instance;
            game_log(`🔑 Nhận mã Instance hầm từ Leader: ${sharedDungeonInstance}`, "#00FF00");
        }


		
        // --- Logic hỗ trợ Xmage (Haiz gửi Object kèm mã character.in) ---
        if (name === "haiz" && data.command === "assist_xmage") {
            const targetPos = { map: "winterland", x: 1049, y: -2002 };
            const isGoingToCorrectPlace = typeof smart !== "undefined" && 
                                          smart && 
                                          smart.moving && 
                                          smart.map === targetPos.map && 
                                          smart.x === targetPos.x && 
                                          smart.y === targetPos.y;

            const dungeon_key = data.instance_key;

            if (dungeon_key && character.map !== "winter_instance" && (!isGoingToCorrectPlace || !smart.moving)) {
                game_log("Nhận mã hầm ngục từ Haiz: " + dungeon_key);
                
                // Di chuyển đến cửa hầm ngục
                smart_move(targetPos, () => {
                    if (distance(character, targetPos) < 50) {
                        game_log("Đang vào đúng hầm ngục của Haiz...");
                        enter("winter_instance", dungeon_key); 
                    } else {
                        game_log("Không đúng vị trí cửa hầm ngục!");
                    }
                });
            }

            return; // Kết thúc xử lý lệnh assist_xmage trực tiếp
        }
    }

    // =========================================================================
    // 3. XỬ LÝ ĐƯA VÀO HÀNG CHỜ QUEUE (Các dịch vụ Merchant thông thường)
    // =========================================================================
    if (!data?.command) return;
	
    if (character.esize < 4) {
    const blockedCommands = ["full", "hp", "mp"];
    // Xóa các lệnh full, hp, mp đang nằm trong hàng chờ queue1
    queue1 = queue1.filter(q => !blockedCommands.includes(q.command));
    
    // Nếu lệnh mới gửi tới nằm trong danh sách bị chặn thì bỏ qua
    if (blockedCommands.includes(data.command)) {
        return;
    }
    }

	if (server.status?.witchcipher?.phase === "brewing" && character.witchcipher?.mixes_left > 0 && character.esize > 0) return; // chặn lệnh khi đang brewing

    const config = SERVICES[data.command];

    if (!config) {
        console.log("[MuaBan] Unknown command:", data.command);
        return;
    }

    if (config.target === "player" && !data.name) {
        console.log("[MuaBan] Missing player name:", data.command);
        return;
    }

    const request = {
        id: Date.now() + "_" + Math.random().toString(36).slice(2),
        sender: sender,
        command: data.command,
        name: data.name,
        map: data.map,
        x: data.x,
        y: data.y,
        data: data,
        priority: config.priority,
        target: config.target,
        createdAt: Date.now()
    };

    if (queue1.length >= CONFIG.MAX_QUEUE) {
        console.log("[MuaBan] Queue full:", data.command, data.name);
        return;
    }

    if (is_duplicate_request(request)) {
        console.log("[MuaBan] DUPLICATE:", request.command, request.name);
        return;
    }

    queue1.push(request);
    sort_queue();

    console.log("[MuaBan] QUEUE:", request.command, request.name, "priority:", request.priority);

    process_queue();
}

// ============================================================
// SORT & PROCESS QUEUE
// ============================================================

function sort_queue() {
    queue1.sort((a, b) => {
        if (b.priority !== a.priority) return b.priority - a.priority;
        return a.createdAt - b.createdAt;
    });
}

function process_queue() {
    if (busy || queue1.length === 0) return;
  
  
    // 1. Khai báo biến cục bộ rõ ràng
    const currentService = queue1.shift();
    service = currentService; // Giữ lại nếu các hàm khác (như execute_service) vẫn dùng biến toàn cục 'service'
    busy = true;

    console.log("[MuaBan] START:", currentService.command, currentService.name, "priority:", currentService.priority);

    const config = SERVICES[currentService.command];

    clearTimeout(serviceTimer);
    serviceTimer = setTimeout(() => {
        // 2. Kiểm tra an toàn trước khi truy cập thuộc tính
        if (currentService) {
            console.log("[MuaBan] TIMEOUT:", currentService.command, currentService.name);
        } else {
            console.log("[MuaBan] TIMEOUT: Unknown service");
        }
        abort_service("Timeout executed");
    }, config?.timeout ?? CONFIG.DEFAULT_TIMEOUT);

    execute_service();
}

function execute_service() {
    if (!service) {
        finish_and_return();
        return;
    }

    const config = SERVICES[service.command];

    if (!config?.handler) {
        console.log("[MuaBan] Handler missing:", service.command);
        abort_service("Missing handler");
        return;
    }

    try {
        config.handler(service);
    } catch (e) {
        console.log("[MuaBan] ERROR:", service.command, e);
        abort_service("Exception in handler");
    }
}

// ============================================================
// NAVIGATION & TARGETING
// ============================================================

function get_service_destination(req) {
    const config = SERVICES[req.command];
    if (!config) return null;

    if (config.target === "player") {
        if (!req.map || req.x == null || req.y == null) return null;
        return { map: req.map, x: req.x, y: req.y };
    }

    const location = LOCATIONS[config.target];
    if (!location) return null;

    return { map: location.map, x: location.x, y: location.y };
}

function go_to_service(req, callback) {
	
    const destination = get_service_destination(req);

    if (!destination) {
        console.log("[MuaBan] Invalid destination:", req.command);
        abort_service("Invalid destination");
        return;
    }

    // 1. ƯU TIÊN LỆNH MỚI: Ngắt ngay di chuyển cũ (ví dụ đang di chuyển dở về HOME)
    if (smart.moving) {
        stop();
    }

    let completed = false;

    const moveTimeout = setTimeout(() => {
        if (!completed) {
            completed = true;
            console.log("[MuaBan] smart_move stuck -> Aborting");
            stop();
            abort_service("Smart move timeout");
        }
    }, CONFIG.DEFAULT_TIMEOUT - 2000);

    smart_move(destination, () => {
        if (completed || !service) return;

        completed = true;
        clearTimeout(moveTimeout);

        setTimeout(() => {
            if (!service) return;
            callback();
        }, CONFIG.ARRIVE_DELAY);
    });
}

function get_service_target() {
    if (!service?.name) return null;
    return get_player(service.name);
}

// ============================================================
// RETURN HOME & FINISH HANDLERS
// ============================================================

function return_home(on_complete) {
    const home = CONFIG.HOME_LOCATION;

    // 1. Nếu đã ở HOME -> Xử lý công việc tại HOME, không smartmove về nữa
    if (character.map === home.map && 
        Math.abs(character.x - home.x) < 15 && 
        Math.abs(character.y - home.y) < 15) 
	{
        sell_trash_items();
        if (on_complete) on_complete();
        return;
    }

    // 2. CHẶN: Nếu đã và đang trên đường di chuyển (smart.moving = true) thì không gọi lại
    if (smart.moving) {
        return;
    }

    console.log(`[MuaBan] Moving to HOME: ${home.map} (${home.x}, ${home.y})`);

    smart_move(home, () => {
        console.log("[MuaBan] Returned to HOME successfully.");
        
        sell_trash_items();
        ensure_potions_at_home("hpot1", 9900);
        ensure_potions_at_home("mpot1", 9900);
        open_stand();
		
        if (on_complete) on_complete();
    });
}

function finish_and_return() {
    clearTimeout(serviceTimer);
    serviceTimer = null;

    console.log("[MuaBan] Service finished, returning to HOME...");

    return_home(() => {
        console.log("[MuaBan] Reached HOME. Waiting 10s before releasing service...");

        setTimeout(() => {
            service = null;
            busy = false;

            console.log("[MuaBan] Service released after 10s.");
            process_queue();
        }, 10000);
    });
}

function abort_service(reason) {
    clearTimeout(serviceTimer);
    serviceTimer = null;

    console.log(`[MuaBan] Aborting service (${reason}). Returning to HOME...`);

    return_home(() => {
        console.log("[MuaBan] Reached HOME. Waiting 10s before releasing service...");

        setTimeout(() => {
            service = null;
            busy = false;

            console.log("[MuaBan] Service released after 10s.");
            process_queue();
        }, 10000);
    });
}

// ============================================================
// HANDLERS (SUPPLY)
// ============================================================

function service_full(req) {
    go_to_service(req, () => {
        const target = get_service_target();
        mluck_party();
        if (target && target.name == "Ynhi" )give_item(target.name, "cipherdraught", 9999);
        if (target && target.name == "haiz" )give_item(target.name, "cryptkey", 50);
        setTimeout(() => finish_and_return(), CONFIG.SERVICE_DELAY);
    });
}



// Handler xử lý cấp Máu (HP)
function service_hp(req) {
    // 1. Mua đủ HP Potions trước khi xuất phát (khi vẫn đang ở HOME)
    ensure_potions_at_home("hpot1", 8000);

    // 2. Chạy tới vị trí nhân vật yêu cầu
    go_to_service(req, () => {
        const target = get_service_target();
        if (target) {
            give_potion(target, "hpot1");
            mluck_party();
        }
        setTimeout(() => finish_and_return(), CONFIG.SERVICE_DELAY);
    });
}

// Handler xử lý cấp Mana (MP)
function service_mp(req) {
    // 1. Mua đủ MP Potions trước khi xuất phát (khi vẫn đang ở HOME)
    ensure_potions_at_home("mpot1", 8000);

    // 2. Chạy tới vị trí nhân vật yêu cầu
    go_to_service(req, () => {
        const target = get_service_target();
        if (target) {
            give_potion(target, "mpot1");
            mluck_party();
        }
        setTimeout(() => finish_and_return(), CONFIG.SERVICE_DELAY);
    });
}

// ============================================================
// STUB HANDLERS
// ============================================================

function service_buy(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }
function service_sell(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }
function service_retrieve(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }
function service_upgrade(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }
function service_compound(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }
function service_craft(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }
function service_gem(req) { go_to_service(req, () => setTimeout(finish_and_return, CONFIG.SERVICE_DELAY)); }


async function service_fishing(req) {
    const FISHING_POS = { map: "main", x: -1366, y: -14 };
    const MAX_FISHING_TIME = 5 * 60 * 1000; // Tối đa 5 phút (phòng hờ kẹt mạng)
    const startTime = Date.now();

    // Khai báo tên các trang bị chính
    const MAIN_WEAPON = "broom";
    const OFF_WEAPON = "wbookhs";
    const rodName = "rod";

    // 1. Kiểm tra nhanh cooldown skill trước khi di chuyển
    if (is_on_cooldown("fishing")) {
        console.log("[MuaBan] Skill fishing đang cooldown, bỏ qua dịch vụ.");
        finish_and_return();
        return;
    }

    // 2. Di chuyển tới vị trí câu cá
    req.map = FISHING_POS.map;
    req.x = FISHING_POS.x;
    req.y = FISHING_POS.y;

    go_to_service(req, async () => {
        try {

            // Dùng vòng lặp while tuần tự
            while (Date.now() - startTime < MAX_FISHING_TIME) {
                
                // --- KIỂM TRA VÀ ĐEO CẦN CÂU ---
                if (!character.slots.mainhand || character.slots.mainhand.name !== rodName) {
                    let rodSlot = locate_item(rodName);
                    
                    if (rodSlot === -1) {
                        console.log("[MuaBan] Không thấy cần câu trong túi, đang đi lấy từ ngân hàng...");
                        await retrieveFromBank("spidersilk", 1); 
                        rodSlot = locate_item(rodName); 
                    }

                    if (rodSlot !== -1) {
                        if (character.slots.offhand) await unequip("offhand");
                        await equip(rodSlot);
                        await sleep(500); // Đợi game đồng bộ trang bị
                    } else {
                        console.log("[MuaBan] Không tìm thấy cần câu cả trong túi lẫn ngân hàng!");
                        break; // Thoát vòng lặp để đi về
                    }
                }

                // --- TUNG CẦN CÂU ---
                if (!character.c?.fishing && !is_on_cooldown("fishing")) {
                    use_skill("fishing").catch(e => console.log("[MuaBan] Lỗi use_skill fishing:", e));
                }

                // --- KIỂM TRA NẾU ĐÃ CÂU XONG VÀ SKILL VÀO COOLDOWN THÌ THOÁT ---
                if (!character.c?.fishing && is_on_cooldown("fishing")) {
                    console.log("[MuaBan] Đã nhận được đồ và skill vào cooldown, tiến hành về thôi!");
                    break; // Thoát vòng lặp ngay lập tức để chuyển sang khối finally thu dọn
                }

                // Nghỉ 1 giây trước khi kiểm tra nhịp tiếp theo
                await sleep(1000);
            }

        } catch (err) {
            console.log("[MuaBan] Lỗi trong tiến trình câu cá:", err);
        } finally {
            // --- KẾT THÚC: TRẢ LẠI VŨ KHÍ BAN ĐẦU ---
            console.log("[MuaBan] Đang thu dọn trang bị...");
            await sleep(CONFIG.SERVICE_DELAY || 1000);
            
            try {
                if (!character.slots.mainhand || character.slots.mainhand.name !== MAIN_WEAPON) {
                    const mainSlot = locate_item(MAIN_WEAPON);
                    if (mainSlot !== -1) await equip(mainSlot);
                }

                if (!character.slots.offhand || character.slots.offhand.name !== OFF_WEAPON) {
                    const offSlot = locate_item(OFF_WEAPON);
                    if (offSlot !== -1) await equip(offSlot);
                }
            } catch (err) {
                console.log("[MuaBan] Lỗi khi trang bị lại vũ khí:", err);
            } finally {
                finish_and_return();
            }
        }
    });
}

// ============================================================
// ITEM FUNCTIONS
// ============================================================

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function mluck_party() {
    if (!character.party) return;

    for (const name in parent.party) {
        const target = get_player(name);

        // Bỏ qua nếu không có mặt, là Merchant, đã chết, hoặc ngoài tầm
        if (!target || target.ctype === "merchant" || target.rip || !is_in_range(target, "mluck")) continue;

        const mluck = target.s?.mluck;
        const needs = !mluck || 
                      (!mluck.strong && mluck.f !== character.name) || 
                      (mluck.f === character.name && mluck.ms < 2000000);

        if (needs && character.mp >= 10) {
            use_skill("mluck", target);
            console.log(`[MuaBan] 🍀 MLuck -> ${target.name}`);
            
            // Nghỉ 110ms (chờ CD 0.1s + bù ping) rồi buff tiếp người sau
            await sleep(110); 
        }
    }
}



function give_potion(target, potion) {
    // 1. Kiểm tra target có tồn tại và đứng gần không (get_player trả về null nếu quá xa)
    if (!target) {
        console.log("[MuaBan] Target not found or too far away.");
        return;
    }

    const targetName = target.id;
    let need = 8000; // Số lượng potion tối đa muốn chuyển
	if (potion == "hpot1")need = 3000;

    // 2. Duyệt qua túi đồ của Merchant để gửi item
    for (let i = 0; i < character.items.length && need > 0; i++) {
        const item = character.items[i];
        if (!item || item.name !== potion) continue;

        // Bỏ qua item bị khóa (locked / sealed)
        if (item.l || item.s) continue;

        const currentQty = item.q ?? 1;
        const amountToSend = Math.min(currentQty, need);

        // Gọi hàm send_item chuẩn API Adventure Land: send_item(target_name, slot_index, quantity)
        send_item(targetName, i, amountToSend);
        console.log(`[MuaBan] Sent ${amountToSend}x ${potion} to ${targetName}`);

        need -= amountToSend;
    }
}


// Hàm trợ giúp kiểm tra & mua Potion ngay tại HOME trước khi di chuyển
function ensure_potions_at_home(potion_name, amount_needed = 4000) {
    let merchant_has = 0;
    
    // Đếm Potion hiện có trong túi Merchant
    for (const item of character.items) {
        if (item && item.name === potion_name) {
            merchant_has += item.q ?? 1;
        }
    }

    // Nếu thiếu Potion, tiến hành mua ngay từ NPC (vì Merchant đang ở HOME)
    if (merchant_has < amount_needed) {
        let to_buy = amount_needed - merchant_has;
			buy(potion_name, to_buy);
            console.log(`[MuaBan] 🛒 Bought ${to_buy}x ${potion_name} at HOME`);
    }
}


function is_duplicate_request(req) {
    const config = SERVICES[req.command];
    if (!config) return false;

    if (config.target === "player") {
        if (service && service.command === req.command && service.name === req.name) return true;
        if (queue1.some(q => q.command === req.command && q.name === req.name)) return true;
        return false;
    }

    if (service && service.command === req.command) return true;
    if (queue1.some(q => q.command === req.command)) return true;

    return false;
}


function sell_trash_items() {
    const home = CONFIG.HOME_LOCATION;
    let soldCount = 0;
    for (let i = 0; i < character.items.length; i++) {
        const item = character.items[i];
        if (!item) continue;

        // Kiểm tra vật phẩm thuộc danh sách rác và không bị khóa (locked)
        if (TRASH_ITEMS.includes(item.name) && !item.l && !item.s && (item.level ?? 0) <= 0) {
            sell(i, item.q ?? 1);
            console.log(`[MuaBan] Sold trash item at HOME: ${item.name}`);
            soldCount++;
        }
    }
    if (soldCount > 0) {
        console.log(`[MuaBan] Cleaned up ${soldCount} trash items at HOME.`);
    }
}

function is_inventory_full(threshold = 0) {
    const freeSlots = character.items.filter(item => item === null).length;
    return freeSlots <= threshold;
}


function should_store_item(item, kept_counts = {}) {
    // 1. Nếu ô trống hoặc item không hợp lệ -> Không làm gì
    if (!item) return false;

    // 2. Không cất các item đang bị Khóa (Locked) hoặc Niêm phong (Sealed)
    if (item.l || item.s) return false;

    // 3. Giữ lại Potion (Máu / Mana) - Chỉ giữ tối đa 1 stack chính cho mỗi loại
    if (item.name === "hpot1" || item.name === "mpot1") {
        if (!kept_counts[item.name]) {
            kept_counts[item.name] = 1; // Đánh dấu đã giữ lại 1 stack trong túi
            return false; // Giữ lại stack này
        }
        // Nếu đã có 1 stack Potion trong túi rồi thì stack dư thừa sẽ cho cất vào Bank
        return true; 
    }

    if (IMPORTANT_ITEMS.includes(item.name)) {
        return false; // Giữ lại trong túi
    }

    // 5. TRASH_ITEMS -> Không cất vào Bank
    if (TRASH_ITEMS.includes(item.name)) {
        const itemLevel = item.level || 0;
        if (itemLevel > 0) {
            return true; // Level từ 1 trở lên -> Cất vào Bank
        }
        return false; // Level 0 -> Giữ lại túi
    }

    // 6. Không cất nguyên liệu sự kiện khi đang diễn ra
    if (server.status?.witchcipher?.live && NAMESnobank.includes(item.name)) return false;
	
	
    return true;
}


// ============================================================
// MuaBan IDLE UPGRADE INTEGRATION
// ============================================================

async function looplinhtinh() {
    try {
        // Viết logic hoặc gọi các hàm skill vào đây
        // 1. Quản lý trạng thái nhân vật
        if (character.stand && (character.moving || smart.moving)) {
            close_stand();
        }
        if (character.mp > 2500 && !character.s.mcourage && (character.moving || smart.moving)) {
        use_skill("mcourage");
        }

		
    } catch (e) {}

    // Nghỉ 300ms nếu không làm gì
    setTimeout(looplinhtinh, 300);
}

looplinhtinh();


function find_item(filter) {
	for (let i = 0; i < character.items.length; i++) {
		if (filter(character.items[i])) return [i, character.items[i]];
	}
	return null;
}


let upgradeTimer = null;

function start_upgrade_loop() {
    stop_upgrade_loop(); // Đảm bảo dọn dẹp vòng lặp cũ trước khi tạo mới
    
    upgradeTimer = setInterval(() => {
        // 2. Các điều kiện chặn (Guard clauses) - Ngừng thực thi lệnh bên dưới nếu thỏa mãn
        if (character.map === "bank") return;
        // if (character.esize < 1) return;
        if (character.gold < 4500000) return; // Chọn 1 mốc vàng chuẩn nhất để sử dụng

        // 3. Thực thi hành động
        compound_itemsVIP();
        upgradeVIP_Idle();
    }, 1700);
}

function stop_upgrade_loop() {
    if (upgradeTimer) {
        clearInterval(upgradeTimer);
        upgradeTimer = null;
    }
}

// Bắt đầu chạy vòng lặp
start_upgrade_loop();



// Khởi chạy kiểm tra vị trí/bắt đầu loop khi vừa load script
if (!busy && queue1.length === 0) {
    return_home();
}



setInterval(function() {
	
    if (character.name === LEADER) return;

    if (!character.party) {
        send_party_request(LEADER);
    } else if (character.party !== LEADER) {
        leave_party();
    }
}, 2000); // 2000ms = 2 giây chạy 1 lần



setInterval(function() {
    use_hp_or_mp1()
}, 200); 





setInterval(() => character.rip && respawn(), 50000);


function use_hp_or_mp1() {
	if (safeties && mssince(last_potion) < min(200, character.ping * 3)) return resolving_promise({ reason: "safeties", success: false, used: false });
	if (is_on_cooldown("use_hp")) return resolving_promise({ success: false, reason: "cooldown" });
	if (character.c?.fishing && character.mp > 200) return;
	var skill = null;
	if (character.mp / character.max_mp < 0.2) skill = "use_mp";
	else if (character.hp / character.max_hp < 0.6) skill = "use_hp";
	else if (character.mp / character.max_mp < 0.9) skill = "use_mp";
	if (!skill) return resolving_promise({ reason: "full", success: false, used: false });
	last_potion = new Date();
	return use_skill(skill);
}





// ============================================================
// HÀM HỖ TRỢ ĐẾM Ô TRỐNG
// ============================================================

function get_free_inventory_slots() {
    return character.items.filter(slot => slot === null).length;
}

// ============================================================
// QUY TRÌNH CHÍNH (FULL AUTO STORAGE & UPGRADE/COMPOUND RETRIEVE)
// ============================================================
async function service_storage(req) {
    go_to_service(req, async () => {
        const BANK_MAPS = ["bank", "bank_b", "bank_u"];

        // --- Helper xác định tầng dựa vào tên Pack ---
        const packFloor = (pack) => {
            const n = +pack.replace("items", "");
            return n <= 7 ? "bank" : n <= 23 ? "bank_b" : "bank_u";
        };

        // --- Helper di chuyển tầng an toàn ---
        const goBankFloor = async (to) => {
            if (!to || character.map === to) return;
            console.log(`[MuaBan] [TRAVEL] Chuyển tầng kho: ${character.map} -> ${to}`);
            try {
                await smart_move(to);
            } catch (err) {
                console.log(`[MuaBan] Lỗi di chuyển sang tầng ${to}:`, err);
            }
        };

// --- Helper tìm Pack kho thông minh (ĐÃ VÁ LỖI ƯU TIÊN STACK TRƯỚC) ---
const findBankPack = (item) => {
    const itemInfo = parent.G.items[item.name];
    const maxStack = itemInfo?.s; 
    const itemQty = item.q || 1;  

    console.log(`\n[FindPack] ----------------------------------------`);
    console.log(`[FindPack] Đang xử lý item: "${item.name}" (SL: ${itemQty}, MaxStack: ${maxStack || "Không stack"})`);

    // ==========================================
    // ƯU TIÊN 1: QUÉT TÌM CHỖ GỘP STACK TRƯỚC
    // ==========================================
    if (maxStack) {
        for (const pack in character.bank) {
            if (!pack.startsWith("items")) continue;
            const packItems = character.bank[pack];
            if (!Array.isArray(packItems)) continue;

            for (let i = 0; i < packItems.length; i++) {
                const bItem = packItems[i];
                if (bItem && bItem.name === item.name) {
                    const currentQty = bItem.q || 1;
                    if (currentQty + itemQty <= maxStack) {
                        console.log(`[FindPack]   -> [GỘP ĐƯỢC] Tìm thấy ${item.name} tại ${pack}[${i}] (Có: ${currentQty} + Cất: ${itemQty} <= Max: ${maxStack})`);
                        console.log(`[FindPack] ✅ QUYẾT ĐỊNH CHỌN: ${pack} (Lý do: Gộp được stack)`);
                        return pack; // Tìm thấy chỗ gộp là CHỐT luôn!
                    }
                }
            }
        }
    }

    // ==========================================
    // ƯU TIÊN 2: KHÔNG GỘP ĐƯỢC THÌ TÌM Ô TRỐNG
    // ==========================================
    for (const pack in character.bank) {
        if (!pack.startsWith("items")) continue;
        const packItems = character.bank[pack];
        if (!Array.isArray(packItems)) continue;

        const hasEmptySlot = packItems.some(bItem => !bItem);
        if (hasEmptySlot) {
            console.log(`[FindPack] ✅ QUYẾT ĐỊNH CHỌN: ${pack} (Lý do: Không có chỗ gộp, ném vào ô trống dự phòng)`);
            return pack; // Chốt túi có ô trống đầu tiên tìm thấy
        }
    }

    console.log(`[FindPack] ❌ TOÀN BỘ KHO ĐÃ ĐẦY HOÀN TOÀN!`);
    return null; 
};

        // Kiểm tra xem bot có đang ở khu vực Bank không
        if (!BANK_MAPS.includes(character.map)) {
            console.log("[MuaBan] Chưa ở trong khu vực Bank, đang di chuyển vào...");
            await goBankFloor("bank");
        }

        console.log("==================================================");
        console.log("[MuaBan] BẮT ĐẦU BƯỚC 1: CẤT ĐỒ KHÔNG CẦN THIẾT VÀO KHO (3 TẦNG)");
        console.log("==================================================");

        const kept_counts = {};
        for (let i = 0; i < character.items.length; i++) {
            const item = character.items[i];
            if (!item) continue;

            if (should_store_item(item, kept_counts)) {
                // 1. Chỉ tìm tên Pack kho tối ưu
                const targetPack = findBankPack(item);

                if (!targetPack) {
                    console.log("[MuaBan] ⚠️ TOÀN BỘ BANK (CẢ 3 TẦNG) ĐÃ ĐẦY HOÀN TOÀN!");
                    break; // Dừng cất đồ vì không còn chỗ trống ở bất kỳ tầng nào
                }

                const targetFloor = packFloor(targetPack);

                try {
                    // 2. Di chuyển sang tầng chứa pack đó trước khi cất
                    await goBankFloor(targetFloor);

                    // 3. Gọi bank_store với pack_num = -1 để server tự gom stack / chọn slot trống trong pack
                    await bank_store(i, targetPack, -1);
                    console.log(`[MuaBan] Đã cất ${item.name} từ túi ô ${i} vào ${targetPack} (${targetFloor})`);

                    await new Promise(resolve => setTimeout(resolve, 250));
                } catch (err) {
                    console.log(`[MuaBan] Lỗi cất item ô ${i} vào ${targetPack}:`, err);
                }
            }
        }

        // Tự gửi Vàng thừa nếu có quá 10b
        if (character.gold > 10000000000) {
            try { 
                await goBankFloor("bank"); // Gửi tiền ở tầng chính
                await bank_deposit(character.gold - 10000000000); 
            } catch (e) {}
        }

        console.log("==================================================");
        console.log("[MuaBan] BẮT ĐẦU BƯỚC 2: CHECK VÀ RÚT ĐỒ NÂNG CẤP / GHÉP");
        console.log("==================================================");

        await process_upgrade_and_compound_retrieval();

        console.log("[MuaBan] Hoàn thành quy trình kho! Chuẩn bị về HOME.");
        setTimeout(() => finish_and_return(), CONFIG.SERVICE_DELAY);
    });
}

// Gán cleanup dùng chung logic với storage
function service_cleanup(req) {
    service_storage(req);
}






async function process_upgrade_and_compound_retrieval() {
    // --- 0. HELPER XÁC ĐỊNH TẦNG & DI CHUYỂN ---
    const packFloor = (pack) => {
        const n = +pack.replace("items", "");
        return n <= 7 ? "bank" : n <= 23 ? "bank_b" : "bank_u";
    };

    const go = async (to) => {
        if (!to || character.map === to) return;
        console.log(`[MuaBan] [TRAVEL] Di chuyển tầng: ${character.map} -> ${to}`);
        try {
            await smart_move(to);
        } catch (err) {
            console.log(`[MuaBan] Lỗi di chuyển sang ${to}:`, err);
        }
    };

    const getFreeSlots = () => character.esize ?? character.items.filter(i => !i).length;

    // ----------------------------------------------------
    // 1. Quét toàn bộ đồ hiện có trong Bank
    // ----------------------------------------------------
    const bank_items_map = {};

    for (const pack in character.bank) {
        if (!pack.startsWith("items")) continue;
        const pack_items = character.bank[pack];
        if (!Array.isArray(pack_items)) continue;

        for (let slot = 0; slot < pack_items.length; slot++) {
            const item = pack_items[slot];
            if (!item) continue;

            const level = item.level ?? 0;
            const key = `${item.name}_${level}`;
            if (!bank_items_map[key]) bank_items_map[key] = [];
            bank_items_map[key].push({ pack, slot, item });
        }
    }

    // DANH SÁCH CÁC BỘ HÀNH ĐỘNG (ACTION SETS)
    const action_sets = [];
    const reservedUniqueSlots = new Set();

    // ----------------------------------------------------
    // A. Check Upgrade Whitelist (Gom chung các món cùng TÊN và CÓ LEVEL HỢP LỆ, >= 2 món)
    // ----------------------------------------------------
    const MAX_UPGRADE_BATCH = 6; // Gom tối đa 6 món 1 lần rút để không đầy túi

    for (const groupName in upgradeWhitelistVIPP) {
        const itemsInGroup = upgradeWhitelistVIPP[groupName] || [];
        const groupRules = upgradeGroups[groupName] || [];
        const validLevels = groupRules.flatMap(rule => rule.levels);

        // Duyệt qua từng tên item trong nhóm
        for (const itemName of itemsInGroup) {
            const availableForUpgrade = [];

            // Tìm trong kho TẤT CẢ các item có TÊN này và LEVEL nằm trong khung cho phép
            for (const level of validLevels) {
                const key = `${itemName}_${level}`;
                if (bank_items_map[key]) {
                    // Lọc ra các item chưa bị "đặt gạch" (reserved)
                    const itemsAtThisLevel = bank_items_map[key].filter(e => !reservedUniqueSlots.has(`${e.pack}:${e.slot}`));
                    availableForUpgrade.push(...itemsAtThisLevel);
                }
            }

            // Nếu tổng số lượng (bất kể level nào miễn là hợp lệ) >= 2 món thì bắt đầu chia bộ
            if (availableForUpgrade.length >= 2) {
                for (let i = 0; i < availableForUpgrade.length; i += MAX_UPGRADE_BATCH) {
                    const chunk = availableForUpgrade.slice(i, i + MAX_UPGRADE_BATCH);

                    // Chỉ lấy các nhóm có ít nhất 2 món (lẻ 1 món ở cuối thì bỏ qua, để lại Bank)
                    if (chunk.length >= 2) {
                        chunk.forEach(item => {
                            reservedUniqueSlots.add(`${item.pack}:${item.slot}`);
                        });

                        action_sets.push({
                            type: "Upgrade",
                            name: `${itemName} (Mix Levels, ${chunk.length} món)`,
                            items: chunk
                        });
                    }
                }
            }
        }
    }

    // ----------------------------------------------------
    // B. Check Compound Rules (Tạo các Bộ Compound 3 món)
    // ----------------------------------------------------
    for (const compound_entry of COMPOUND_RULES) {
        for (const itemName of compound_entry.items) {
            for (const rule of compound_entry.rules) {
                for (const validLevel of rule.levels) {
                    const key = `${itemName}_${validLevel}`;
                    const available = (bank_items_map[key] || []).filter(e => !reservedUniqueSlots.has(`${e.pack}:${e.slot}`));

                    if (available.length >= 3) {
                        const setsCount = Math.floor(available.length / 3);
                        for (let i = 0; i < setsCount; i++) {
                            const item1 = available[i * 3];
                            const item2 = available[i * 3 + 1];
                            const item3 = available[i * 3 + 2];
                            reservedUniqueSlots.add(`${item1.pack}:${item1.slot}`);
                            reservedUniqueSlots.add(`${item2.pack}:${item2.slot}`);
                            reservedUniqueSlots.add(`${item3.pack}:${item3.slot}`);

                            action_sets.push({
                                type: "Compound",
                                name: `${itemName} +${validLevel}`,
                                items: [item1, item2, item3]
                            });
                        }
                    }
                }
            }
        }
    }

    // ----------------------------------------------------
    // C. Check Crafting List (LẶP ĐẾN KHỦNG DÙNG HẾT NGUYÊN LIỆU)
    // ----------------------------------------------------
    // 1. Pool ảo nguyên liệu BANK
    const virtualStackPool = {};
    for (const key in bank_items_map) {
        const [name] = key.split("_");
        const itemGData = parent.G.items[name];
        if (itemGData && !itemGData.upgrade && !itemGData.compound) {
            if (!virtualStackPool[name]) virtualStackPool[name] = [];
            bank_items_map[key].forEach(entry => {
                virtualStackPool[name].push({
                    pack: entry.pack,
                    slot: entry.slot,
                    qRemaining: entry.item.q || 1,
                    entry: entry
                });
            });
        }
    }

    // 2. Pool ảo nguyên liệu TRONG TÚI (Để trừ dần khi craft lặp lại)
    const virtualBagPool = {};
    const usedBagSlots = new Set();
    character.items.forEach((item, slot) => {
        if (!item) return;
        const itemGData = parent.G.items[item.name];
        if (itemGData && !itemGData.upgrade && !itemGData.compound) {
            virtualBagPool[item.name] = (virtualBagPool[item.name] || 0) + (item.q || 1);
        }
    });

    const craftList112 = craftList;

    for (const craftName of craftList112) {
        const craftDef = parent.G.craft[craftName];
        if (!craftDef) continue;

        // Vòng lặp liên tục cho cùng 1 công thức
        while (true) {
            let totalCost = craftDef.cost || 0;
            let canCraft = true;
            const bankItemsForThisRecipe = [];
            const poolUpdates = []; 
            const reservedUniqueForThisCraft = [];
            const bagDeductions = [];

            for (const itemDef of craftDef.items) {
                const quantity = itemDef[0];
                const itemName = itemDef[1];
                const reqLevel = itemDef[2] || 0;

                const itemGData = parent.G.items[itemName];
                const isEquipment = itemGData && (itemGData.upgrade || itemGData.compound);

                // Kiểm tra số lượng còn khả dụng trong TÚI ĐỒ (ảo)
                let availableInBag = 0;
                if (isEquipment) {
                    character.items.forEach((i, idx) => {
                        if (i && i.name === itemName && (i.level || 0) === reqLevel && !usedBagSlots.has(idx)) {
                            availableInBag += 1;
                        }
                    });
                } else {
                    availableInBag = virtualBagPool[itemName] || 0;
                }

                let takenFromBag = Math.min(availableInBag, quantity);
                let neededFromBank = quantity - takenFromBag;

                let inBankCount = 0;
                const tempBankSlots = [];
                const isBlacklisted = typeof blackListCraftFromBank !== "undefined" && blackListCraftFromBank.includes(itemName);

                if (neededFromBank > 0 && !isBlacklisted) {
                    if (isEquipment) {
                        const key = `${itemName}_${reqLevel}`;
                        const bankAvailable = bank_items_map[key] || [];
                        for (const bankEntry of bankAvailable) {
                            const slotKey = `${bankEntry.pack}:${bankEntry.slot}`;
                            if (reservedUniqueSlots.has(slotKey) || reservedUniqueForThisCraft.includes(slotKey)) continue;

                            inBankCount += 1;
                            tempBankSlots.push(bankEntry);
                            reservedUniqueForThisCraft.push(slotKey);
                            if (inBankCount >= neededFromBank) break;
                        }
                    } else {
                        const pool = virtualStackPool[itemName] || [];
                        for (const stock of pool) {
                            if (neededFromBank <= 0) break;

                            const pendingDeduction = poolUpdates
                                .filter(u => u.stock === stock)
                                .reduce((sum, u) => sum + u.deduct, 0);
                            const currentAvailableQ = stock.qRemaining - pendingDeduction;

                            if (currentAvailableQ <= 0) continue;

                            const takeQ = Math.min(currentAvailableQ, neededFromBank);
                            poolUpdates.push({ stock, deduct: takeQ });
                            neededFromBank -= takeQ;
                            inBankCount += takeQ;

                            if (!tempBankSlots.some(b => b.pack === stock.entry.pack && b.slot === stock.entry.slot)) {
                                tempBankSlots.push(stock.entry);
                            }
                        }
                    }
                }

                if (takenFromBag + inBankCount < quantity) {
                    const stillNeeded = quantity - (takenFromBag + inBankCount);
                    if (reqLevel === 0 && parent.G.npcs.basics?.items?.includes(itemName)) {
                        totalCost += (itemGData.g * stillNeeded);
                    } else {
                        canCraft = false;
                        break;
                    }
                }

                bagDeductions.push({ itemName, isEquipment, count: takenFromBag, reqLevel });
                bankItemsForThisRecipe.push(...tempBankSlots);
            }

            // ĐỦ ĐIỀU KIỆN CRAFT & CÓ NGHĨA VỤ RÚT TỪ BANK -> TẠO BỘ
            if (canCraft && character.gold >= totalCost && bankItemsForThisRecipe.length > 0) {
                // Trừ kho ảo TÚI ĐỒ
                bagDeductions.forEach(d => {
                    if (d.isEquipment) {
                        let countLeft = d.count;
                        character.items.forEach((i, idx) => {
                            if (countLeft > 0 && i && i.name === d.itemName && (i.level || 0) === d.reqLevel && !usedBagSlots.has(idx)) {
                                usedBagSlots.add(idx);
                                countLeft--;
                            }
                        });
                    } else {
                        virtualBagPool[d.itemName] -= d.count;
                    }
                });

                // Trừ kho ảo BANK
                poolUpdates.forEach(u => u.stock.qRemaining -= u.deduct);
                reservedUniqueForThisCraft.forEach(s => reservedUniqueSlots.add(s));

                action_sets.push({
                    type: "Crafting",
                    name: craftName,
                    items: bankItemsForThisRecipe
                });
            } else {
                // Không đủ tài nguyên để craft thêm lần nữa (hoặc không cần rút gì từ bank) -> Dừng công thức này
                break;
            }
        }
    }

    // ----------------------------------------------------
    // D. RÚT ĐỒ THEO BỘ (KIỂM TRA DỰ PHÒNG SỨC CHỨA)
    // ----------------------------------------------------
    if (!action_sets.length) {
        console.log("[MuaBan] Không có bộ đồ nào đủ điều kiện để rút.");
        return;
    }

    console.log(`[MuaBan] Phát hiện ${action_sets.length} bộ hành động cần rút.`);

    for (const set of action_sets) {
        const uniqueItemsInSet = set.items.filter((item, index, self) =>
            index === self.findIndex((t) => t.pack === item.pack && t.slot === item.slot)
        );

        const freeSlots = getFreeSlots();
        const neededSlots = uniqueItemsInSet.length;

        if (freeSlots - neededSlots < 4) {
            console.log(`[MuaBan] ⚠️ Bỏ qua bộ [${set.type}: ${set.name}]! Cần ${neededSlots} ô nhưng túi chỉ còn ${freeSlots} ô trống (cần giữ 4 ô dự phòng).`);
            continue; 
        }

        console.log(`[MuaBan] 📦 Bắt đầu rút TRỌN BỘ [${set.type}: ${set.name}] (${neededSlots} ô)...`);

        const setByFloor = {};
        for (const target of uniqueItemsInSet) {
            const floor = packFloor(target.pack);
            if (!setByFloor[floor]) setByFloor[floor] = [];
            setByFloor[floor].push(target);
        }

        for (const floor in setByFloor) {
            await go(floor);

            for (const target of setByFloor[floor]) {
                try {
                    await bank_retrieve(target.pack, target.slot);
                    console.log(`[MuaBan]  └─ Đã rút: ${target.item.name} (+${target.item.level ?? 0}) từ ${target.pack}[${target.slot}]`);
                    await new Promise(resolve => setTimeout(resolve, 250));
                } catch (err) {
                    console.log(`[MuaBan] Lỗi khi rút ${target.item.name}:`, err);
                }
            }
        }
    }

    console.log("[MuaBan] Hoàn thành rút đồ theo bộ!");
}











// Flag tránh chạy chồng chéo lệnh craft
let isCraftingBusy = false;

// 2. Chạy hàm kiểm tra chế đồ định kỳ (mỗi 2 giây check 1 lần)
setInterval(async () => {
    if (isCraftingBusy || character.rip || character.esize < 6 ) return;

    isCraftingBusy = true;
    try {
        await tryCraftOptimized();
    } catch (e) {
        console.log("[Craft Loop Error]", e);
    } finally {
        isCraftingBusy = false;
    }
}, 1000);

async function tryCraftOptimized() {
    for (const craftName of craftList) {
        const craftDef = parent.G.craft[craftName];
        if (!craftDef) continue;

        let totalCost = craftDef.cost || 0;
        const missingItems = [];

        // Duyệt từng nguyên liệu theo đúng cấu trúc JSON của game
        for (const itemDef of craftDef.items) {
            const quantity = itemDef[0];
            const itemName = itemDef[1];
            const reqLevel = itemDef[2] || 0; // Lấy level yêu cầu (nếu có)

            const itemGData = parent.G.items[itemName];
            const isEquipment = itemGData.upgrade || itemGData.compound;

            // Tìm nguyên liệu trong Túi đồ thỏa mãn đúng Tên và Level
            const invIndex = character.items.findIndex(i => {
                if (!i || i.name !== itemName) return false;
                if (isEquipment) {
                    return (i.level || 0) === reqLevel; // Bắt buộc đúng level yêu cầu
                }
                return i.q ? i.q >= quantity : true;
            });

            if (invIndex === -1) {
                // Nếu thiếu và công thức yêu cầu Level 0 + NPC Basics có bán -> Cho phép mua
                if (reqLevel === 0 && parent.G.npcs.basics?.items?.includes(itemName)) {
                    totalCost += (itemGData.g * quantity);
                    missingItems.push({ name: itemName, q: quantity });
                } else {
                    // Thiếu đồ có Level (ví dụ hpbelt +2) hoặc đồ hiếm -> Bỏ qua món này
                    missingItems.push({ name: itemName, unbuyable: true });
                    break;
                }
            }
        }

        // Không đủ vàng hoặc thiếu đồ không mua được -> Bỏ qua món craft này
        if (character.gold < totalCost || missingItems.some(i => i.unbuyable)) {
            continue;
        }

        // Mua nguyên liệu thiếu từ xa (chỉ áp dụng cho nguyên liệu Level 0)
        if (missingItems.length > 0) {
            for (const item of missingItems) {
                console.log(`[Crafting] Mua từ xa: ${item.q}x ${item.name}`);
                await buy(item.name, item.q);
            }
            return; // Chờ tick sau túi đồ cập nhật rồi mới gọi auto_craft
        }

        // Đã đủ nguyên liệu (chuẩn Level) trong túi -> Gọi hàm auto_craft!
        try {
            console.log(`[Crafting] Bắt đầu chế: ${craftName}`);
            await auto_craft(craftName);
            console.log(`[Crafting] SUCCESS: ${craftName}`);
            break;
        } catch (err) {
            console.log(`[Crafting FAIL] ${craftName}:`, err?.reason || err);
        }
    }
}

function compound_itemsVIP() {
	// Kiểm tra nếu Merchant đang bận làm service khác hoặc hàng chờ không trống
	// if (busy || queue1.length > 0) return false;

	// Không nâng cấp nếu character đang trong thời gian chờ compound của game
	if (character.q?.compound) {
		console.log("[MuaBan IDLE] ⏳ Đang cooldown compound");
		return false;
	}

	let bestCandidate = null;

	// Quét tìm bộ 3 item có cấp thấp nhất hợp lệ
	for (let i = 0; i < character.items.length; i++) {
		let item = character.items[i];
		if (!item) continue;

		// Bỏ qua item bị khóa hoặc item đặc biệt
		if (item.p1111 || item.l || item.s) continue;

		// Tìm nhóm rule
		let group = COMPOUND_RULES.find(
			g => g.items.includes(item.name)
		);

		if (!group) continue;

		let rule = group.rules.find(
			r => r.levels.includes(item.level)
		);

		if (!rule) continue;

		// Tìm đủ 3 slot trùng tên + level
		let matchingSlots = [];

		for (let j = 0; j < character.items.length; j++) {
			let it = character.items[j];

			if (
				it &&
				it.name === item.name &&
				it.level === item.level &&
				!it.p1111 &&
				!it.l &&
				!it.s
			) {
				matchingSlots.push(j);
			}
		}

		if (matchingSlots.length >= 3) {

			console.log(
				`[MuaBan IDLE] 🔎 Compound candidate:` +
				` ${item.name}+${item.level}` +
				` | slots=${matchingSlots.join(",")}` +
				` | count=${matchingSlots.length}`
			);

			if (
				!bestCandidate ||
				item.level < bestCandidate.level
			) {
				bestCandidate = {
					name: item.name,
					level: item.level,
					slots: matchingSlots.slice(0, 3),
					rule: rule
				};
			}
		}
	}

	if (!bestCandidate) return false;

	let {
		name,
		level,
		slots,
		rule
	} = bestCandidate;

	console.log(
		`[MuaBan IDLE] 🎯 Compound target:` +
		` ${name}+${level}` +
		` | slots=${slots.join(",")}` +
		` | scrollRule=${rule.scroll ?? "default"}` +
		` | offeringRule=${rule.offering ?? "none"}`
	);

	// Xác định tên Scroll
	let scrollName = rule.scroll || "cscroll0";

	let scroll_info = find_item(
		i => i && i.name === scrollName
	);

	let scrollSlot = scroll_info
		? scroll_info[0]
		: -1;

	console.log(
		`[MuaBan IDLE] 📦 Compound material:` +
		` scroll=${scrollName}` +
		` slot=${scrollSlot}`
	);

	if (scrollSlot === -1) {

		console.log(
			`[MuaBan IDLE] 🛒 Thiếu ${scrollName} -> BUY`
		);

		if (parent.buy) {
			parent.buy(scrollName);
		} else {
			console.log(
				"[MuaBan IDLE] ❌ parent.buy không tồn tại"
			);
		}

		return true;
	}

	// Kiểm tra Offering
	let offeringSlot = -1;

	if (rule.offering) {

		let offering_info = find_item(
			i => i && i.name === rule.offering
		);

		offeringSlot = offering_info
			? offering_info[0]
			: -1;

		console.log(
			`[MuaBan IDLE] 📦 Offering:` +
			` ${rule.offering}` +
			` slot=${offeringSlot}`
		);

		// Thiếu offering bắt buộc -> Bỏ qua ghép
		if (offeringSlot === -1) {

			console.log(
				`[MuaBan IDLE] ❌ Thiếu offering ${rule.offering} -> bỏ qua compound`
			);

			return true;
		}
	}

	// Buff Mass Production
       applyMerchantBuff();

    lastActivityTime = Date.now();
	
	// Thực hiện ghép packet
	if (parent.socket) {

		console.log(
			`[MuaBan IDLE] 🚀 SEND compound:` +
			` items=[${slots.join(",")}]` +
			` scroll=${scrollSlot}` +
			` offering=${offeringSlot > -1 ? offeringSlot : null}` +
			` clevel=${level}`
		);

		parent.socket.emit("compound", {
			items: slots,
			scroll_num: scrollSlot,
			offering_num:
				offeringSlot > -1
					? offeringSlot
					: null,
			clevel: level
		});

		let logMessage =
			`💎 Compound ${name}+${level}` +
			` using ${scrollName}` +
			`${rule.offering ? " + " + rule.offering : ""}`;

		if (typeof game_log === "function")
			game_log(logMessage);
		else
			console.log(logMessage);

	} else {

		console.log(
			"[MuaBan IDLE] ❌ parent.socket không tồn tại"
		);
	}

	return true;
}

// 🛑 Bỏ qua các item có thuộc tính đặc biệt (p hoặc nằm trong mảng ps)
let specialProps = ["superfast", "lucky"];

function upgradeVIP_Idle() {
	// Kiểm tra nếu Merchant đang bận làm service khác hoặc hàng chờ không trống
	// if (busy || queue1.length > 0) return;

	// Không nâng cấp nếu character đang trong thời gian chờ upgrade của game
	if (character.q?.upgrade) {
		console.log("[MuaBan IDLE] ⏳ Đang cooldown upgrade");
		return;
	}

	// Đếm số lượng từng loại item trong túi
	let itemCounts = {};

	for (let i = 0; i < character.items.length; i++) {
		let c = character.items[i];
		if (!c) continue;

		itemCounts[c.name] = (itemCounts[c.name] || 0) + 1;
	}

	let candidates = [];

	for (let i = 0; i < character.items.length; i++) {
		let c = character.items[i];
		if (!c) continue;

		// Chỉ upgrade nếu trong túi có ít nhất 2 món cùng tên
		if ((itemCounts[c.name] || 0) < 2) continue;
		
		// Bỏ qua item bị khóa
		if (c.l || c.s || c.u) continue;
		
		// Kiểm tra nếu thuộc tính 'p' nằm trong danh sách đặc biệt
		if (c.p && specialProps.includes(c.p)) continue;
		
		// Hoặc kiểm tra nếu mảng 'ps' chứa bất kỳ thuộc tính đặc biệt nào
		if (Array.isArray(c.ps) && c.ps.some(prop => specialProps.includes(prop))) continue;

		// Tìm nhóm phù hợp trong Whitelist
		let group = Object.keys(upgradeWhitelistVIPP).find(groupName =>
			upgradeWhitelistVIPP[groupName].includes(c.name)
		);

		if (!group) continue;

		let rules = upgradeGroups[group];
		if (!rules) continue;

		let rule = rules.find(r => r.levels.includes(c.level ?? 0));
		if (!rule) continue;

		candidates.push({
			slot: i,
			item: c,
			group,
			rule
		});
	}

	if (candidates.length === 0) return;

	console.log(
		`[MuaBan IDLE] 🔎 Tìm thấy ${candidates.length} item upgrade:`,
		candidates.map(c =>
			`${c.item.name}+${c.item.level ?? 0}[slot ${c.slot}]`
		).join(", ")
	);

	// Chọn item có level thấp nhất để ưu tiên nâng
	let target = candidates.reduce(
		(a, b) =>
			((a.item.level ?? 0) < (b.item.level ?? 0) ? a : b)
	);

	let rule = target.rule;

	let scrollname =
		["scroll0", "scroll1", "scroll2"][rule.scroll];

	let offeringname =
		["No_use", "offeringp", "offering"][rule.offering];

	console.log(
		`[MuaBan IDLE] 🎯 Target: ${target.item.name}+${target.item.level ?? 0}` +
		` | slot=${target.slot}` +
		` | scroll=${scrollname}` +
		` | offering=${rule.offering > 0 ? offeringname : "none"}`
	);

	let scroll_info = find_item(
		i => i && i.name === scrollname
	);

	let scroll_slot = scroll_info ? scroll_info[0] : -1;

	let offering_info = find_item(
		i => i && i.name === offeringname
	);

	let offering_slot = offering_info ? offering_info[0] : -1;

	console.log(
		`[MuaBan IDLE] 📦 Check material:` +
		` scrollSlot=${scroll_slot}` +
		` offeringSlot=${offering_slot}`
	);

	// Nếu thiếu scroll -> Mua scroll từ NPC
	if (scroll_slot === -1) {
		console.log(
			`[MuaBan IDLE] 🛒 Thiếu ${scrollname} -> BUY`
		);

		if (parent.buy) {
			parent.buy(scrollname);
		} else {
			console.log(
				"[MuaBan IDLE] ❌ parent.buy không tồn tại"
			);
		}

		return;
	}

	// Nếu rule yêu cầu offering nhưng không có trong túi -> Bỏ qua
	if (rule.offering > 0 && offering_slot === -1) {
		console.log(
			`[MuaBan IDLE] ❌ Thiếu offering ${offeringname} -> bỏ qua upgrade`
		);
		return;
	}

	// Dùng kỹ năng tăng tốc của Merchant
       applyMerchantBuff();


	// =========================================================
	// 🍀 BƯỚC 7.5: Chuyển đồ quý (lv >= 8) vào Lucky Slot (ô 31)
	// =========================================================
	const LUCKY_SLOT = 31;
	let currentLevel = target.item.level ?? 0;

	if (currentLevel >= 8 && target.slot !== LUCKY_SLOT) {
		console.log(
			`[MuaBan IDLE] 🍀 Đồ quý (lv +${currentLevel}), chuyển từ slot ${target.slot} sang Lucky Slot (${LUCKY_SLOT})`
		);

		// Thực hiện swap bất đồng bộ và return để chờ server xử lý di chuyển đồ
		swap(target.slot, LUCKY_SLOT);
		return; 
	}

	lastActivityTime = Date.now();
	
	// 8. Gửi packet nâng cấp tới Server
	if (parent.socket) {

		console.log(
			`[MuaBan IDLE] 🚀 SEND upgrade:` +
			` item=${target.slot}` +
			` scroll=${scroll_slot}` +
			` offering=${offering_slot > -1 ? offering_slot : null}` +
			` clevel=${target.item.level ?? 0}`
		);

		parent.socket.emit('upgrade', {
			item_num: target.slot,
			scroll_num: scroll_slot,
			offering_num: offering_slot > -1
				? offering_slot
				: null,
			clevel: target.item.level ?? 0
		});

		console.log(
			`[MuaBan IDLE] 🔨 Upgrading ${target.item.name}+${target.item.level ?? 0}` +
			` [${target.group}] using ${scrollname}` +
			`${rule.offering > 0 ? " + " + offeringname : ""}`
		);

	} else {
		console.log(
			"[MuaBan IDLE] ❌ parent.socket không tồn tại"
		);
	}
}



function makeShiny() {
    // 1. Kiểm tra guard clause: Thoát sớm nếu shinyList không xác định hoặc rỗng
    if (!shinyList || typeof shinyList !== 'object' || Object.keys(shinyList).length === 0) return;

    // 2. Kiểm tra nếu nhân vật đang bận upgrade, bận di chuyển, hoặc đã chết
    if (character.q?.upgrade || character.rip) return;

    const items = character.items;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (!item) continue;

        // Kiểm tra xem item có trong danh sách cấu hình không
        const config = shinyList[item.name];
        if (!config) continue;

        const currentLevel = item.level ?? 0;

        // -------------------------------------------------------------
        // TRƯỜNG HỢP A: Đồ CHƯA có Shiny (chưa có thuộc tính item.p)
        // -------------------------------------------------------------
        if (!item.p) {
            if (currentLevel > 0) continue;

            const grade = item_grade(item);
            if (grade < 0) continue;

            const metals = metalsByGrade[grade];
            if (!metals) continue;

            let metalSlot = -1;
            for (const metalName of metals) {
                metalSlot = locate_item(metalName);
                if (metalSlot !== -1) break;
            }

            // Thiếu nguyên liệu -> Tự mua bronzeingot nếu Grade 0
            if (metalSlot === -1) {
                if (grade === 0 && parent.buy) {
                    console.log("[Shiny] 🛒 Thiếu nguyên liệu -> Mua bronzeingot");
                    parent.buy("bronzeingot");
                }
                continue;
            }

            // Buff skill Merchant trước khi ép
            applyMerchantBuff();

            console.log(`[Shiny] ✨ Chế Shiny cho ${item.name} [slot ${i}]`);
            upgrade(i, null, metalSlot);
            return;
        }

        // -------------------------------------------------------------
        // TRƯỜNG HỢP B: Đồ ĐÃ LÀ SHINY (đã có item.p) -> Upgrade lên maxLevel
        // -------------------------------------------------------------
        if (item.p && currentLevel < config.maxLevel) {
            const rule = config.rules?.[currentLevel];
            if (!rule) {
                console.log(`[Shiny] ⚠️ Không tìm thấy rule upgrade cho ${item.name} ở level +${currentLevel}`);
                continue;
            }

            const scrollName = rule.scroll;
            const offeringName = rule.offering;

            // 1. Tìm Scroll bằng hàm locate_item() chuẩn của game
            const scrollSlot = locate_item(scrollName);

            if (scrollSlot === -1) {
                console.log(`[Shiny] 🛒 Thiếu ${scrollName} -> Mua từ NPC`);
                if (parent.buy) {
                    parent.buy(scrollName);
                } else {
                    console.log("[Shiny] ❌ parent.buy không tồn tại");
                }
                return;
            }

            // 2. Tìm Offering (nếu rule có yêu cầu)
            let offeringSlot = -1;
            if (offeringName) {
                offeringSlot = locate_item(offeringName);

                if (offeringSlot === -1) {
                    console.log(`[Shiny] ❌ Thiếu offering ${offeringName} -> Bỏ qua ${item.name}`);
                    continue;
                }
            }

            // Buff skill Merchant trước khi đập
            applyMerchantBuff();

            console.log(
                `[Shiny] 🔨 Upgrade Shiny ${item.name}+${currentLevel} -> +${currentLevel + 1}` +
                ` | Scroll: ${scrollName} (slot ${scrollSlot})` +
                ` | Offering: ${offeringName ?? "none"} (slot ${offeringSlot > -1 ? offeringSlot : "none"})`
            );

            // Gửi gói tin nâng cấp lên server
            if (parent.socket) {
                parent.socket.emit('upgrade', {
                    item_num: i,
                    scroll_num: scrollSlot,
                    offering_num: offeringSlot > -1 ? offeringSlot : null,
                    clevel: currentLevel
                });
            } else {
                upgrade(i, scrollSlot, offeringSlot > -1 ? offeringSlot : null);
            }

            return; // Dừng vòng lặp chờ server phản hồi
        }
    }
}

// Hàm hỗ trợ tự động dùng Buff Merchant
function applyMerchantBuff() {
    if (character.level >= 60 && !character.s?.massproductionpp && character.mp >= 300) {
        use_skill("massproductionpp");
    } else if (!character.s?.massproduction) {
        use_skill("massproduction");
    }
}

setInterval(makeShiny, 500);









    // ============================================================
    // TỰ ĐỘNG STORAGE KHI TÚI ĐẦY HOẶC IDLE LÂU (4 PHÚT)
    // ============================================================

let lastIdleTime = Date.now();
let storagePending = false;
let storagePendingTime = 0;
let fullInventoryStartTime = 0; // Biến đếm mốc thời gian túi đầy liên tục (160s)

setInterval(() => {
    const now = Date.now();

    sell_trash_items();

    // 0. Kiểm tra xem đã có job storage trong hàng đợi hoặc đang chạy service storage chưa
    const hasStorageJob = queue1.some(
        q => q.command === "storage" || q.command === "cleanup"
    );
    const isStorageRunning = service && (service.command === "storage" || service.command === "cleanup");

    // Nếu đang chuẩn bị đi bank hoặc đang làm bank rồi thì KHÔNG đếm 160s nữa
    if (hasStorageJob || isStorageRunning) {
        fullInventoryStartTime = 0;
    } else {
        // --- KIỂM TRA BẮT BUỘC: Túi đầy liên tục >= 160 giây ---
        const isFull = is_inventory_full() || character.esize < 4;
        if (isFull) {
            if (fullInventoryStartTime === 0) {
                fullInventoryStartTime = now;
                console.log("[MuaBan] AUTO: Phát hiện túi đầy, bắt đầu đếm giờ (160s)...");
            } else if (now - fullInventoryStartTime >= 160 * 1000) {
                console.log("[MuaBan] AUTO: Túi đầy liên tục 160s -> XÓA QUEUE, BẮT BUỘC STORAGE");
                
                // 1. Xóa sạch tất cả nhiệm vụ đang chờ trong hàng đợi
                queue1.length = 0; 

                // 2. Nếu nhân vật đang bận làm việc khác -> Ngắt và về nhà ngay lập tức
                if (busy && typeof abort_service === "function") {
                    abort_service("Túi đầy 160s - Bắt buộc ngắt để đi bank");
                }

                // 3. Đẩy nhiệm vụ storage vào đầu hàng đợi với độ ưu tiên tuyệt đối (99)
                queue1.unshift({
                    id: "auto_storage_" + now,
                    sender: character.name,
                    command: "storage",
                    priority: 99, 
                    target: "storage",
                    createdAt: now
                });

                // 4. Reset trạng thái
                fullInventoryStartTime = 0;
                storagePending = false;
                storagePendingTime = 0;
                lastIdleTime = now;

                process_queue();
                return;
            }
        } else {
            // Nếu túi vơi bớt trước 160s -> Reset bộ đếm
            if (fullInventoryStartTime !== 0) {
                console.log("[MuaBan] AUTO: Túi đã được dọn bớt -> Hủy đếm giờ 160s");
            }
            fullInventoryStartTime = 0;
        }
    }

    // --- LUỒNG CŨ CỦA BẠN (GIỮ NGUYÊN 100%) ---
    if (busy) {
        lastIdleTime = now;
        storagePending = false;
        storagePendingTime = 0;
        return;
    }

    if (hasStorageJob) {
        storagePending = false;
        storagePendingTime = 0;
        return;
    }

    const inventoryFull = is_inventory_full() || character.esize < 4;
    const idleStorage = now - lastIdleTime >= 4 * 60 * 1000;

    // Chưa đủ điều kiện STORAGE
    if (!inventoryFull && !idleStorage) {
        storagePending = false;
        storagePendingTime = 0;
        return;
    }

    // Vừa phát hiện đủ điều kiện → bắt đầu chờ 30s
    if (!storagePending) {
        storagePending = true;
        storagePendingTime = now;
        console.log("[MuaBan] AUTO: Đủ điều kiện STORAGE → chờ 30s");
        return;
    }

    // Chưa đủ 20s
    if (now - storagePendingTime < 20 * 1000) return;

    // Sau 20s kiểm tra lại
    if (!is_inventory_full() && character.esize >= 5 && !idleStorage) {
        storagePending = false;
        storagePendingTime = 0;
        console.log("[MuaBan] AUTO: Túi đã được xử lý → hủy STORAGE");
        return;
    }

    console.log("[MuaBan] AUTO: Sau 30s vẫn đủ điều kiện → STORAGE");

    queue1.unshift({
        id: "auto_storage_" + now,
        sender: character.name,
        command: "storage",
        priority: 85,
        target: "storage",
        createdAt: now
    });

    storagePending = false;
    storagePendingTime = 0;
    lastIdleTime = now;

    process_queue();

}, 1000);


//////////////////////////////////////////////
// AUTO PONTY BUY
//////////////////////////////////////////////



// Tạo danh sách item cần mua từ 3 nguồn
function getPontyBuySet() {
    const set = new Set();

    // upgradeWhitelistVIPP
    for (const group in upgradeWhitelistVIPP) {
        const items = upgradeWhitelistVIPP[group];
        if (!Array.isArray(items)) continue;
        for (const item of items) {
            if (item) set.add(item);
        }
    }

    // COMPOUND_RULES
    for (const rule of COMPOUND_RULES) {
        if (!rule || !Array.isArray(rule.items)) continue;
        for (const item of rule.items) {
            if (item) set.add(item);
        }
    }

    // PONTY_EXTRA_ITEMS
    for (const item of PONTY_EXTRA_ITEMS) {
        if (item) set.add(item);
    }


// bộ lọc cuối loại trừ các item này
for (const item of PONTY_EXCLUDE_ITEMS) {
    set.delete(item);
}
	

    return set;
}

// Đếm item trong inventory
function countItem(name) {
    let total = 0;

    for (let i = 0; i < character.isize; i++) {
        const item = character.items[i];
        if (item && item.name === name) {
            total += item.q ? item.q : 1;
        }
    }

    return total;
}

// Handler Ponty
function secondhands_handler(event) {
    if (!event) return;

    const pontyBuySet = getPontyBuySet();

    for (const i in event) {
        const item = event[i];
        if (!item || !pontyBuySet.has(item.name)) continue;

        const currentAmount = countItem(item.name);

        if (Object.prototype.hasOwnProperty.call(itemLimits, item.name)) {
            const limit = itemLimits[item.name];
            if (limit !== null && currentAmount >= limit) continue;
        }

        game_log("Ponty mua: " + item.name);
        if (character.esize > 0) parent.socket.emit("sbuy", { rid: item.rid });
    }
}

// Check Ponty
function checkPonty() {
	if (server.status?.witchcipher?.live) return;
    if (is_moving(character) || character.esize < 0 || character.gold < 15000000 ) return;
    if (character.map !== "main") return;
    if (distance(character, { x: 0, y: 0 }) >= 400) return;

    parent.socket.off("secondhands", secondhands_handler);
    parent.socket.on("secondhands", secondhands_handler);
    parent.socket.emit("secondhands");
}

// Cleanup
function on_destroy() {
    parent.socket.off("secondhands", secondhands_handler);
}

// Chạy lần đầu sau 5 giây
setTimeout(checkPonty, 5000);

// Sau đó kiểm tra mỗi 30 giây
setInterval(checkPonty, 30000);



setInterval(() => {
    if (character.q.exchange || character.esize < 4) return;

    let first = -1;

    for (let i = 0; i < 42; i++) {
        const item = character.items[i];
        if (!item || EXCHANGE[item.name] == null) continue;

        if (item.q >= EXCHANGE[item.name]) {
			
            if (can_use("massexchangepp") && !character.s.massexchangepp && character.level >= 70 )
                use_skill("massexchangepp");
            else if (can_use("massexchange") && !character.s.massexchange)
                use_skill("massexchange");

            exchange(i);
            return;
        }

        if (first < 0) first = i;
        else {
            swap(first, i);
            return;
        }
    }
}, 1000);


function give_item(target, itemName, amount = 1) {
    // 1. Kiểm tra target có tồn tại/đứng gần không
    if (!target) {
        console.log(`[Item Transfer] Target not found or too far away.`);
        return 0;
    }

    const targetName = target.id || target; // Hỗ trợ cả object target hoặc string name
    let remainingNeed = amount;
    let totalSent = 0;

    // 2. Duyệt qua túi đồ (character.items)
    for (let i = 0; i < character.items.length && remainingNeed > 0; i++) {
        const item = character.items[i];
        
        // Bỏ qua nếu không phải item cần tìm
        if (!item || item.name !== itemName) continue;

        // Bỏ qua item bị khóa (locked / sealed)
        if (item.l || item.s) continue;

        // Đồ không cộng dồn (unstackable) thì q = 1
        const currentQty = item.q ?? 1;
        const amountToSend = Math.min(currentQty, remainingNeed);

        // Gửi item theo API: send_item(target_name, slot_index, quantity)
        send_item(targetName, i, amountToSend);
        
        totalSent += amountToSend;
        remainingNeed -= amountToSend;
    }

    if (totalSent > 0) {
        console.log(`[Item Transfer] Sent ${totalSent}x ${itemName} to ${targetName}`);
    } else {
        console.log(`[Item Transfer] No available ${itemName} to send.`);
    }

    return totalSent; // Trả về số lượng thực tế đã gửi
}



function scare() {
    if (character.hp / character.max_hp < 0.3 && !is_on_cooldown("scare")) {
        const slot = character.items.findIndex(i => i?.name === "jacko");
        if (slot < 0) return;

        equip(slot);
        use("scare");
        equip(slot);
    }
}
setInterval(scare, 1000);





function lootNearby() {
    if (character.rip) return false;
    if (parent.party_list?.length) {
        for (let name of parent.party_list) {
            if (name !== character.name && get_player(name)) {
                return false;
            }
        }
    }

    const chests = get_chests();
    for (let id in chests) loot(id);
    return true;
}
function loopLoot() {
    lootNearby();
    setTimeout(loopLoot, 2500); // Hẹn giờ 250ms chạy lại
}
loopLoot();



/////////////////////////ĐỔI ĐỒ TỰ ĐỘNG

// Need Strawberry, Honey & Blueberry Slices. Send me 1 nearby (≤400), I send 1 Mint Slice back. send_item("MuaBan",character.items.findIndex(i=>i&&i.name==="slice_honey"),1);
var TRADE = {
  //  slice_nightberry: "slice_mint",
    slice_blueberry: "slice_mint",
    slice_honey: "slice_mint",
   // slice_citrus: "slice_mint",
    slice_strawberry: "slice_mint",

};

game.on("item_sent", function(event) {
    if (event.receiver !== character.name) return;

    var received = event.item.name;
    var quantity = event.item.q;
    var sender = event.sender;

    var replyItem = TRADE[received];

    // Không nằm trong danh sách trade → bỏ qua
    if (!replyItem) return;

    // Tối đa mỗi giao dịch 100
    var sendQuantity = Math.min(quantity, 100);

    var slot = locate_item(replyItem);

    // Không đủ item để trả → hoàn lại toàn bộ item vừa nhận
    if (slot < 0 || character.items[slot].q < sendQuantity) {

        var receivedSlot = locate_item(received);

        if (receivedSlot >= 0) {
            send_item(sender, receivedSlot, quantity);
        }

        pm(
            sender,
            `Sorry, I don't have enough ${replyItem} to trade back. I returned your ${quantity}x ${received}.`
        );

        return;
    }

    // Đủ hàng → gửi lại
    send_item(sender, slot, sendQuantity);
});






function MerchantTrade() {

    for (let i in parent.entities) {

        const entity = parent.entities[i];

        // Chỉ xét merchant
        if (entity.ctype !== "merchant") continue;
        if (!entity.slots) continue;

        const otherPlayer = entity;

        const tradeSlots = Object.keys(otherPlayer.slots).filter(
            tradeSlot => tradeSlot.includes("trade")
        );

        for (const tradeSlot of tradeSlots) {

            const slot = otherPlayer.slots[tradeSlot];

            if (!slot) continue;


            // =====================================
            // MERCHANT ĐANG MUA -> MÌNH BÁN
            // =====================================

            if (slot.b === true) {

                for (const item of autoSellToMerchItems) {

                    if (
                        slot.name === item.name &&
                        slot.price >= item.price &&
                        locate_item(item.name) !== -1
                    ) {

                        trade_sell(otherPlayer, tradeSlot);

                        log(
                            "SELL -> " +
                            item.name +
                            " to " +
                            otherPlayer.name +
                            " for " +
                            slot.price
                        );

                        break;
                    }
                }

            }


            // =====================================
            // MERCHANT ĐANG BÁN -> MÌNH MUA
            // =====================================

            else {

                for (const item of autoBuyFromMerchItems) {

                    // Luôn giữ lại ít nhất 10,000 gold
                    if (
                        slot.name === item.name &&
                        slot.price <= item.price &&
                        character.gold - slot.price >= 1100000000
                    ) {

                        trade_buy(otherPlayer, tradeSlot);

                        log(
                            "BUY <- " +
                            item.name +
                            " from " +
                            otherPlayer.name +
                            " for " +
                            slot.price
                        );

                        break;
                    }
                }
            }
        }
    }
}


const intervalId = setInterval(() => {
    MerchantTrade();
}, 3000);




setInterval(() => {
    sellExtraItems(ITEMS_TO_SELL);

    if (character.esize > 6) {
        buyMissingItemsByLevel(ITEMS_TO_BUY);
    }
}, 1000);

function sellExtraItems(itemPairs) {
    for (const [name, keep] of itemPairs) {
        // Lấy danh sách các index slot thỏa mãn điều kiện (level 0 hoặc không có level)
        const slots = character.items
            .map((it, idx) => (it && it.name === name && (!it.level || it.level === 0)) ? idx : -1)
            .filter(idx => idx !== -1);

        // Bán phần dư từ vị trí `keep` trở đi
        if (slots.length > keep) {
            const idx = slots[keep];
            sell(idx, character.items[idx].q || 1);
            return; // Mỗi tick chỉ bán 1 slot
        }
    }
}

function buyMissingItemsByLevel(itemPairs) {
    if (character.esize < 1 || character.gold < 1000000) return;

    for (const [name, keep, buyQty = 1, maxLvl] of itemPairs) {
        // Đếm tổng số lượng item thỏa mãn điều kiện level
        const count = character.items.reduce((total, it) => {
            if (!it || it.name !== name) return total;
            if (maxLvl !== undefined && (it.level || 0) > maxLvl) return total;
            return total + (it.q || 1);
        }, 0);

        if (count < keep) {
            buy(name, buyQty);
            return; // Mỗi tick chỉ mua 1 loại
        }
    }
}

// LOG NÂNG CẤP
parent.socket.off("q_data");

let lastStr = "";
parent.socket.on("q_data", (event) => {

    const nums = event.p?.nums;
    if (!nums || nums.length !== 4) return;

    const str = nums.slice().reverse().join(""); // đảo ngược

    if (str === lastStr) return;

    lastStr = str;

    game_log(`Slot ${event.num} nums: ${str}`);

});


const NTFY_TOPIC = "adventure_vip111118899";

function sendNtfyStatus() {
    const hp = Math.round(character.hp / character.max_hp * 100);
    const mp = Math.round(character.mp / character.max_mp * 100);

    const message =
`
Gold: ${character.gold.toLocaleString()}
Túi trống: ${character.esize}
Ping: ${character.ping}ms`;

    fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
        method: "POST",
        headers: {
            "Title": character.name,
            "Priority": "default"
        },
        body: message
    })
    .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
    })
    .catch(e => game_log("NTFY ERROR: " + e));
}



// Sau đó gửi mỗi 120 phút
setInterval(sendNtfyStatus, 120 * 60 * 1000);


// ============================================================
// VÒNG LẶP ĐỘC LẬP: TỰ ĐỘNG CÂU CÁ (MỖI 5 PHÚT / LẦN)
// ============================================================
let scriptStart = Date.now(); 
// Biến lưu thời điểm gửi lệnh câu cá gần nhất
let lastFishingCheck = 0; 
// Cấu hình thời gian chờ nghỉ thêm giữa các lần đi câu: 
const FISHING_EXTRA_DELAY = 600 * 1000; 

setInterval(() => {
	
    if (Date.now() - scriptStart < 30 * 60 * 1000) return; // chỉ hoạt động sau 30p khởi chạy
	
    // 1. Nếu Merchant đang bận hoặc hàng chờ đang có việc -> Bỏ qua
    if (busy || queue1.length > 0 || character.esize < 11 ) return;

    // 2. Kiểm tra skill fishing có đang cooldown không
    if (is_on_cooldown("fishing")) return;

    // 3. Kiểm tra đã đủ 10 phút từ lần đi câu gần nhất chưa
    const now = Date.now();
    if (now - lastFishingCheck < FISHING_EXTRA_DELAY) return;

    console.log("[MuaBan] AUTO: Đã đủ 10 phút nghỉ & Skill sẵn sàng → Đẩy job FISHING");

    lastFishingCheck = now;

    queue1.push({
        id: "auto_fishing_" + now,
        sender: character.name,
        command: "fishing",
        priority: 10, // Độ ưu tiên thấp
        createdAt: now
    });

    process_queue();

}, 5000); // Quét nhẹ 5s/lần

const FLOOR_ENTRY = {
    bank: { bank_b: [1, -436], bank_u: [1, -436] },
    bank_b: { bank: [-264, -412], bank_u: [-104, -171] },
    bank_u: { bank: [0, -41], bank_b: [0, -41] },
};


let isBankBusy = false; // Biến khóa toàn cục chống chạy chồng lặp

async function retrieveFromBank(itemName, targetQuantity = 1, targetLevel = null) {

    // Kiểm tra nếu itemName rỗng, null, hoặc mảng rỗng
	if (!itemName || (Array.isArray(itemName) && itemName.length === 0)) {
		log("[WARN] Tên mục không hợp lệ hoặc danh sách rỗng!", "#ff9900");
		return false;
	}
	
	// Kiểm tra nếu tiến trình đang chạy thì từ chối chạy đè
	if (isBankBusy) {
		log("[WARN] Tiến trình lấy đồ đang chạy, vui lòng đợi hoàn tất!", "#ff9900");
		return false;
	}
	isBankBusy = true; // Khóa lại

	const startMap = character.map;
	const startX = character.x;
	const startY = character.y;
    const wasStanding = character.stand;
	
	try {
		// 1. Kiểm tra và vào ngân hàng nếu chưa ở đó
		if (!character.bank) {
			log("[TRAVEL] Chưa ở trong ngân hàng, đang di chuyển đến bank...", "#2ef288");
			if (!smart.moving) await smart_move("bank");
			
			let waitTime = 0;
			while (!character.bank && waitTime < 100000) {
				await sleep(200);
				waitTime += 200;
			}
			
			if (!character.bank) {
				log("[ERROR] Không thể di chuyển vào ngân hàng!", "#ff4d4d");
				isBankBusy = false;
				return false;
			}
		}

		const allPacks = Object.keys(character.bank)
			.filter(k => k !== "gold" && bank_packs[k])
			.sort((a, b) => +a.replace("items", "") - +b.replace("items", ""));

		if (allPacks.length === 0) {
			log("[ERROR] Ngân hàng trống hoặc không đọc được dữ liệu pack!", "#ff4d4d");
			isBankBusy = false;
			return false;
		}

		const packFloor = pack => {
			const n = +pack.replace("items", "");
			return n <= 7 ? "bank" : n <= 23 ? "bank_b" : "bank_u";
		};

		let collected = 0;
		const processedSlots = new Set(); // Ghi nhớ các slot đã xử lý để không bao giờ lặp lại
		log(`[START] Bắt đầu tìm kiếm "${itemName}" (Cần lấy: ${targetQuantity}${targetLevel !== null ? `, Cấp: ${targetLevel}` : ''})...`, "#2ef288");

		for (const pack of allPacks) {
			if (collected >= targetQuantity) break;

			const targetFloor = packFloor(pack);
			if (character.map !== targetFloor) {
				await smart_move({ map: targetFloor });
				let waitMap = 0;
				while (character.map !== targetFloor && waitMap < 8000) {
					await sleep(200);
					waitMap += 200;
				}
				await sleep(200);
			}

			for (let i = 0; i < 42; i++) {
				if (collected >= targetQuantity) break;

				const slotKey = `${pack}_${i}`;
				if (processedSlots.has(slotKey)) continue; // Bỏ qua tuyệt đối các slot đã làm

				const item = character.bank[pack][i];
				if (!item) continue;
				if (item.name !== itemName) continue;
				if (targetLevel !== null && item.level !== targetLevel) continue;

				if (!character.esize || character.esize < 2) {
					log("[WARN] Túi đồ cần ít nhất 2 ô trống để xử lý tách stack!", "#ff9900");
					break;
				}

				// Đánh dấu ngay lập tức slot này đã xử lý
				processedSlots.add(slotKey);

				const invSlot = character.items.findIndex(slotItem => !slotItem);
				if (invSlot === -1) {
					log("[WARN] Túi đồ đã đầy!", "#ff9900");
					break;
				}

				// Rút nguyên stack từ bank về túi
				await bank_retrieve(pack, i, invSlot);
				await sleep(1300);

                 const stackQty = item.q ?? 1;
				const needed = targetQuantity - collected;

				if (stackQty > needed && item.q) {
					const remainder = stackQty - needed;

					// Tách stack ra
					split(invSlot, remainder);
					await sleep(2400);

					// Cứ thấy ô nào khớp tên và đúng số lượng dư là múc cất đi
					const spareSlot = character.items.findIndex(slotItem => slotItem?.name === itemName && slotItem?.q === remainder);

					if (spareSlot !== -1) {
						await bank_store(spareSlot, pack, i);
						await sleep(2400);
						log(`[RETRIEVE] Đã lấy chính xác ${needed} cái "${itemName}" (từ stack ${stackQty}), phần thừa (${remainder}) đã cất lại bank.`, "#00d2ff");
					} else {
						log("[WARN] Không tìm thấy ô chứa phần thừa để cất lại bank.", "#ff9900");
					}

					collected += needed;
				} else {
					collected += stackQty;
					log(`[RETRIEVE] Đã lấy ${item.name} (SL: ${stackQty}) từ ${pack} [slot ${i}]`, "#00d2ff");
				}

				await sleep(200);
			}
		}

		// 2. Quay trở lại vị trí ban đầu trước khi kết thúc
		log(`[TRAVEL] Đang quay lại vị trí cũ: ${startMap} (${Math.round(startX)}, ${Math.round(startY)})...`, "#2ef288");
		await smart_move({ map: startMap, x: startX, y: startY });
        if (wasStanding)open_stand(); 
		
		isBankBusy = false; // Mở khóa khi hoàn tất thành công
		if (collected > 0) {
			log(`[SUCCESS] Hoàn tất! Đã lấy tổng cộng ${collected}/${targetQuantity} món "${itemName}".`, "#00ff66");
			return true;
		} else {
			log(`[NOT FOUND] Không tìm thấy "${itemName}"${targetLevel !== null ? ` cấp ${targetLevel}` : ''} trong ngân hàng.`, "#ff4d4d");
			return false;
		}

	} catch (err) {
		log(`[ERROR] Lỗi trong quá trình lấy đồ: ${err.message || err}`, "#ff4d4d");
		isBankBusy = false; // Mở khóa nếu xảy ra lỗi
		try {
			await smart_move({ map: startMap, x: startX, y: startY });
            if (wasStanding)open_stand(); 
		} catch (e) {}
		return false;
	}
}







let lastActivityTime = Date.now();

setInterval(async () => {

    // 1. Kiểm tra cấu hình mảng và điều kiện mở sạp
    if (!ITEMS_TO_RETRIEVE || ITEMS_TO_RETRIEVE.length === 0 || !character.stand) {
        lastActivityTime = Date.now();
        return;
    }

    // 2. Tìm món ĐẦU TIÊN thỏa mãn đồng thời 2 điều kiện:
    // - Trong túi CHƯA CÓ món này
    // - Số ô trống hiện tại (character.esize) ĐỦ DÙNG (>= minEsize)
    const targetToRetrieve = ITEMS_TO_RETRIEVE.find(target => 
        !character.items.some(i => i && i.name === target.name) &&
        character.esize >= (target.minEsize || 1)
    );

    // Nếu không có món nào thiếu HOẶC chưa đủ ô trống cho các món còn thiếu -> Reset thời gian
    if (!targetToRetrieve) {
        lastActivityTime = Date.now();
        return;
    }

    // 3. Tiến hành rút món tìm được sau khi đủ thời gian rảnh
    if (Date.now() - lastActivityTime >= IDLE_TIME_LIMIT) {
        lastActivityTime = Date.now(); // Reset tránh gọi đúp

        await retrieveFromBank(targetToRetrieve.name, targetToRetrieve.qty);

        lastActivityTime = Date.now();
    }
}, 1000);



// Khai báo bộ đếm số thứ tự cho từng món đồ (lưu vĩnh viễn khi script chạy)
let sendCounters = {
    'ololipop': 0,
    'glolipop': 0
};

async function sendItemByMail(targetName, targetLevel, recipient = 'NgoKhong', message = 'nice') {

    // 0. Chỉ kiểm tra goldnugget / bronzeingot NẾU KHÔNG PHẢI là 'glolipop'
    if (targetName !== 'glolipop') {
        const hasGoldItem = character.items.some(item => 
            item && (item.name === 'goldnugget' || item.name === 'bronzeingot')
        );
        
        if (hasGoldItem) {
            return false;
        }
    }

    // 1. Tìm vị trí (slot index) của item thỏa mãn tên và level
    const slotIndex = character.items.findIndex(item => 
        item && 
        item.name === targetName && 
        (item.level || 0) === targetLevel
    );

    // Nếu không tìm thấy món phù hợp -> Dừng
    if (slotIndex === -1) {
        return false;
    }

    // 2. Nếu món đồ chưa nằm ở ô số 0 -> Đổi vị trí về ô số 0
    if (slotIndex !== 0) {
        game_log(`Đang chuyển ${targetName} từ ô ${slotIndex} về ô 0...`);
        await swap(slotIndex, 0);
        
        // Chờ 300ms để server cập nhật vị trí ô đồ
        await new Promise(resolve => setTimeout(resolve, 300));
    }

    // 3. Tăng bộ đếm số thứ tự lên 1 mỗi khi chuẩn bị gửi thành công
    sendCounters[targetName] = (sendCounters[targetName] || 0) + 1;
    const countNumber = sendCounters[targetName];
    
    // Tạo subject theo định dạng: tênitem_sốthứtự (Ví dụ: ololipop_1, ololipop_2...)
    const subject = `${targetName}_${countNumber}`;

    // 4. Tiến hành gửi mail đính kèm item ở ô 0 với subject vừa tạo
    try {
        await send_mail(recipient, subject, message, true);
        game_log(`Đã gửi mail đính kèm ${subject} thành công tới ${recipient}!`, "green");
        return true;
    } catch (e) {
        // Nếu gửi thất bại, trừ lại bộ đếm để không bị trôi số thứ tự
        sendCounters[targetName]--;
        game_log(`Lỗi khi gửi mail: ${e}`, "red");
        return false;
    }
}


setInterval(async function() {
    // Chạy lần lượt từng món
   // await sendItemByMail('ololipop', 0);
   // await sendItemByMail('glolipop', 0);
    
}, 2000);



setTimeout(() => {
    if (!character.mainhand || character.mainhand.name !== "broom") {
        for (let i = 0; i < character.items.length; i++) {
            if (character.items[i] && character.items[i].name === "broom") {
                parent.socket.emit("equip", { num: i });
                break;
            }
        }
    }
}, 1500);



// Hàm vòng lặp liên tục kiểm tra hầm ngục
async function dungeonLoop() {
    while (true) {
        try {
            // Kiểm tra nếu ở cave, gần tọa độ và có sharedDungeonInstance thì vào cửa
            if (character.map == "cave" && distance(character, { x: -195, y: -1298 }) < 150 && sharedDungeonInstance && character.esize > 1) {
                enter("crypt", sharedDungeonInstance);
            }
            
            // Kiểm tra nếu lỡ kẹt ở crypt mà không đúng instance hoặc bị rớt ra ngoài
            if (character.map == "crypt" && character.in != sharedDungeonInstance && !smart.moving) {
                await smart_move({ map: "cave", x: -194, y: -1281 });
            }
        } catch (error) {
            console.error("Lỗi dungeonLoop:", error);
        }

        await new Promise(resolve => setTimeout(resolve, 3000));
    }
}

// Khởi chạy vòng lặp
dungeonLoop();






///////////LOGIC KÉO QUÁI ENT - GIAI ĐOẠN TEST

const LURE_WAYPOINTS = [
    { map: "desertland", x: -222, y: -1898 },
    { map: "desertland", x: 5,    y: -1883 },
    { map: "desertland", x: 218,  y: -1745 },
    { map: "desertland", x: 199,  y: -1125 },
    { map: "desertland", x: 85,   y: -1035 }, // điểm chốt quái lửa fireroamer
 //   { map: "desertland", x: -49,  y: -760  },
 //   { map: "desertland", x: -207, y: -622  },
 //   { map: "desertland", x: -476, y: -615  },
 //   { map: "desertland", x: -723, y: -367  },  // điểm chốt quái ENT
];
const LURE_AIM = { x: -79, y: -1007 };
const LURE_CFG = {
    maxDist: 200,
    resumeDist: 145,
    safeMult: 2.3,
    panicBuf: 30,
    maxRunMs: 4 * 60 * 1000,
    mainWep: "broom",
    offWep: "wbookhs",
    gun: "dartgun",
};

let lureRunning = false;
let lureEntId = null;
let lureHitOnce = false;

function findEnt() {
    return Object.values(parent.entities)
        .filter(e => e?.mtype === "ent" && !e.rip && (!e.target || e.target === character.name))
        .sort((a, b) => a.level - b.level || distance(character, a) - distance(character, b))[0];
}

async function moveEdgeEnt(ent) {
    const dx = LURE_AIM.x - ent.x, dy = LURE_AIM.y - ent.y;
    const len = Math.hypot(dx, dy);
    if (len) await move(ent.x + (dx / len) * character.range, ent.y + (dy / len) * character.range);
}

async function lureEnt(deadline) {
    let ent = findEnt();
    if (!ent) return false;

    await moveEdgeEnt(ent);
    lureHitOnce = false;

    while (lureRunning && Date.now() < deadline) {
        ent = parent.entities[ent.id];
        if (!ent || ent.rip || (ent.target && ent.target !== character.name)) return false;

        if (ent.target === character.name) {
            lureEntId = ent.id;
            return true;
        }
        if (!lureHitOnce && character.hp > 15000 && can_attack(ent)) {
            await attack(ent);
            lureHitOnce = true;
        }
        await sleep(250);
    }
    return false;
}

async function waitEnt(deadline) {
    while (lureRunning && Date.now() < deadline) {
        const ent = parent.entities[lureEntId];
        if (!ent || ent.rip) return void (lureEntId = null);

        const d = distance(character, ent);
        if (d <= LURE_CFG.resumeDist || (d <= LURE_CFG.maxDist && ent.target === character.name)) return;
        await sleep(100);
    }
}

setInterval(() => {
    if (!lureRunning || !lureEntId) return;
    const ent = parent.entities[lureEntId];
    if (!ent || ent.rip) return void (lureEntId = null);

    const d = distance(character, ent);
    const panic = ent.range + LURE_CFG.panicBuf;
    const safe = ent.range * LURE_CFG.safeMult;

    if (d <= panic) {
        if (can_use("scare")) use_skill("scare")?.catch?.(() => {});
        return;
    }
    if (d <= safe && d > panic + 40) {
        if (can_use("scare") && character.hp > 5000 && can_attack(ent)) attack(ent);
        return;
    }
    if (d > safe && can_attack(ent)) attack(ent);
}, 50);

async function swapWep(name) {
    if (!name) return;
    if (character.slots.mainhand?.name !== name) {
        const slot = locate_item(name);
        if (slot !== -1) await equip(slot);
    }
}

function service_lure(req) {
    const wp0 = LURE_WAYPOINTS[0];
    req.map = wp0.map;
    req.x = wp0.x;
    req.y = wp0.y;
    if (req.data) {
        req.data.map = wp0.map;
        req.data.x = wp0.x;
        req.data.y = wp0.y;
    }

    go_to_service(req, async () => {
        const deadline = Date.now() + LURE_CFG.maxRunMs;
        lureRunning = true;
        lureEntId = null;
        lureHitOnce = false;

        try {
            await swapWep(LURE_CFG.gun);
            if (distance(character, wp0) > 25) {
                await smart_move(wp0);
            }

            if (!await lureEnt(deadline)) {
                game_log("Không lấy được aggro Ent");
                return;
            }

            for (let i = 1; i < LURE_WAYPOINTS.length && lureRunning && Date.now() < deadline; i++) {
                const ent = parent.entities[lureEntId];
                if (ent && !ent.rip && distance(character, ent) > LURE_CFG.maxDist) {
                    await waitEnt(deadline);
                }
                await smart_move(LURE_WAYPOINTS[i]);
            }
            game_log("Hoàn thành lure Ent");
        } finally {
            lureRunning = false;
            lureEntId = null;
            lureHitOnce = false;

            await swapWep(LURE_CFG.mainWep);
            if (LURE_CFG.offWep && character.slots.offhand?.name !== LURE_CFG.offWep) {
                const off = locate_item(LURE_CFG.offWep);
                if (off !== -1) await equip(off);
            }
            await sleep(CONFIG.SERVICE_DELAY || 1000);
            finish_and_return();
        }
    });
}





/////////////// LOGIC EVEN witchcipher

var NAMESnobank = ["verdantspore", "frostscale", "embercoal", "gloomfeather","witchparcel"];
var NAMES = ["verdantspore", "frostscale", "embercoal", "gloomfeather"];

function fits(cipher, n) {
    return (parseInt(cipher.fit[n >> 2], 16) >> (n & 3)) & 1;
}

function count_matches(mixA, mixB) {
    let right = 0;
    for (let i = 0; i < 5; i++) {
        if (mixA[i] === mixB[i]) right++;
    }
    return right;
}

function evaluate_mix_score(mix, cipher) {
    let possible_secrets = [];
    for (let n = 0; n < 1024; n++) {
        if (fits(cipher, n)) {
            let secret_mix = [0, 1, 2, 3, 4].map(function (i) { 
                return NAMES[Math.floor(n / Math.pow(4, i)) % 4]; 
            });
            possible_secrets.push(secret_mix);
        }
    }
    
    if (possible_secrets.length === 0) return -999999;

    let buckets = [0, 0, 0, 0, 0, 0];
    let total_right = 0;

    for (let i = 0; i < possible_secrets.length; i++) {
        let r = count_matches(mix, possible_secrets[i]);
        buckets[r]++;
        total_right += r;
    }

    let max_worst_case = Math.max(...buckets); 
    let avg_right = total_right / possible_secrets.length;

    let score = -max_worst_case + (avg_right * 15);
    return score;
}

function smart_next_mix(cipher) {
    let best_mix = null;
    let max_score = -99999;

    for (var n = 0; n < 1024; n++) {
        var mix = [0, 1, 2, 3, 4].map(function (i) { return NAMES[Math.floor(n / Math.pow(4, i)) % 4]; });
        var have = NAMES.every(function (name) { return quantity(name) >= mix.filter(function (m) { return m == name; }).length; });
        
        if (have && fits(cipher, n)) {
            let score = evaluate_mix_score(mix, cipher);
            if (score > max_score) {
                max_score = score;
                best_mix = mix;
            }
        }
    }
    return best_mix;
}


var BREW_DELAY_MS = 5 * 60 * 1000; // Đếm 5 phút
var brew_timer_id = null;
var brew_timer_start = 0;

function has_easy_win_chance(cipher) {
    if (typeof cipher.possible === "number" && cipher.possible <= 6) return true;
    if (Array.isArray(cipher.board) && cipher.board.some(function (e) { return e && e.right >= 4; })) return true;
    return false;
}

async function witch_cipher_step() {
    var cipher = server.status.witchcipher;
	if (busy ) return; // khi đang làm công việc khác thì tạm ngưng
    if (!cipher || !cipher.live || !character.witchcipher || smart.moving) return;
    if (!character.witchcipher.mixes_left) return;

    // 1. Lấy nguyên liệu từ bank ra sớm để sẵn sàng trong túi
    for (const itemName of NAMES) {
        if (locate_item(itemName) === -1) {
			if (character.esize < 4) return;
            await retrieveFromBank(itemName, 9999);
        }
    }
	
   if (locate_item("witchparcel") === -1)  await retrieveFromBank("witchparcel", 9999); //lấy 1 stack hộp ra sẵn lỡ full túi
	
    // Chặn nếu vẫn còn món nào chưa có trong túi
    const hasAll = NAMES.every((itemName) => locate_item(itemName) !== -1);
    if (!hasAll) return;

    // 2. Bộ đếm 5 phút theo từng vòng, nhưng mở khóa sớm nếu có cơ hội dễ trúng
    if (cipher.phase !== "brewing") return;
    var round_key = cipher.id || "default_round";
    if (brew_timer_id !== round_key) {
        brew_timer_id = round_key;
        brew_timer_start = Date.now();
    }
    var timer_done = (Date.now() - brew_timer_start) >= BREW_DELAY_MS;
    if (!timer_done && !has_easy_win_chance(cipher)) return;
    if(character.map != "main") await smart_move("main"); //trở về main để ghép đồ
    // 3. Đủ điều kiện thì pha chế
    var mix = smart_next_mix(server.status.witchcipher);
    if (mix) return await brew(mix);
}



// --- VÒNG LẶP TỰ ĐỘNG CHẠY LIÊN TỤC ---
async function start_witch_cipher_loop() {
    game_log("🤖 Bot Witch Cipher đã được bật!");
    while (true) {
        try {
            await witch_cipher_step();
        } catch (e) {
            show_json(e);
        }
        // Chờ 200 ms trước khi check lại vòng tiếp theo (tránh spam server)
        await new Promise(resolve => setTimeout(resolve, 200));
    }
}

start_witch_cipher_loop();

























