import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Copy,
  RefreshCw,
  Check,
  ShieldCheck,
  ShieldAlert,
  Shield,
} from 'lucide-react';

function App() {
  const [length, setLength] = useState(12);
  const [numbersAllowed, setNumbersAllowed] = useState(true);
  const [specialCharactersAllowed, setSpecialCharactersAllowed] =
    useState(false);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState('weak');

  // Ref for selection
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (numbersAllowed) str += '0123456789';
    if (specialCharactersAllowed) str += '!@#$%^&*()_+[]{}|;:,.<>?';

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
    checkStrength(pass);
  }, [length, numbersAllowed, specialCharactersAllowed]);

  const checkStrength = (pass) => {
    let score = 0;
    if (pass.length > 8) score++;
    if (pass.length > 12) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) setStrength('weak');
    else if (score <= 3) setStrength('medium');
    else setStrength('strong');
  };

  const copyToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);

    // Fallback for iframe environments, though navigator.clipboard is preferred
    try {
      window.navigator.clipboard.writeText(password);
    } catch (e) {
      document.execCommand('copy');
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numbersAllowed, specialCharactersAllowed, passwordGenerator]);

  // Helper for strength color
  const getStrengthColor = () => {
    switch (strength) {
      case 'weak':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'strong':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStrengthText = () => {
    switch (strength) {
      case 'weak':
        return 'Weak';
      case 'medium':
        return 'Medium';
      case 'strong':
        return 'Strong';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-slate-800 border-b border-slate-700">
          <h1 className="text-2xl font-bold text-center text-white flex items-center justify-center gap-2">
            <ShieldCheck className="text-indigo-500" />
            Password Gen
          </h1>
          <p className="text-slate-400 text-center text-sm mt-1">
            Create secure passwords instantly
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Display Area */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {strength === 'strong' ? (
                <Shield className="h-5 w-5 text-green-500" />
              ) : (
                <ShieldAlert
                  className={`h-5 w-5 ${
                    strength === 'weak' ? 'text-red-500' : 'text-yellow-500'
                  }`}
                />
              )}
            </div>
            <input
              type="text"
              value={password}
              className="block w-full pl-10 pr-24 py-4 bg-slate-900 border border-slate-600 rounded-xl text-slate-100 font-mono text-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              readOnly
              ref={passwordRef}
            />

            <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
              <button
                onClick={passwordGenerator}
                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-colors"
                title="Regenerate"
              >
                <RefreshCw size={20} />
              </button>
              <button
                onClick={copyToClipboard}
                className={`p-2 rounded-lg flex items-center gap-2 font-medium text-sm transition-all ${
                  copied
                    ? 'bg-green-500/10 text-green-500'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30'
                }`}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span className="hidden sm:inline">
                  {copied ? 'Copied' : 'Copy'}
                </span>
              </button>
            </div>
          </div>

          {/* Strength Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs uppercase tracking-wider font-semibold text-slate-400">
              <span>Strength</span>
              <span
                className={`${
                  strength === 'weak'
                    ? 'text-red-400'
                    : strength === 'medium'
                    ? 'text-yellow-400'
                    : 'text-green-400'
                }`}
              >
                {getStrengthText()}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ease-out ${getStrengthColor()} ${
                  strength === 'weak'
                    ? 'w-1/3'
                    : strength === 'medium'
                    ? 'w-2/3'
                    : 'w-full'
                }`}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6 pt-2">
            {/* Length Slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-slate-300">
                <label className="font-medium">Password Length</label>
                <span className="text-indigo-400 font-mono text-lg">
                  {length}
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={32}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex items-center justify-between p-3 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <span className="text-slate-300 group-hover:text-white transition-colors">
                  Numbers
                </span>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={numbersAllowed}
                    onChange={() => setNumbersAllowed((prev) => !prev)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <span className="text-slate-300 group-hover:text-white transition-colors">
                  Symbols
                </span>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={specialCharactersAllowed}
                    onChange={() =>
                      setSpecialCharactersAllowed((prev) => !prev)
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
