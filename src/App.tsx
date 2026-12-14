import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { REFERENCES } from './data/researchData';
import { Navbar } from './components/Navbar';
import { HeroOrganoid3D } from './components/HeroOrganoid3D';
import { ViralEntryDiagram } from './components/ViralEntryDiagram';
import { MicroscopyViewer } from './components/MicroscopyViewer';
import { OrganoidModelViewer } from './components/OrganoidModelViewer';
import { Figure1StemTree } from './components/Figure1StemTree';
import { HumanBodyExplorer } from './components/HumanBodyExplorer';
import { CellSourceMatrix } from './components/CellSourceMatrix';
import { LimitationsComparison } from './components/LimitationsComparison';
import { FutureNetworkDiagram } from './components/FutureNetworkDiagram';
import { CheckUnderstandingLab } from './components/CheckUnderstandingLab';
import { GlossaryModal } from './components/GlossaryModal';

const CAUSAL_CHAIN = [
  {
    id: 'virus',
    step: '01',
    title: 'SARS-CoV-2',
    detail: 'The virus enters the human body and approaches susceptible tissues.',
  },
  {
    id: 'cells',
    step: '02',
    title: 'Human Cells',
    detail: 'It attaches to cell membranes and uses host cells to produce copies of itself.',
  },
  {
    id: 'damage',
    step: '03',
    title: 'Cell Damage',
    detail: 'Excessive viral replication can impair, damage, or destroy host cells.',
  },
  {
    id: 'organs',
    step: '04',
    title: 'Organ Effects',
    detail: 'Cell damage and loss contribute to COVID-19 effects in the lungs and other organs.',
  },
];

const METHOD_STAGES = [
  {
    step: '01',
    title: 'Scientific Papers',
    description:
      'The authors read and gathered existing peer-reviewed scientific studies examining organoids and COVID-19.',
  },
  {
    step: '02',
    title: 'Comparison of Organoid Models',
    description:
      'They cataloged which organoids were used across studies and whether scientists built them from stem cells or adult cells.',
  },
  {
    step: '03',
    title: 'Analysis of Viral Effects',
    description:
      'They summarized how researchers infected organoids with SARS-CoV-2 and observed which cells were entered and affected.',
  },
  {
    step: '04',
    title: 'Suggestions for Future Research',
    description:
      'They identified limitations in current organoid models and proposed ways to make organoid technology more informative.',
  },
];

const EXPANDABLE_VOCAB = [
  {
    term: 'Cell membrane',
    definition:
      'The wall surrounding the cell that allows some substances through, but not others.',
  },
  {
    term: 'Spike protein',
    definition:
      'Proteins on the surface of a virus particle that stick out and bind biochemically to specific receptors on the cell membrane to initiate entry.',
  },
  {
    term: 'Viral replication',
    definition:
      'The process by which a virus uses a host cell’s machinery to make copies of itself.',
  },
  {
    term: 'Cellular damage',
    definition:
      'Injury or loss of normal cell function caused when a virus copies itself too much inside a cell.',
  },
];

const SECTION_IDS = ['infection', 'organoids', 'body-atlas', 'cell-sources', 'check-lab'];

export default function App() {
  const [glossaryOpen, setGlossaryOpen] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('infection');

  const [activeCausalIndex, setActiveCausalIndex] = useState<number>(0);
  const [activeMethodStage, setActiveMethodStage] = useState<number>(0);
  const [openVocabTerm, setOpenVocabTerm] = useState<string | null>('Cell membrane');
  const [showPreventionNote, setShowPreventionNote] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(ratio);

      // Update active nav link based on viewport position
      let currentId = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            currentId = id;
          }
        }
      }
      setActiveSectionId(currentId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#11172B] bg-lab-grid text-[#F7F8FC]">
      <Navbar
        scrollProgress={scrollProgress}
        activeSectionId={activeSectionId}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />

      <main className="pt-16">
        {/* HERO SECTION */}
        <section className="border-b border-[#AAB2C5]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-16 sm:pb-16 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#8BE5E5]">
                    <span>Scientific Literature Review</span>
                    <span aria-hidden="true">·</span>
                    <span>November 2022</span>
                    <span aria-hidden="true">·</span>
                    <span>Biomedical Science Journal for Kids</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F7F8FC] leading-[1.12] tracking-tight">
                    How Did Organoids Help Scientists Understand COVID-19?
                  </h1>

                  <p className="text-lg sm:text-xl text-[#AAB2C5] leading-relaxed max-w-2xl">
                    Exploring how miniature 3D human organ models transformed our understanding of
                    SARS-CoV-2 infection, medicines, and vaccines.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="border-t border-[#AAB2C5]/15 pt-5 space-y-2 text-sm">
                    <div className="text-[#F7F8FC] font-medium">
                      Yuling Han, Liuliu Yang, Lauretta A. Lacko, Aadita Roy, and Shuibing Chen
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#AAB2C5]">
                      <span>Adapted from Han et al., Nature Methods (2022)</span>
                      <span aria-hidden="true">·</span>
                      <span>Associate Editors: Allison Gamzon and Alexandra Appleton</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#infection"
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#42D6C5] text-[#11172B] font-semibold text-sm hover:bg-[#8BE5E5] transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore the Research
                      <ArrowDown className="w-4 h-4" />
                    </a>

                    <a
                      href="/assets/aistudio/cloud_39d0be03.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#AAB2C5]/25 text-sm font-medium text-[#F7F8FC] hover:border-[#42D6C5]/50 transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-4 h-4 text-[#8BE5E5]" />
                      Source PDF
                    </a>

                    <button
                      type="button"
                      onClick={() => setGlossaryOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#AAB2C5]/25 text-sm font-medium text-[#F7F8FC] hover:border-[#42D6C5]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-4 h-4 text-[#A78BFA]" />
                      Glossary (11)
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroOrganoid3D />
              </div>
            </div>

            {/* Quick Interactive Jump Modules Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  href: '#infection',
                  kicker: 'Interactive Lab 01',
                  title: 'Viral Entry Simulator',
                  desc: 'Step through how SARS-CoV-2 binds cell receptors and inspect intestinal organoid microscopy.',
                },
                {
                  href: '#organoids',
                  kicker: 'Interactive Lab 02',
                  title: 'Stem Cell Figure 1 Tree',
                  desc: 'Identify which stem-cell organoids were used in COVID-19 research and compare cell sources.',
                },
                {
                  href: '#body-atlas',
                  kicker: 'Interactive Lab 03',
                  title: '9-Organ Human Atlas',
                  desc: 'Click across nine human body structures and filter by vaccine and medicine studies.',
                },
                {
                  href: '#check-lab',
                  kicker: 'Interactive Lab 04',
                  title: 'Check Understanding',
                  desc: 'Test your knowledge with the four article review questions and the mouse vs. organoid debate.',
                },
              ].map((card) => (
                <a
                  key={card.href}
                  href={card.href}
                  className="group rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/75 p-5 hover:border-[#42D6C5]/55 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-mono text-[#8BE5E5] mb-1.5">{card.kicker}</p>
                    <h2 className="text-base font-semibold text-[#F7F8FC] group-hover:text-[#42D6C5] transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-xs text-[#AAB2C5] leading-relaxed mt-1.5">{card.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#42D6C5]">
                    Open Explorer
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* INFECTION BIOLOGY: BIG QUESTION + VIRAL ENTRY + MICROSCOPY */}
        <section id="infection" className="border-b border-[#AAB2C5]/10 bg-[#141B33]/65">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-14">
            {/* Big Research Question */}
            <div className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">The Scientific Problem</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  How Can We Study the Effects of a Virus on the Human Body?
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 space-y-4 text-base text-[#AAB2C5] leading-relaxed">
                  <p>
                    <strong className="text-[#F7F8FC] font-semibold">SARS-CoV-2</strong> causes
                    Coronavirus disease 2019 (COVID-19). Once the virus enters the human body, it
                    enters cells and uses them to make copies of itself. If the virus copies itself
                    too much, it can damage or kill those cells—and this cell damage and loss can
                    cause COVID-19.
                  </p>
                  <p>
                    Although SARS-CoV-2 often affects the{' '}
                    <strong className="text-[#F7F8FC] font-semibold">lungs</strong>, it can actually
                    damage organs throughout the body. Scientists needed reliable ways to learn
                    which cells and organs could be affected and how medicines and vaccines might be
                    developed.
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[#42D6C5]/35 bg-[#292044]/55 p-6 flex flex-col justify-between gap-4">
                  <span className="text-xs font-mono text-[#42D6C5]">Central Research Question</span>
                  <p className="text-lg font-semibold text-[#F7F8FC] leading-snug">
                    “How did organoid models help scientists understand SARS-CoV-2 infection and
                    support COVID-19 research?”
                  </p>
                  <span className="text-xs text-[#AAB2C5]">
                    Guided the November 2022 review by Han, Yang, Lacko, Roy, and Chen
                  </span>
                </div>
              </div>

              {/* Interactive Pathway: SARS-CoV-2 -> Human Cells -> Cell Damage -> Organ Effects */}
              <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#8BE5E5]">
                    Interactive Causal Chain: Infection to Organ Impact
                  </span>
                  <span className="text-xs font-mono text-[#AAB2C5]">Click any stage</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {CAUSAL_CHAIN.map((item, idx) => {
                    const active = idx === activeCausalIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveCausalIndex(idx)}
                        className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#292044] border-[#42D6C5]/70'
                            : 'bg-[#11172B]/70 border-[#AAB2C5]/15 hover:border-[#AAB2C5]/35'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono tabular-nums text-[#42D6C5]">
                            {item.step}
                          </span>
                          {idx < CAUSAL_CHAIN.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#AAB2C5]/60 hidden lg:block" />
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-[#F7F8FC] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#AAB2C5] leading-relaxed">{item.detail}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Understanding the Science: Cellular Entry Simulator */}
            <div className="space-y-6">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">Cellular Entry Mechanism</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  How Does SARS-CoV-2 Enter Human Cells?
                </h2>
                <p className="text-base text-[#AAB2C5] leading-relaxed">
                  Cells have a surrounding wall called the cell membrane. To copy itself, SARS-CoV-2
                  attaches to specific points on the cell membrane using its surface spike proteins
                  and enters via receptor-mediated binding.
                </p>
              </div>

              <ViralEntryDiagram />

              {/* Expandable Key Definitions */}
              <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/60 p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-base font-semibold text-[#F7F8FC]">
                    Expandable Cellular Vocabulary
                  </h3>
                  <span className="text-xs font-mono text-[#AAB2C5]">Click a term to expand</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EXPANDABLE_VOCAB.map((item) => {
                    const isOpen = openVocabTerm === item.term;
                    return (
                      <div
                        key={item.term}
                        className="rounded-lg border border-[#AAB2C5]/15 bg-[#11172B]/80 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenVocabTerm(isOpen ? null : item.term)}
                          aria-expanded={isOpen}
                          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#292044]/40 transition-colors"
                        >
                          <span className="text-sm font-semibold text-[#8BE5E5]">{item.term}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#AAB2C5]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#AAB2C5]" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-3.5 text-sm text-[#AAB2C5] leading-relaxed border-t border-[#AAB2C5]/10 pt-2.5">
                            {item.definition}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Page 1 Microscopy Channel Explorer */}
            <MicroscopyViewer />
          </div>
        </section>

        {/* ORGANOIDS & REVIEW METHODOLOGY */}
        <section id="organoids" className="border-b border-[#AAB2C5]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-14">
            <div className="space-y-6">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">Laboratory Organ Models</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  Miniature Models of Human Organs
                </h2>
                <p className="text-base text-[#AAB2C5] leading-relaxed">
                  An organoid is a small three-dimensional (3D) model of an organ grown in a
                  laboratory from <strong className="text-[#F7F8FC]">stem cells</strong> or{' '}
                  <strong className="text-[#F7F8FC]">adult cells</strong>. Stem cells are special
                  human cells that can turn into many different types of cells—including brain,
                  lung, or heart cells.
                </p>
              </div>

              <OrganoidModelViewer />
            </div>

            {/* Interactive Figure 1 Stem Cell Tree from PDF Page 2 */}
            <Figure1StemTree />

            {/* Research Methods (Literature Review) */}
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-mono text-[#8BE5E5]">Research Methods</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                    How Was the Research Conducted?
                  </h2>
                  <p className="text-base text-[#AAB2C5] leading-relaxed">
                    This article is a <strong className="text-[#F7F8FC]">scientific review</strong>{' '}
                    of existing studies—not a report of one newly conducted laboratory experiment.
                    The authors read through scientific papers about organoids and COVID-19 and
                    wrote a synthesis summarizing how scientists used organoids.
                  </p>
                  <p className="text-base text-[#AAB2C5] leading-relaxed">
                    Across the individual studies they reviewed, scientists infected their organoid
                    models with SARS-CoV-2 and observed which cells the virus entered and how the
                    virus affected them.
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[#A78BFA]/30 bg-[#292044]/50 p-6 space-y-3">
                  <p className="text-xs font-mono text-[#A78BFA]">
                    What the Authors Summarized
                  </p>
                  <ol className="space-y-2.5 text-sm text-[#F7F8FC]">
                    <li>1. The types of organoids used in COVID-19 research.</li>
                    <li>2. How scientists made these organoids.</li>
                    <li>3. How the SARS-CoV-2 virus affected the organoids.</li>
                    <li>4. Ways to make organoid research better in the future.</li>
                  </ol>
                </div>
              </div>

              <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#8BE5E5]">
                    Interactive Review Workflow
                  </span>
                  <span className="text-xs font-mono text-[#AAB2C5]">Click any stage</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {METHOD_STAGES.map((stage, idx) => {
                    const active = idx === activeMethodStage;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => setActiveMethodStage(idx)}
                        className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#292044] border-[#42D6C5]/70'
                            : 'bg-[#11172B]/70 border-[#AAB2C5]/15 hover:border-[#AAB2C5]/35'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono tabular-nums text-[#42D6C5]">
                            Stage {stage.step}
                          </span>
                          {idx < METHOD_STAGES.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#AAB2C5]/60 hidden lg:block" />
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-[#F7F8FC] mb-2">
                          {stage.title}
                        </h3>
                        <p className="text-xs text-[#AAB2C5] leading-relaxed">
                          {stage.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BODY ATLAS: 9 STUDIED ORGANS */}
        <section id="body-atlas" className="border-b border-[#AAB2C5]/10 bg-[#141B33]/65">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-mono text-[#8BE5E5]">Review Results · Body Systems</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                COVID-19 Research Went Beyond the Lungs
              </h2>
              <p className="text-base text-[#AAB2C5] leading-relaxed">
                The review identified organoid studies across nine human body structures. Filter by
                research role—medicine and vaccine studies, vaccine testing in tonsils, or
                multi-model organ systems—and click any organ to inspect its details.
              </p>
            </div>

            <HumanBodyExplorer />
          </div>
        </section>

        {/* CELL SOURCES: STEM VS ADULT */}
        <section id="cell-sources" className="border-b border-[#AAB2C5]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-mono text-[#8BE5E5]">Review Results · Cell Origins</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                Two Different Sources of Cells
              </h2>
              <p className="text-base text-[#AAB2C5] leading-relaxed">
                Depending on the organ studied, researchers generated organoids from adult cells,
                stem cells, or both cell sources together.
              </p>
            </div>

            <CellSourceMatrix />
          </div>
        </section>

        {/* DISCUSSION, LIMITATIONS & FUTURE DIRECTIONS */}
        <section id="limitations" className="border-b border-[#AAB2C5]/10 bg-[#141B33]/65">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-16">
            <div className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">
                  Discussion & Scientific Limitations
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  What Can Organoids NOT Show Us Yet?
                </h2>
                <p className="text-base text-[#AAB2C5] leading-relaxed">
                  Organoids helped scientists determine which cell types SARS-CoV-2 affects and
                  supported medicine and vaccine research—saving many lives. Yet the review
                  highlights two major biological limitations.
                </p>
              </div>

              <LimitationsComparison />
            </div>

            <div className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">Proposed Future Directions</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  How Can Scientists Make Organoids Better?
                </h2>
                <p className="text-base text-[#AAB2C5] leading-relaxed">
                  Toggle the authors’ three proposed improvements below to explore how future
                  organoid platforms could address current gaps.
                </p>
              </div>

              <FutureNetworkDiagram />
            </div>
          </div>
        </section>

        {/* CHECK YOUR UNDERSTANDING & CONCLUSION */}
        <section id="check-lab" className="border-b border-[#AAB2C5]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-16">
            <div className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">
                  Interactive Knowledge Lab · From Page 4 of the Article
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  Check Your Understanding
                </h2>
                <p className="text-base text-[#AAB2C5] leading-relaxed">
                  Test your understanding with the article’s four review questions and compare how
                  mice and organoids are used in disease research.
                </p>
              </div>

              <CheckUnderstandingLab />
            </div>

            {/* Conclusion */}
            <div className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-mono text-[#8BE5E5]">Conclusion</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F8FC] leading-tight">
                  What Did We Learn?
                </h2>
                <p className="text-base text-[#AAB2C5] leading-relaxed">
                  Organoids helped scientists understand which types of human cells SARS-CoV-2 can
                  affect and supported research into COVID-19 medicines and vaccines. However,
                  current organoid models still lack immune cells and organ-to-organ connections,
                  making future improvements essential.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    num: '01',
                    title: 'Useful Human Organ Models',
                    body: 'Organoids provide miniature 3D laboratory models of human organs grown from stem cells or adult cells.',
                  },
                  {
                    num: '02',
                    title: 'Supporting Treatments & Vaccines',
                    body: 'They helped scientists observe how SARS-CoV-2 affects cells and supported research into medicines and vaccines.',
                  },
                  {
                    num: '03',
                    title: 'More Realistic Systems Needed',
                    body: 'Including immune cells, connecting organoids, and exploring 3D printing could make future models far more informative.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/85 p-6 space-y-3"
                  >
                    <span className="text-xs font-mono tabular-nums text-[#42D6C5]">
                      {item.num}
                    </span>
                    <h3 className="text-lg font-semibold text-[#F7F8FC]">{item.title}</h3>
                    <p className="text-sm text-[#AAB2C5] leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>

              {/* Expandable Practical Health Context from Page 3 Conclusion */}
              <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowPreventionNote((v) => !v)}
                  aria-expanded={showPreventionNote}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#292044]/40 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-mono text-[#8BE5E5]">From the Article Conclusion</p>
                    <p className="text-sm font-semibold text-[#F7F8FC]">
                      Preventing Viral Spread & Supporting Immune Health
                    </p>
                  </div>
                  {showPreventionNote ? (
                    <ChevronUp className="w-4 h-4 text-[#AAB2C5]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#AAB2C5]" />
                  )}
                </button>
                {showPreventionNote && (
                  <div className="px-6 pb-5 pt-3 border-t border-[#AAB2C5]/12 text-sm text-[#AAB2C5] leading-relaxed">
                    Alongside laboratory organoid research—which helps reduce severe illness and
                    hospitalizations—the article notes everyday steps to limit viral spread and
                    support your immune system: wash hands with soap and water, stay home when not
                    feeling well, eat healthy food, exercise, and get plenty of rest.
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#42D6C5]/35 bg-gradient-to-br from-[#292044]/75 to-[#161E38]/90 p-8 sm:p-10 text-center space-y-5">
                <p className="text-xl sm:text-3xl font-bold text-[#F7F8FC] max-w-3xl mx-auto leading-snug">
                  “Understanding disease begins with understanding the cells that make us who we
                  are.”
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGlossaryOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#8BE5E5]/40 text-sm font-medium text-[#8BE5E5] hover:bg-[#42D6C5] hover:text-[#11172B] hover:border-[#42D6C5] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    Open Glossary of Key Terms
                  </button>
                  <a
                    href="#top"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#AAB2C5]/25 text-sm font-medium text-[#F7F8FC] hover:border-[#42D6C5]/50 transition-colors"
                  >
                    Back to Top
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REFERENCES */}
        <section id="references" className="bg-[#141B33]/65">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-mono text-[#8BE5E5]">References & Attribution</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F8FC]">Scientific Sources</h2>
              <p className="text-sm text-[#AAB2C5] leading-relaxed">
                Every scientific claim, anatomical structure, and comprehension check on this site
                is drawn strictly from the original peer-reviewed review, its November 2022
                educational article, and the reference institutions cited therein.
              </p>
            </div>

            <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 divide-y divide-[#AAB2C5]/12">
              {REFERENCES.map((ref) => (
                <div
                  key={ref.url}
                  className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#F7F8FC]">{ref.citation}</p>
                    <p className="text-sm text-[#AAB2C5] leading-relaxed">{ref.detail}</p>
                  </div>

                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#42D6C5]/40 text-xs font-mono text-[#42D6C5] hover:bg-[#42D6C5] hover:text-[#11172B] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>{ref.linkLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <footer className="border-t border-[#AAB2C5]/12 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#AAB2C5]">
              <span>Organoid Atlas · SARS-CoV-2 & Human Organoid Research</span>
              <span>Based on Han et al. (2022) · Biomedical Science Journal for Kids</span>
            </footer>
          </div>
        </section>
      </main>

      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
