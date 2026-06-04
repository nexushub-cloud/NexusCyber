"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, Hash, Shield, QrCode, CreditCard, Copy, 
  ArrowRightLeft, FileCode, Sliders, Image, Scissors, Info 
} from "lucide-react";
import { useToast } from "../../components/Toast";
import API from "../../services/api";

// Pure JavaScript MD5 Implementation for self-containment
function md5(string: string) {
  function RotateLeft(lValue: number, iShiftBits: number) {
    return (lValue<<iShiftBits) | (lValue>>>(32-iShiftBits));
  }
  function AddUnsigned(lX: number, lY: number) {
    var lX4,lY4,lX8,lY8,lResult;
    lX8 = (lX & 0x80000000);
    lY8 = (lY & 0x80000000);
    lX4 = (lX & 0x40000000);
    lY4 = (lY & 0x40000000);
    lResult = (lX & 0x3FFFFFFF)+(lY & 0x3FFFFFFF);
    if (lX4 & lY4) {
      return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
    }
    if (lX4 | lY4) {
      if (lResult & 0x40000000) {
        return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
      } else {
        return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
      }
    } else {
      return (lResult ^ lX8 ^ lY8);
    }
  }
  function F(x: number, y: number, z: number) { return (x & y) | ((~x) & z); }
  function G(x: number, y: number, z: number) { return (x & z) | (y & (~z)); }
  function H(x: number, y: number, z: number) { return (x ^ y ^ z); }
  function I(x: number, y: number, z: number) { return (y ^ (x | (~z))); }
  function FF(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(F(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  };
  function GG(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(G(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  };
  function HH(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(H(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  };
  function II(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(I(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  };
  function ConvertToWordArray(string: string) {
    var lWordCount;
    var lMessageLength = string.length;
    var lNumberOfWords_temp1=lMessageLength + 8;
    var lNumberOfWords_temp2=(lNumberOfWords_temp1-(lNumberOfWords_temp1 % 64))/64;
    var lNumberOfWords = (lNumberOfWords_temp2+1)*16;
    var lWordArray = Array(lNumberOfWords-1);
    var lBytePosition = 0;
    var lByteCount = 0;
    while ( lByteCount < lMessageLength ) {
      lWordCount = (lByteCount-(lByteCount % 4))/4;
      lBytePosition = (lByteCount % 4)*8;
      lWordArray[lWordCount] = (lWordArray[lWordCount] | (string.charCodeAt(lByteCount)<<lBytePosition));
      lByteCount++;
    }
    lWordCount = (lByteCount-(lByteCount % 4))/4;
    lBytePosition = (lByteCount % 4)*8;
    lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80<<lBytePosition);
    lWordArray[lNumberOfWords-2] = lMessageLength<<3;
    lWordArray[lNumberOfWords-1] = lMessageLength>>>29;
    return lWordArray;
  };
  function WordToHex(lValue: number) {
    var WordToHexValue="",WordToHexValue_temp="",lByte,lCount;
    for (lCount = 0;lCount<=3;lCount++) {
      lByte = (lValue>>>(lCount*8)) & 255;
      WordToHexValue_temp = "0" + lByte.toString(16);
      WordToHexValue = WordToHexValue + WordToHexValue_temp.substr(WordToHexValue_temp.length-2,2);
    }
    return WordToHexValue;
  };
  var x=Array();
  var k,AA,BB,CC,DD,a,b,c,d;
  var S11=7, S12=12, S13=17, S14=22;
  var S21=5, S22=9 , S23=14, S24=20;
  var S31=4, S32=11, S33=16, S34=23;
  var S41=6, S42=10, S43=15, S44=21;
  x = ConvertToWordArray(string);
  a = 0x67452301; b = 0xEFCDAB89; c = 0x98BADCFE; d = 0x10325476;
  for (k=0;k<x.length;k+=16) {
    AA=a; BB=b; CC=c; DD=d;
    a=FF(a,b,c,d,x[k+0], S11,0xD76AA478); d=FF(d,a,b,c,x[k+1], S12,0xE8C7B756);
    c=FF(c,d,a,b,x[k+2], S13,0x242070DB); b=FF(b,c,d,a,x[k+3], S14,0xC1BDCEEE);
    a=FF(a,b,c,d,x[k+4], S11,0xF57C0FAF); d=FF(d,a,b,c,x[k+5], S12,0x4787C62A);
    c=FF(c,d,a,b,x[k+6], S13,0xA8304613); b=FF(b,c,d,a,x[k+7], S14,0xFD469501);
    a=FF(a,b,c,d,x[k+8], S11,0x698098D8); d=FF(d,a,b,c,x[k+9], S12,0x8B44F7AF);
    c=FF(c,d,a,b,x[k+10],S13,0xFFFF5BB1); b=FF(b,c,d,a,x[k+11],S14,0x895CD7BE);
    a=FF(a,b,c,d,x[k+12],S11,0x6B901122); d=FF(d,a,b,c,x[k+13],S12,0xFD987193);
    c=FF(c,d,a,b,x[k+14],S13,0xA679438E); b=FF(b,c,d,a,x[k+15],S14,0x49B40821);
    a=GG(a,b,c,d,x[k+1], S21,0xF61E2562); d=GG(d,a,b,c,x[k+6], S22,0xC040B340);
    c=GG(c,d,a,b,x[k+11],S23,0x265E5A51); b=GG(b,c,d,a,x[k+0], S24,0xE9B6C7AA);
    a=GG(a,b,c,d,x[k+5], S21,0xD62F105D); d=GG(d,a,b,c,x[k+10],S22,0x2441453);
    c=GG(c,d,a,b,x[k+15],S23,0xD8A1E681); b=GG(b,c,d,a,x[k+4], S24,0xE7D3FBC8);
    a=GG(a,b,c,d,x[k+9], S21,0x21E1CDE6); d=GG(d,a,b,c,x[k+14],S22,0xC33707D6);
    c=GG(c,d,a,b,x[k+3], S23,0xF4D50D87); b=GG(b,c,d,a,x[k+8], S24,0x455A14ED);
    a=GG(a,b,c,d,x[k+13],S21,0xA9E3E905); d=GG(d,a,b,c,x[k+2], S22,0xFCEFA3F8);
    c=GG(c,d,a,b,x[k+7], S23,0x676F02D9); b=GG(b,c,d,a,x[k+12],S24,0x8D2A4C8A);
    a=HH(a,b,c,d,x[k+5], S31,0xFFFA3942); d=HH(d,a,b,c,x[k+8], S32,0x8771F681);
    c=HH(c,d,a,b,x[k+11],S33,0x6D9D6122); b=HH(b,c,d,a,x[k+14],S34,0xFDE5380C);
    a=HH(a,b,c,d,x[k+1], S31,0xA4BEEA44); d=HH(d,a,b,c,x[k+4], S32,0x4BDECFA9);
    c=HH(c,d,a,b,x[k+7], S33,0xF6BB4B60); b=HH(b,c,d,a,x[k+10],S34,0xBEBFBC70);
    a=HH(a,b,c,d,x[k+13],S31,0x289B7EC6); d=HH(d,a,b,c,x[k+0], S32,0xEAA127FA);
    c=HH(c,d,a,b,x[k+3], S33,0xD4EF3085); b=HH(b,c,d,a,x[k+6], S34,0x4881D05);
    a=HH(a,b,c,d,x[k+9], S31,0xD9D4D039); d=HH(d,a,b,c,x[k+12],S32,0xE6DB99E5);
    c=HH(c,d,a,b,x[k+15],S33,0x1FA27CF8); b=HH(b,c,d,a,x[k+2], S34,0xC4AC5665);
    a=II(a,b,c,d,x[k+0], S41,0xF4292244); d=II(d,a,b,c,x[k+7], S42,0x432AFF97);
    c=II(c,d,a,b,x[k+14],S43,0xAB9423A7); b=II(b,c,d,a,x[k+5], S44,0xFC93A039);
    a=II(a,b,c,d,x[k+12],S41,0x655B59C3); d=II(d,a,b,c,x[k+3], S42,0x8F0CCC92);
    c=II(c,d,a,b,x[k+10],S43,0xFFEFF47D); b=II(b,c,d,a,x[k+1], S44,0x85845DD1);
    a=II(a,b,c,d,x[k+8], S41,0x6FA87E4F); d=II(d,a,b,c,x[k+15],S42,0xFE2CE6E0);
    c=II(c,d,a,b,x[k+6], S43,0xA3014314); b=II(b,c,d,a,x[k+13],S44,0x4E0811A1);
    a=II(a,b,c,d,x[k+4], S41,0xF7537E82); d=II(d,a,b,c,x[k+11],S42,0xBD3AF235);
    c=II(c,d,a,b,x[k+2], S43,0x2AD7D2BB); b=II(b,c,d,a,x[k+9], S44,0xEB86D391);
    a=AddUnsigned(a,AA); b=AddUnsigned(b,BB); c=AddUnsigned(c,CC); d=AddUnsigned(d,DD);
  }
  var temp = WordToHex(a)+WordToHex(b)+WordToHex(c)+WordToHex(d);
  return temp.toLowerCase();
}

export default function Tools() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("file");

  // State values for tools
  const [baseText, setBaseText] = useState("");
  const [baseResult, setBaseResult] = useState("");
  const [hashText, setHashText] = useState("");
  const [md5Res, setMd5Res] = useState("");
  const [sha256Res, setSha256Res] = useState("");
  
  // Password Generator States
  const [pwLength, setPwLength] = useState(16);
  const [pwOpts, setPwOpts] = useState({ upper: true, lower: true, nums: true, syms: true });
  const [generatedPw, setGeneratedPw] = useState("");

  // QR Generators
  const [qrText, setQrText] = useState("https://nexuscyber.net");
  const [banking, setBanking] = useState({ bank: "VCB", account: "1023948576", name: "NGUYEN VAN A", amount: "50000", desc: "NEXUS PAYMENT" });

  // Text diff comparison
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");

  // Text Encrypt
  const [cryptText, setCryptText] = useState("");
  const [cryptKey, setCryptKey] = useState("secret");
  const [cryptResult, setCryptResult] = useState("");

  // Image editing files
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [compressQuality, setCompressQuality] = useState(50);
  const [resizeWidth, setResizeWidth] = useState(300);
  const [resizeHeight, setResizeHeight] = useState(300);

  // File extension filter
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileFilterStatus, setFileFilterStatus] = useState<any>(null);

  const tabs = [
    { id: "file", name: "File Filter", icon: FileText },
    { id: "crypt", name: "Cryptography", icon: Hash },
    { id: "pwgen", name: "Passwords", icon: Shield },
    { id: "qr", name: "QR / Banking", icon: QrCode },
    { id: "diff", name: "Text Diff", icon: ArrowRightLeft },
    { id: "image", name: "Image Box", icon: Image },
  ];

  // Helper copy to clipboard
  const copyToClipboard = (txt: string) => {
    if (!txt) return;
    navigator.clipboard.writeText(txt);
    showToast("Copied to clipboard!", "success");
  };

  // Base64 actions
  const handleBase64 = (mode: "encode" | "decode") => {
    try {
      if (mode === "encode") {
        setBaseResult(btoa(unescape(encodeURIComponent(baseText))));
      } else {
        setBaseResult(decodeURIComponent(escape(atob(baseText))));
      }
      showToast("Conversion successful", "success");
    } catch (e) {
      showToast("Decoding error: invalid base64 hash format", "error");
    }
  };

  // Cryptography Hashing
  const handleHash = async () => {
    if (!hashText) return;
    setMd5Res(md5(hashText));

    // SHA256 native
    try {
      const msgUint8 = new TextEncoder().encode(hashText);
      const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      setSha256Res(hashHex);
      showToast("Hashes computed successfully", "success");
    } catch (e) {
      showToast("SHA256 generation failed", "error");
    }
  };

  // Password Generator
  const generatePassword = () => {
    const chars = {
      upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lower: "abcdefghijklmnopqrstuvwxyz",
      nums: "0123456789",
      syms: "!@#$%^&*()_+~`|}{[]:;?><,./-="
    };

    let charPool = "";
    if (pwOpts.upper) charPool += chars.upper;
    if (pwOpts.lower) charPool += chars.lower;
    if (pwOpts.nums) charPool += chars.nums;
    if (pwOpts.syms) charPool += chars.syms;

    if (!charPool) {
      return showToast("Select at least one set of characters", "warning");
    }

    let password = "";
    for (let i = 0; i < pwLength; i++) {
      password += charPool.charAt(Math.floor(Math.random() * charPool.length));
    }
    setGeneratedPw(password);
    showToast("Strong key generated", "success");
  };

  // Text Cipher (Mock Crypt/Decrypt using simple base64 shifting with key salt)
  const handleTextCipher = (mode: "encrypt" | "decrypt") => {
    try {
      if (mode === "encrypt") {
        const salted = cryptText + "::salt::" + cryptKey;
        setCryptResult(btoa(unescape(encodeURIComponent(salted))));
      } else {
        const decoded = decodeURIComponent(escape(atob(cryptText)));
        const parts = decoded.split("::salt::");
        if (parts[1] === cryptKey) {
          setCryptResult(parts[0]);
          showToast("Decrypted successfully", "success");
        } else {
          showToast("Cipher error: key mismatch", "error");
        }
      }
    } catch (e) {
      showToast("Cipher processing failed", "error");
    }
  };

  // File filter evaluation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    const dangerous = [".apk", ".exe", ".php", ".py", ".sh", ".bat"];
    const allowed = [".zip", ".rar", ".html", ".css", ".js", ".txt", ".json", ".xml"];
    
    let safety: "safe" | "warning" | "blocked" = "safe";
    let message = "Clean file type, safe to compile/deploy.";

    if (dangerous.includes(ext)) {
      safety = "blocked";
      message = `Executable or script extension (${ext}) blocked in production environments. Requires sandboxed audit logs.`;
    } else if (!allowed.includes(ext)) {
      safety = "warning";
      message = `Unverified extension (${ext}). Proceed with caution when decompiling.`;
    }

    setFileFilterStatus({
      ext,
      size: (file.size / 1024).toFixed(2) + " KB",
      safety,
      message
    });

    // Log upload in user center
    API.post("/user/upload-log", { fileName: file.name, fileSize: file.size, fileType: file.type }).catch(() => {});
  };

  // Image manipulation helper
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImgSrc(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadImage = (format: "png" | "jpg" | "webp", action: "compress" | "resize") => {
    if (!imgSrc) return;
    const img = document.createElement("img");
    img.src = imgSrc;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (action === "compress") {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL(`image/${format === "jpg" ? "jpeg" : format}`, compressQuality / 100);
        triggerDownload(dataUrl, `compressed.${format}`);
      } else {
        canvas.width = resizeWidth;
        canvas.height = resizeHeight;
        ctx.drawImage(img, 0, 0, resizeWidth, resizeHeight);
        const dataUrl = canvas.toDataURL(`image/${format === "jpg" ? "jpeg" : format}`);
        triggerDownload(dataUrl, `resized.${format}`);
      }
    };
  };

  const triggerDownload = (url: string, filename: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    showToast("Downloaded processed image file", "success");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Title */}
      <div className="border-b border-cyber-cyan/20 pb-4">
        <h1 className="font-mono text-3xl font-extrabold text-white tracking-widest uppercase flex items-center gap-2">
          <Sliders className="text-cyber-cyan" />
          OPERATIONAL UTILITIES
        </h1>
        <p className="text-xs text-gray-500 font-mono mt-1">
          NEXUSCYBER HUB // CORE UTILITY TOOLKIT MODULES
        </p>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-white/10 gap-1 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-xs tracking-wider rounded-t transition-all ${
                isActive
                  ? "bg-cyber-cyan/10 border-t border-x border-cyber-cyan text-cyber-cyan text-neon-cyan"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={14} />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Content wrapper */}
      <div className="min-h-[400px]">
        {/* Tab 1: File Extension Filter */}
        {activeTab === "file" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-6">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase border-b border-white/5 pb-2">
              File Extension filter scanner
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-xs text-gray-400 font-mono leading-relaxed">
                  Upload developer payload to identify security flags. Blocked extensions include: <code className="text-cyber-magenta bg-black px-1 rounded">.apk</code>, <code className="text-cyber-magenta bg-black px-1 rounded">.exe</code>, <code className="text-cyber-magenta bg-black px-1 rounded">.py</code>, etc.
                </p>
                <div className="border border-dashed border-white/10 hover:border-cyber-cyan/50 rounded-lg p-8 text-center bg-black/40 transition-colors relative">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <FileText className="mx-auto text-gray-600 mb-2 w-10 h-10" />
                  <span className="font-mono text-xs text-gray-400 block">
                    {selectedFile ? selectedFile.name : "Drag files or click here to upload"}
                  </span>
                </div>
              </div>

              {/* Scan Results */}
              <div className="bg-black/30 border border-white/5 rounded p-5 font-mono text-xs space-y-4">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Scan Registry</span>
                {fileFilterStatus ? (
                  <div className="space-y-3">
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-gray-500">EXTENSION</span>
                      <span className="text-white font-bold">{fileFilterStatus.ext}</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-gray-500">SIZE</span>
                      <span className="text-white">{fileFilterStatus.size}</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-white/5">
                      <span className="text-gray-500">AUDIT SCORE</span>
                      <span className={`font-bold ${
                        fileFilterStatus.safety === "safe"
                          ? "text-cyber-green text-neon-green"
                          : fileFilterStatus.safety === "warning"
                          ? "text-cyber-amber text-neon-amber"
                          : "text-cyber-magenta text-neon-magenta"
                      }`}>
                        {fileFilterStatus.safety.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 bg-black/50 p-2.5 rounded border border-white/5 leading-normal">
                      {fileFilterStatus.message}
                    </div>
                  </div>
                ) : (
                  <div className="text-gray-600 text-center py-8">Waiting for payload injection...</div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 2: Cryptography */}
        {activeTab === "crypt" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Sub-tool 1: Base64 */}
            <div className="glass-panel p-6 rounded border-white/5 space-y-4">
              <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase">Base64 Encoder / Decoder</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <textarea
                  value={baseText}
                  onChange={(e) => setBaseText(e.target.value)}
                  placeholder="Insert raw text or base64 hashes..."
                  rows={4}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-xs font-mono text-white focus:outline-none focus:border-cyber-cyan"
                />
                <div className="bg-black/30 border border-white/5 rounded p-3 text-xs font-mono text-gray-300 relative group min-h-[100px]">
                  {baseResult || "Result payload displays here..."}
                  {baseResult && (
                    <button
                      onClick={() => copyToClipboard(baseResult)}
                      className="absolute top-2 right-2 p-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Copy size={12} />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleBase64("encode")}
                  className="py-1.5 px-4 bg-cyber-cyan text-black font-mono text-xs font-bold rounded shadow-[0_0_8px_rgba(0,240,255,0.2)]"
                >
                  ENCODE
                </button>
                <button
                  onClick={() => handleBase64("decode")}
                  className="py-1.5 px-4 border border-cyber-cyan text-cyber-cyan font-mono text-xs font-bold rounded hover:bg-cyber-cyan/10"
                >
                  DECODE
                </button>
              </div>
            </div>

            {/* Sub-tool 2: MD5/SHA256 */}
            <div className="glass-panel p-6 rounded border-white/5 space-y-4">
              <h2 className="font-mono text-sm font-bold text-cyber-green uppercase">Hash digests: MD5 & SHA256</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hashText}
                  onChange={(e) => setHashText(e.target.value)}
                  placeholder="Insert string to hash..."
                  className="flex-1 bg-black/50 border border-white/10 rounded py-2 px-3 text-xs font-mono text-white focus:outline-none focus:border-cyber-green"
                />
                <button
                  onClick={handleHash}
                  className="py-2 px-6 bg-cyber-green text-black font-mono text-xs font-bold rounded shadow-[0_0_8px_rgba(0,255,102,0.2)]"
                >
                  DIGEST
                </button>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="bg-black/35 border border-white/5 p-2 rounded flex justify-between items-center gap-4">
                  <span className="text-gray-500">MD5</span>
                  <span className="text-white break-all">{md5Res || "null"}</span>
                  {md5Res && <Copy className="text-gray-500 cursor-pointer hover:text-white" size={14} onClick={() => copyToClipboard(md5Res)} />}
                </div>
                <div className="bg-black/35 border border-white/5 p-2 rounded flex justify-between items-center gap-4">
                  <span className="text-gray-500">SHA256</span>
                  <span className="text-white break-all">{sha256Res || "null"}</span>
                  {sha256Res && <Copy className="text-gray-500 cursor-pointer hover:text-white" size={14} onClick={() => copyToClipboard(sha256Res)} />}
                </div>
              </div>
            </div>

            {/* Sub-tool 3: Text Encrypt/Decrypt */}
            <div className="glass-panel p-6 rounded border-white/5 space-y-4">
              <h2 className="font-mono text-sm font-bold text-cyber-magenta uppercase">Text encrypt/decrypt (AES style)</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                <div className="space-y-3">
                  <textarea
                    value={cryptText}
                    onChange={(e) => setCryptText(e.target.value)}
                    placeholder="Enter message to encrypt or hash to decrypt..."
                    rows={3}
                    className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none focus:border-cyber-magenta"
                  />
                  <input
                    type="text"
                    value={cryptKey}
                    onChange={(e) => setCryptKey(e.target.value)}
                    placeholder="Secret Key"
                    className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-3 text-white focus:outline-none focus:border-cyber-magenta"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleTextCipher("encrypt")}
                      className="py-1.5 px-4 bg-cyber-magenta text-white font-bold rounded"
                    >
                      ENCRYPT
                    </button>
                    <button
                      onClick={() => handleTextCipher("decrypt")}
                      className="py-1.5 px-4 border border-cyber-magenta text-cyber-magenta rounded hover:bg-cyber-magenta/10"
                    >
                      DECRYPT
                    </button>
                  </div>
                </div>
                <div className="bg-black/30 border border-white/5 rounded p-3 text-gray-300 relative group min-h-[100px] break-all">
                  {cryptResult || "Cipher outputs display here..."}
                  {cryptResult && (
                    <button
                      onClick={() => copyToClipboard(cryptResult)}
                      className="absolute top-2 right-2 p-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Copy size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 3: Passwords */}
        {activeTab === "pwgen" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-6 max-w-xl mx-auto">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase border-b border-white/5 pb-2">
              Entropy Password Generator
            </h2>
            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">PASSWORD LENGTH</span>
                <span className="text-cyber-cyan font-bold text-sm">{pwLength}</span>
              </div>
              <input
                type="range"
                min={8}
                max={64}
                value={pwLength}
                onChange={(e) => setPwLength(parseInt(e.target.value))}
                className="w-full accent-cyber-cyan"
              />

              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                  <input
                    type="checkbox"
                    checked={pwOpts.upper}
                    onChange={(e) => setPwOpts({ ...pwOpts, upper: e.target.checked })}
                    className="rounded accent-cyber-cyan"
                  />
                  A-Z UPPERCASE
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                  <input
                    type="checkbox"
                    checked={pwOpts.lower}
                    onChange={(e) => setPwOpts({ ...pwOpts, lower: e.target.checked })}
                    className="rounded accent-cyber-cyan"
                  />
                  a-z lowercase
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                  <input
                    type="checkbox"
                    checked={pwOpts.nums}
                    onChange={(e) => setPwOpts({ ...pwOpts, nums: e.target.checked })}
                    className="rounded accent-cyber-cyan"
                  />
                  0-9 numbers
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                  <input
                    type="checkbox"
                    checked={pwOpts.syms}
                    onChange={(e) => setPwOpts({ ...pwOpts, syms: e.target.checked })}
                    className="rounded accent-cyber-cyan"
                  />
                  !@#$ symbols
                </label>
              </div>

              <button
                onClick={generatePassword}
                className="w-full py-2.5 bg-cyber-cyan text-black font-bold uppercase rounded shadow-[0_0_12px_rgba(0,240,255,0.3)] mt-2"
              >
                GENERATE STRONG PASS
              </button>

              {generatedPw && (
                <div className="bg-black/40 border border-cyber-cyan/30 p-3.5 rounded flex justify-between items-center gap-4 mt-4 shadow-[0_0_8px_rgba(0,240,255,0.1)]">
                  <span className="text-white text-sm font-semibold select-all break-all tracking-wider font-mono">
                    {generatedPw}
                  </span>
                  <button
                    onClick={() => copyToClipboard(generatedPw)}
                    className="p-1.5 bg-white/5 border border-white/10 rounded hover:bg-white/10 text-gray-300"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Tab 4: QR / Banking */}
        {activeTab === "qr" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-xs">
              {/* Tool 1: QR Generator */}
              <div className="glass-panel p-6 rounded border-white/5 space-y-4">
                <h3 className="font-bold text-sm text-cyber-cyan uppercase">QR Code Generator</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={qrText}
                    onChange={(e) => setQrText(e.target.value)}
                    placeholder="Enter URL or Text"
                    className="flex-1 bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none"
                  />
                </div>
                <div className="flex justify-center p-4 bg-white/5 rounded border border-white/5">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(qrText)}`}
                    alt="QR Code"
                    className="w-44 h-44 object-contain"
                  />
                </div>
              </div>

              {/* Tool 2: VietQR Banking invoice */}
              <div className="glass-panel p-6 rounded border-white/5 space-y-4">
                <h3 className="font-bold text-sm text-cyber-green uppercase">VietQR banking QR generator</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-500 block mb-1">BANK CODE</label>
                    <select
                      value={banking.bank}
                      onChange={(e) => setBanking({ ...banking, bank: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                    >
                      <option value="VCB">Vietcombank</option>
                      <option value="TCB">Techcombank</option>
                      <option value="BIDV">BIDV</option>
                      <option value="MB">MBBank</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-500 block mb-1">ACCOUNT NO</label>
                    <input
                      type="text"
                      value={banking.account}
                      onChange={(e) => setBanking({ ...banking, account: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 block mb-1">ACCOUNT HOLDER</label>
                    <input
                      type="text"
                      value={banking.name}
                      onChange={(e) => setBanking({ ...banking, name: e.target.value.toUpperCase() })}
                      className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 block mb-1">AMOUNT (VND)</label>
                    <input
                      type="number"
                      value={banking.amount}
                      onChange={(e) => setBanking({ ...banking, amount: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500 block mb-1">MEMO / DESCRIPTION</label>
                  <input
                    type="text"
                    value={banking.desc}
                    onChange={(e) => setBanking({ ...banking, desc: e.target.value })}
                    className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                  />
                </div>
                <div className="flex justify-center p-4 bg-white/5 rounded border border-white/5">
                  <img
                    src={`https://img.vietqr.io/image/${banking.bank}-${banking.account}-compact2.png?amount=${banking.amount}&addInfo=${encodeURIComponent(banking.desc)}&accountName=${encodeURIComponent(banking.name)}`}
                    alt="VietQR Invoice"
                    className="w-44 h-44 object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 5: Text Diff */}
        {activeTab === "diff" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-4">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase">Text Compare (Diff checker)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <label className="block text-gray-500 mb-1">SOURCE STRING A</label>
                <textarea
                  value={textA}
                  onChange={(e) => setTextA(e.target.value)}
                  rows={6}
                  placeholder="Insert source string A..."
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-500 mb-1">SOURCE STRING B</label>
                <textarea
                  value={textB}
                  onChange={(e) => setTextB(e.target.value)}
                  rows={6}
                  placeholder="Insert comparison string B..."
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Simple Diff Display */}
            {textA || textB ? (
              <div className="bg-black/40 border border-white/5 rounded p-4 font-mono text-xs space-y-1">
                <span className="text-[10px] text-gray-600 uppercase tracking-widest block mb-2">Highlighter Diff</span>
                {textA === textB ? (
                  <div className="text-cyber-green text-center py-4">Strings match exactly.</div>
                ) : (
                  <div className="flex flex-col gap-1.5 leading-normal">
                    <div className="text-cyber-magenta bg-cyber-magenta/5 border border-cyber-magenta/15 p-2 rounded">
                      <span className="font-bold mr-2">[-] A:</span>
                      {textA.split(" ").map((w, idx) => {
                        const match = textB.includes(w);
                        return <span key={idx} className={match ? "text-gray-400" : "bg-cyber-magenta/20 px-1 font-bold text-white"}>{w} </span>;
                      })}
                    </div>
                    <div className="text-cyber-green bg-cyber-green/5 border border-cyber-green/15 p-2 rounded">
                      <span className="font-bold mr-2">[+] B:</span>
                      {textB.split(" ").map((w, idx) => {
                        const match = textA.includes(w);
                        return <span key={idx} className={match ? "text-gray-400" : "bg-cyber-green/20 px-1 font-bold text-white"}>{w} </span>;
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-gray-600 text-center py-8 font-mono text-xs">Awaiting text inputs for compare diagnostics...</div>
            )}
          </motion.div>
        )}

        {/* Tab 6: Image Box */}
        {activeTab === "image" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-6">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase border-b border-white/5 pb-2">
              Image Processing (Convert, Resize, Compress)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-xs">
              <div className="space-y-4">
                <div>
                  <label className="text-gray-500 block mb-1">SELECT IMAGE</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-3 text-white"
                  />
                </div>
                {imgSrc && (
                  <div className="border border-white/10 p-2.5 rounded bg-black/40 flex justify-center">
                    <img src={imgSrc} alt="Preview" className="max-h-48 object-contain rounded" />
                  </div>
                )}
              </div>

              {/* Actions */}
              {imgSrc ? (
                <div className="space-y-6">
                  {/* Quality quality slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">COMPRESSION QUALITY</span>
                      <span className="text-cyber-cyan font-bold">{compressQuality}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={90}
                      value={compressQuality}
                      onChange={(e) => setCompressQuality(parseInt(e.target.value))}
                      className="w-full accent-cyber-cyan"
                    />
                    <div className="flex gap-2 pt-1.5">
                      <button
                        onClick={() => handleDownloadImage("png", "compress")}
                        className="py-1 px-3 bg-white/5 border border-white/10 rounded text-[10px]"
                      >
                        DOWNLOAD PNG
                      </button>
                      <button
                        onClick={() => handleDownloadImage("jpg", "compress")}
                        className="py-1 px-3 bg-white/5 border border-white/10 rounded text-[10px]"
                      >
                        DOWNLOAD JPG
                      </button>
                      <button
                        onClick={() => handleDownloadImage("webp", "compress")}
                        className="py-1 px-3 bg-white/5 border border-white/10 rounded text-[10px]"
                      >
                        DOWNLOAD WEBP
                      </button>
                    </div>
                  </div>

                  {/* Resizing dimensions */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <span className="text-gray-400 block mb-2">RESIZE DIMENSIONS</span>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-gray-500 block mb-1">WIDTH (PX)</label>
                        <input
                          type="number"
                          value={resizeWidth}
                          onChange={(e) => setResizeWidth(parseInt(e.target.value))}
                          className="w-full bg-black/50 border border-white/10 rounded py-1 px-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="text-gray-500 block mb-1">HEIGHT (PX)</label>
                        <input
                          type="number"
                          value={resizeHeight}
                          onChange={(e) => setResizeHeight(parseInt(e.target.value))}
                          className="w-full bg-black/50 border border-white/10 rounded py-1 px-2 text-white"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleDownloadImage("png", "resize")}
                        className="py-1 px-3 bg-cyber-cyan text-black font-bold rounded text-[10px]"
                      >
                        RESIZE & DOWNLOAD
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-gray-600 text-center py-12 border border-dashed border-white/5 rounded">
                  Upload an image source to initialize rendering controls.
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
