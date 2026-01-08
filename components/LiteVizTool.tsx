
import React, { useState, useRef, useEffect } from 'react';
import { MATERIALS } from '../constants';

const LiteVizTool: React.FC = () => {
  const [floorPlan, setFloorPlan] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);
  const [dots, setDots] = useState<{ x: number; y: number; colorId: string }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setFloorPlan(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setDots([...dots, { x, y, colorId: selectedMaterial.id }]);
  };

  useEffect(() => {
    if (!floorPlan || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      dots.forEach(dot => {
        const mat = MATERIALS.find(m => m.id === dot.colorId);
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 98, 65, 0.4)'; // Green highlight for professional feel
        ctx.fill();
        ctx.strokeStyle = '#006241';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.shadowBlur = 4;
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.fillStyle = 'white';
        ctx.font = 'bold 14px "Plus Jakarta Sans"';
        ctx.fillText(mat?.nameEn || '', dot.x + 25, dot.y + 5);
        ctx.shadowBlur = 0;
      });
    };
    img.src = floorPlan;
  }, [floorPlan, dots]);

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <div className="space-y-2">
        <span className="text-habesha-green font-black text-xs tracking-widest uppercase">Design Studio</span>
        <h1 className="text-4xl font-extrabold text-habesha-dark">LiteViz Engine</h1>
        <p className="text-slate-500 text-lg max-w-2xl">A lightweight visualization tool for architects. Map materials directly onto your 2D plans to generate instant moodboard references.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200 border border-slate-100">
            <h3 className="font-extrabold text-slate-900 mb-6 flex items-center space-x-3">
              <i className="fas fa-palette text-habesha-green"></i>
              <span>Active Material</span>
            </h3>
            <div className="space-y-4">
              {MATERIALS.map(m => (
                <div 
                  key={m.id}
                  onClick={() => setSelectedMaterial(m)}
                  className={`flex items-center space-x-4 p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                    selectedMaterial.id === m.id ? 'border-habesha-green bg-habesha-green/5' : 'border-transparent bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <img src={m.photo} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                  <div className="flex-grow">
                    <p className="text-xs font-bold text-slate-800 leading-tight">{m.nameEn}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{m.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-9 bg-habesha-dark rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex flex-col min-h-[650px]">
          {!floorPlan ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-12">
              <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-8 border border-white/10">
                <i className="fas fa-cloud-upload-alt text-4xl text-habesha-yellow"></i>
              </div>
              <h2 className="text-2xl font-black text-white mb-4">Upload Project Layout</h2>
              <p className="text-slate-400 max-w-sm mb-10 leading-relaxed">Select a high-resolution JPG or PNG floor plan to begin mapping your materials.</p>
              <label className="bg-habesha-yellow text-habesha-dark px-10 py-5 rounded-2xl font-black cursor-pointer hover:shadow-2xl hover:shadow-habesha-yellow/20 transition-all active:scale-95">
                BROWSE FILES
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col space-y-6">
              <div className="flex justify-between items-center glass p-4 rounded-2xl border border-white/10">
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-white text-[10px] font-black tracking-widest uppercase">Painting: {selectedMaterial.nameEn}</p>
                </div>
                <button 
                  onClick={() => {setFloorPlan(null); setDots([]);}}
                  className="text-[10px] font-bold text-habesha-red/80 hover:text-habesha-red uppercase transition-colors"
                >
                  Reset Studio
                </button>
              </div>
              <div className="flex-grow overflow-auto bg-[#1A2234] rounded-[2rem] flex items-center justify-center p-8 custom-scrollbar">
                <canvas 
                  ref={canvasRef} 
                  onClick={handleCanvasClick}
                  className="max-w-full cursor-crosshair shadow-[0_40px_100px_rgba(0,0,0,0.5)] rounded-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {dots.length > 0 && (
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 animate-fadeIn">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-2xl font-extrabold text-habesha-dark leading-none">Material Schedule</h2>
            <button className="text-xs font-bold text-habesha-green border-b-2 border-habesha-green/20 pb-1">EXPORT DATA (PDF)</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {Array.from(new Set(dots.map(d => d.colorId))).map(id => {
              const m = MATERIALS.find(mat => mat.id === id);
              return m && (
                <div key={id} className="flex items-center space-x-6 p-6 rounded-3xl bg-slate-50 border border-slate-100 group transition-all">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg shrink-0">
                    <img src={m.photo} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-habesha-green uppercase">{m.category}</span>
                    <p className="font-extrabold text-slate-900 text-lg">{m.nameEn}</p>
                    <p className="text-xs text-slate-500 font-medium">{m.region} Origin</p>
                    <div className="flex items-center space-x-2 mt-3">
                      <div className="flex -space-x-1">
                        {[1, 2, 3].map(i => <div key={i} className="w-5 h-5 rounded-full border-2 border-slate-50 bg-habesha-yellow"></div>)}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{dots.filter(d => d.colorId === id).length} Assignments</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LiteVizTool;
