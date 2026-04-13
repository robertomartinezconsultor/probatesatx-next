"use client";

import { useState, useCallback, type ReactNode } from "react";

type Answers = {
  hasWill?: boolean;
  hasRealEstate?: boolean;
  estateValue?: "under75k" | "75k-500k" | "over500k";
};

type Result = {
  title: string;
  description: string;
  price: string;
  icon: ReactNode;
};

function getResult(answers: Answers): Result {
  const { hasWill, hasRealEstate, estateValue } = answers;

  if (!hasWill) {
    if (estateValue === "under75k") {
      return {
        title: "Affidavit of Heirship",
        description:
          "A straightforward legal document that establishes inheritance rights without going through formal probate court proceedings.",
        price: "$2,000",
        icon: <DocIcon />,
      };
    }
    return {
      title: "Determination of Heirship",
      description:
        "A court proceeding to legally establish who the rightful heirs are when no valid will exists. Required for larger estates.",
      price: "$3,500+",
      icon: <GavelIcon />,
    };
  }

  if (!hasRealEstate && estateValue === "under75k") {
    return {
      title: "Small Estate Affidavit",
      description:
        "The simplest and most affordable probate option for smaller estates without real property. Avoids formal court proceedings entirely.",
      price: "$1,500",
      icon: <ShieldIcon />,
    };
  }

  if (hasRealEstate && estateValue === "over500k") {
    return {
      title: "Independent Administration",
      description:
        "Full probate with court oversight for complex or high-value estates. Provides maximum legal protection for all parties involved.",
      price: "$3,500",
      icon: <BuildingIcon />,
    };
  }

  return {
    title: "Muniment of Title",
    description:
      "An efficient probate method that transfers property directly through the will without the need for a full administration process.",
    price: "$2,500",
    icon: <HomeIcon />,
  };
}

/* ── SVG Icons ── */
function WillIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
      <path d="M10 9H8" />
    </svg>
  );
}

function QuestionIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function HouseIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}

function GavelIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8" />
      <path d="m16 16 6-6" />
      <path d="m8 8 6-6" />
      <path d="m9 7 8 8" />
      <path d="m21 11-8-8" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

/* ── Option Card ── */
function OptionCard({
  icon,
  label,
  selected,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-3 rounded-xl border-2 px-6 py-8
        transition-all duration-200 ease-out cursor-pointer select-none
        active:scale-[0.97]
        ${
          selected
            ? "border-[#0a2540] bg-blue-50/60"
            : "border-gray-200 bg-white hover:border-[#c9a84c]/60 hover:bg-[#fdf9f0]"
        }
      `}
    >
      <span className={selected ? "text-[#0a2540]" : "text-gray-400"}>{icon}</span>
      <span
        className="text-sm font-semibold tracking-wide"
        style={{
          color: selected ? "#0a2540" : "#374151",
          fontWeight: 600,
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </span>
    </button>
  );
}

/* ── Main Component ── */
export default function ProbateQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showResult, setShowResult] = useState(false);
  const [slideDir, setSlideDir] = useState<"left" | "right">("left");

  const progress = showResult ? 100 : step * 33;

  const advance = useCallback(
    (key: keyof Answers, value: Answers[keyof Answers]) => {
      const next = { ...answers, [key]: value };
      setAnswers(next);
      setSlideDir("left");

      if (step < 2) {
        setTimeout(() => setStep((s) => s + 1), 150);
      } else {
        setTimeout(() => setShowResult(true), 150);
      }
    },
    [answers, step]
  );

  const reset = () => {
    setSlideDir("right");
    setShowResult(false);
    setStep(0);
    setAnswers({});
  };

  const result = showResult ? getResult(answers) : null;

  return (
    <section className="w-full flex justify-center px-4 py-16">
      <div className="w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden bg-white">
        {/* Header */}
        <div
          className="px-8 pt-8 pb-6 rounded-t-2xl"
          style={{ backgroundColor: "#0a2540" }}
        >
          <h2
            className="text-white text-2xl mb-1"
            style={{ fontWeight: 600, letterSpacing: "-0.02em" }}
          >
            Which Probate Service Do You Need?
          </h2>
          <p
            className="text-white/60 text-sm mb-5"
            style={{ letterSpacing: "0.01em" }}
          >
            Answer 3 quick questions for a personalized recommendation.
          </p>

          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor: "#c9a84c",
              }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="relative px-8 py-10 min-h-[320px] overflow-hidden">
          {!showResult ? (
            <div
              key={step}
              className="animate-slideIn"
              style={{
                animation:
                  slideDir === "left"
                    ? "quizSlideLeft 300ms ease-out forwards"
                    : "quizSlideRight 300ms ease-out forwards",
              }}
            >
              {step === 0 && (
                <div>
                  <p
                    className="text-lg mb-6 text-center"
                    style={{
                      color: "#0a2540",
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Did your loved one leave a will?
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <OptionCard
                      icon={<WillIcon />}
                      label="Yes, there is a will"
                      selected={answers.hasWill === true}
                      onClick={() => advance("hasWill", true)}
                    />
                    <OptionCard
                      icon={<QuestionIcon />}
                      label="No will found"
                      selected={answers.hasWill === false}
                      onClick={() => advance("hasWill", false)}
                    />
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <p
                    className="text-lg mb-6 text-center"
                    style={{
                      color: "#0a2540",
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Is real estate involved?
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <OptionCard
                      icon={<HouseIcon />}
                      label="Yes, real estate"
                      selected={answers.hasRealEstate === true}
                      onClick={() => advance("hasRealEstate", true)}
                    />
                    <OptionCard
                      icon={<BriefcaseIcon />}
                      label="No real estate"
                      selected={answers.hasRealEstate === false}
                      onClick={() => advance("hasRealEstate", false)}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p
                    className="text-lg mb-6 text-center"
                    style={{
                      color: "#0a2540",
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Estimated total estate value?
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    <OptionCard
                      icon={
                        <span className="text-2xl font-light" style={{ color: "currentColor" }}>
                          $
                        </span>
                      }
                      label="Under $75K"
                      selected={answers.estateValue === "under75k"}
                      onClick={() => advance("estateValue", "under75k")}
                    />
                    <OptionCard
                      icon={
                        <span className="text-2xl font-light" style={{ color: "currentColor" }}>
                          $$
                        </span>
                      }
                      label="$75K - $500K"
                      selected={answers.estateValue === "75k-500k"}
                      onClick={() => advance("estateValue", "75k-500k")}
                    />
                    <OptionCard
                      icon={
                        <span className="text-2xl font-light" style={{ color: "currentColor" }}>
                          $$$
                        </span>
                      }
                      label="Over $500K"
                      selected={answers.estateValue === "over500k"}
                      onClick={() => advance("estateValue", "over500k")}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            result && (
              <div
                className="flex flex-col items-center text-center"
                style={{
                  animation: "quizFadeIn 400ms ease-out forwards",
                }}
              >
                <div className="mb-4">{result.icon}</div>
                <h3
                  className="text-xl mb-2"
                  style={{
                    color: "#0a2540",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {result.title}
                </h3>
                <p
                  className="text-gray-500 text-sm mb-5 max-w-md leading-relaxed"
                  style={{ letterSpacing: "0.01em" }}
                >
                  {result.description}
                </p>

                {/* Price pill */}
                <span
                  className="inline-block rounded-full px-5 py-1.5 text-sm mb-6"
                  style={{
                    backgroundColor: "#fdf9f0",
                    color: "#c9a84c",
                    fontWeight: 700,
                    border: "1px solid #c9a84c30",
                    letterSpacing: "0.01em",
                  }}
                >
                  Estimated: {result.price}
                </span>

                <a
                  href="/contact"
                  className="inline-block rounded-xl px-8 py-3.5 text-white text-sm transition-all duration-200 ease-out active:scale-[0.97]"
                  style={{
                    backgroundColor: "#0a2540",
                    fontWeight: 600,
                    letterSpacing: "0.01em",
                  }}
                >
                  Get Your Free Consultation
                </a>

                <button
                  type="button"
                  onClick={reset}
                  className="mt-4 text-sm text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                  style={{ letterSpacing: "0.01em" }}
                >
                  Start over
                </button>
              </div>
            )
          )}
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes quizSlideLeft {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes quizSlideRight {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes quizFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
