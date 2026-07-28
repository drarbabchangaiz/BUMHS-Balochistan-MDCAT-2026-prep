import { Question } from '../types';

export const BUMHS_PAST_QUESTIONS: Question[] = [
  // --- BIOLOGY QUESTIONS (BUMHS & PMDC) ---
  {
    id: 'bumhs-bio-01',
    subject: 'Biology',
    unit: 'Cell Structure and Function',
    question: 'According to the Fluid Mosaic Model, cell membrane fluidity increases when there is a higher proportion of:',
    options: [
      'Saturated fatty acids in phospholipids',
      'Unsaturated fatty acids in phospholipids',
      'Cholesterol at high temperatures',
      'Glycoproteins on the outer leaflet'
    ],
    correctIndex: 1,
    explanation: 'Unsaturated fatty acids contain double bonds introducing "kinks" in the hydrocarbon tails, preventing tight packing of phospholipids and thus increasing membrane fluidity.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Biology, Ch 1 (Cell Biology)'
  },
  {
    id: 'bumhs-bio-02',
    subject: 'Biology',
    unit: 'Biological Molecules',
    question: 'Which linkage joins the two glucose units in a Maltose molecule?',
    options: [
      'α-1,4-glycosidic bond',
      'β-1,4-glycosidic bond',
      'α-1,6-glycosidic bond',
      'α,β-1,2-glycosidic bond'
    ],
    correctIndex: 0,
    explanation: 'Maltose is a disaccharide formed by the condensation of two α-D-glucose molecules linked by an α-1,4-glycosidic linkage.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Biology, Ch 2'
  },
  {
    id: 'bumhs-bio-03',
    subject: 'Biology',
    unit: 'Enzymes',
    question: 'In competitive enzyme inhibition, increasing the concentration of the substrate will:',
    options: [
      'Decrease the Vmax permanently',
      'Overcome the inhibition and reach Vmax',
      'Irreversibly denature the apoenzyme',
      'Shift the optimum pH of the reaction to acidic'
    ],
    correctIndex: 1,
    explanation: 'Competitive inhibitors compete with the substrate for the active site. Adding excess substrate outcompetes the inhibitor, allowing the enzyme to achieve its maximum velocity (Vmax).',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Biology, Ch 3 (Enzymes)'
  },
  {
    id: 'bumhs-bio-04',
    subject: 'Biology',
    unit: 'Bioenergetics',
    question: 'During non-cyclic photophosphorylation (Z-scheme), the immediate source of electrons to replace those lost by Photosystem II (P680) is:',
    options: [
      'Photosystem I (P700)',
      'Photolysis of water (H2O)',
      'NADP+ reductase',
      'Plastocyanin'
    ],
    correctIndex: 1,
    explanation: 'When P680 loses electrons upon absorbing light, an oxygen-evolving complex splits water (2H2O → 4H+ + 4e- + O2). These electrons reduce oxidized P680+ back to its ground state.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2022',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Biology, Ch 4 (Bioenergetics)'
  },
  {
    id: 'bumhs-bio-05',
    subject: 'Biology',
    unit: 'Acellular Life / Viruses',
    question: 'The genome of HIV (Human Immunodeficiency Virus) consists of:',
    options: [
      'Double-stranded DNA',
      'Single-stranded DNA',
      'Two identical molecules of single-stranded RNA (+ssRNA)',
      'Single-stranded negative sense RNA'
    ],
    correctIndex: 2,
    explanation: 'HIV is a retrovirus possessing two single-stranded positive-sense (+) RNA strands along with Reverse Transcriptase enzyme enclosed in a capsid.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Biology, Ch 5'
  },
  {
    id: 'bumhs-bio-06',
    subject: 'Biology',
    unit: 'Prokaryotes / Bacteria',
    question: 'Gram-positive bacteria stain purple during Gram staining primarily because of their:',
    options: [
      'Thick peptidoglycan layer that retains the Crystal Violet-Iodine complex',
      'Outer lipopolysaccharide membrane that absorbs Safranin',
      'High lipid content in the cell wall dissolved by alcohol',
      'Lack of teichoic acids in the plasma membrane'
    ],
    correctIndex: 0,
    explanation: 'Gram-positive bacteria have a thick, multi-layered peptidoglycan cell wall that retains the crystal violet-iodine primary dye complex even after alcohol decolorization.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2021',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Biology, Ch 6'
  },
  {
    id: 'bumhs-bio-07',
    subject: 'Biology',
    unit: 'Human Physiology - Digestion & Respiration',
    question: 'In the stomach, Pepsinogen is activated into active Pepsin by:',
    options: [
      'Enterokinase / Enteropeptidase',
      'Hydrochloric Acid (HCl) and active Pepsin (autocatalysis)',
      'Gastrin hormone',
      'Bicarbonate ions secreted by neck cells'
    ],
    correctIndex: 1,
    explanation: 'HCl secreted by parietal cells lowers stomach pH (~1.5-2.0) and cleaves the inhibitory peptide from pepsinogen to yield active pepsin. Active pepsin then autocatalyzes further pepsinogen activation.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Biology, Ch 12 (Nutrition & Digestion)'
  },
  {
    id: 'bumhs-bio-08',
    subject: 'Biology',
    unit: 'Human Physiology - Circulation & Immunity',
    question: 'The "Bohr Effect" refers to the shift of the Oxygen-Hemoglobin dissociation curve to the right caused by:',
    options: [
      'Decreased PCO2 and increased pH',
      'Increased PCO2, increased temperature, and decreased pH (acidic)',
      'Decreased temperature and high altitude',
      'Increased blood plasma HCO3- concentration'
    ],
    correctIndex: 1,
    explanation: 'The Bohr Effect describes how high PCO2, lower pH (acidosis), and higher temperature lower hemoglobin affinity for O2, shifting the curve right and promoting oxygen unloading at active tissues.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'BUMHS Hard',
    textbookRef: 'Balochistan Textbook Board Class 12 Biology, Ch 13 (Respiration)'
  },
  {
    id: 'bumhs-bio-09',
    subject: 'Biology',
    unit: 'Homeostasis & Excretion',
    question: 'The primary site for reabsorption of glucose, amino acids, and majority of Na+ and water in the human nephron is the:',
    options: [
      'Glomerulus',
      'Proximal Convoluted Tubule (PCT)',
      'Loop of Henle (Descending limb)',
      'Distal Convoluted Tubule (DCT)'
    ],
    correctIndex: 1,
    explanation: 'The PCT reabsorbs ~100% of filtered glucose & amino acids, and about 65-70% of filtered sodium and water via active transport and secondary active cotransporters.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2022',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 12 Biology, Ch 15 (Excretion)'
  },
  {
    id: 'bumhs-bio-10',
    subject: 'Biology',
    unit: 'Nervous & Chemical Coordination',
    question: 'During the depolarizing phase of an Action Potential in a nerve axon, which ions rush INTO the neuron?',
    options: [
      'K+ ions via voltage-gated K+ channels',
      'Na+ ions via voltage-gated Na+ channels',
      'Cl- ions via ligand-gated channels',
      'Ca2+ ions via sodium-potassium ATPase pump'
    ],
    correctIndex: 1,
    explanation: 'When threshold potential (-55mV) is reached, voltage-gated Na+ channels open rapidly, causing a massive influx of Na+ into the cell, flipping membrane potential to +30mV.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Biology, Ch 17 (Nervous Coordination)'
  },
  {
    id: 'bumhs-bio-11',
    subject: 'Biology',
    unit: 'Support and Movement',
    question: 'According to the Sliding Filament Theory, when Ca2+ binds to troponin during skeletal muscle contraction:',
    options: [
      'Tropomyosin shifts, exposing the myosin-binding sites on actin',
      'Myosin heads detach from the M-line',
      'ATP is synthesized by creatine kinase',
      'Sarcoplasmic reticulum reabsorbs Na+ ions'
    ],
    correctIndex: 0,
    explanation: 'Ca2+ binding to Troponin C causes a conformational change that pulls Tropomyosin away from the active binding sites on actin filaments, allowing myosin cross-bridge formation.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Biology, Ch 16'
  },
  {
    id: 'bumhs-bio-12',
    subject: 'Biology',
    unit: 'Reproduction & Inheritance / Genetics',
    question: 'A cross between two heterozygous pink snapdragon plants (Rr x Rr) exhibiting Incomplete Dominance yields a phenotypic ratio of:',
    options: [
      '3 Red : 1 White',
      '1 Red : 2 Pink : 1 White',
      '9 Red : 3 Pink : 4 White',
      'All Pink offspring'
    ],
    correctIndex: 1,
    explanation: 'In incomplete dominance, the heterozygous phenotype is intermediate (Rr = Pink). Selfing Rr x Rr produces 1 RR (Red) : 2 Rr (Pink) : 1 rr (White), so phenotypic ratio equals genotypic ratio (1:2:1).',
    isPastPaper: true,
    pastPaperYear: 'PMDC 2026 Model',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Biology, Ch 22 (Genetics)'
  },

  // --- CHEMISTRY QUESTIONS (BUMHS & PMDC) ---
  {
    id: 'bumhs-chem-01',
    subject: 'Chemistry',
    unit: 'Fundamental Concepts & Stoichiometry',
    question: 'What is the volume occupied by 8.0 grams of Oxygen gas (O2, Molar Mass = 32 g/mol) at standard temperature and pressure (STP)?',
    options: [
      '22.4 dm³',
      '11.2 dm³',
      '5.6 dm³',
      '2.8 dm³'
    ],
    correctIndex: 2,
    explanation: 'Number of moles n = Mass / Molar Mass = 8.0 / 32 = 0.25 moles. Volume at STP = 0.25 × 22.414 dm³ = 5.603 dm³.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Chemistry, Ch 1 (Stoichiometry)'
  },
  {
    id: 'bumhs-chem-02',
    subject: 'Chemistry',
    unit: 'Atomic Structure',
    question: 'Which quantum number determines the spatial orientation of an atomic orbital in a magnetic field?',
    options: [
      'Principal Quantum Number (n)',
      'Azimuthal / Orbital Quantum Number (l)',
      'Magnetic Quantum Number (m)',
      'Spin Quantum Number (s)'
    ],
    correctIndex: 2,
    explanation: 'The Magnetic Quantum Number (m) specifies the orientation of the orbital in 3D space relative to a magnetic field, taking integer values from -l to +l.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Chemistry, Ch 2'
  },
  {
    id: 'bumhs-chem-03',
    subject: 'Chemistry',
    unit: 'Gases, Liquids and Solids',
    question: 'According to Graham\'s Law of Diffusion, the rate of diffusion of gas A (Molar Mass = 4) compared to gas B (Molar Mass = 64) is:',
    options: [
      'Gas A diffuses 16 times faster than Gas B',
      'Gas A diffuses 4 times faster than Gas B',
      'Gas B diffuses 4 times faster than Gas A',
      'Both gases diffuse at equal rates'
    ],
    correctIndex: 1,
    explanation: 'Rate A / Rate B = sqrt(Molar Mass B / Molar Mass A) = sqrt(64 / 4) = sqrt(16) = 4. Thus Gas A diffuses 4 times faster.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2022',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Chemistry, Ch 3 (Gases)'
  },
  {
    id: 'bumhs-chem-04',
    subject: 'Chemistry',
    unit: 'Chemical Equilibrium',
    question: 'For an exothermic reversible reaction (ΔH < 0), increasing the temperature will cause the equilibrium constant (Kc) to:',
    options: [
      'Increase',
      'Decrease',
      'Remain unchanged',
      'Double for every 10°C rise'
    ],
    correctIndex: 1,
    explanation: 'According to Le Chatelier\'s principle, adding heat to an exothermic reaction shifts the equilibrium toward the reactants (left). Since Kc = [Products]/[Reactants], Kc decreases.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Chemistry, Ch 6'
  },
  {
    id: 'bumhs-chem-05',
    subject: 'Chemistry',
    unit: 'Chemical Bonding',
    question: 'According to VSEPR Theory, what is the geometry and bond angle of a Ammonia molecule (NH3)?',
    options: [
      'Tetrahedral, 109.5°',
      'Trigonal Pyramidal, 107°',
      'Trigonal Planar, 120°',
      'Bent / Angular, 104.5°'
    ],
    correctIndex: 1,
    explanation: 'NH3 has 3 bonding pairs and 1 lone pair on central Nitrogen (sp3 hybridized). The strong lone pair-bond pair repulsion reduces the bond angle from 109.5° to 107°, yielding a Trigonal Pyramidal geometry.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Chemistry, Ch 5'
  },
  {
    id: 'bumhs-chem-06',
    subject: 'Chemistry',
    unit: 'Electrochemistry',
    question: 'In a Standard Hydrogen Electrode (SHE), the hydrogen gas pressure and HCl concentration are kept at:',
    options: [
      '1 atm pressure and 1.0 M H+ concentration at 298 K',
      '2 atm pressure and 0.5 M H+ concentration at 273 K',
      '1 bar pressure and 0.1 M H+ concentration',
      '10 atm pressure and 2.0 M H+ concentration'
    ],
    correctIndex: 0,
    explanation: 'The SHE consists of platinum foil coated with platinum black, immersed in 1.0 M H+ solution with pure H2 gas bubbled through at 1.0 atm (101.3 kPa) at 298 K (25°C). E° = 0.00 V.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2021',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Chemistry, Ch 10'
  },
  {
    id: 'bumhs-chem-07',
    subject: 'Chemistry',
    unit: 'Fundamental Principles of Organic Chemistry & Hydrocarbons',
    question: 'When propene reacts with HBr in the presence of peroxide, the product formed is 1-bromopropane instead of 2-bromopropane. This reaction follows:',
    options: [
      'Markovnikov\'s Rule',
      'Anti-Markovnikov (Kharasch Peroxide Effect)',
      'Electrophilic Aromatic Substitution',
      'Free Radical Substitution in saturated alkanes'
    ],
    correctIndex: 1,
    explanation: 'In the presence of organic peroxides, HBr adds to unsymmetrical alkenes via a free radical mechanism where Br radicals attack the terminal carbon to form the more stable 2° alkyl radical, producing 1-bromopropane (Anti-Markovnikov addition).',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'BUMHS Hard',
    textbookRef: 'Balochistan Textbook Board Class 12 Chemistry, Ch 16 (Hydrocarbons)'
  },
  {
    id: 'bumhs-chem-08',
    subject: 'Chemistry',
    unit: 'Alkyl Halides, Alcohols & Phenols',
    question: 'Which test reagent produces an immediate oily layer of alkyl chloride when added to a Tertiary Alcohol at room temperature?',
    options: [
      'Tollen\'s Reagent (Ammoniacal AgNO3)',
      'Lucas Reagent (Concentrated HCl + Anhydrous ZnCl2)',
      'Fehling\'s Solution A + B',
      'Iodoform Test (I2 + NaOH)'
    ],
    correctIndex: 1,
    explanation: 'Lucas reagent differentiates alcohols: Tertiary alcohols react instantly forming a turbid/oily layer via SN1, Secondary alcohols react in 5-10 minutes, Primary alcohols do not react at room temperature.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Chemistry, Ch 18 (Alcohols & Phenols)'
  },
  {
    id: 'bumhs-chem-09',
    subject: 'Chemistry',
    unit: 'Aldehydes, Ketones & Carboxylic Acids',
    question: 'Which of the following compounds gives a POSITIVE Iodoform Test (yellow precipitate of CHI3)?',
    options: [
      'Methanol (CH3OH)',
      '3-Pentanone (CH3CH2COCH2CH3)',
      'Acetaldehyde / Ethanal (CH3CHO) & Ethanol (CH3CH2OH)',
      'Benzaldehyde (C6H5CHO)'
    ],
    correctIndex: 2,
    explanation: 'The Iodoform test is specific for compounds containing a methyl carbonyl group (CH3-C=O) or a methyl carbinol group (CH3-CH(OH)-). Acetaldehyde, ethanol, and methyl ketones (e.g., acetone) give positive CHI3 yellow precipitate.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2022',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Chemistry, Ch 19'
  },

  // --- PHYSICS QUESTIONS (BUMHS & PMDC) ---
  {
    id: 'bumhs-phy-01',
    subject: 'Physics',
    unit: 'Physical Quantities and Measurements',
    question: 'What are the base SI dimensions of Coefficient of Viscosity (η)? [Formula: F = 6πηrv]',
    options: [
      '[M L T⁻¹]',
      '[M L⁻¹ T⁻¹]',
      '[M L² T⁻²]',
      '[M L⁻² T⁻¹]'
    ],
    correctIndex: 1,
    explanation: 'From Stokes\' Law: η = F / (6π r v). Dimensions = [M L T⁻²] / ([L] × [L T⁻¹]) = [M L T⁻²] / [L² T⁻¹] = [M L⁻¹ T⁻¹].',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'BUMHS Hard',
    textbookRef: 'Balochistan Textbook Board Class 11 Physics, Ch 1'
  },
  {
    id: 'bumhs-phy-02',
    subject: 'Physics',
    unit: 'Vectors and Equilibrium',
    question: 'If two equal forces F have a vector resultant equal in magnitude to F, what is the angle θ between the two forces?',
    options: [
      '0°',
      '60°',
      '120°',
      '180°'
    ],
    correctIndex: 2,
    explanation: 'Resultant R = sqrt(F² + F² + 2F² cosθ). If R = F, then F² = 2F² (1 + cosθ) ⇒ 1/2 = 1 + cosθ ⇒ cosθ = -1/2 ⇒ θ = 120°.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Physics, Ch 2 (Vectors)'
  },
  {
    id: 'bumhs-phy-03',
    subject: 'Physics',
    unit: 'Motion and Force',
    question: 'A projectile is launched at an angle of 30° to the horizontal with velocity v0. At what other launch angle will it achieve the EXACT SAME horizontal range?',
    options: [
      '45°',
      '60°',
      '75°',
      '15°'
    ],
    correctIndex: 1,
    explanation: 'Horizontal range R is equal for complementary angles of projection (θ and 90° - θ). For 30°, the complementary angle is 90° - 30° = 60°.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Physics, Ch 3 (Motion)'
  },
  {
    id: 'bumhs-phy-04',
    subject: 'Physics',
    unit: 'Work, Energy and Power',
    question: 'The formula for the Escape Velocity from the surface of Earth (Radius R, acceleration due to gravity g) is given by:',
    options: [
      've = sqrt(gR)',
      've = sqrt(2gR)',
      've = 2gR',
      've = sqrt(GM / 2R)'
    ],
    correctIndex: 1,
    explanation: 'Equating initial kinetic energy to gravitational potential energy: 1/2 m ve² = G M m / R = m g R. Solving yields ve = sqrt(2gR) ≈ 11.2 km/s for Earth.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2022',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Physics, Ch 4'
  },
  {
    id: 'bumhs-phy-05',
    subject: 'Physics',
    unit: 'Oscillations and Waves',
    question: 'A simple pendulum has a time period T on Earth. If it is taken to a planet where the acceleration due to gravity is 4g, its new time period T\' will be:',
    options: [
      'T / 2',
      '2 T',
      'T / 4',
      '4 T'
    ],
    correctIndex: 0,
    explanation: 'Time period of pendulum T = 2π sqrt(L/g). If g\' = 4g, then T\' = 2π sqrt(L / 4g) = 1/2 × (2π sqrt(L/g)) = T / 2.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 11 Physics, Ch 7 (Oscillations)'
  },
  {
    id: 'bumhs-phy-06',
    subject: 'Physics',
    unit: 'Thermodynamics',
    question: 'A Carnot Heat Engine operates between a hot reservoir at 500 K and a cold reservoir at 300 K. Its maximum theoretical efficiency is:',
    options: [
      '60%',
      '40%',
      '25%',
      '80%'
    ],
    correctIndex: 1,
    explanation: 'Carnot Efficiency η = 1 - (Tc / Th) = 1 - (300 / 500) = 1 - 0.6 = 0.40 or 40%.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 11 Physics, Ch 11'
  },
  {
    id: 'bumhs-phy-07',
    subject: 'Physics',
    unit: 'Electrostatics',
    question: 'Two parallel conducting plates separated by distance d are charged to potential difference V. If a dielectric slab of dielectric constant K = 4 is inserted between them, the capacitance C becomes:',
    options: [
      '4 times the original vacuum capacitance (4 C0)',
      '1/4th of original capacitance',
      'Unchanged',
      '16 times original capacitance'
    ],
    correctIndex: 0,
    explanation: 'Capacitance with dielectric C = K × C0. Inserting a dielectric of K = 4 increases capacitance by a factor of 4.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2021',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 12 Physics, Ch 12'
  },
  {
    id: 'bumhs-phy-08',
    subject: 'Physics',
    unit: 'Current Electricity',
    question: 'A wire of resistance R is stretched uniformly until its length is doubled (L\' = 2L) while keeping volume constant. Its new resistance R\' is:',
    options: [
      '2 R',
      '4 R',
      'R / 2',
      'R / 4'
    ],
    correctIndex: 1,
    explanation: 'Since Volume V = A × L is constant, doubling length (L\' = 2L) halves cross-sectional area (A\' = A/2). New Resistance R\' = ρ L\' / A\' = ρ (2L) / (A/2) = 4 (ρ L / A) = 4 R.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Physics, Ch 13'
  },
  {
    id: 'bumhs-phy-09',
    subject: 'Physics',
    unit: 'Electromagnetism & AC Circuits',
    question: 'The RMS voltage (Vrms) of a household Alternating Current supply with a peak voltage V0 = 311 Volts is approximately:',
    options: [
      '311 V',
      '220 V',
      '155 V',
      '440 V'
    ],
    correctIndex: 1,
    explanation: 'Vrms = V0 / sqrt(2) = 311 / 1.414 ≈ 220 Volts.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2022',
    difficulty: 'Easy',
    textbookRef: 'Balochistan Textbook Board Class 12 Physics, Ch 16'
  },
  {
    id: 'bumhs-phy-10',
    subject: 'Physics',
    unit: 'Modern Physics & Atomic Spectra',
    question: 'In the Photoelectric Effect, increasing the INTENSITY of incident light (at constant frequency above threshold) causes:',
    options: [
      'An increase in the maximum kinetic energy of emitted photoelectrons',
      'An increase in the number of photoelectrons emitted per second (photocurrent)',
      'A decrease in stopping potential V0',
      'No change in photocurrent'
    ],
    correctIndex: 1,
    explanation: 'Light intensity corresponds to photon flux (number of photons per second). Higher intensity means more photons striking the metal surface, producing more emitted photoelectrons per second, while maximum kinetic energy depends strictly on light frequency f.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Medium',
    textbookRef: 'Balochistan Textbook Board Class 12 Physics, Ch 19'
  },

  // --- ENGLISH QUESTIONS (PMDC & BUMHS) ---
  {
    id: 'bumhs-eng-01',
    subject: 'English',
    unit: 'High-Yield Vocabulary & Synonyms/Antonyms',
    question: 'Select the correct SYNONYM of the high-yield MDCAT word "METICULOUS":',
    options: [
      'Careless and reckless',
      'Extremely careful, precise, and detailed',
      'Aggressive and hostile',
      'Transient and temporary'
    ],
    correctIndex: 1,
    explanation: 'Meticulous means taking or showing extreme care about minute details; precise, thorough, and painstaking.',
    isPastPaper: true,
    pastPaperYear: 'PMDC 2026 Model',
    difficulty: 'Easy',
    textbookRef: 'PMDC MDCAT High-Yield Vocabulary List'
  },
  {
    id: 'bumhs-eng-02',
    subject: 'English',
    unit: 'Grammar & Usage Rules',
    question: 'Choose the grammatically CORRECT sentence:',
    options: [
      'Neither the doctor nor the nurses was available in the ward.',
      'Neither the doctor nor the nurses were available in the ward.',
      'Neither the doctor or the nurses was available in the ward.',
      'Neither the doctor nor the nurses are being available in the ward.'
    ],
    correctIndex: 1,
    explanation: 'When subjects are joined by "neither... nor", the verb agrees with the subject closest to it. "Nurses" is plural, so the plural verb "were" is required.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'PMDC English Grammar - Subject-Verb Agreement'
  },
  {
    id: 'bumhs-eng-03',
    subject: 'English',
    unit: 'Grammar & Usage Rules',
    question: 'Fill in the blank with the correct preposition: "The medical student was accused _____ cheating during the BUMHS examination."',
    options: [
      'for',
      'of',
      'with',
      'about'
    ],
    correctIndex: 1,
    explanation: 'The verb "accuse" takes the fixed preposition "of" (accused of something).',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2023',
    difficulty: 'Easy',
    textbookRef: 'PMDC English Grammar - Fixed Prepositions'
  },
  {
    id: 'bumhs-eng-04',
    subject: 'English',
    unit: 'Sentence Structure & Error Spotting',
    question: 'Identify the segment containing a grammatical error: "If he would have worked hard (A) / during his MDCAT preparation, (B) / he would have secured admission in BUMHS. (C) / No Error (D)"',
    options: [
      'Segment A',
      'Segment B',
      'Segment C',
      'Segment D (No Error)'
    ],
    correctIndex: 0,
    explanation: 'In Third Conditional sentences, the "if-clause" takes Past Perfect (had + V3), NOT "would have". Correct: "If he HAD worked hard... he would have secured admission."',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'BUMHS Hard',
    textbookRef: 'PMDC English Grammar - Conditional Sentences'
  },

  // --- LOGICAL REASONING QUESTIONS ---
  {
    id: 'bumhs-log-01',
    subject: 'Logical Reasoning',
    unit: 'Critical Thinking & Deductive Logic',
    question: 'Find the next number in the series: 3, 7, 15, 31, 63, ?',
    options: [
      '127',
      '126',
      '128',
      '95'
    ],
    correctIndex: 0,
    explanation: 'Pattern: Each term is obtained by multiplying the previous term by 2 and adding 1: (3×2)+1=7, (7×2)+1=15, (15×2)+1=31, (31×2)+1=63, (63×2)+1=127.',
    isPastPaper: true,
    pastPaperYear: 'PMDC 2026 Model',
    difficulty: 'Easy',
    textbookRef: 'PMDC Logical Reasoning Guide'
  },
  {
    id: 'bumhs-log-02',
    subject: 'Logical Reasoning',
    unit: 'Critical Thinking & Deductive Logic',
    question: 'Statements: All doctors are researchers. Some researchers are professors. Conclusion I: Some doctors are professors. Conclusion II: Some researchers are doctors.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both Conclusion I and II follow',
      'Neither Conclusion I nor II follows'
    ],
    correctIndex: 1,
    explanation: 'Since "All doctors are researchers", the conversion "Some researchers are doctors" (Conclusion II) is universally true. However, "Some researchers are professors" does not guarantee an overlap between doctors and professors, so Conclusion I does not necessarily follow.',
    isPastPaper: true,
    pastPaperYear: 'BUMHS 2024',
    difficulty: 'Medium',
    textbookRef: 'PMDC Logical Reasoning Guide - Syllogisms'
  }
];
