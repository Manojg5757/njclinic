"use client";

import { useEffect, useState } from "react";

export default function Hours() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const timer = setTimeout(() => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday
      const hour = now.getHours();

      // Mon-Sat: 9AM-1PM and 5PM-8:30PM
      if (day >= 1 && day <= 6) {
        if ((hour >= 9 && hour < 13) || (hour >= 17 && hour < 20) || (hour === 20 && now.getMinutes() <= 30)) {
          setIsOpen(true);
        } else {
          setIsOpen(false);
        }
      } else {
        setIsOpen(false);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-border">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className={`w-3 h-3 rounded-full ${isOpen ? "bg-green-500" : "bg-red-500"} animate-pulse`} />
          <h3 className="text-2xl font-display font-bold text-text-dark">
            {isOpen ? "Open Now" : "Currently Closed"}
          </h3>
        </div>
        
        <table className="w-full text-left border-collapse">
          <tbody>
            <tr className="border-b border-border">
              <td className="py-4 font-semibold text-text-dark">Monday – Saturday</td>
              <td className="py-4 text-right text-text-mid">9:00 AM – 1:00 PM<br/>5:00 PM – 8:30 PM</td>
            </tr>
            <tr>
              <td className="py-4 font-semibold text-text-dark">Sunday</td>
              <td className="py-4 text-right text-accent font-medium">Emergency Only</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
