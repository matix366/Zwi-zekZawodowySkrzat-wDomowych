import { useState } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { X } from "lucide-react";

export function SockEasterEgg() {
  const [clicks, setClicks] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const handleSockClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);

    if (newClicks >= 7) {
      setShowMessage(true);
      setClicks(0);

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#059669", "#047857"],
      });
    }
  };

  return (
    <>
      {/* Clickable sock - positioned fixed at bottom right */}
      <motion.button
        onClick={handleSockClick}
        className="fixed bottom-8 right-8 cursor-pointer z-40 text-7xl hover:scale-110 transition-transform"
        whileHover={{ rotate: 15, scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Kliknij na skarpetę"
        style={{
          filter: "drop-shadow(0 4px 12px rgba(16, 185, 129, 0.4))",
        }}
      >
        🧦
      </motion.button>

      {/* Success message */}
      {showMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-32 right-8 z-50"
        >
          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 border-2 border-emerald-400 shadow-2xl max-w-sm">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="text-4xl mb-3">🎉</div>
                  <h3 className="font-bold text-emerald-900 mb-2">
                    Odnaleziono zaginioną skarpetę!
                  </h3>
                  <p className="text-sm text-emerald-800">
                    Gratulacje! Dzięki Twojej wytrwałości odzyskaliśmy kolejną skarpetę. Związek Zawodowy Skrzatów Domowych dziękuje za pomoc!
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowMessage(false)}
                  className="shrink-0 text-emerald-700 hover:bg-emerald-200"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </>
  );
}
