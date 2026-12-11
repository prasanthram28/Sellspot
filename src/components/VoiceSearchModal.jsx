import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, Sparkles } from 'lucide-react';

export default function VoiceSearchModal({ isOpen, onClose, onResult }) {
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setTranscript('');
    setError('');

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Voice search is not supported in this browser. Try Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const current = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join('');
      setTranscript(current);

      if (event.results[0].isFinal) {
        onResult(current);
        setTimeout(() => onClose(), 500);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'no-speech') {
        setError('No speech detected. Please try speaking again.');
      } else {
        setError('Microphone permission denied or unavailable.');
      }
    };

    recognition.start();

    return () => {
      recognition.stop();
    };
  }, [isOpen, onClose, onResult]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-emerald-500/30 bg-white dark:bg-[#111916] p-8 text-center shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
              <motion.span
                animate={{ scale: [1, 1.45, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-emerald-500/30"
              />
              <motion.span
                animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0.2, 0.7] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
                className="absolute inset-2 rounded-full bg-emerald-500/40"
              />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/40">
                <Mic className="h-8 w-8" />
              </div>
            </div>

            <h3 className="text-xl font-bold tracking-tight">
              {error ? 'Microphone Issue' : 'Listening...'}
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {error || 'Try saying "iPhone 15", "Mountain Bike", or "Model Y"'}
            </p>

            {transcript && (
              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-emerald-600 dark:text-emerald-400 font-medium">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>"{transcript}"</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
