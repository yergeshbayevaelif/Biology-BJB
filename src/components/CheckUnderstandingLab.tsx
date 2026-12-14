import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { CHECK_YOUR_UNDERSTANDING } from '../data/researchData';

export const CheckUnderstandingLab: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [debateView, setDebateView] = useState<'mice' | 'organoids' | 'together'>('together');

  const handleSelect = (qId: number, choiceIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: choiceIdx }));
  };

  return (
    <div className="space-y-8">
      {/* Interactive 4-Question Comprehension Check (from PDF Page 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CHECK_YOUR_UNDERSTANDING.map((q) => {
          const picked = selectedAnswers[q.id];
          const hasAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/85 p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono tabular-nums text-[#8BE5E5]">
                    Question 0{q.id}
                  </span>
                  {hasAnswered && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-mono ${
                        isCorrect ? 'text-[#42D6C5]' : 'text-[#FCA5A5]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verified
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          Review Hint
                        </>
                      )}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-semibold text-[#F7F8FC] leading-snug">
                  {q.question}
                </h3>

                <div className="space-y-2">
                  {q.choices.map((choice, idx) => {
                    const isPicked = picked === idx;
                    const isRightChoice = idx === q.correctIndex;

                    let btnStyle =
                      'border-[#AAB2C5]/15 bg-[#11172B]/70 text-[#AAB2C5] hover:text-[#F7F8FC] hover:border-[#AAB2C5]/35';

                    if (hasAnswered) {
                      if (isPicked && isRightChoice) {
                        btnStyle = 'border-[#42D6C5] bg-[#13323B] text-[#F7F8FC]';
                      } else if (isPicked && !isRightChoice) {
                        btnStyle = 'border-[#F87171] bg-[#3B1824] text-[#F7F8FC]';
                      } else if (isRightChoice) {
                        btnStyle = 'border-[#42D6C5]/45 bg-[#11172B] text-[#8BE5E5]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelect(q.id, idx)}
                        className={`w-full text-left rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed transition-colors cursor-pointer ${btnStyle}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasAnswered ? (
                <div className="rounded-lg border border-[#AAB2C5]/15 bg-[#11172B]/90 p-3.5 text-xs text-[#AAB2C5] leading-relaxed">
                  <strong className="text-[#42D6C5] font-medium block mb-1">
                    From the Article:
                  </strong>
                  {q.verifiedAnswer}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs text-[#AAB2C5]/75 pt-1">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Select an option to check against the article</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Question 5 from PDF Page 4: Mice vs. Organoids Interactive Comparison */}
      <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/85 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#AAB2C5]/12 pb-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#A78BFA] mb-1">
              Critical Thinking · Article Question 05
            </p>
            <h3 className="text-xl font-semibold text-[#F7F8FC]">
              Animal Models (Mice) vs. Human Organoids in Disease Research
            </h3>
            <p className="text-sm text-[#AAB2C5] mt-1 leading-relaxed">
              Before organoids, much disease research relied on mice. Compare what each approach
              offers based strictly on the article.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-lg bg-[#11172B] border border-[#AAB2C5]/15"
            role="tablist"
            aria-label="Compare animal and organoid models"
          >
            {[
              { id: 'together', label: 'Side-by-Side' },
              { id: 'mice', label: 'Why Mice Were Used' },
              { id: 'organoids', label: 'Organoid Strengths & Gaps' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={debateView === tab.id}
                onClick={() => setDebateView(tab.id as 'mice' | 'organoids' | 'together')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  debateView === tab.id
                    ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                    : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(debateView === 'together' || debateView === 'mice') && (
            <div
              className={`rounded-lg border border-[#AAB2C5]/15 bg-[#11172B]/80 p-5 space-y-3 ${
                debateView === 'mice' ? 'md:col-span-2' : ''
              }`}
            >
              <p className="text-xs font-mono text-[#A78BFA]">Traditional Animal Studies (Mice)</p>
              <h4 className="text-base font-semibold text-[#F7F8FC]">
                Why Researchers Used Mice Before Organoids
              </h4>
              <ul className="space-y-2 text-sm text-[#AAB2C5] leading-relaxed">
                <li>· The body of a mouse is similar to the body of a human.</li>
                <li>· Mice get many of the same diseases as humans do.</li>
                <li>
                  · Mice live short lives, allowing scientists to observe how a disease changes over
                  the entire life of the animal.
                </li>
              </ul>
            </div>
          )}

          {(debateView === 'together' || debateView === 'organoids') && (
            <div
              className={`rounded-lg border border-[#42D6C5]/30 bg-[#11172B]/80 p-5 space-y-3 ${
                debateView === 'organoids' ? 'md:col-span-2' : ''
              }`}
            >
              <p className="text-xs font-mono text-[#42D6C5]">Laboratory Organoid Models</p>
              <h4 className="text-base font-semibold text-[#F7F8FC]">
                What Organoids Offer & What Still Needs Improvement
              </h4>
              <ul className="space-y-2 text-sm text-[#AAB2C5] leading-relaxed">
                <li>· Grown from human stem cells or adult cells and do not use animals.</li>
                <li>· Easy to use for observing how SARS-CoV-2 affects specific human cells.</li>
                <li>
                  · Current limitations remain: they lack immune cells and organ-to-organ
                  connections, which scientists hope to improve in the future.
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
