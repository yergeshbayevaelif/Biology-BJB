export interface ViralStep {
  step: number;
  title: string;
  summary: string;
  mechanismDetail: string;
  stateLabel: string;
}

export const VIRAL_ENTRY_STEPS: ViralStep[] = [
  {
    step: 1,
    title: 'Extracellular Approach',
    summary: 'SARS-CoV-2 approaches a human cell.',
    mechanismDetail:
      'Before infection can occur, the SARS-CoV-2 virus must cross the protective outer boundary surrounding the cell—known as the cell membrane.',
    stateLabel: 'Stage 01 · Approach',
  },
  {
    step: 2,
    title: 'Receptor Attachment',
    summary: 'Its spike protein binds to a specific receptor on the cell surface.',
    mechanismDetail:
      'Proteins protruding from the viral surface, called spike proteins, bind biochemically to specialized receptor points along the cell membrane.',
    stateLabel: 'Stage 02 · Binding',
  },
  {
    step: 3,
    title: 'Receptor-Mediated Entry',
    summary: 'The virus enters the cell across the membrane.',
    mechanismDetail:
      'Following biochemical attachment between the spike protein and the surface receptor, the cell membrane allows the virus to pass into the cell interior.',
    stateLabel: 'Stage 03 · Entry',
  },
  {
    step: 4,
    title: 'Intracellular Replication',
    summary: 'The virus uses the host cell to produce copies of itself.',
    mechanismDetail:
      'Once inside, SARS-CoV-2 uses the host cell’s machinery to assemble new viral particles and generate copies of itself.',
    stateLabel: 'Stage 04 · Replication',
  },
  {
    step: 5,
    title: 'Cellular Damage & Loss',
    summary: 'Excessive viral replication can damage or destroy the cell.',
    mechanismDetail:
      'When the virus copies itself too much inside a cell, it can damage or kill the cell—contributing to COVID-19 illness across affected organs.',
    stateLabel: 'Stage 05 · Damage',
  },
];

export interface OrganInfo {
  id: string;
  name: string;
  location: string;
  basicFunction: string;
  relevanceToReview: string;
  cellSource: 'Adult cells' | 'Stem cells' | 'Both stem & adult cells';
  usedForMedicineVaccine: boolean;
  usedForVaccineTest?: boolean;
  multiModelCount?: number;
  specialNote?: string;
  cx: number;
  cy: number;
  labelSide: 'left' | 'right';
}

export const STUDIED_ORGANS: OrganInfo[] = [
  {
    id: 'brain',
    name: 'Brain',
    location: 'Inside the cranial cavity (head)',
    basicFunction:
      'Coordinates thought, sensory processing, movement, and vital autonomic functions across the body.',
    relevanceToReview:
      'Scientists created brain organoids from stem cells, infected them with SARS-CoV-2 to observe which cells were entered and affected, and used them in medicine and vaccine research.',
    cellSource: 'Stem cells',
    usedForMedicineVaccine: true,
    cx: 160,
    cy: 46,
    labelSide: 'right',
  },
  {
    id: 'retina',
    name: 'Retina',
    location: 'Inner light-sensitive layer at the back of the eye',
    basicFunction:
      'Converts incoming light into signals that are sent to the brain.',
    relevanceToReview:
      'Included among the nine body structures modeled in the reviewed COVID-19 studies; researchers built retina organoids using both stem cells and adult cells.',
    cellSource: 'Both stem & adult cells',
    usedForMedicineVaccine: false,
    cx: 141,
    cy: 75,
    labelSide: 'left',
  },
  {
    id: 'tonsils',
    name: 'Tonsils',
    location: 'Two small lumps found in the back of the throat',
    basicFunction:
      'Help the body fight infection entering through the throat and upper airway.',
    relevanceToReview:
      'Created from adult cells, tonsil organoids were specifically used by scientists to test the SARS-CoV-2 vaccine.',
    cellSource: 'Adult cells',
    usedForMedicineVaccine: false,
    usedForVaccineTest: true,
    specialNote: 'Used specifically to test the SARS-CoV-2 vaccine.',
    cx: 160,
    cy: 112,
    labelSide: 'right',
  },
  {
    id: 'lungs',
    name: 'Lungs',
    location: 'Within the chest cavity on either side of the heart',
    basicFunction:
      'Exchange oxygen and carbon dioxide between inhaled air and the blood.',
    relevanceToReview:
      'SARS-CoV-2 often affects the lungs. Because the lungs are a multi-part organ system, scientists made three distinct lung organoids using both stem cells and adult cells, and used them in medicine and vaccine research.',
    cellSource: 'Both stem & adult cells',
    usedForMedicineVaccine: true,
    multiModelCount: 3,
    specialNote: 'Multi-part organ system: three distinct lung organoids were created.',
    cx: 128,
    cy: 185,
    labelSide: 'left',
  },
  {
    id: 'heart',
    name: 'Heart',
    location: 'Center-left of the chest cavity between the lungs',
    basicFunction:
      'Pumps blood continuously through blood vessels to deliver oxygen and nutrients throughout the body.',
    relevanceToReview:
      'Heart organoids were generated from stem cells, infected with SARS-CoV-2 to observe cellular effects, and used in medicine and vaccine research.',
    cellSource: 'Stem cells',
    usedForMedicineVaccine: true,
    cx: 170,
    cy: 202,
    labelSide: 'right',
  },
  {
    id: 'liver',
    name: 'Liver',
    location: 'Upper right side of the abdominal cavity',
    basicFunction:
      'Processes nutrients, filters blood, and carries out essential metabolic functions.',
    relevanceToReview:
      'Liver organoids were built using both stem cells and adult cells to observe viral entry and cellular effects, and were used in medicine and vaccine research.',
    cellSource: 'Both stem & adult cells',
    usedForMedicineVaccine: true,
    cx: 132,
    cy: 256,
    labelSide: 'left',
  },
  {
    id: 'kidneys',
    name: 'Kidneys',
    location: 'Paired organs toward the back of the abdominal cavity',
    basicFunction:
      'Filter waste products and excess fluid from the blood to maintain internal balance.',
    relevanceToReview:
      'Kidney organoids were produced from stem cells, infected with SARS-CoV-2 to observe cellular effects, and used in medicine and vaccine research.',
    cellSource: 'Stem cells',
    usedForMedicineVaccine: true,
    cx: 190,
    cy: 274,
    labelSide: 'right',
  },
  {
    id: 'intestines',
    name: 'Intestines',
    location: 'Lower abdominal cavity',
    basicFunction:
      'Digest food and absorb nutrients and water into the body.',
    relevanceToReview:
      'Because the intestines are a multi-part organ system, scientists made three distinct intestinal organoids using both stem cells and adult cells to study SARS-CoV-2 infection.',
    cellSource: 'Both stem & adult cells',
    usedForMedicineVaccine: false,
    multiModelCount: 3,
    specialNote: 'Multi-part organ system: three distinct intestinal organoids were created.',
    cx: 158,
    cy: 318,
    labelSide: 'left',
  },
  {
    id: 'capillaries',
    name: 'Capillaries',
    location: 'Microscopic vessel networks throughout tissues across the body',
    basicFunction:
      'Pass fluids and gases between cells and the blood.',
    relevanceToReview:
      'Capillary organoids were grown from stem cells, exposed to SARS-CoV-2 to observe which cells were affected, and used in medicine and vaccine research.',
    cellSource: 'Stem cells',
    usedForMedicineVaccine: true,
    cx: 214,
    cy: 378,
    labelSide: 'right',
  },
];

export interface Figure1Item {
  id: string;
  label: string;
  usedInCovidReview: boolean;
  explanation: string;
}

export const FIGURE_1_ORGANOIDS: Figure1Item[] = [
  {
    id: 'eye',
    label: 'Eye (Retina) Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: retina organoids were created using both stem cells and adult cells.',
  },
  {
    id: 'brain',
    label: 'Brain Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: created from stem cells and used in medicine and vaccine research.',
  },
  {
    id: 'kidney',
    label: 'Kidney Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: created from stem cells and used in medicine and vaccine research.',
  },
  {
    id: 'heart',
    label: 'Heart Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: created from stem cells and used in medicine and vaccine research.',
  },
  {
    id: 'pancreatic',
    label: 'Pancreatic Organoid',
    usedInCovidReview: false,
    explanation:
      'Shown in Figure 1 as an organoid that can form from human stem cells, but not among the 9 body parts listed in the COVID-19 review results.',
  },
  {
    id: 'liver',
    label: 'Liver Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: built from both stem and adult cells and used in medicine and vaccine research.',
  },
  {
    id: 'lung',
    label: 'Lung Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: three lung organoid models were built (from stem and adult cells) and used in medicine and vaccine research.',
  },
  {
    id: 'intestinal',
    label: 'Intestinal Organoid',
    usedInCovidReview: true,
    explanation:
      'Included in the review: three intestinal organoid models were created from both stem and adult cells.',
  },
  {
    id: 'placenta',
    label: 'Placenta Organoid',
    usedInCovidReview: false,
    explanation:
      'Shown in Figure 1 as an organoid that can form from human stem cells, but not among the 9 body parts listed in the COVID-19 review results.',
  },
];

export interface CellSourceGroup {
  id: 'adult' | 'stem' | 'both';
  title: string;
  subtitle: string;
  organs: string[];
  scientificRationale: string;
}

export const CELL_SOURCE_GROUPS: CellSourceGroup[] = [
  {
    id: 'adult',
    title: 'Adult Cells',
    subtitle: 'Mature tissue-derived cells',
    organs: ['Tonsils'],
    scientificRationale:
      'Adult cells come from mature tissue and give scientists a direct way to investigate how SARS-CoV-2 affects adult human tissues.',
  },
  {
    id: 'stem',
    title: 'Stem Cells',
    subtitle: 'Cells capable of turning into many specialized cell types',
    organs: ['Capillaries', 'Heart', 'Brain', 'Kidneys'],
    scientificRationale:
      'Stem-cell organoids grow and develop very fast, though they often behave more like cells from an early developmental stage.',
  },
  {
    id: 'both',
    title: 'Both Stem & Adult Cells',
    subtitle: 'Dual-source modeling across developmental stages',
    organs: ['Lungs', 'Intestines', 'Liver', 'Retina'],
    scientificRationale:
      'Combining fast-growing stem-cell models with mature adult-cell models lets researchers compare early-stage and adult cellular responses.',
  },
];

export interface CheckQuestion {
  id: number;
  question: string;
  choices: string[];
  correctIndex: number;
  verifiedAnswer: string;
}

export const CHECK_YOUR_UNDERSTANDING: CheckQuestion[] = [
  {
    id: 1,
    question: 'Why did scientists use organoids for COVID-19 research?',
    choices: [
      'They are 3D models of human organs that let scientists observe viral effects and study medicines and vaccines without using animals.',
      'They completely replace all human clinical trials and already contain full immune systems.',
      'They only model lung tissue and cannot be grown from adult cells.',
    ],
    correctIndex: 0,
    verifiedAnswer:
      'Organoids are easy-to-use 3D laboratory models of human organs that do not use animals. They helped scientists figure out which types of human cells SARS-CoV-2 affects and supported research into medicines and vaccines.',
  },
  {
    id: 2,
    question: 'Why were so many different types of organoids used in COVID-19 research?',
    choices: [
      'Because SARS-CoV-2 only infects one organ at a time and researchers needed backups.',
      'Because SARS-CoV-2 can affect organs throughout the body beyond the lungs, and multi-part organ systems require multiple models.',
      'Because stem cells can only form intestinal organoids.',
    ],
    correctIndex: 1,
    verifiedAnswer:
      'Although SARS-CoV-2 often affects the lungs, it can damage organs all over the body. In addition, some body parts are multi-part organ systems—for example, scientists created three organoids for the intestines and three for the lungs.',
  },
  {
    id: 3,
    question: 'How does the SARS-CoV-2 virus get through the cell membrane?',
    choices: [
      'Its spike protein binds biochemically to specific receptor points on the cell membrane, allowing receptor-mediated entry.',
      'It dissolves the entire cell membrane before touching the cell.',
      'Immune cells carry the virus inside the cell membrane.',
    ],
    correctIndex: 0,
    verifiedAnswer:
      'The virus uses surface spike proteins to attach to specific receptor points on the cell membrane. Once bound, the cell allows the virus inside so it can replicate.',
  },
  {
    id: 4,
    question: 'Why is it important to use both stem cells and adult cells for growing organoids?',
    choices: [
      'Adult cells grow faster than stem cells in every organ.',
      'Stem-cell organoids grow fast but behave like early-stage cells, whereas adult-cell organoids show how the virus affects mature adult tissues.',
      'Only adult cells can become brain, heart, and capillary cells.',
    ],
    correctIndex: 1,
    verifiedAnswer:
      'Stem-cell organoids can grow and develop very fast, but they often behave like the cells of a baby (an early developmental stage). Studying organoids from adult cells as well lets scientists learn how the virus affects adults.',
  },
];

export interface GlossaryItem {
  term: string;
  definition: string;
}

export const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    term: 'Capillary',
    definition: 'The part of the body that passes fluids and gases between cells and the blood.',
  },
  {
    term: 'Cell',
    definition: 'The smallest unit of life. The human body is made up of trillions of cells.',
  },
  {
    term: 'Cell membrane',
    definition: 'The wall surrounding the cell that allows some substances through, but not others.',
  },
  {
    term: 'Immune cells',
    definition: 'Cells in the body that fight infection and other diseases.',
  },
  {
    term: 'Organ',
    definition: 'A part of the body that has an important job. Examples include the brain, heart, and lungs.',
  },
  {
    term: 'Organoid',
    definition: 'A small 3D model of an organ grown in a laboratory.',
  },
  {
    term: 'Retina',
    definition: 'The part of the eye that converts light into signals that are sent to the brain.',
  },
  {
    term: 'SARS-CoV-2',
    definition: 'The virus that causes Coronavirus disease 2019 (COVID-19).',
  },
  {
    term: 'Spike protein',
    definition: 'Proteins on the surface of a virus particle that stick out and help virus particles enter cells.',
  },
  {
    term: 'Stem cell',
    definition: 'Special human cells that can turn into many different types of cells.',
  },
  {
    term: 'Tonsils',
    definition: 'Two small lumps found in the back of your throat that help your body fight infection.',
  },
];

export interface ReferenceEntry {
  citation: string;
  detail: string;
  url: string;
  linkLabel: string;
}

export const REFERENCES: ReferenceEntry[] = [
  {
    citation: 'Han, Y., Yang, L., Lacko, L. A., & Chen, S. (2022).',
    detail: 'Human organoid models to study SARS-CoV-2 infection. Nature Methods.',
    url: 'https://www.nature.com/articles/s41592-022-01453-y',
    linkLabel: 'nature.com/articles/s41592-022-01453-y',
  },
  {
    citation: 'Han, Y., Yang, L., Lacko, L. A., Roy, A., & Chen, S. (November 2022).',
    detail:
      'How did organoids help scientists understand COVID-19? Adapted by Allison Gamzon and Alexandra Appleton. Biomedical Science Journal for Kids.',
    url: '/assets/aistudio/cloud_39d0be03.pdf',
    linkLabel: 'Open Source Article PDF',
  },
  {
    citation: 'Harvard Stem Cell Institute (HSCI).',
    detail: 'Organoids: A New Window into Disease, Development, and Discovery.',
    url: 'https://hsci.harvard.edu/organoids',
    linkLabel: 'hsci.harvard.edu/organoids',
  },
  {
    citation: 'The Exploratorium.',
    detail: 'Virus Science — Learning Resources on Viral Biology and COVID-19.',
    url: 'https://www.exploratorium.edu/learn/covid',
    linkLabel: 'exploratorium.edu/learn/covid',
  },
];
