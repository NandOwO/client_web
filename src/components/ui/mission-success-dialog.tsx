import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';

import { Button } from './button';

export interface MissionSuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  primaryButtonText: string;
  onPrimaryClick: () => void;
  pointsEarned?: number;
  children?: React.ReactNode;
}

export const MissionSuccessDialog: React.FC<MissionSuccessDialogProps> = ({
  isOpen,
  onClose,
  title,
  description,
  primaryButtonText,
  onPrimaryClick,
  pointsEarned,
  children,
}) => {
  const handlePrimaryClick = () => {
    onPrimaryClick();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Animated Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Animated Dialog Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-[2rem] border-none bg-white shadow-2xl"
          >
            <div className="relative p-8 text-center flex flex-col items-center">
              
              {/* Confetti / Sparkles decoration */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#8bd6b6]/30 to-transparent -z-10 rounded-t-[2rem]"></div>

              {/* Close Button */}
              <button
                className="absolute right-4 top-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
                onClick={onClose}
                aria-label="Cerrar modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Illustration / Icon */}
              <motion.div 
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", delay: 0.1 }}
                className="w-24 h-24 bg-green-100 text-[#00513b] rounded-full flex items-center justify-center mb-6 shadow-inner"
              >
                <CheckCircle2 className="w-12 h-12" />
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-2 text-2xl font-black text-gray-800"
              >
                {title}
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6 text-sm text-gray-500 font-medium leading-relaxed"
              >
                {description}
              </motion.p>

              {/* Reward Badge */}
              {pointsEarned && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-[#00513b] text-white font-bold py-2 px-6 rounded-full inline-flex items-center gap-2 mb-8 shadow-lg shadow-[#00513b]/30"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span>+{pointsEarned} Puntos UTP</span>
                </motion.div>
              )}

              {/* Optional custom content (e.g. coupon codes) */}
              {children && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="w-full mb-6"
                >
                  {children}
                </motion.div>
              )}

              {/* Form elements */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="w-full"
              >
                <Button onClick={handlePrimaryClick} size="lg" className="w-full text-base font-bold rounded-xl bg-[#00513b] hover:bg-[#004532]">
                  {primaryButtonText}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
