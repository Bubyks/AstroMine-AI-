export interface NewsItem {
  id: string;
  title: string;
  title_ru: string;
  source: string;
  date: string;
  category: "Mission" | "Discovery" | "Industry" | "Science" | "Policy";
  category_ru: string;
  summary: string;
  summary_ru: string;
  fullContent: string;
  fullContent_ru: string;
  image: string;
  tags: string[];
}

export const newsItems: NewsItem[] = [
  {
    id: "news-001",
    title: "NASA's OSIRIS-REx Returns Bennu Samples: First Detailed Analysis Reveals Rich Carbon Chemistry",
    title_ru: "OSIRIS-REx NASA возвращает образцы Bennu: первый детальный анализ выявил богатую углеродную химию",
    source: "NASA JPL",
    date: "2024-12-15",
    category: "Mission",
    category_ru: "Миссия",
    summary: "Scientists complete the first comprehensive analysis of samples from asteroid Bennu, revealing an unexpected abundance of organic compounds and hydrated silicates — strengthening the case for asteroid mining.",
    summary_ru: "Учёные завершили первый комплексный анализ образцов астероида Bennu, обнаружив неожиданное обилие органических соединений и гидратированных силикатов — что усиливает аргументы в пользу добычи на астероидах.",
    fullContent: `NASA's OSIRIS-REx mission has delivered results that are reshaping our understanding of asteroid composition and the economics of space resource extraction. The 121.6 grams of material retrieved from Bennu contain a remarkable concentration of carbon-rich compounds, including amino acid precursors, hydrated phyllosilicates, and magnetite.

**Key Findings:**
- **Organic content**: ~4.7% by mass — far exceeding pre-mission estimates
- **Water-bearing minerals**: Up to 11% hydrated silicates detected
- **Rare metals**: Trace concentrations of platinum-group elements confirmed
- **Age**: Sample material dates back ~4.5 billion years — pristine solar system material

The economic implications are significant. Bennu's surface composition suggests its interior could harbor substantial quantities of water ice, which when electrolyzed, provides hydrogen and oxygen — critical propellants for deep-space missions.

**AstroMine AI Analysis**: Our models project Bennu's accessible resource value at $1.2T, with water ice depots potentially reducing deep-space mission costs by 34–67% depending on extraction efficiency. Risk classification remains Low given the comprehensive mission data now available.

The sample return has also validated AI spectroscopic prediction models with 94% accuracy — a critical benchmark for future remote analysis of unvisited objects.`,
    fullContent_ru: `Миссия OSIRIS-REx NASA предоставила результаты, которые меняют наше понимание состава астероидов и экономики добычи космических ресурсов. 121,6 граммов материала, полученного с Bennu, содержат замечательную концентрацию углеродных соединений, включая прекурсоры аминокислот, гидратированные филлосиликаты и магнетит.

**Ключевые открытия:**
- **Содержание органики**: ~4,7% по массе — значительно превышает предмиссионные оценки
- **Водосодержащие минералы**: Обнаружено до 11% гидратированных силикатов
- **Редкие металлы**: Подтверждены следовые концентрации металлов платиновой группы
- **Возраст**: Материал образцов датируется ~4,5 млрд лет — первозданный материал Солнечной системы

Экономические последствия значительны. Состав поверхности Bennu указывает, что его недра могут содержать значительные количества водяного льда, который при электролизе даёт водород и кислород — критически важное топливо для дальних космических миссий.

**Анализ AstroMine AI**: Наши модели оценивают доступную ресурсную стоимость Bennu в $1,2T, при этом хранилища водяного льда могут снизить стоимость миссий на 34–67% в зависимости от эффективности добычи. Классификация риска остаётся «Низкая» благодаря обширным данным миссии.

Возврат образцов также подтвердил точность ИИ-моделей спектроскопического прогнозирования на 94% — критический ориентир для будущего дистанционного анализа.`,
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&q=80",
    tags: ["OSIRIS-REx", "Bennu", "Sample Return", "NASA"],
  },
  {
    id: "news-002",
    title: "ESA Announces Hera Mission Arrival at Dimorphos — Assessing DART Impact Aftermath",
    title_ru: "ESA объявляет о прибытии миссии Hera к Dimorphos — оценка последствий удара DART",
    source: "European Space Agency",
    date: "2025-01-08",
    category: "Mission",
    category_ru: "Миссия",
    summary: "ESA's Hera spacecraft reaches the Didymos binary system to study the crater left by NASA's DART impactor, providing unprecedented data on asteroid structural integrity — a key variable in mining feasibility.",
    summary_ru: "Аппарат ESA Hera достигает двойной системы Didymos для изучения кратера, оставленного ударником NASA DART, предоставляя беспрецедентные данные о структурной целостности астероида — ключевом параметре для осуществимости добычи.",
    fullContent: `The European Space Agency's Hera mission has successfully entered orbit around the Didymos–Dimorphos binary asteroid system, beginning the most detailed structural survey of a post-impact asteroid ever conducted.

**Mission Objectives:**
- Map the crater formed by DART's 2022 impact in high resolution
- Measure internal structure using radar and gravimetry
- Assess how impact redistributed surface regolith
- Characterize the binary system's orbital dynamics post-impact

**Why This Matters for Mining:**
Planetary defense and resource extraction share a critical knowledge gap: how do asteroids respond to kinetic energy? Hera's radar data will reveal whether Dimorphos has a solid or rubble-pile interior — the single most important factor in determining whether an object can be anchored to and excavated.

**Preliminary Findings:**
Initial radar sweeps suggest Dimorphos has a loosely consolidated rubble-pile structure with void ratios of 20–40%. This is actually favorable for mining — loose material is easier to process but requires novel anchoring techniques.

**AstroMine AI Assessment**: Our structural risk models, trained on analogous small-body data, predict a cohesion strength of 10–85 Pa for Dimorphos — consistent with rubble-pile asteroids. We recommend flagging this object for water extraction rather than metal extraction given the loose structure.`,
    fullContent_ru: `Миссия Hera Европейского космического агентства успешно вышла на орбиту вокруг двойной астероидной системы Didymos–Dimorphos, начав наиболее детальное структурное исследование астероида после удара, когда-либо проводившееся.

**Цели миссии:**
- Картирование кратера от удара DART 2022 года в высоком разрешении
- Измерение внутренней структуры с помощью радара и гравиметрии
- Оценка перераспределения поверхностного реголита после удара
- Характеризация орбитальной динамики двойной системы после удара

**Значение для добычи:**
Планетарная защита и добыча ресурсов разделяют критический пробел в знаниях: как астероиды реагируют на кинетическую энергию? Данные радара Hera покажут, имеет ли Dimorphos твёрдую или рыхлую внутреннюю структуру — важнейший фактор при определении возможности закрепления и раскопки объекта.

**Предварительные результаты:**
Начальные радарные зондирования указывают, что Dimorphos имеет рыхлую структуру «груды щебня» с долей пустот 20–40%. Это фактически благоприятно для добычи — рыхлый материал легче обрабатывать, но требуются новые техники закрепления.

**Оценка AstroMine AI**: Наши модели структурного риска предсказывают прочность сцепления 10–85 Па для Dimorphos — соответствует астероидам типа «груды щебня». Рекомендуем отметить этот объект для извлечения воды, а не металлов, учитывая рыхлую структуру.`,
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80",
    tags: ["Hera", "ESA", "Dimorphos", "DART", "Planetary Defense"],
  },
  {
    id: "news-003",
    title: "AstroForge Targets Psyche-Class Asteroid in First Commercial Mining Reconnaissance Mission",
    title_ru: "AstroForge нацеливается на астероид класса Psyche в первой коммерческой разведывательной миссии",
    source: "Space Industry Wire",
    date: "2025-02-01",
    category: "Industry",
    category_ru: "Индустрия",
    summary: "Mining startup AstroForge announces its Odin spacecraft is on course for a metal-rich M-type asteroid, marking the first dedicated commercial prospecting mission beyond Earth orbit.",
    summary_ru: "Горнодобывающий стартап AstroForge объявляет, что его аппарат Odin движется к металлическому астероиду M-типа — первая коммерческая разведывательная миссия за пределы орбиты Земли.",
    fullContent: `AstroForge, the California-based asteroid mining startup, has confirmed its Odin spacecraft is on a trajectory toward an undisclosed M-type (metallic) asteroid. This marks the first purely commercial deep-space prospecting mission, independent of any space agency contract.

**Mission Profile:**
- **Spacecraft**: Odin — a 100kg cubesat-class prospector
- **Target**: M-type near-Earth asteroid (designation withheld pending claim establishment)
- **Instruments**: Multispectral imager, thermal radiometer, synthetic aperture radar
- **Expected arrival**: Q3 2025
- **Budget**: ~$12M (publicly confirmed)

**What They're Looking For:**
M-type asteroids are the Holy Grail of space mining — they're thought to be fragments of differentiated planetesimal cores, composed primarily of iron-nickel alloys with traces of cobalt, platinum, and palladium. A single 500-meter M-type could theoretically contain more platinum than all of Earth's known reserves.

**Industry Implications:**
If Odin returns positive spectroscopic data, AstroForge plans to fast-track a follow-up extraction mission for 2028. This would require on-orbit refining technology that the company claims is already in development.

**AstroMine AI Commentary**: Our database flags 23 candidate M-type NEAs within AstroForge's likely operational envelope (Δv < 6 km/s). We estimate an 82% probability that their target is among the top-5 economically ranked objects in our catalog. Full analysis available to Mission-tier subscribers.`,
    fullContent_ru: `AstroForge, калифорнийский стартап по добыче на астероидах, подтвердил, что его аппарат Odin движется к нераскрытому металлическому астероиду M-типа. Это первая чисто коммерческая разведывательная миссия в дальнем космосе, независимая от контрактов космических агентств.

**Профиль миссии:**
- **Аппарат**: Odin — разведчик класса кубсат массой 100 кг
- **Цель**: Околоземный астероид M-типа (обозначение скрыто до оформления заявки)
- **Приборы**: Мультиспектральный имаджер, тепловой радиометр, РСА
- **Ожидаемое прибытие**: 3-й квартал 2025
- **Бюджет**: ~$12M (публично подтверждён)

**Что ищут:**
Астероиды M-типа — «Святой Грааль» космической добычи. Считается, что они являются фрагментами дифференцированных ядер планетезималей, состоящими преимущественно из сплавов железа и никеля со следами кобальта, платины и палладия. Один 500-метровый M-тип теоретически может содержать больше платины, чем все известные запасы Земли.

**Последствия для индустрии:**
Если Odin вернёт положительные спектроскопические данные, AstroForge планирует ускорить последующую миссию по добыче на 2028 год. Это потребует технологии орбитальной переработки, которая, по заявлению компании, уже разрабатывается.

**Комментарий AstroMine AI**: Наша база данных отмечает 23 кандидата M-типа NEA в вероятном операционном диапазоне AstroForge (Δv < 6 км/с). Мы оцениваем вероятность в 82%, что их цель входит в топ-5 экономически ранжированных объектов нашего каталога.`,
    image: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=800&q=80",
    tags: ["AstroForge", "Commercial Mining", "M-type", "Prospecting"],
  },
  {
    id: "news-004",
    title: "Apophis 2029 Flyby: Scientists Confirm Closest Approach Data — Mining Window Opens",
    title_ru: "Пролёт Apophis 2029: учёные подтвердили данные максимального сближения — окно для добычи открывается",
    source: "Planetary Science Journal",
    date: "2025-01-22",
    category: "Science",
    category_ru: "Наука",
    summary: "Radar refinements nail down Apophis's 2029 Earth flyby to within 31,600 km — closer than geostationary satellites. The event creates a unique, low-Δv mission opportunity for prospecting and potential extraction.",
    summary_ru: "Уточнённые радарные данные определили пролёт Apophis мимо Земли в 2029 году на расстоянии 31 600 км — ближе геостационарных спутников. Событие создаёт уникальную миссионную возможность с низким Δv для разведки и потенциальной добычи.",
    fullContent: `Updated orbital calculations using Goldstone and Arecibo radar data have confirmed that asteroid 99942 Apophis (S-type, ~370m diameter) will pass Earth at just 31,600 km on April 13, 2029 — the closest observed passage of a large asteroid in recorded history.

**Orbital Parameters (Refined):**
- **Closest approach**: 31,597 ± 12 km from Earth's center
- **Velocity at flyby**: 7.42 km/s relative to Earth
- **Angular size at closest approach**: ~2 arcminutes (visible to naked eye)
- **Post-flyby orbit change**: Significant perturbation due to Earth's gravity

**The Mining Opportunity:**
The 2029 flyby creates an extraordinary mission scenario. During closest approach, the Δv required to rendezvous with Apophis drops to approximately 3.2 km/s — well within the capability of conventional chemical propulsion. This is a once-in-a-generation prospecting window.

**Composition Estimates (Spectroscopy):**
Apophis is classified as Sq-type — transitional between ordinary chondrite (S) and primitive (Q). Expected composition:
- Olivine and pyroxene silicates: ~65%
- Iron-nickel alloy (metallic fraction): ~15%
- Troilite (FeS): ~8%
- Carbon compounds: ~7%
- Other: ~5%

**Estimated Value**: $2.9 trillion (total), with ~$1.1T in accessible iron-nickel at flyby proximity.

**AstroMine AI Risk Rating**: Medium. Structural unknowns remain due to limited radar penetration data. Gravity gradient near Earth during flyby may cause surface mass shedding — mission timing must account for debris environment.`,
    fullContent_ru: `Обновлённые орбитальные расчёты с использованием радаров Голдстоун и Аресибо подтвердили, что астероид 99942 Apophis (S-тип, ~370 м в диаметре) пролетит мимо Земли на расстоянии всего 31 600 км 13 апреля 2029 года — ближайший наблюдаемый пролёт крупного астероида в истории.

**Орбитальные параметры (уточнённые):**
- **Максимальное сближение**: 31 597 ± 12 км от центра Земли
- **Скорость при пролёте**: 7,42 км/с относительно Земли
- **Угловой размер при максимальном сближении**: ~2 угловые минуты (видим невооружённым глазом)
- **Изменение орбиты после пролёта**: Значительное возмущение из-за гравитации Земли

**Возможность для добычи:**
Пролёт 2029 года создаёт исключительный миссионный сценарий. При максимальном сближении Δv, необходимое для сближения с Apophis, снижается до ~3,2 км/с — в пределах возможностей обычной химической тяги. Это окно для разведки раз в поколение.

**Оценка состава (спектроскопия):**
Apophis классифицируется как Sq-тип — переходный между обыкновенным хондритом (S) и примитивным (Q). Ожидаемый состав:
- Силикаты оливина и пироксена: ~65%
- Сплав железо-никель (металлическая фракция): ~15%
- Троилит (FeS): ~8%
- Углеродные соединения: ~7%
- Прочее: ~5%

**Оценочная стоимость**: $2,9 трлн (всего), ~$1,1T доступного железо-никеля при пролёте.

**Рейтинг риска AstroMine AI**: Средний. Структурные неизвестные остаются из-за ограниченных данных радарного проникновения. Градиент гравитации вблизи Земли при пролёте может вызвать сход поверхностной массы — тайминг миссии должен учитывать обломочную среду.`,
    image: "https://images.unsplash.com/photo-1545516250-559b12d9aed0?w=800&q=80",
    tags: ["Apophis", "2029 Flyby", "NEA", "Mission Planning"],
  },
  {
    id: "news-005",
    title: "JAXA and Toyota Complete Water Electrolysis Demo on ISS — Enabling Space Resource Fuel Economy",
    title_ru: "JAXA и Toyota завершают демонстрацию электролиза воды на МКС — путь к космической топливной экономике",
    source: "JAXA / Toyota",
    date: "2024-11-30",
    category: "Science",
    category_ru: "Наука",
    summary: "A successful in-orbit demonstration of extracting hydrogen and oxygen from water via electrolysis brings the asteroid water economy one step closer to reality, validating a key link in the resource utilization chain.",
    summary_ru: "Успешная орбитальная демонстрация извлечения водорода и кислорода из воды методом электролиза приближает экономику астероидной воды к реальности, подтверждая ключевое звено в цепочке использования ресурсов.",
    fullContent: `The Japan Aerospace Exploration Agency (JAXA) in partnership with Toyota's Lunar Cruiser program has successfully demonstrated sustained water electrolysis aboard the International Space Station, producing stable hydrogen and oxygen fuel under microgravity conditions over a 30-day test period.

**Test Parameters:**
- **Duration**: 32 days continuous operation
- **Input**: 2.4 liters of water per day
- **Output**: ~270g H₂ + ~2,130g O₂ per day
- **Efficiency**: 87.3% — exceeding terrestrial benchmarks by 6%
- **Hardware mass**: 4.2 kg system

**Why This Is a Milestone:**
The "asteroid water economy" requires three components: (1) extraction of water from C-type asteroids or comets, (2) transport to a processing depot, (3) conversion to propellant. This demo validates step 3 at scale in space.

**Economic Model Implications:**
If water can be harvested from a C-type asteroid like Bennu (estimated 11% water content by mass) and processed using hardware like this, the cost of hydrogen propellant delivered to Earth orbit drops from ~$10,000/kg (Earth launch cost) to an estimated $800–$1,400/kg from asteroid sources within 10 years.

**AstroMine AI Projection**: Our economic models estimate that operational asteroid-water-to-fuel systems would reduce cost-per-kg-to-Mars by 41% compared to Earth-sourced propellant. 14 C-type and comet-class objects in our database score above 85 on our "Water Fuel Viability Index."`,
    fullContent_ru: `Японское агентство аэрокосмических исследований (JAXA) в партнёрстве с программой Toyota Lunar Cruiser успешно продемонстрировало устойчивый электролиз воды на борту Международной космической станции, производя стабильное водородно-кислородное топливо в условиях микрогравитации в течение 30-дневного тестового периода.

**Параметры теста:**
- **Длительность**: 32 дня непрерывной работы
- **Ввод**: 2,4 литра воды в день
- **Выход**: ~270 г H₂ + ~2 130 г O₂ в день
- **Эффективность**: 87,3% — превышает земные показатели на 6%
- **Масса оборудования**: система 4,2 кг

**Почему это веха:**
«Экономика астероидной воды» требует трёх компонентов: (1) извлечение воды из астероидов C-типа или комет, (2) транспортировка к перерабатывающему депо, (3) преобразование в топливо. Эта демонстрация подтверждает шаг 3 в масштабе в космосе.

**Экономические последствия:**
Если воду можно добывать с астероида C-типа, такого как Bennu (расчётное содержание воды 11% по массе), и обрабатывать подобным оборудованием, стоимость водородного топлива, доставленного на орбиту Земли, снижается с ~$10 000/кг (стоимость запуска с Земли) до ожидаемых $800–$1 400/кг из астероидных источников в течение 10 лет.

**Прогноз AstroMine AI**: Наши экономические модели оценивают, что действующие системы «астероидная-вода-в-топливо» снизят стоимость за кг до Марса на 41% по сравнению с земным топливом. 14 объектов C-типа и кометного класса в нашей базе набирают более 85 баллов по нашему «Индексу жизнеспособности водного топлива».`,
    image: "https://images.unsplash.com/photo-1541873676-a18131494184?w=800&q=80",
    tags: ["JAXA", "Toyota", "Water Electrolysis", "In-Situ Resource Utilization"],
  },
  {
    id: "news-006",
    title: "U.S. Space Resources Act: New Regulations Define Commercial Property Rights Beyond Earth Orbit",
    title_ru: "Закон США о космических ресурсах: новые правила определяют коммерческие права собственности за пределами орбиты Земли",
    source: "Commercial Space Policy Review",
    date: "2025-01-10",
    category: "Policy",
    category_ru: "Политика",
    summary: "A regulatory update clarifies that U.S. companies may own resources extracted from celestial bodies, extending existing law and providing the legal foundation that commercial mining ventures have been waiting for.",
    summary_ru: "Нормативное обновление уточняет, что компании США могут владеть ресурсами, извлечёнными из небесных тел, расширяя действующее законодательство и обеспечивая правовую основу для коммерческих горнодобывающих предприятий.",
    fullContent: `The U.S. Office of Space Commerce has released regulatory guidance that expands implementation of the 2015 U.S. Commercial Space Launch Competitiveness Act (CSLCA), providing clearer frameworks for resource ownership, liability, and international obligations.

**Key Regulatory Changes:**
1. **Ownership confirmation**: U.S. nationals may own resources extracted from asteroids, comets, or other celestial bodies — explicitly including water, metals, and volatiles
2. **Registration system**: New mandatory registry for commercial extraction claims beyond GEO
3. **Liability framework**: Companies must demonstrate minimum $500M in mission liability insurance
4. **International coordination**: State Department tasked with negotiating bilateral recognition treaties with ESA member states, Japan, and UAE
5. **Debris mitigation**: Post-mission disposal requirements now explicitly cover extraction hardware

**Industry Response:**
The announcement was welcomed by asteroid mining startups, with AstroForge, Karman+, and Deep Space Industries calling it "the legal bedrock we've been waiting for." Several venture capital firms indicated renewed interest in space resource investments.

**Remaining Ambiguities:**
Critics note the regulations still don't address orbital slot conflicts, resource exhaustion scenarios, or competing claims from non-U.S. operators. The Outer Space Treaty remains the baseline framework, and its prohibition on "national appropriation" creates ongoing legal tension.

**AstroMine AI Legal Index**: We rate the current regulatory environment as 6.2/10 for commercial readiness — improved from 4.1/10 in 2022. Our risk models now weight "regulatory risk" 18% lower for U.S.-based mining ventures targeting objects within 3 AU.`,
    fullContent_ru: `Управление космической коммерции США опубликовало нормативное руководство, расширяющее реализацию Закона о конкурентоспособности коммерческих космических запусков (CSLCA) 2015 года, обеспечивая более чёткие рамки для владения ресурсами, ответственности и международных обязательств.

**Ключевые нормативные изменения:**
1. **Подтверждение собственности**: Граждане США могут владеть ресурсами, извлечёнными из астероидов, комет и других небесных тел — явно включая воду, металлы и летучие вещества
2. **Система регистрации**: Новый обязательный реестр коммерческих заявок на добычу за пределами ГСО
3. **Рамки ответственности**: Компании должны иметь минимум $500M страхования ответственности миссий
4. **Международная координация**: Госдепартаменту поручено вести переговоры о двусторонних договорах с государствами-членами ESA, Японией и ОАЭ
5. **Снижение засорения**: Требования к утилизации после миссии теперь явно охватывают добывающее оборудование

**Реакция индустрии:**
Объявление приветствовали стартапы по добыче на астероидах — AstroForge, Karman+ и Deep Space Industries назвали это «правовой основой, которую мы ждали». Несколько венчурных фондов выразили возобновлённый интерес к инвестициям в космические ресурсы.

**Оставшиеся неясности:**
Критики отмечают, что правила до сих пор не решают конфликты орбитальных позиций, сценарии исчерпания ресурсов или конкурирующие заявки от неамериканских операторов. Договор о космическом пространстве остаётся базовой основой, а его запрет на «национальное присвоение» создаёт продолжающуюся правовую напряжённость.

**Правовой индекс AstroMine AI**: Мы оцениваем текущую нормативную среду на 6,2/10 для коммерческой готовности — рост с 4,1/10 в 2022 году. Наши модели рисков теперь оценивают «нормативный риск» на 18% ниже для американских горнодобывающих предприятий, нацеленных на объекты в пределах 3 а.е.`,
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&q=80",
    tags: ["Policy", "Space Law", "Commercial Rights", "Regulation"],
  },
  {
    id: "news-007",
    title: "SpaceX Starship Refueling Demo Unlocks Deep Asteroid Belt Access for the First Time",
    title_ru: "Демонстрация дозаправки Starship SpaceX открывает доступ к поясу астероидов впервые в истории",
    source: "SpaceX / Ars Technica",
    date: "2025-02-05",
    category: "Industry",
    category_ru: "Индустрия",
    summary: "SpaceX successfully transfers 10 tonnes of liquid oxygen between two Starship vehicles in orbit, demonstrating in-space refueling that dramatically expands the economic reach of commercial missions to the main asteroid belt.",
    summary_ru: "SpaceX успешно перекачивает 10 тонн жидкого кислорода между двумя Starship на орбите, демонстрируя космическую дозаправку, которая радикально расширяет экономическую досягаемость коммерческих миссий к основному поясу астероидов.",
    fullContent: `SpaceX has confirmed a successful orbital propellant transfer test, moving approximately 10 tonnes of liquid oxygen between two Starship upper stages in low Earth orbit. This milestone, achieved on Flight 12 of the Starship integrated system, fundamentally changes the economics of deep-space missions.

**Technical Achievement:**
- **Propellant transferred**: ~10,000 kg LOX in 47 minutes
- **Transfer efficiency**: 96.2% (minimal boiloff)
- **Altitude**: 380 km circular orbit
- **Next milestone**: Full methane + LOX transfer (Q2 2025 target)

**Why the Asteroid Belt Just Got Closer:**
Before orbital refueling, reaching main-belt objects (2.2–3.2 AU) required dedicated heavy-lift missions costing $2–5B+. With Starship refueling established:

| Mission Type | Pre-Refueling Cost | Post-Refueling Cost | Reduction |
|---|---|---|---|
| Main Belt Prospecting | ~$1.8B | ~$340M | 81% |
| Near-Earth Extraction | ~$600M | ~$110M | 82% |
| Return Mission | ~$2.2B | ~$480M | 78% |

**Newly Accessible Objects:**
Our models flag 47 main-belt metallic asteroids now within economic reach of Starship-class missions — including 16 Psyche-class objects previously considered commercially infeasible.

**AstroMine AI Market Outlook**: This single technical achievement expands our Total Addressable Market by ~$180T in accessible asteroid resources. We are updating Economic Viability ratings for 312 catalogued objects to reflect the new mission cost baseline.`,
    fullContent_ru: `SpaceX подтвердил успешный орбитальный тест перекачки топлива, переместив примерно 10 тонн жидкого кислорода между двумя верхними ступенями Starship на низкой околоземной орбите. Эта веха, достигнутая на 12-м полёте интегрированной системы Starship, фундаментально меняет экономику миссий в дальний космос.

**Техническое достижение:**
- **Перекачано топлива**: ~10 000 кг LOX за 47 минут
- **Эффективность перекачки**: 96,2% (минимальное испарение)
- **Высота**: 380 км круговая орбита
- **Следующая веха**: Полная перекачка метан + LOX (цель — 2-й квартал 2025)

**Почему пояс астероидов стал ближе:**
До орбитальной дозаправки достижение объектов основного пояса (2,2–3,2 а.е.) требовало специализированных тяжёлых миссий стоимостью $2–5B+. С установленной дозаправкой Starship:

| Тип миссии | Стоимость до дозаправки | Стоимость после дозаправки | Снижение |
|---|---|---|---|
| Разведка основного пояса | ~$1,8B | ~$340M | 81% |
| Добыча на околоземных | ~$600M | ~$110M | 82% |
| Возвратная миссия | ~$2,2B | ~$480M | 78% |

**Новые доступные объекты:**
Наши модели отмечают 47 металлических астероидов основного пояса, теперь доступных экономически для миссий класса Starship — включая 16 объектов класса Psyche, ранее считавшихся коммерчески нецелесообразными.

**Рыночный прогноз AstroMine AI**: Это единственное техническое достижение расширяет наш Total Addressable Market на ~$180T доступных астероидных ресурсов. Мы обновляем рейтинги экономической жизнеспособности для 312 каталогизированных объектов.`,
    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=800&q=80",
    tags: ["SpaceX", "Starship", "Orbital Refueling", "Deep Space Access"],
  },
  {
    id: "news-008",
    title: "Comet Interceptor Mission Approved: ESA to Study a Pristine Interstellar Visitor",
    title_ru: "Миссия Comet Interceptor одобрена: ESA изучит первозданного межзвёздного гостя",
    source: "ESA Science",
    date: "2024-12-20",
    category: "Discovery",
    category_ru: "Открытие",
    summary: "ESA's Comet Interceptor enters final development phase, targeting an as-yet-undiscovered long-period comet or interstellar object — offering humanity's first look at truly pristine outer solar system material.",
    summary_ru: "Comet Interceptor ESA входит в финальную фазу разработки, нацеливаясь на ещё не открытую долгопериодическую комету или межзвёздный объект — предоставляя человечеству первый взгляд на первозданный материал внешней Солнечной системы.",
    fullContent: `The European Space Agency has confirmed full funding and development approval for the Comet Interceptor mission, scheduled to launch in 2029 aboard an Ariane 6 rocket. Unlike previous comet missions with known targets, Comet Interceptor will park at the Sun-Earth L2 Lagrange point and wait for a suitable target — an undiscovered dynamically new comet or potentially an interstellar object.

**Mission Architecture:**
- **Main spacecraft (A)**: ESA-built, carries most instruments, makes closest approach
- **Probes B1 and B2**: Sub-spacecraft deployed weeks before encounter for multi-point measurements
- **Launch**: 2029 (co-launch with ESA's ARIEL exoplanet mission)
- **Standby duration**: 2–4 years awaiting a suitable target

**Scientific Objectives:**
1. Characterize the surface and near-nucleus environment of a pristine comet
2. Measure volatile ice composition (H₂O, CO₂, CO, CH₄) — key mining targets
3. Image nucleus shape and activity patterns
4. Determine dust-to-gas ratio and particle size distribution

**Resource Prospecting Value:**
Long-period and interstellar comets may have compositional signatures radically different from short-period comets in our catalog. If Comet Interceptor encounters an interstellar object (like 'Oumuamua or Borisov), the material data would be transformative for understanding the distribution of resources across the galaxy.

**AstroMine AI Forecast**: C-type comets we've modeled average 12% water ice, 3% CO₂, and 0.8% organic compounds by accessible surface mass. A pristine long-period comet could exceed these values by 40–200% based on outer solar system accretion models. We will update our comet database in real-time as Comet Interceptor data arrives.`,
    fullContent_ru: `Европейское космическое агентство подтвердило полное финансирование и одобрение разработки миссии Comet Interceptor, запланированной к запуску в 2029 году на ракете Ariane 6. В отличие от предыдущих кометных миссий с известными целями, Comet Interceptor припаркуется в точке Лагранжа L2 Солнце-Земля и будет ждать подходящую цель — неоткрытую динамически новую комету или потенциально межзвёздный объект.

**Архитектура миссии:**
- **Основной аппарат (A)**: Построен ESA, несёт большинство приборов, совершает максимальное сближение
- **Зонды B1 и B2**: Суб-аппараты, развёрнутые за недели до встречи для многоточечных измерений
- **Запуск**: 2029 (совместный запуск с миссией ARIEL ESA по экзопланетам)
- **Время ожидания**: 2–4 года в ожидании подходящей цели

**Научные цели:**
1. Характеризация поверхности и околоядерной среды первозданной кометы
2. Измерение состава летучих льдов (H₂O, CO₂, CO, CH₄) — ключевые цели добычи
3. Получение изображений формы ядра и паттернов активности
4. Определение соотношения пыли к газу и распределения размеров частиц

**Ценность для разведки ресурсов:**
Долгопериодические и межзвёздные кометы могут иметь композиционные сигнатуры, радикально отличающиеся от короткопериодических комет в нашем каталоге. Если Comet Interceptor встретит межзвёздный объект (как Оумуамуа или Борисов), данные о материале будут трансформационными для понимания распределения ресурсов по галактике.

**Прогноз AstroMine AI**: Кометы C-типа в наших моделях содержат в среднем 12% водяного льда, 3% CO₂ и 0,8% органических соединений по доступной поверхностной массе. Первозданная долгопериодическая комета может превысить эти значения на 40–200% на основе моделей аккреции внешней Солнечной системы.`,
    image: "https://images.unsplash.com/photo-1614314107768-6018061b5b72?w=800&q=80",
    tags: ["ESA", "Comet Interceptor", "Pristine Comets", "Interstellar"],
  },
];
