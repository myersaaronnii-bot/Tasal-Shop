// Product catalogue. Each item includes a real photo URL (with a colored placeholder fallback).
const PRODUCTS = [
  {
    id: 1,
    name: " 4th STREET RED WINE",
    category: "Wine",
    price: 100,
    hue: 24,
    featured: true,
    image: "Images/4th STREET RED WINE.jpeg",
    description: "A 750ML OF Crisp, fruity, and naturally sweet—crafted for effortless sipping."
  },
  {
    id: 2,
    name: "Amarone Classico 2021",
    category: "Wine",
    price: 110,
    hue: 140,
    featured: false,
    image: "Images/Amarone Classico 2021.jpeg",
    description: "An intense, velvety Italian red wine with rich dark fruit and spice notes."
  },
  {
    id: 3,
    name: "8pm GRAIN BLENDED WHISKEY",
    category: "Whiskey",
    price: 150,
    hue: 32,
    featured: true,
    image: "Images/8pm grain blended whiskey 750ml.jpeg",
    description: "A warm note of toasted oak, caramel, and subtle spice come together in this easy-drinking blended whiskey"
  },
  {
    id: 4,
    name: "8pm GRAIN BLENDED WHISKEY (Master Reserve)",
    category: "Whiskey",
    price: 240,
    hue: 210,
    featured: false,
    image: "Images/8 PM Grain Blended Whiskey(Master Reserve).jpeg",
    description: "This is a premium warm note of toasted oak, caramel, and subtle spice come together in this easy-drinking blended whiskey."
  },
  {
    id: 5,
    name: "1800 ANEJO 70CL",
    category: "Tequila",
    price: 800,
    hue: 10,
    featured: true,
    image: "Images/1800 ANEJO 70CL.jpeg",
    description: "Made from 100% Weber Blue Agave and aged in oak barrels."
  },
  {
    id: 6,
    name: "1800 BLANCO 70CL",
    category: "Tequila",
    price: 500,
    hue: 45,
    featured: false,
    image: "Images/1800 BLANCO 70CL.jpeg",
    description: "It is a double-distilled, unaged tequila made from 100% Weber Blue Agave."
  },
  {
    id: 7,
    name: "1800 CRISTALINO ANEJO",
    category: "Tequila",
    price: 1200,
    hue: 38,
    featured: false,
    image: "Images/1800 CRISTALINO ANEJO.jpeg",
    description: "Made from 100% Weber Blue Agave and aged in oak barrels."
  },
  {
    id: 8,
    name: "2021 FINCA SOPHENIA MALBEC ALTOSUR GUALTALLARY",
    category: "Wine",
    price: 350,
    hue: 330,
    featured: true,
    image: "Images/2021 FINCA SOPHENIA MALBEC ALTOSUR GUALTALLARY.jpeg",
    description: "Estate-grown Argentine Malbec from Gualtallary, Mendoza, offering vibrant dark berry aromas and balanced acidity."
  },
  {
    id: 9,
    name: "AMARONE CLASSICO RISERVA CATERINA ZARDINI",
    category: "Wine",
    price: 1450,
    hue: 190,
    featured: false,
    image: "Images/Amarone, classico Riseva 2021 Caterina Zardini.jpeg",
    description: "Caterina Zardini Amarone della Valpolicella Classico Riserva - an intense, velvety Italian red wine with complex dark cherry and spice notes."
  },
  {
    id: 10,
    name: "1800 REPOSADO",
    category: "Tequila",
    price: 650,
    hue: 260,
    featured: false,
    image: "Images/1800 REPOSADO.jpeg",
    description: "100% Weber Blue Agave tequila matured in French and American oak barrels for smooth notes of caramel and mild spice."
  },
  {
    id: 11,
    name: "JOHNNIE WALKER RED LABEL SCOTCH WHISKY",
    category: "Whiskey",
    price: 350,
    hue: 90,
    featured: true,
    image: "Images/JOHNNIE WALKER RED LABEL SCOTCH WHISKY 70cl.jpeg",
    description: "Johnnie Walker Red Label Scotch Whisky is the result of combining up to 35 whiskies, including many of Scotland's most celebrated pours: Cardhu, Caol Ila, Cameronbridge and Teaninich."
  },
  {
    id: 12,
    name: "JOHNNIE WALKER KING GEORGE V BLENDED SCOTCH WHISKY",
    category: "Whiskey",
    price: 9000,
    hue: 16,
    featured: false,
    image: "Images/JOHNNIE WALKER KING GEORGE V BLENDED SCOTCH WHISKY.jpeg",
    description: "John Walker & Sons was granted its first Royal Warrant in 1934 by King George V. This elegant blend is made using hand-selected whiskies from that time."
  },
  {
    id: 13,
    name: "JOHNNIE WALKER BLACK LABEL SCOTCH WHISKY",
    category: "Whiskey",
    price: 450,
    hue: 50,
    featured: true,
    image: "Images/JOHNNIE WALKER BLACK LABEL SCOTCH WHISKY 70cl.jpeg",
    description: "Johnnie Walker Black Label is a rich, smooth blended Scotch Whisky made using only single malt and grain whiskies. It spends 12 years in a cask growing into a vibrant body of flavour. The results are deep layers of sweet fruit, spice, and vanilla - all wrapped in a cloak of smoke."
  },
  {
    id: 14,
    name: "CAPANNA SANT'ANTIMO",
    category: "Wine",
    price: 450,
    hue: 110,
    featured: false,
    image: "Images/CAPANNA SANT'ANTIMO.jpeg",
    description: "Capanna Sant'Antimo is a Tuscan DOC wine known for its deep ruby color, intense red-fruit and licorice aromas, and rich, well-structured, balanced palate."
  },
  {
   id: 15, 
    name: "Baileys Original Irish Cream", 
    category: "Whiskey", 
    price: 450,
    hue: 110, 
    featured: false, 
    image: "Images/Baileys Original Irish Cream 200ml.jpeg",
    description: "Baileys Original Irish Cream Liqueur (750ml) blends smooth Irish whiskey, fresh Irish dairy cream, and rich chocolate and vanilla flavors into a velvety cream liqueur."
  },
  {
    id: 16, 
    name: "Baileys Strawberries & Cream",
     category: "Whiskey", 
    price: 450,
    hue: 110, 
    featured: false, 
    image: "Images/Baileys Strawberries & Cream.jpeg",
    description: "Baileys Strawberries & Cream Liqueur (750ml) blends ripe strawberry and vanilla flavors with classic Irish dairy cream and Irish whiskey spirit at 17% ABV."
  },
  {
    id: 17, 
    name: "Baileys Almande", 
    category: "Whiskey", 
    price: 450,
    hue: 110, 
    featured: false, 
    image: "Images/Baileys Almande.jpeg",
    description: "Baileys Almande is a 100% dairy-free, vegan-friendly, and gluten-free liqueur blending almond and vanilla flavors with a lighter, spirited sweetness. Enjoy it straight over ice, mixed into chilled cocktails, or paired with coffee and desserts."
  },
  {
    id: 18, 
    name: "Champagne Jean de Foigny Brut premier Cru NV", 
    category: "Champagne", 
    price: 600,
    hue: 110, 
    featured: true, 
    image: "Images/Champagne Jean de Foigny Brut premier Cru NV.jpeg",
    description: "Champagne Jean de Foigny Brut premier Cru NV is a premium sparkling wine with a delicate, persistent perlage and a complex bouquet of fresh fruits and flowers."
  },
  {
    id: 19, 
    name: "Champagne Louis Brochet Héritage Brut", 
    category: "Champagne", 
    price: 700,
    hue: 110, 
    featured: false, 
    image: "Images/Champagne Louis Brochet Héritage Brut.jpeg",
    description: "Champagne Louis Brochet Héritage Brut is a premium sparkling wine with a rich, full-bodied character and a complex bouquet of ripe fruits and floral notes."
  },
  {
    id: 20, 
    name: "Champagne Ayala Brut Majeur", 
    category: "Champagne", 
    price: 1200,
    hue: 110, 
    featured: false, 
    image: "Images/Champagne Ayala  Brut Majeur.jpeg",
    description: "Champagne, France - There's a firm, chalky edge to this minerally Champgane, and mouthwatering flavors of candied lemon peel, green apple. crystalized honey and biscuit. This has an elegant texture and an overall sense of style."
  },
  {
    id: 21, 
    name: "ESP Acquesi Moscato 750ml", 
    category: "Champagne", 
    price: 350,
    hue: 110, 
    featured: false, 
    image: "Images/ESP Acquesi Moscato 750ml.jpeg",
    description: "Acquesi Moscato sparkling wine is a true gem from Piedmont, an Italian region known for its rich winemaking tradition. Made with [Moscato] grapes."
  },
  {
    id: 22, 
    name: "2006 Krug Vintage Brut Champagne", 
    category: "Champagne", 
    price: 5700,
    hue: 110, 
    featured: false, 
    image: "Images/Krug Vintage Champagne.jpeg",
    description: "Experience the prestige of exceptional champagne with the 2006 Krug Vintage Brut Champagne, a remarkable expression of craftsmanship and time. Produced only in outstanding years, this vintage from Krug showcases the house’s dedication to excellence and individuality."
  },
  {
    id: 23, 
    name: "Moët & Chandon Brut Impérial Limited Edition", 
    category: "Champagne", 
    price: 900,
    hue: 110, 
    featured: true, 
    image: "Images/Moët & Chandon Brut Impérial Limited Edition.jpeg",
    description: "Raise a toast with a pairing that never misses. Moët & Chandon Brut Impérial is the signature champagne of one of France's most celebrated houses, known for its bright, fruity and elegant style. It sparkles a golden straw colour, bursting with fresh green apple, juicy pear and citrus, finished with a gentle touch of brioche"
  },
  {
    id: 24,
    name: "Moët & Chandon Brut Impérial x Pharrell Williams Limited Edition",
    category: "Champagne",
    price: 1000,
    hue: 110,
    featured: false,
    image: "Images/Moët & Chandon Brut Impérial x Pharrell William limited editiom.jpeg",
    description: "A special collaboration between Moët & Chandon and Pharrell Williams, this limited edition champagne combines the elegance of the house with the creativity of the artist."
  },
  {
    id: 25,
    name: "AJ FERNANDEZ DIAS DE GLORIA BRAZIL TORO",
    category: "Cigar",
    price: 2750,
    hue: 110,
    featured: false,
    image: "Images/AJ FERNANDEZ DIAS DE GLORIA BRAZIL TORO.png",
    description: "A warm earthiness and delicious sweetness highlighted by nutty and leathery notes combine to create a satisfying smoking experience when you light up this medium to full-bodied cigar. The cigar’s all Nicaraguan binder and filler are cloaked by a mouthwatering Brazilian Mata Fina maduro wrapper. The Dias de Gloria Brazil cigars are expertly handmade at AJ Fernandez’s factory in Nicaragua."
  },
  {
    id: 26,
    name: "AJ Fernandez Enclave Broadleaf Robusto",
    category: "Cigar",
    price: 2150,
    hue: 110,
    featured: false,
    image: "Images/AJ Fernandez Enclave Broadleaf Robusto.png",
    description: "Warm earthy, peppery and cedar notes will greet your palate when you light up this full-bodied cigar. Its dark USA Connecticut Broadleaf wrapper covers a Nicaraguan binder and filler. This cigar marks the first time that master cigar crafter AJ Fernandez has used a broadleaf maduro wrapper. The Enclave Broadleaf Robusto is handmade in Nicaragua."
  },
  {
    id: 27,
    name: "Capitol Gala",
    category: "Cigar",
    price: 1010,
    hue: 110,
    featured: false,
    image: "Images/Capitol Gala.webp",
    description: "The Capitol Gala delivers creamy toasted almond and cedar notes with a touch of vanilla sweetness and subtle espresso undertones."
  },
  {
    id: 28,
    name:"Capitol Jack",
    category: "Cigar",
    price: 1130,
    hue: 110,
    featured: false,
    image: "Images/Capitol Jack.webp",
    description: "Capitol Jack offers dominant notes of dark chocolate, espresso, cedar, toasted almond and a touch of black pepper with a hint of caramel sweetness."
  },
  {
    id: 29,
    name: "Cohiba Ambar (10)",
    category: "Cigar",
    price: 15600,
    hue: 110,
    featured: false,
    image: "Images/Cohiba-55-Aniversario El 2021.webp",
    description: " Dark reddish-brown, silky, and glossy. Toasty with notes of ripe fruit, hints of spice, and a long finish with a touch of molasses flavor. A Woody, roasted, and earthy, with hints of cedar, fresh hay, and leather aroma."
  },
  {
    id: 30,
    name:"Oliva Flor-De-Oliva-TORPEDO-6.5x52",
    category: "Cigar",
    price: 1120,
    hue: 110,
    featured: false,
    image: "Images/Flor-De-Oliva-TORPEDO-6.5x52.webp",
    description: "Crafted from our Nicaraguan long-leaf tobaccos which undergo a meticulous aging process, which gives you a flavorful, rich and cream blend without the bite. This medium-bodied cigar offers rich earthy flavors that will charm your sense from first puff to last."
  }
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder fallback).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small btn-wine" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}