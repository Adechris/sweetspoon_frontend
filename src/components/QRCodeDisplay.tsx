// import { useState } from 'react';
// import { QRCodeSVG } from 'qrcode.react';
// import { X, Download, Maximize2 } from 'lucide-react';

// interface QRCodeDisplayProps {
//     value: string;
//     tableNumber: number;
//     branchName?: string;
//     size?: number;
// }

// const QRCodeDisplay = ({ value, tableNumber, branchName = 'Sweet Spoon', size = 80 }: QRCodeDisplayProps) => {
//     const [fullscreen, setFullscreen] = useState(false);

//     const downloadQR = () => {
//         const svg = document.querySelector(`#qr-table-${tableNumber} svg`);
//         if (!svg) return;
//         const svgData = new XMLSerializer().serializeToString(svg);
//         const canvas = document.createElement('canvas');
//         const ctx = canvas.getContext('2d');
//         const img = new Image();
//         img.onload = () => {
//             canvas.width = 400;
//             canvas.height = 480;
//             if (ctx) {
//                 ctx.fillStyle = '#ffffff';
//                 ctx.fillRect(0, 0, canvas.width, canvas.height);
//                 ctx.drawImage(img, 50, 30, 300, 300);
//                 ctx.fillStyle = '#1a1a1a';
//                 ctx.font = 'bold 24px sans-serif';
//                 ctx.textAlign = 'center';
//                 ctx.fillText(`${branchName}`, canvas.width / 2, 370);
//                 ctx.font = '20px sans-serif';
//                 ctx.fillText(`Table ${tableNumber}`, canvas.width / 2, 400);
//                 ctx.font = '14px sans-serif';
//                 ctx.fillStyle = '#666666';
//                 ctx.fillText('Scan to view menu & order', canvas.width / 2, 435);
//             }
//             const link = document.createElement('a');
//             link.download = `tastebites-table-${tableNumber}-qr.png`;
//             link.href = canvas.toDataURL('image/png');
//             link.click();
//         };
//         img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
//     };

//     return (
//         <>
//             <div id={`qr-table-${tableNumber}`} className="flex flex-col items-center gap-2">
//                 <div className="bg-white p-2 rounded-xl shadow-sm">
//                     <QRCodeSVG
//                         value={value}
//                         size={size}
//                         level="M"
//                         bgColor="#ffffff"
//                         fgColor="#1a1a1a"
//                     />
//                 </div>
//                 <div className="flex gap-1">
//                     <button
//                         onClick={() => setFullscreen(true)}
//                         className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
//                         title="Expand"
//                     >
//                         <Maximize2 className="w-3.5 h-3.5" />
//                     </button>
//                     <button
//                         onClick={downloadQR}
//                         className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
//                         title="Download"
//                     >
//                         <Download className="w-3.5 h-3.5" />
//                     </button>
//                 </div>
//             </div>

//             {/* Fullscreen overlay */}
//             {fullscreen && (
//                 <div className="fixed inset-0 z-[60] bg-foreground/80 flex items-center justify-center p-4" onClick={() => setFullscreen(false)}>
//                     <div className="bg-card rounded-2xl p-8 max-w-sm w-full text-center shadow-elevated animate-scale-in" onClick={e => e.stopPropagation()}>
//                         <button
//                             onClick={() => setFullscreen(false)}
//                             className="absolute top-4 right-4 w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors"
//                         >
//                             <X className="w-5 h-5" />
//                         </button>
//                         <div className="bg-white p-6 rounded-xl inline-block mb-4">
//                             <QRCodeSVG value={value} size={240} level="H" bgColor="#ffffff" fgColor="#1a1a1a" />
//                         </div>
//                         <h3 className="font-display font-bold text-foreground text-xl">{branchName}</h3>
//                         <p className="text-muted-foreground mt-1">Table {tableNumber}</p>
//                         <p className="text-sm text-muted-foreground mt-1">Scan to view menu & order</p>
//                         <button
//                             onClick={downloadQR}
//                             className="mt-4 px-6 py-2.5 rounded-xl gradient-warm text-primary-foreground font-semibold flex items-center gap-2 mx-auto hover:opacity-90 transition-opacity"
//                         >
//                             <Download className="w-4 h-4" /> Download QR Code
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };

// export default QRCodeDisplay;
