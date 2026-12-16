
/* Lossless fallback for WebViews that expose canvas pixels but no image encoder.
   Only resized pixels are carried into the PNG; no source-file metadata is reused. */
globalThis.EW_PNG=(rgba,w,h)=>{
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>384||h>384||rgba.length!==w*h*4)throw Error('相片尺寸不符');
 const be=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255],poly=0xedb88320;
 const table=Array.from({length:256},(_,c)=>{for(let k=0;k<8;k++)c=(c&1)?poly^(c>>>1):c>>>1;return c>>>0});
 const concat=parts=>{let out=new Uint8Array(parts.reduce((n,b)=>n+b.length,0)),off=0;for(let p of parts){out.set(p,off);off+=p.length}return out};
 const chunk=(type,data)=>{const a=Uint8Array.from(type,c=>c.charCodeAt(0)),payload=concat([a,data]);let crc=0xffffffff;for(let b of payload)crc=table[(crc^b)&255]^(crc>>>8);return concat([be(data.length),payload,be((crc^0xffffffff)>>>0)])};
 const stride=w*4,raw=new Uint8Array(h*(stride+1));for(let y=0;y<h;y++)raw.set(rgba.subarray(y*stride,(y+1)*stride),y*(stride+1)+1);
 let a=1,b=0;for(let v of raw){a=(a+v)%65521;b=(b+a)%65521}const blocks=[[0x78,0x01]];
 for(let off=0;off<raw.length;off+=65535){const len=Math.min(65535,raw.length-off),inv=(~len)&65535;blocks.push([off+len===raw.length?1:0,len&255,len>>8,inv&255,inv>>8],raw.subarray(off,off+len))}
 blocks.push(be(((b<<16)|a)>>>0));const png=concat([[137,80,78,71,13,10,26,10],chunk('IHDR',concat([be(w),be(h),[8,6,0,0,0]])),chunk('IDAT',concat(blocks)),chunk('IEND',[])]);
 let bin='';for(let i=0;i<png.length;i+=16000)bin+=String.fromCharCode(...png.subarray(i,i+16000));return 'data:image/png;base64,'+btoa(bin);
};

