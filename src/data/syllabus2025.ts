import { Subject, SyllabusUnit } from '../types';

export interface SubjectWeightage {
  subject: Subject;
  mcqCount: number;
  percentage: number;
  color: string;
}

export const MDCAT_2026_WEIGHTAGE: SubjectWeightage[] = [
  { subject: 'Biology', mcqCount: 81, percentage: 45, color: 'emerald' },
  { subject: 'Chemistry', mcqCount: 45, percentage: 25, color: 'blue' },
  { subject: 'Physics', mcqCount: 36, percentage: 20, color: 'amber' },
  { subject: 'English', mcqCount: 9, percentage: 5, color: 'purple' },
  { subject: 'Logical Reasoning', mcqCount: 9, percentage: 5, color: 'rose' },
];

export const MDCAT_2025_WEIGHTAGE = MDCAT_2026_WEIGHTAGE;

export const SYLLABUS_2026_UNITS: SyllabusUnit[] = [
  // --- BIOLOGY (68 MCQs - 34%) ---
  {
    subject: 'Biology',
    unitNumber: 1,
    title: 'Cell Structure and Function',
    topics: [
      'Structure of plant and animal cells',
      'Fluid Mosaic Model of Plasma Membrane & transport mechanisms',
      'Endoplasmic Reticulum, Golgi Complex, Lysosomes (Lysosomal storage diseases)',
      'Mitochondria and Plastids (Chloroplast structure & function)',
      'Ribosomes, Centrioles & Cytoskeleton (Microtubules, Microfilaments, Intermediate filaments)',
      'Prokaryotic vs Eukaryotic Cell Comparison'
    ],
    mcqCount: 5,
    weightagePct: '7.3%'
  },
  {
    subject: 'Biology',
    unitNumber: 2,
    title: 'Biological Molecules',
    topics: [
      'Carbohydrates: Monosaccharides, Oligosaccharides, Polysaccharides (Starch, Glycogen, Cellulose)',
      'Proteins: Amino acid structure, peptide bond, Primary to Quaternary structures',
      'Lipids: Acylglycerols, Phospholipids, Terpenoids, Steroids',
      'Nucleic Acids: Structure of DNA & RNA types (mRNA, tRNA, rRNA)',
      'Water: Properties of water (Heat capacity, surface tension, solvent power)'
    ],
    mcqCount: 5,
    weightagePct: '7.3%'
  },
  {
    subject: 'Biology',
    unitNumber: 3,
    title: 'Enzymes',
    topics: [
      'Chemical nature of enzymes, Active site, Apoenzyme & Holoenzyme',
      'Mechanism of enzyme action: Lock and Key vs Induced Fit Model',
      'Factors affecting enzyme activity: pH, Temperature, Substrate concentration, Enzyme concentration',
      'Enzyme Inhibitors: Reversible (Competitive & Non-competitive) vs Irreversible'
    ],
    mcqCount: 4,
    weightagePct: '5.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 4,
    title: 'Bioenergetics',
    topics: [
      'Photosynthesis: Light-dependent reactions (Z-scheme, Photophosphorylation, Non-cyclic & Cyclic)',
      'Light-independent reactions (Calvin Cycle / C3 pathway)',
      'Role of pigments (Chlorophyll a, b, Carotenoids) and absorption spectra',
      'Cellular Respiration: Glycolysis, Oxidation of Pyruvate, Krebs Cycle, Electron Transport Chain',
      'Anaerobic Respiration: Alcoholic and Lactic acid fermentation'
    ],
    mcqCount: 6,
    weightagePct: '8.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 5,
    title: 'Acellular Life / Viruses',
    topics: [
      'Discovery and characteristics of viruses',
      'Structure of Bacteriophages and HIV (Retrovirus)',
      'Lytic and Lysogenic cycles of Bacteriophage',
      'Viral diseases: Hepatitis (A, B, C), Polio, Influenza, HIV/AIDS'
    ],
    mcqCount: 3,
    weightagePct: '4.4%'
  },
  {
    subject: 'Biology',
    unitNumber: 6,
    title: 'Prokaryotes / Bacteria',
    topics: [
      'Structure of bacterial cell: Cell wall (Peptidoglycan, Gram-positive vs Gram-negative), Capsule, Flagella, Pili',
      'Nutrition in bacteria (Autotrophic, Heterotrophic, Saprophytic)',
      'Respiration in bacteria (Aerobic, Anaerobic, Facultative)',
      'Reproduction: Binary fission and Genetic recombination (Conjugation, Transformation, Transduction)',
      'Control of bacteria: Physical and chemical methods, Antibiotics & resistance'
    ],
    mcqCount: 4,
    weightagePct: '5.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 7,
    title: 'Diversity Among Animals / Kingdom Animalia',
    topics: [
      'General characteristics and classification of Invertebrate Phyla (Porifera to Echinodermata)',
      'Chordates: Subphyla and Vertebrate classes (Pisces, Amphibia, Reptilia, Aves, Mammalia)',
      'Diploblastic and Triploblastic organization, Coelom types (Acoelomate, Pseudocoelomate, Coelomate)'
    ],
    mcqCount: 4,
    weightagePct: '5.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 8,
    title: 'Form & Function in Plants',
    topics: [
      'Uptake of water and minerals (Apoplast, Symplast, Vacuolar pathways)',
      'Transpiration and factors affecting rate of transpiration',
      'Mechanism of translocation in Phloem (Pressure Flow Hypothesis)',
      'Plant hormones: Auxins, Gibberellins, Cytokinins, Abscisic acid, Ethylene'
    ],
    mcqCount: 4,
    weightagePct: '5.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 9,
    title: 'Human Physiology - Digestion & Respiration',
    topics: [
      'Digestive system of humans: Oral cavity, Stomach, Small & Large Intestine',
      'Digestive enzymes and hormones (Gastrin, Secretin, CCK)',
      'Respiratory system: Trachea, Bronchi, Alveoli, Respiratory membrane',
      'Transport of oxygen & carbon dioxide (Oxyhemoglobin curve, Bohr effect, Chloride shift)'
    ],
    mcqCount: 6,
    weightagePct: '8.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 10,
    title: 'Human Physiology - Circulation & Immunity',
    topics: [
      'Human Heart structure, Cardiac Cycle, ECG, Cardiac output',
      'Blood vessels (Arteries, Veins, Capillaries) & Lymphatic system',
      'Blood composition (Plasma, Red Blood Cells, White Blood Cells, Platelets)',
      'Immunity: Innate (1st & 2nd line of defense) vs Acquired immunity (Humoral B-cells & Cell-mediated T-cells), Vaccines'
    ],
    mcqCount: 6,
    weightagePct: '8.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 11,
    title: 'Homeostasis & Excretion',
    topics: [
      'Concept of Homeostasis: Feedback loops (Positive & Negative)',
      'Osmoregulation in plants & animals (Osmoconformers vs Osmoregulators)',
      'Excretory products (Ammonia, Urea, Uric Acid)',
      'Human Urinary system: Kidney anatomy & Nephron detailed structure & function (Ultrafiltration, Reabsorption, Secretion)',
      'Counter-current multiplier mechanism & ADH/Aldosterone regulation'
    ],
    mcqCount: 5,
    weightagePct: '7.3%'
  },
  {
    subject: 'Biology',
    unitNumber: 12,
    title: 'Support and Movement',
    topics: [
      'Human Skeleton: Axial (Skull, Vertebral column, Rib cage) and Appendicular (Girdles, Limbs)',
      'Structure of Bone and Cartilage types',
      'Joints classification: Fibrous, Cartilaginous, Synovial joints',
      'Sliding Filament Theory of Muscle Contraction (Actin, Myosin, Troponin, Tropomyosin, Ca2+ role)',
      'Skeletal muscle disorders: Tetany, Cramp, Osteoporosis, Arthritis'
    ],
    mcqCount: 5,
    weightagePct: '7.3%'
  },
  {
    subject: 'Biology',
    unitNumber: 13,
    title: 'Nervous & Chemical Coordination',
    topics: [
      'Structure and types of Neurons (Sensory, Motor, Interneurons)',
      'Nerve Impulse: Resting Membrane Potential (-70mV) and Action Potential (+30mV, Depolarization & Repolarization)',
      'Synapse transmission and Neurotransmitters (Acetylcholine, Dopamine)',
      'Central Nervous System (Brain regions & Spinal Cord) & Peripheral Nervous System',
      'Endocrine glands: Pituitary, Thyroid, Parathyroid, Adrenal, Pancreas, Gonads and their hormones'
    ],
    mcqCount: 6,
    weightagePct: '8.8%'
  },
  {
    subject: 'Biology',
    unitNumber: 14,
    title: 'Reproduction & Inheritance / Genetics',
    topics: [
      'Male and Female reproductive systems in humans',
      'Spermatogenesis, Oogenesis & Menstrual cycle phases and hormonal regulation',
      'Mendelian inheritance: Monohybrid cross, Dihybrid cross, Law of Segregation & Independent Assortment',
      'Non-Mendelian inheritance: Incomplete dominance, Codominance, Multiple alleles (ABO blood groups)',
      'Sex-linked inheritance (Hemophilia, Color blindness) & Sex Determination'
    ],
    mcqCount: 5,
    weightagePct: '7.3%'
  },

  // --- CHEMISTRY (54 MCQs - 27%) ---
  {
    subject: 'Chemistry',
    unitNumber: 1,
    title: 'Fundamental Concepts & Stoichiometry',
    topics: [
      'Mole concept, Avogadro\'s number (6.022 x 10^23), Molar volume of gases (22.414 dm3)',
      'Percentage composition, Empirical formula & Molecular formula calculations',
      'Stoichiometric calculations based on balanced chemical equations',
      'Limiting Reactant determination & Theoretical vs Percentage Yield'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 2,
    title: 'Atomic Structure',
    topics: [
      'Discovery of Subatomic particles, Rutherford & Bohr\'s Atomic Models',
      'Quantum numbers (n, l, m, s) and atomic orbitals shape (s, p, d)',
      'Electronic configuration rules: Aufbau principle, Pauli\'s exclusion principle, Hund\'s rule',
      'Spectrum of Hydrogen (Lyman, Balmer, Paschen, Brackett, Pfund series)'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 3,
    title: 'Gases, Liquids and Solids',
    topics: [
      'Gas Laws: Boyle\'s, Charles\'s, Avogadro\'s & Ideal Gas Equation (PV = nRT)',
      'Dalton\'s Law of Partial Pressures & Graham\'s Law of Diffusion/Effusion',
      'Kinetic Molecular Theory of gases & deviations from ideal behavior (Van der Waals equation)',
      'Intermolecular forces in liquids: Hydrogen bonding, Dipole-dipole, London dispersion',
      'Vapor pressure, Boiling point, Surface tension, Viscosity',
      'Crystalline vs Amorphous solids, Unit cell, Lattice energy & Isomorphism/Polymorphism'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 4,
    title: 'Chemical Equilibrium',
    topics: [
      'Reversible reactions & Dynamic equilibrium',
      'Law of Mass Action, Equilibrium Constant expressions (Kc, Kp, Kx, Kc to Kp conversion)',
      'Le Chatelier\'s Principle: Effect of Concentration, Pressure, Volume, Temperature & Catalyst',
      'Ionic Equilibrium: Acids & Bases (Arrhenius, Bronsted-Lowry, Lewis concepts), pH & pOH',
      'Buffer solutions & Buffer capacity, Solubility product constant (Ksp) & Common Ion Effect'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 5,
    title: 'Reaction Kinetics & Energetics',
    topics: [
      'Rate of chemical reaction, Rate law, Order of reaction & Rate constant (k)',
      'Factors affecting reaction rate: Concentration, Temperature, Surface area, Catalyst',
      'Activation Energy (Ea) & Arrhenius equation concept',
      'Thermochemistry: Enthalpy change (ΔH), Exothermic vs Endothermic reactions',
      'Standard Enthalpy of Formation, Combustion, Neutralization, Solution',
      'Hess\'s Law of Constant Heat Summation & Born-Haber cycle'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 6,
    title: 'Electrochemistry',
    topics: [
      'Oxidation state rules & Balancing redox equations',
      'Electrolytic cells & Faraday\'s Laws of Electrolysis',
      'Galvanic / Voltaic cells, Standard Hydrogen Electrode (SHE), Electrochemical Series',
      'Standard Electrode Potential (E°cell = E°cathode - E°anode) & Nernst Equation basics',
      'Batteries & Corrosion protection'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 7,
    title: 'Chemical Bonding',
    topics: [
      'Ionic, Covalent and Coordinate covalent bonds',
      'Electronegativity difference & Bond Polarity / Dipole Moment',
      'VSEPR Theory: Molecular geometry shapes (Linear, Trigonal planar, Tetrahedral, Trigonal bipyramidal, Octahedral)',
      'Valence Bond Theory (VBT) & Hybridization (sp, sp2, sp3)',
      'Molecular Orbital Theory (MOT): Sigma & Pi bonds, Bond order, Paramagnetism of O2'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 8,
    title: 's and p Block Elements',
    topics: [
      'Periodicity of physical properties: Atomic radius, Ionization Energy, Electron Affinity, Electronegativity',
      'Group 1 & Group 2 elements: Reactions with water, oxygen, halogens, carbonates & nitrates stability',
      'Group 13 to Group 17 trends: Hydrides, Oxides, Halides properties'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 9,
    title: 'Transition Elements (d-block)',
    topics: [
      'General characteristics of d-block transition elements: Variable oxidation states, Catalytic activity, Colored ion formation, Complex ion formation',
      'Nomenclature & Geometry of Coordination Complexes (Ligands, Coordination number)',
      'Potassium Dichromate (K2Cr2O7) & Potassium Permanganate (KMnO4) redox reactions'
    ],
    mcqCount: 3,
    weightagePct: '5.6%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 10,
    title: 'Fundamental Principles of Organic Chemistry & Hydrocarbons',
    topics: [
      'Classification & Functional groups in organic chemistry',
      'Isomerism: Structural Isomerism (Chain, Position, Functional, Metamerism) & Stereoisomerism (Cis-Trans / Geometrical)',
      'Hybridization in Carbon (sp3 in alkanes, sp2 in alkenes, sp in alkynes, Resonance in Benzene)',
      'Alkanes: Substitution reactions (Halogenation mechanism - free radical)',
      'Alkenes: Electrophilic Addition (Markovnikov\'s Rule, Anti-Markovnikov addition, Ozonolysis)',
      'Benzene: Structure, Stability, Electrophilic Aromatic Substitution (Nitration, Sulfonation, Halogenation, Friedel-Crafts)'
    ],
    mcqCount: 6,
    weightagePct: '11.1%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 11,
    title: 'Alkyl Halides, Alcohols & Phenols',
    topics: [
      'Alkyl Halides: Classification, Nucleophilic Substitution Mechanisms (SN1 vs SN2), Elimination (E1 vs E2)',
      'Grignard Reagents: Preparation & Synthetic applications',
      'Alcohols: Primary, Secondary, Tertiary classification & reactions (Lucas Test, Oxidation, Dehydration)',
      'Phenols: Acidity of Phenol vs Alcohols, Electrophilic substitution in phenol (Nitration, Bromination)'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Chemistry',
    unitNumber: 12,
    title: 'Aldehydes, Ketones & Carboxylic Acids',
    topics: [
      'Structure of Carbonyl group & Reactivity comparison',
      'Nucleophilic Addition Reactions (Addition of HCN, NaHSO3, Grignard, Ammonia derivatives)',
      'Distinguishing Tests: Tollen\'s Test, Fehling\'s Test, Iodoform Test (Haloform Reaction)',
      'Carboxylic Acids: Acidity, Esterification, Amide formation, Reduction'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },

  // --- PHYSICS (54 MCQs - 27%) ---
  {
    subject: 'Physics',
    unitNumber: 1,
    title: 'Physical Quantities and Measurements',
    topics: [
      'SI Base and Derived units, Supplementary units (Radian, Steradian)',
      'Dimensions of physical quantities & Dimensional analysis applications and limitations',
      'Errors and Uncertainties: Random vs Systematic errors, Combination of uncertainties'
    ],
    mcqCount: 3,
    weightagePct: '5.6%'
  },
  {
    subject: 'Physics',
    unitNumber: 2,
    title: 'Vectors and Equilibrium',
    topics: [
      'Vector addition by rectangular components, Unit vectors, Position vector',
      'Dot Product (Scalar product) & Cross Product (Vector product) properties & applications',
      'Torque / Moment of Force & Equilibrium conditions (1st & 2nd condition of equilibrium)'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Physics',
    unitNumber: 3,
    title: 'Motion and Force',
    topics: [
      'Displacement, Velocity, Acceleration, Equations of Motion for uniform acceleration',
      'Newton\'s Laws of Motion & Momentum conservation (Elastic and Inelastic collisions in 1D & 2D)',
      'Impulse and Force-Time graph',
      'Projectile Motion: Height, Time of flight, Horizontal Range, Maximum range angle (45°)'
    ],
    mcqCount: 6,
    weightagePct: '11.1%'
  },
  {
    subject: 'Physics',
    unitNumber: 4,
    title: 'Work, Energy and Power',
    topics: [
      'Work done by Constant & Variable force',
      'Work-Energy Theorem, Kinetic Energy & Potential Energy (Gravitational & Elastic)',
      'Absolute Potential Energy, Escape Velocity derivation & formula (ve = sqrt(2gR))',
      'Power definition (P = F . v) & Energy conversion efficiency'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Physics',
    unitNumber: 5,
    title: 'Circular Motion & Gravitation',
    topics: [
      'Angular displacement, Angular velocity, Angular acceleration, Linear vs Angular relations (v = rω, a = rα)',
      'Centripetal Force & Acceleration (fc = mv^2/r = mrω^2)',
      'Newton\'s Law of Universal Gravitation & Orbital velocity of satellites'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Physics',
    unitNumber: 6,
    title: 'Oscillations and Waves',
    topics: [
      'Simple Harmonic Motion (SHM): Mass-spring system, Simple pendulum time period (T = 2π sqrt(L/g))',
      'Energy conservation in SHM (KE + PE = Constant)',
      'Transverse and Longitudinal waves, Wave equation (v = fλ), Speed of sound in gases & Laplace correction',
      'Interference, Stationary waves in stretched strings & Organ pipes (Nodes & Antinodes)',
      'Doppler Effect: Frequency shift formula for moving source/observer'
    ],
    mcqCount: 6,
    weightagePct: '11.1%'
  },
  {
    subject: 'Physics',
    unitNumber: 7,
    title: 'Thermodynamics',
    topics: [
      'Thermal equilibrium, Temperature scale conversions',
      'Internal Energy & First Law of Thermodynamics (ΔQ = ΔU + W) in Isothermal, Isobaric, Isochoric, Adiabatic processes',
      'Molar specific heats of gas (Cp - Cv = R)',
      'Second Law of Thermodynamics, Carnot Engine & Efficiency formula (η = 1 - T2/T1)'
    ],
    mcqCount: 4,
    weightagePct: '7.4%'
  },
  {
    subject: 'Physics',
    unitNumber: 8,
    title: 'Electrostatics',
    topics: [
      'Coulomb\'s Law in vacuum and dielectric medium',
      'Electric field intensity (E = F/q = kQ/r^2), Field lines',
      'Gauss\'s Law & Applications (Field due to infinite sheet, charged sphere)',
      'Electric Potential (V = kQ/r) & Potential gradient (E = -ΔV/Δr)',
      'Capacitors: Capacitance formula, Parallel plate capacitor, Series & Parallel combination, Energy stored in capacitor'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Physics',
    unitNumber: 9,
    title: 'Current Electricity',
    topics: [
      'Electric Current, Ohm\'s Law, Resistance, Resistivity & Temperature coefficient of resistance',
      'Resistors in Series & Parallel combinations',
      'Electrical Power & Energy (P = VI = I^2 R = V^2 / R)',
      'Electromotive Force (EMF) & Internal resistance (E = V + Ir)',
      'Kirchhoff\'s Rules (Current Law KCL & Voltage Law KVL), Wheatstone Bridge & Potentiometer'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Physics',
    unitNumber: 10,
    title: 'Electromagnetism & AC Circuits',
    topics: [
      'Magnetic field due to current carrying conductor, Force on moving charge in magnetic field (F = qvB sinθ), Lorentz Force',
      'Magnetic flux & Ampere\'s Law',
      'Faraday\'s Law of Electromagnetic Induction & Lenz\'s Law',
      'Self Induction & Mutual Induction (Henry unit)',
      'Alternating Current (AC): RMS voltage & current (Vrms = V0 / sqrt(2)), AC through Resistor, Capacitor & Inductor',
      'Resonance in RLC Series circuit'
    ],
    mcqCount: 6,
    weightagePct: '11.1%'
  },
  {
    subject: 'Physics',
    unitNumber: 11,
    title: 'Modern Physics & Atomic Spectra',
    topics: [
      'Photoelectric Effect & Einstein\'s photoelectric equation (E = hf = W + KEmax)',
      'De Broglie hypothesis & Wave-Particle duality (λ = h/p)',
      'X-rays production & Spectrum (Continuous & Characteristic X-rays)',
      'Bohr\'s Atomic Model energy levels for Hydrogen & Line spectra',
      'Lasers: Stimulated emission, Population inversion'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },
  {
    subject: 'Physics',
    unitNumber: 12,
    title: 'Nuclear Physics',
    topics: [
      'Structure of Nucleus, Mass Defect & Binding Energy formula (ΔE = Δm c^2)',
      'Radioactivity: Alpha, Beta, Gamma decays & properties',
      'Radioactive decay law & Half-life formula (N = N0 (1/2)^n, T1/2 = 0.693 / λ)',
      'Nuclear Fission & Fusion reactions'
    ],
    mcqCount: 5,
    weightagePct: '9.2%'
  },

  // --- ENGLISH (18 MCQs - 9%) ---
  {
    subject: 'English',
    unitNumber: 1,
    title: 'High-Yield Vocabulary & Synonyms/Antonyms',
    topics: [
      'PMDC Official MDCAT 2026 High-Yield Word List',
      'Contextual vocabulary usage in medical passages',
      'Synonyms and Antonyms selection'
    ],
    mcqCount: 5,
    weightagePct: '27.7%'
  },
  {
    subject: 'English',
    unitNumber: 2,
    title: 'Grammar & Usage Rules',
    topics: [
      'Subject-Verb Agreement rules and tricky collective nouns',
      'Tenses & Sequence of Tenses in conditional sentences',
      'Correct prepositions & Fixed Preposition combinations',
      'Articles (A, An, The) rules & Omission of articles',
      'Pronoun-Antecedent Agreement & Relative Pronouns (Who vs Whom, Which vs That)',
      'Dangling and Misplaced Modifiers'
    ],
    mcqCount: 7,
    weightagePct: '38.8%'
  },
  {
    subject: 'English',
    unitNumber: 3,
    title: 'Sentence Structure & Error Spotting',
    topics: [
      'Identify grammatical errors in underlined parts of sentences',
      'Parallel structure in sentences',
      'Active vs Passive voice transformations',
      'Direct and Indirect Speech rules'
    ],
    mcqCount: 6,
    weightagePct: '33.3%'
  },

  // --- LOGICAL REASONING (6 MCQs - 3%) ---
  {
    subject: 'Logical Reasoning',
    unitNumber: 1,
    title: 'Critical Thinking & Deductive Logic',
    topics: [
      'Critical Thinking & Argument evaluation (Strengthening / Weakening)',
      'Letter and Symbol Series patterns',
      'Logical Deduction & Syllogism (All A are B, Some B are C)',
      'Logical Problems (Seating arrangement, Ordering)',
      'Cause and Effect reasoning',
      'Statement and Assumption / Conclusion'
    ],
    mcqCount: 6,
    weightagePct: '100%'
  }
];

export const SYLLABUS_2025_UNITS = SYLLABUS_2026_UNITS;
