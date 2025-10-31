'use client';
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchCaptcha } from '@/app/actions';
import { Loader2 } from 'lucide-react';

type CaptchaModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSolve: (solution: string, challengeId: string) => void;
};

const CaptchaModal = ({ isOpen, onClose, onSolve }: CaptchaModalProps) => {
  const [challenge, setChallenge] = useState<{ question: string; challengeId: string } | null>(null);
  const [solution, setSolution] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      fetchCaptcha()
        .then(setChallenge)
        .finally(() => setIsLoading(false));
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (solution && challenge) {
      onSolve(solution, challenge.challengeId);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-gray-900 border-cyan-400 text-white">
        <DialogHeader>
          <DialogTitle className="font-headline text-cyan-300">Security Authorization</DialogTitle>
          <DialogDescription className="text-gray-400">
            To prevent automated abuse, please solve the following challenge.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-24">
              <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
            </div>
          ) : (
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="captcha-solution" className="text-right text-gray-300">
                {challenge?.question}
              </Label>
              <Input
                id="captcha-solution"
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-600 focus:ring-cyan-400 font-code"
                autoComplete="off"
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
            </div>
          )}
        </div>
        <DialogFooter>
          <Button 
            type="submit" 
            onClick={handleSubmit} 
            disabled={isLoading || !solution}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold"
          >
            Authorize
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CaptchaModal;
