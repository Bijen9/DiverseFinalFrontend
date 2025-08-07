"use client";

import { useEffect, useState } from "react";

type CountdownTimerProps = {
  targetDate: Date;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const isEventOngoing =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  if (isEventOngoing) {
 return (
  <div className="flex items-center justify-center">
    <div className="relative px-6 py-3 rounded-xl bg-green-600/10 backdrop-blur-md border border-green-400 shadow-md animate-pulse">
      <div className="text-lg sm:text-xl md:text-2xl font-semibold text-green-300 tracking-wide uppercase">
        Ongoing Event
      </div>

      {/* Subtle glowing animation ring */}
      <div className="absolute -inset-1 rounded-xl border border-green-400 opacity-20 blur-xl animate-ping" />
    </div>
  </div>
);

  }

  return (
   <div className="w-full flex justify-start sm:justify-start items-center  ">
  <div className="flex gap-3 sm:gap-6 scale-90 sm:scale-100">
    {[
      { value: timeLeft.days, label: "Days" },
      { value: timeLeft.hours, label: "Hours" },
      { value: timeLeft.minutes, label: "Minutes" },
      { value: timeLeft.seconds, label: "Seconds" },
    ].map(({ value, label }) => (
      <div key={label} className="flex flex-col items-center">
        <div className="relative mb-1 rounded-xl bg-white/10 backdrop-blur-lg px-3 py-1">
          <div className="text-3xl sm:text-4xl font-bold text-white">
            {String(value).padStart(2, "0")}
          </div>
        </div>
        <div className="text-xs sm:text-sm text-white/70 uppercase tracking-wider">
          {label}
        </div>
      </div>
    ))}
  </div>
</div>



  );
}
