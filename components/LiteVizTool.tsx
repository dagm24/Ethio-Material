
import React, { useState, useRef, useEffect } from 'react';
import { MATERIALS } from '../constants.js';

const LiteVizTool: React.FC = () => {
  const [floorPlan, setFloorPlan] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);
  const [dots, setDots] = useState<{ x: number; y: number; colorId: string }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    const x = (e.clientX - rect.left) * (canvasRef.current.width / rect.width);
    const y = (e.clientY - rect.top) * (canvasRef.current.height / rect.height);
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
        ctx.fillStyle = 'rgba(0, 98, 65, 0.4)';
        ctx.fill();
        ctx.strokeStyle = '#006241';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 16px sans-serif';
        ctx.shadowColor = 'rgba(0,0,0,0.8)';
        ctx.shadowBlur = 4;
        ctx.fillText(mat?.nameEn || '', dot.x + 25, dot.y + 5);
        ctx.shadowBlur = 0;
      });
    };
    img.src = floorPlan;
  }, [floorPlan, dots]);

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-fadeIn">
      <div className="space-y-2">
        <span className="text-habesha-green font-black text-xs tracking-widest uppercase">Design Studio</span>
        <h1 className="text-4xl font-extrabold text-habesha-dark">LiteViz Engine</h1>
        <p className="text-slate-500 text-lg max-w-2xl">Visualise materials on your 2D plans instantly.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="font-extrabold text-slate-900 mb-6 flex items-center space-x-3 text-sm uppercase tracking-widest">
              <i className="fas fa-palette text-habesha-green"></i>
              <span>Active Item</span>
            </h3>
            <div className="space-y-4">
              {MATERIALS.map(m => (
                <div 
                  key={m.id}
                  onClick={() => setSelectedMaterial(m)}
                  className={`flex items-center space-x-3 p-3 rounded-2xl cursor-pointer transition-all border-2 ${
                    selectedMaterial.id === m.id ? 'border-habesha-green bg-habesha-green/5 shadow-sm' : 'border-transparent bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <img src={m.photo} className="w-10 h-10 rounded-lg object-cover" />
                  <p className="text-[11px] font-bold text-slate-800 leading-tight truncate">{m.nameEn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-9 bg-habesha-dark rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex flex-col min-h-[600px] justify-center items-center">
          {!floorPlan ? (
            <div className="text-center p-12">
              <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-8 border border-white/10 mx-auto">
                <i className="fas fa-file-upload text-3xl text-habesha-yellow"></i>
              </div>
              <h2 className="text-2xl font-black text-white mb-4">Upload Floor Plan</h2>
              <label className="bg-habesha-yellow text-habesha-dark px-10 py-4 rounded-2xl font-black cursor-pointer hover:scale-105 transition-all inline-block">
                CHOOSE FILE
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col space-y-4">
              <div className="flex justify-between items-center glass p-3 rounded-2xl border border-white/10">
                <span className="text-white text-[10px] font-black uppercase tracking-widest">Tool: Click to Paint {selectedMaterial.nameEn}</span>
                <button onClick={() => {setFloorPlan(null); setDots([]);}} className="text-[10px] font-bold text-habesha-red uppercase">Reset</button>
              </div>
              <div className="bg-[#1A2234] rounded-3xl overflow-auto p-4 flex justify-center items-center min-h-[500px]">
                <canvas ref={canvasRef} onClick={handleCanvasClick} className="max-w-full cursor-crosshair shadow-2xl" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiteVizTool;
