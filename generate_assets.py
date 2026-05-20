import os

def create_svg(filename, content):
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Created {filename}")

def main():
    os.makedirs('assets', exist_ok=True)
    
    # 1. Brand Logo (logo.svg)
    logo_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#b8860b" />
      <stop offset="50%" stop-color="#e6ca65" />
      <stop offset="100%" stop-color="#9a7b1c" />
    </linearGradient>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="100%" stop-color="#070708" />
    </linearGradient>
  </defs>
  <!-- Background -->
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  
  <!-- Outer Decorative Ring -->
  <circle cx="250" cy="250" r="195" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" opacity="0.3" stroke-dasharray="8 4"/>
  <circle cx="250" cy="250" r="185" fill="none" stroke="url(#goldGrad)" stroke-width="0.8" opacity="0.5"/>
  <circle cx="250" cy="250" r="175" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" opacity="0.2"/>
  
  <!-- Monogram M -->
  <path d="M160,330 L160,170 L235,280 L265,280 L340,170 L340,330" 
        fill="none" 
        stroke="url(#goldGrad)" 
        stroke-width="18" 
        stroke-linecap="round" 
        stroke-linejoin="round"
        filter="drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.6))"/>
        
  <!-- Crown / Accent above M -->
  <path d="M225,140 L250,120 L275,140 L260,147 L250,140 L240,147 Z" fill="url(#goldGrad)"/>
  <circle cx="250" cy="110" r="3" fill="url(#goldGrad)"/>
  <circle cx="225" cy="130" r="2.5" fill="url(#goldGrad)"/>
  <circle cx="275" cy="130" r="2.5" fill="url(#goldGrad)"/>

  <!-- Brand Typography Inside Logo -->
  <text x="250" y="380" font-family="'Playfair Display', 'Didot', 'Georgia', serif" font-size="20" fill="url(#goldGrad)" font-weight="700" letter-spacing="12" text-anchor="middle">MONARCH</text>
  <text x="250" y="405" font-family="'Inter', 'Helvetica', sans-serif" font-size="10" fill="#a0a0a5" font-weight="500" letter-spacing="6" text-anchor="middle">MENSWEAR</text>
  
  <!-- Bottom Accent Line -->
  <line x1="210" y1="425" x2="290" y2="425" stroke="url(#goldGrad)" stroke-width="1" opacity="0.4"/>
  <circle cx="250" cy="425" r="2" fill="url(#goldGrad)"/>
</svg>
"""
    create_svg('assets/logo.svg', logo_svg)

    # 16 Products definitions
    products = [
        # 1. Casual (casual-1 to 4)
        {
            "id": "casual-1",
            "name": "Classic Denim Jacket",
            "chn_name": "經典純棉藍染牛仔外套",
            "category": "Casual",
            "price": "NT$ 3,280",
            "bg": "linear-gradient(135deg, #1b263b 0%, #0d1b2a 100%)",
            "stroke": "#8ecae6",
            "path": '<path d="M100,120 L150,110 L180,180 L200,340 L150,340 L140,200 L120,200 L110,340 L60,340 L80,180 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>' 
                     '<path d="M120,125 L120,340" fill="none" stroke="{stroke}" stroke-width="3" stroke-dasharray="5 3"/>'
                     '<path d="M100,120 L120,145 L140,120" fill="none" stroke="{stroke}" stroke-width="5" stroke-linejoin="round"/>'
                     '<rect x="85" y="150" width="15" height="15" rx="2" fill="none" stroke="{stroke}" stroke-width="3"/>'
                     '<rect x="140" y="150" width="15" height="15" rx="2" fill="none" stroke="{stroke}" stroke-width="3"/>'
        },
        {
            "id": "casual-2",
            "name": "Premium Knit Sweater",
            "chn_name": "高質感羊毛混紡針織衫",
            "category": "Casual",
            "price": "NT$ 2,580",
            "bg": "linear-gradient(135deg, #4a3b32 0%, #2f2520 100%)",
            "stroke": "#d5bdaf",
            "path": '<path d="M90,120 C120,105 120,105 150,120 L185,160 L165,220 L145,190 L145,340 L95,340 L95,190 L75,220 L55,160 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<path d="M95,150 L145,150 M95,180 L145,180 M95,210 L145,210 M95,240 L145,240 M95,270 L145,270 M95,300 L145,300" fill="none" stroke="{stroke}" stroke-width="2" stroke-linecap="round" opacity="0.3"/>'
        },
        {
            "id": "casual-3",
            "name": "French Linen Shirt",
            "chn_name": "法式極簡亞麻休閒襯衫",
            "category": "Casual",
            "price": "NT$ 1,980",
            "bg": "linear-gradient(135deg, #e3d5ca 0%, #d5bdaf 100%)",
            "stroke": "#4e3d30",
            "path": '<path d="M95,115 L120,135 L145,115 L180,150 L160,200 L140,185 L140,340 L100,340 L100,185 L80,200 L60,150 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<line x1="120" y1="135" x2="120" y2="340" stroke="{stroke}" stroke-width="3"/>'
                     '<circle cx="120" cy="180" r="3" fill="{stroke}"/>'
                     '<circle cx="120" cy="220" r="3" fill="{stroke}"/>'
                     '<circle cx="120" cy="260" r="3" fill="{stroke}"/>'
                     '<circle cx="120" cy="300" r="3" fill="{stroke}"/>'
        },
        {
            "id": "casual-4",
            "name": "Urban Cargo Pants",
            "chn_name": "都市修身多口袋工裝褲",
            "category": "Casual",
            "price": "NT$ 2,280",
            "bg": "linear-gradient(135deg, #354f52 0%, #2f3e46 100%)",
            "stroke": "#cad2c5",
            "path": '<path d="M85,100 L155,100 L160,340 L125,340 L120,180 L115,180 L110,340 L75,340 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<rect x="62" y="160" width="16" height="25" rx="3" fill="none" stroke="{stroke}" stroke-width="3" transform="rotate(-5 62 160)"/>'
                     '<rect x="162" y="160" width="16" height="25" rx="3" fill="none" stroke="{stroke}" stroke-width="3" transform="rotate(5 162 160)"/>'
                     '<line x1="85" y1="125" x2="155" y2="125" stroke="{stroke}" stroke-width="3"/>'
        },
        # 2. Formal (formal-1 to 4)
        {
            "id": "formal-1",
            "name": "Tailored Suit Set",
            "chn_name": "炭灰色修身羊毛西裝套裝",
            "category": "Formal",
            "price": "NT$ 12,800",
            "bg": "linear-gradient(135deg, #2b2d42 0%, #1a1b29 100%)",
            "stroke": "#edf2f4",
            "path": '<path d="M80,100 L160,100 L180,160 L170,340 L70,340 L60,160 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<path d="M80,100 L120,180 L160,100" fill="none" stroke="{stroke}" stroke-width="6" stroke-linejoin="round"/>'
                     '<path d="M100,100 L120,130 L140,100" fill="none" stroke="{stroke}" stroke-width="3" opacity="0.5"/>'
                     '<path d="M120,130 L120,180" fill="none" stroke="#d4af37" stroke-width="5" stroke-linecap="round"/>' # Gold Tie
                     '<circle cx="110" cy="230" r="4" fill="#d4af37"/>'
                     '<circle cx="110" cy="270" r="4" fill="#d4af37"/>'
        },
        {
            "id": "formal-2",
            "name": "Double-Breasted Overcoat",
            "chn_name": "奢華雙排扣羊毛呢大衣",
            "category": "Formal",
            "price": "NT$ 9,800",
            "bg": "linear-gradient(135deg, #1c1c1c 0%, #0d0d0d 100%)",
            "stroke": "#d4af37",
            "path": '<path d="M75,90 L165,90 L185,150 L170,360 L70,360 L60,150 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<path d="M75,90 L120,190 L165,90" fill="none" stroke="{stroke}" stroke-width="6" stroke-linejoin="round"/>'
                     '<circle cx="100" cy="210" r="4.5" fill="{stroke}"/>'
                     '<circle cx="140" cy="210" r="4.5" fill="{stroke}"/>'
                     '<circle cx="100" cy="255" r="4.5" fill="{stroke}"/>'
                     '<circle cx="140" cy="255" r="4.5" fill="{stroke}"/>'
                     '<circle cx="100" cy="300" r="4.5" fill="{stroke}"/>'
                     '<circle cx="140" cy="300" r="4.5" fill="{stroke}"/>'
        },
        {
            "id": "formal-3",
            "name": "Herringbone Dress Shirt",
            "chn_name": "頂級白魚骨紋正裝襯衫",
            "category": "Formal",
            "price": "NT$ 2,800",
            "bg": "linear-gradient(135deg, #edf2f4 0%, #d90429 100%)",
            "stroke": "#2b2d42",
            "path": '<path d="M95,115 L120,140 L145,115 L180,150 L160,200 L140,185 L140,340 L100,340 L100,185 L80,200 L60,150 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<line x1="120" y1="140" x2="120" y2="340" stroke="{stroke}" stroke-width="3"/>'
                     '<path d="M95,115 L120,132 L145,115" fill="none" stroke="{stroke}" stroke-width="6"/>'
                     '<circle cx="120" cy="180" r="2.5" fill="{stroke}"/>'
                     '<circle cx="120" cy="220" r="2.5" fill="{stroke}"/>'
                     '<circle cx="120" cy="260" r="2.5" fill="{stroke}"/>'
                     '<circle cx="120" cy="300" r="2.5" fill="{stroke}"/>'
        },
        {
            "id": "formal-4",
            "name": "Wool Tapered Trousers",
            "chn_name": "海軍藍西裝羊毛修身九分褲",
            "category": "Formal",
            "price": "NT$ 3,500",
            "bg": "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            "stroke": "#94a3b8",
            "path": '<path d="M85,100 L155,100 L160,340 L127,340 L120,170 L113,170 L110,340 L77,340 Z" fill="none" stroke="{stroke}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
                     '<line x1="97" y1="120" x2="97" y2="330" stroke="{stroke}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>'
                     '<line x1="143" y1="120" x2="143" y2="330" stroke="{stroke}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>'
                     '<line x1="85" y1="115" x2="155" y2="115" stroke="{stroke}" stroke-width="4"/>'
        },
        # 3. Jewelry (jewelry-1 to 3)
        {
            "id": "jewelry-1",
            "name": "Sterling Silver Ring",
            "chn_name": "925純銀立體幾何切面戒指",
            "category": "Jewelry",
            "price": "NT$ 2,200",
            "bg": "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
            "stroke": "#e2e8f0",
            "path": '<circle cx="120" cy="210" r="45" fill="none" stroke="{stroke}" stroke-width="8"/>'
                     '<path d="M88,178 L120,150 L152,178 L142,200 L98,200 Z" fill="none" stroke="#d4af37" stroke-width="4" stroke-linejoin="round"/>'
                     '<line x1="120" y1="150" x2="120" y2="200" stroke="#d4af37" stroke-width="2"/>'
                     '<line x1="88" y1="178" x2="120" y2="200" stroke="#d4af37" stroke-width="2"/>'
                     '<line x1="152" y1="178" x2="120" y2="200" stroke="#d4af37" stroke-width="2"/>'
        },
        {
            "id": "jewelry-2",
            "name": "Obsidian Bead Bracelet",
            "chn_name": "天然雙眼黑曜石串珠手鏈",
            "category": "Jewelry",
            "price": "NT$ 1,850",
            "bg": "linear-gradient(135deg, #141517 0%, #2c2e35 100%)",
            "stroke": "#d4af37",
            "path": '<ellipse cx="120" cy="210" rx="60" ry="30" fill="none" stroke="#555" stroke-width="3" stroke-dasharray="6 6"/>'
                     '<circle cx="60" cy="210" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="72" cy="195" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="90" cy="185" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="110" cy="180" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="130" cy="180" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="150" cy="185" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="168" cy="195" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     '<circle cx="180" cy="210" r="9" fill="#111" stroke="{stroke}" stroke-width="1.5"/>'
                     # Gold Accent Center Bead
                     '<circle cx="120" cy="180" r="11" fill="url(#goldGrad)" stroke="#fff" stroke-width="0.5"/>'
        },
        {
            "id": "jewelry-3",
            "name": "Titanium Pendant Necklace",
            "chn_name": "鈦鋼幾何棱角吊墜項鍊",
            "category": "Jewelry",
            "price": "NT$ 2,400",
            "bg": "linear-gradient(135deg, #2d3748 0%, #1a202c 100%)",
            "stroke": "#cbd5e0",
            "path": '<path d="M60,80 Q120,240 120,240 Q120,240 180,80" fill="none" stroke="{stroke}" stroke-width="3" stroke-linecap="round"/>'
                     '<polygon points="120,230 100,265 120,300 140,265" fill="none" stroke="#d4af37" stroke-width="5" stroke-linejoin="round"/>'
                     '<line x1="120" y1="230" x2="120" y2="300" stroke="#d4af37" stroke-width="2"/>'
                     '<line x1="100" y1="265" x2="140" y2="265" stroke="#d4af37" stroke-width="2"/>'
        },
        # 4. Accessories (accessories-1 to 3)
        {
            "id": "accessories-1",
            "name": "Full-Grain Leather Belt",
            "chn_name": "義大利手工全粒面真皮皮帶",
            "category": "Accessories",
            "price": "NT$ 2,680",
            "bg": "linear-gradient(135deg, #3c2f2f 0%, #1e1414 100%)",
            "stroke": "#d4af37",
            "path": '<path d="M50,210 C50,150 190,150 190,210 C190,270 50,270 50,210 Z" fill="none" stroke="#855845" stroke-width="14" stroke-linecap="round"/>'
                     '<path d="M65,220 C65,175 175,175 175,220 C175,265 65,265 65,220 Z" fill="none" stroke="#855845" stroke-width="14" stroke-linecap="round"/>'
                     '<rect x="150" y="195" width="35" height="30" rx="4" fill="none" stroke="{stroke}" stroke-width="5"/>'
                     '<line x1="168" y1="195" x2="168" y2="225" stroke="{stroke}" stroke-width="4"/>'
        },
        {
            "id": "accessories-2",
            "name": "Luxury Chronograph Watch",
            "chn_name": "奢華暗黑三眼計時男士手錶",
            "category": "Accessories",
            "price": "NT$ 18,500",
            "bg": "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
            "stroke": "#d4af37",
            "path": '<rect x="100" y="100" width="40" height="220" rx="8" fill="none" stroke="#444" stroke-width="14"/>'
                     '<circle cx="120" cy="210" r="48" fill="#18181b" stroke="{stroke}" stroke-width="6"/>'
                     '<circle cx="120" cy="210" r="42" fill="none" stroke="{stroke}" stroke-width="1.5" stroke-dasharray="4 2"/>'
                     # Clock hands
                     '<line x1="120" y1="210" x2="120" y2="180" stroke="{stroke}" stroke-width="3.5" stroke-linecap="round"/>'
                     '<line x1="120" y1="210" x2="142" y2="210" stroke="{stroke}" stroke-width="2.5" stroke-linecap="round"/>'
                     '<line x1="120" y1="210" x2="105" y2="225" stroke="#ff4d4d" stroke-width="1" stroke-linecap="round"/>' # red second hand
                     # Chrono small circles
                     '<circle cx="120" cy="225" r="10" fill="none" stroke="{stroke}" stroke-width="1" opacity="0.6"/>'
                     '<circle cx="110" cy="202" r="10" fill="none" stroke="{stroke}" stroke-width="1" opacity="0.6"/>'
                     '<circle cx="130" cy="202" r="10" fill="none" stroke="{stroke}" stroke-width="1" opacity="0.6"/>'
        },
        {
            "id": "accessories-3",
            "name": "Aviator Sunglasses",
            "chn_name": "經典飛行員偏光太陽鏡",
            "category": "Accessories",
            "price": "NT$ 4,200",
            "bg": "linear-gradient(135deg, #2a2b2d 0%, #121314 100%)",
            "stroke": "#d4af37",
            "path": '<path d="M50,190 C50,230 95,240 95,190 C95,170 50,170 50,190 Z" fill="none" stroke="{stroke}" stroke-width="4.5" fill-opacity="0.3" fill="#111"/>'
                     '<path d="M145,190 C145,230 190,240 190,190 C190,170 145,170 145,190 Z" fill="none" stroke="{stroke}" stroke-width="4.5" fill-opacity="0.3" fill="#111"/>'
                     '<path d="M95,185 Q120,180 145,185" fill="none" stroke="{stroke}" stroke-width="3.5"/>' # Bridge
                     '<path d="M95,175 Q120,170 145,175" fill="none" stroke="{stroke}" stroke-width="2"/>' # Top Bridge
                     '<path d="M50,180 Q35,180 25,200" fill="none" stroke="{stroke}" stroke-width="3"/>' # Left temple
                     '<path d="M190,180 Q205,180 215,200" fill="none" stroke="{stroke}" stroke-width="3"/>' # Right temple
        },
        # 5. Others (others-1 to 2)
        {
            "id": "others-1",
            "name": "Oud Wood Cologne",
            "chn_name": "沉香木與香根草沙龍淡香水",
            "category": "Others",
            "price": "NT$ 4,800",
            "bg": "linear-gradient(135deg, #1b3a2b 0%, #0d1e15 100%)",
            "stroke": "#d4af37",
            "path": '<rect x="80" y="160" width="80" height="130" rx="10" fill="none" stroke="{stroke}" stroke-width="6"/>'
                     '<rect x="95" y="110" width="50" height="50" rx="4" fill="none" stroke="{stroke}" stroke-width="5"/>'
                     '<line x1="80" y1="210" x2="160" y2="210" stroke="{stroke}" stroke-width="2"/>'
                     '<text x="120" y="195" font-family="sans-serif" font-size="9" fill="{stroke}" text-anchor="middle" font-weight="700" letter-spacing="3">MONARCH</text>'
                     '<text x="120" y="240" font-family="sans-serif" font-size="11" fill="#fff" text-anchor="middle" font-weight="bold" letter-spacing="1">OUD WOOD</text>'
                     '<text x="120" y="260" font-family="sans-serif" font-size="7" fill="{stroke}" text-anchor="middle" letter-spacing="1">EAU DE PARFUM</text>'
        },
        {
            "id": "others-2",
            "name": "Leather Travel Duffle",
            "chn_name": "頂級植鞣真皮旅行手提包",
            "category": "Others",
            "price": "NT$ 7,500",
            "bg": "linear-gradient(135deg, #5c3d2e 0%, #2d1b14 100%)",
            "stroke": "#d4af37",
            "path": '<path d="M60,180 L180,180 C210,180 210,300 180,300 L60,300 C30,300 30,180 60,180 Z" fill="none" stroke="#a06040" stroke-width="8" stroke-linejoin="round"/>'
                     '<path d="M80,180 C80,120 160,120 160,180" fill="none" stroke="{stroke}" stroke-width="6" stroke-linecap="round"/>' # Handle
                     '<line x1="85" y1="180" x2="85" y2="300" stroke="{stroke}" stroke-width="3" stroke-dasharray="4 2"/>' # Strap Accent
                     '<line x1="155" y1="180" x2="155" y2="300" stroke="{stroke}" stroke-width="3" stroke-dasharray="4 2"/>' # Strap Accent
                     '<circle cx="85" y="210" r="3" fill="{stroke}"/>'
                     '<circle cx="155" y="210" r="3" fill="{stroke}"/>'
                     '<path d="M40,240 L200,240" fill="none" stroke="{stroke}" stroke-width="2"/>' # Zipper line
        }
    ]

    for p in products:
        filename = f"assets/{p['id']}.svg"
        
        # Build SVG content template
        svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 360" width="100%" height="100%">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#b8860b" />
      <stop offset="50%" stop-color="#e6ca65" />
      <stop offset="100%" stop-color="#9a7b1c" />
    </linearGradient>
    <linearGradient id="bgGrad-{p['id']}" x1="0%" y1="0%" x2="100%" y2="100%">
      <!-- Gradient will be injected dynamically via inline styles -->
    </linearGradient>
  </defs>
  
  <!-- Sleek Dark Card Background with fine border -->
  <rect width="240" height="360" rx="16" fill="url(#goldGrad)" opacity="0.08"/>
  <rect x="1" y="1" width="238" height="358" rx="15" fill="#141416"/>
  
  <!-- Image Container Area with bespoke gradient -->
  <g transform="translate(10, 10)">
    <rect width="220" height="250" rx="10" fill="{p['bg'].split(',')[1].strip().split(')')[0] if 'linear-gradient' in p['bg'] else '#222'}" opacity="0.8"/>
    <!-- Diagonal Subtle Pattern Lines -->
    <line x1="0" y1="0" x2="220" y2="250" stroke="#ffffff" stroke-width="0.5" opacity="0.03"/>
    <line x1="0" y1="125" x2="220" y2="125" stroke="#ffffff" stroke-width="0.5" opacity="0.03"/>
    
    <!-- Vector Graphic representing the actual product -->
    {p['path'].format(stroke=p['stroke'])}
  </g>
  
  <!-- Outer metallic border line -->
  <rect x="0.5" y="0.5" width="239" height="359" rx="15" fill="none" stroke="url(#goldGrad)" stroke-width="1.2" opacity="0.25"/>
  
  <!-- Product Information area -->
  <!-- SKU Tag -->
  <rect x="15" y="275" width="55" height="15" rx="3" fill="#1e1e24"/>
  <text x="42.5" y="286" font-family="'Inter', sans-serif" font-size="7" fill="#a0a0a5" font-weight="700" letter-spacing="1" text-anchor="middle">{p['id'].upper()}</text>
  
  <!-- Category Tag -->
  <text x="225" y="286" font-family="'Inter', sans-serif" font-size="8" fill="url(#goldGrad)" font-weight="600" letter-spacing="0.5" text-anchor="end">{p['category'].upper()}</text>
  
  <!-- English Name -->
  <text x="15" y="310" font-family="'Playfair Display', serif" font-size="11.5" fill="#f5f5f7" font-weight="600" letter-spacing="0.2">{p['name']}</text>
  <!-- Chinese Name -->
  <text x="15" y="326" font-family="'Inter', sans-serif" font-size="9" fill="#8e8e93" font-weight="400">{p['chn_name']}</text>
  
  <!-- Price -->
  <text x="15" y="344" font-family="'Inter', sans-serif" font-size="11" fill="url(#goldGrad)" font-weight="700" letter-spacing="0.5">{p['price']}</text>
</svg>
"""
        create_svg(filename, svg_content)

if __name__ == '__main__':
    main()
