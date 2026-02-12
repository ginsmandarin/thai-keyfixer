import React, { useState } from 'react';
import { ArrowLeftRight, Copy, Check, Trash2, Globe2, Languages } from 'lucide-react';
import { convertLayout } from '../utils/mappings';
import { Button } from './Button';

export const Converter: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFixThaiToEng = () => {
    // Input is Thai gibberish (e.g. "จำสสน"), User wants English ("Hello")
    const result = convertLayout(input, 'EN');
    setOutput(result);
  };

  const handleFixEngToThai = () => {
    // Input is English gibberish (e.g. "l;ylfu"), User wants Thai ("สวัสดี")
    const result = convertLayout(input, 'TH');
    setOutput(result);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
  };

  const handleSwap = () => {
    setInput(output);
    setOutput(input);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Input Section */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col h-[400px]">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <label htmlFor="input-text" className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
            <Globe2 className="w-4 h-4" />
            วางข้อความที่พิมพ์ผิดตรงนี้
          </label>
          {input && (
             <button onClick={handleClear} className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50" title="ล้างข้อความ">
               <Trash2 className="w-4 h-4" />
             </button>
          )}
        </div>
        <textarea
          id="input-text"
          className="flex-grow w-full p-6 resize-none focus:outline-none text-lg text-slate-800 placeholder:text-slate-300 font-sans"
          placeholder="ตัวอย่าง: l;ylfu หรือ s]u"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
        />
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3 flex-wrap">
           <Button 
            onClick={handleFixEngToThai} 
            disabled={!input}
            variant="primary"
            icon={Languages}
            className="flex-1"
           >
             แก้เป็นไทย (Eng -> Thai)
           </Button>
           <Button 
            onClick={handleFixThaiToEng} 
            disabled={!input}
            variant="secondary"
            icon={Languages}
            className="flex-1"
           >
             แก้เป็นอังกฤษ (Thai -> Eng)
           </Button>
        </div>
      </div>

      {/* Output Section */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col h-[400px] relative">
         {/* Connector Icon for Desktop (absolute positioned) */}
        <div className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
          <div className="bg-white p-2 rounded-full shadow-lg border border-slate-100 text-slate-400">
             <ArrowLeftRight className="w-5 h-5" />
          </div>
        </div>

        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <label className="text-sm font-semibold text-blue-600 uppercase tracking-wider flex items-center gap-2">
            <Check className="w-4 h-4" />
            ข้อความที่ถูกต้อง
          </label>
          <div className="flex gap-2">
             <button 
                onClick={handleSwap} 
                disabled={!output}
                className="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-md hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400" 
                title="สลับข้อความ"
              >
               <ArrowLeftRight className="w-4 h-4" />
             </button>
             <button 
                onClick={handleCopy} 
                disabled={!output}
                className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded transition-all ${copied ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:hover:bg-slate-100'}`}
             >
               {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
               {copied ? 'คัดลอกแล้ว' : 'คัดลอก'}
             </button>
          </div>
        </div>
        <div className="flex-grow w-full p-6 overflow-auto bg-slate-50/30">
          {output ? (
            <p className="text-lg text-slate-800 whitespace-pre-wrap leading-relaxed animate-in fade-in duration-300">
              {output}
            </p>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 select-none">
              <span className="text-6xl mb-4 opacity-20">⌨️</span>
              <p>ผลลัพธ์จะแสดงตรงนี้</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};