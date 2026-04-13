import { IconChat, IconDocument, IconGavel, IconCheckCircle } from "./Icons";

const stepIcons = [IconChat, IconDocument, IconGavel, IconCheckCircle];

interface Step {
  number: string;
  title: string;
  description: string;
}

interface StepFlowProps {
  steps: Step[];
}

export default function StepFlow({ steps }: StepFlowProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
      {steps.map((step, i) => (
        <div key={i} className="relative flex flex-col items-center text-center px-6">
          {/* Connecting line */}
          {i < steps.length - 1 && (
            <div className="hidden md:block absolute top-7 left-[calc(50%+28px)] w-[calc(100%-56px)] h-0.5 bg-[#c9a84c]/30" />
          )}
          {/* Step icon */}
          {(() => { const StepIcon = stepIcons[i] || stepIcons[0]; return <StepIcon size={22} className="text-[#c9a84c] mb-2" />; })()}
          {/* Number circle */}
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#c9a84c] bg-white">
            <span className="text-lg font-bold text-[#0a2540]">{step.number}</span>
          </div>
          <h3 className="mt-4 text-xl font-semibold text-[#0a2540]">{step.title}</h3>
          <p className="mt-2 text-gray-600 leading-relaxed">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
