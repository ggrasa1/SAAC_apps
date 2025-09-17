import { CardData } from '../types';

export const cards: CardData[] = [
  // =======================================================================
  // ======================     COMPONENTS CARDS     =======================
  // =======================================================================
  // --- Analitza i identifica si és SIGNIFICANT, SIGNIFICAT o REFERENT ---

  // --- Significants ---
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><h2 class="text-7xl font-bold tracking-widest">ARBRE</h2>',
    answer: '<b>SIGNIFICANT</b><br/>És la forma perceptible del signe. En aquest cas, la seqüència de lletres que formen una paraula reconeixible.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><div class="text-8xl">STOP</div>',
    answer: '<b>SIGNIFICANT</b><br/>És la imatge visual, la forma octogonal vermella amb lletres blanques, que percebem amb la vista.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl">El so d\'un xiulet d\'àrbitre.</p>',
    answer: '<b>SIGNIFICANT</b><br/>És la forma acústica. El so agut i curt que percebem amb l\'oïda i que representa una idea (com "falta").',
    category: 'components'
  },
   {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl">L\'olor de pa acabat de fornejar.</p>',
    answer: '<b>SIGNIFICANT</b><br/>És la percepció olfactiva. L\'aroma específica que ens arriba al cervell a través del nas.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Sign_language_A.svg/120px-Sign_language_A.svg.png" class="h-40 object-contain mx-auto" alt="Lletra A en llenguatge de signes"/><p class="mt-4 text-lg">La lletra \'A\' en Llengua de Signes Catalana (LSC).</p>',
    answer: '<b>SIGNIFICANT</b><br/>És la forma visual i gestual. La configuració específica de la mà que representa una lletra en el llenguatge de signes.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><div class="w-24 h-24 bg-green-500 rounded-full mx-auto"></div>',
    answer: '<b>SIGNIFICANT</b><br/>És la forma visual. El color verd que percebem, especialment en el context d\'un semàfor.',
    category: 'components'
  },
  
   // --- Significats ---
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"La idea d\'una planta perenne, amb tronc llenyós i branques."</p>',
    answer: '<b>SIGNIFICAT</b><br/>És el concepte mental, la idea abstracta i general que tots compartim sobre el que és un arbre.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"El concepte de llibertat, justícia i igualtat."</p>',
    answer: '<b>SIGNIFICAT</b><br/>És la idea abstracta que representa els valors d\'una república, associada a la bandera de França.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"La noció de perill o una advertència important."</p>',
    answer: '<b>SIGNIFICAT</b><br/>És el concepte abstracte d\'alerta, que pot ser representat per múltiples significants (una sirena, un color vermell, un senyal triangular).',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"El concepte d\'un mamífer felí, domesticat, de mida petita."</p>',
    answer: '<b>SIGNIFICAT</b><br/>És la definició o idea mental que correspon al significant "gat". No és un gat concret, sinó la idea de "gat".',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"La idea abstracta de l\'amor romàntic o l\'afecte profund."</p>',
    answer: '<b>SIGNIFICAT</b><br/>És el sentiment o concepte cultural que associem a símbols com un cor ❤️.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"El concepte d\'habitatge o lloc on viu la gent."</p>',
    answer: '<b>SIGNIFICAT</b><br/>És la idea mental que tenim quan sentim la paraula "casa" o veiem un pictograma d\'una casa.',
    category: 'components'
  },

  // --- Referents ---
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop" class="h-40 object-contain rounded-lg mx-auto" alt="Gat específic"/><p class="mt-4 text-lg">Aquest gat siamès en particular.</p>',
    answer: '<b>REFERENT</b><br/>És l\'objecte real i específic del món. No és la paraula "gat" ni la idea de "gat", sinó aquest ésser viu concret.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"La Torre Eiffel que es troba físicament a París."</p>',
    answer: '<b>REFERENT</b><br/>És l\'objecte físic, únic i existent en la realitat, al qual el nom "Torre Eiffel" apunta.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"La teva tassa de cafè, la que tens ara mateix a la taula."</p>',
    answer: '<b>REFERENT</b><br/>És l\'objecte tangible i particular. Es refereix a una tassa específica en un lloc i moment concrets.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"El planeta Mart, el quart del Sistema Solar."</p>',
    answer: '<b>REFERENT</b><br/>És el cos celeste real que existeix a l\'univers, independentment de com l\'anomenem o pensem en ell.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"La persona específica anomenada Rosalia, la cantant."</p>',
    answer: '<b>REFERENT</b><br/>És l\'individu real i existent al qual el nom (significant) i la idea que en tenim (significat) apunten.',
    category: 'components'
  },
  {
    content: '<p class="text-2xl mb-4">Analitza el següent element:</p><p class="text-3xl font-light leading-relaxed">"L\'exemplar del llibre \'El Quixot\' que tens a la teva prestatgeria."</p>',
    answer: '<b>REFERENT</b><br/>És l\'objecte físic i concret del món real, diferent de qualsevol altre exemplar.',
    category: 'components'
  },
  

  // =======================================================================
  // =========================       TYPES CARDS        ====================
  // =======================================================================
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🚻</div>',
    answer: '<b>ICONA</b><br/>Manté una relació de semblança. El pictograma imita les formes estilitzades d\'un home i una dona.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Veure fum a la llunyania.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa i real (causa-efecte). El fum és un indici de la presència de foc.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🕊️</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. El colom representa la pau per una convenció cultural, no per semblança física ni relació directa.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Unes petjades a la sorra.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa i real. Les petjades són un indici físic que algú o alguna cosa ha passat per allà.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">💍</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. L\'anell representa el matrimoni per una tradició cultural; no hi ha cap relació lògica o física.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Un retrat realista d\'una persona.</p>',
    answer: '<b>ICONA</b><br/>Manté una relació de semblança molt alta amb els trets físics de la persona retratada.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Un termòmetre marcant 39°C.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa. L\'altura del mercuri és un indici directe de la temperatura (i possiblement de febre).',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🛑</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. La forma octogonal i el color vermell signifiquen "aturar-se" per una convenció de trànsit internacional.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🗺️</div>',
    answer: '<b>ICONA</b><br/>Manté una relació de semblança. El mapa reprodueix la forma i la distribució espacial d\'un territori geogràfic.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Sentir un tro durant una tempesta.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa (causa-efecte). El tro és l\'indici sonor d\'un llamp, que és part de la tempesta.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">☯️</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. Representa conceptes filosòfics complexos (dualisme, equilibri) per una convenció cultural mil·lenària.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">La caiguda de les fulles dels arbres a la tardor.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa. La caiguda de les fulles és un indici natural de l\'arribada del fred i el canvi d\'estació.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">❤️</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. La forma estilitzada d\'un cor s\'associa culturalment a l\'amor, tot i no assemblar-se a l\'òrgan real.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Un diagrama esquemàtic del cor humà.</p>',
    answer: '<b>ICONA</b><br/>Manté una relació de semblança. Representa l\'estructura i les parts de l\'òrgan real, encara que sigui de forma simplificada.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Un somriure espontani.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa. Normalment, un somriure és un indici directe d\'un estat intern d\'alegria o felicitat.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">⚖️</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. La balança representa la justícia per una associació cultural i metafòrica amb l\'equilibri i la imparcialitat.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🖨️</div>',
    answer: '<b>ICONA</b><br/>Manté una relació de semblança. El pictograma s\'assembla a la forma d\'una impressora real.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><p class="text-3xl">Tenir el nas vermell i esternudar.</p>',
    answer: '<b>ÍNDEX</b><br/>Manté una relació directa. Són indicis o símptomes fisiològics d\'un refredat o una al·lèrgia.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🇨🇦</div>',
    answer: '<b>SÍMBOL</b><br/>És arbitrari. Els colors i la fulla d\'auró representen el país del Canadà per una convenció nacional, sense semblança física.',
    category: 'types'
  },
  {
    content: '<p class="text-2xl mb-4">Quin tipus de signe és?</p><div class="text-8xl">🗑️</div>',
    answer: '<b>ICONA</b><br/>Manté una relació de semblança. El pictograma és una representació visual simplificada que s\'assembla directament a una paperera real.',
    category: 'types'
  }
];