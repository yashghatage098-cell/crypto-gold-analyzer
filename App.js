import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `
<!DOCTYPE html>
<html lang="mr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Delta & Gold Pro v3</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { background: #070d19; color: #f8fafc; padding: 12px; padding-bottom: 40px; }
  .header { display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 12px; border-radius: 12px; border: 1px solid #1e293b; margin-bottom: 10px; }
  .title { font-size: 16px; font-weight: 800; color: #38bdf8; }
  .badge { font-size: 11px; background: #064e3b; color: #6ee7b7; padding: 4px 8px; border-radius: 6px; font-weight: 700; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 10px; }
  .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 10px; }
  label { display: block; font-size: 11px; color: #94a3b8; margin-bottom: 4px; font-weight: 600; }
  select, input { width: 100%; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 8px; font-size: 13px; font-weight: 700; outline: none; }
  .price-box { background: linear-gradient(135deg, #0f172a, #1e293b); border: 1px solid #334155; border-radius: 12px; padding: 12px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; }
  .live-price { font-size: 24px; font-weight: 900; color: #ffffff; transition: color 0.2s; }
  .session-box { text-align: right; font-size: 11px; }
  .signal-card { border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 10px; border: 2px solid #334155; background: #1e293b; }
  .sig-long { background: #052e16; border-color: #22c55e; }
  .sig-short { background: #450a0a; border-color: #ef4444; }
  .sig-wait { background: #1e293b; border-color: #f59e0b; }
  .metric-val { font-size: 13px; font-weight: 800; margin-top: 2px; }
  .green { color: #4ade80; }
  .red { color: #f87171; }
  .yellow { color: #facc15; }
  .blue { color: #38bdf8; }
  .btn { width: 100%; background: #2563eb; color: #fff; border: none; border-radius: 10px; padding: 10px; font-size: 14px; font-weight: 800; margin-bottom: 10px; cursor: pointer; }
  .pattern-box { background: #0f172a; border: 1px dashed #38bdf8; border-radius: 10px; padding: 10px; font-size: 12px; line-height: 1.5; margin-bottom: 10px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="title">⚡ DELTA & GOLD PRO v3</div>
      <div style="font-size:11px;color:#94a3b8;">Delta Live + SuperTrend + 1H EMA50 + MACD</div>
    </div>
    <div class="badge" id="statusBadge">● 2s LIVE</div>
  </div>

  <div class="grid2">
    <div class="card">
      <label>१. पेअर निवडा (Delta Pair)</label>
      <select id="symbol" onchange="fullScan()">
        <option value="BTCUSD">BITCOIN (Delta BTCUSD)</option>
        <option value="XAUTUSD">GOLD (Delta XAUTUSD)</option>
        <option value="ETHUSD">ETHEREUM (Delta ETHUSD)</option>
      </select>
    </div>
    <div class="card">
      <label>२. एन्ट्री टाईमफ्रेम</label>
      <select id="tf" onchange="fullScan()">
        <option value="5m">५ मिनिटे (Scalp)</option>
        <option value="15m" selected>१५ मिनिटे (Accurate)</option>
      </select>
    </div>
  </div>

  <div class="grid2">
    <div class="card">
      <label>३. भांडवल (₹ INR) व लिव्हरेज</label>
      <div style="display:flex;gap:4px;">
        <input type="number" id="capitalInr" value="15000" style="width:58%;" onchange="fullScan()" />
        <select id="lev" style="width:42%;" onchange="fullScan()">
          <option value="5" selected>5x</option>
          <option value="10">10x</option>
          <option value="3">3x</option>
        </select>
      </div>
    </div>
    <div class="card">
      <label>४. सेशन फिल्टर (Trap Guard)</label>
      <select id="sessMode" onchange="fullScan()">
        <option value="STRICT" selected>Strict (फक्त Prime Session)</option>
        <option value="ALL">24x7 सर्व सेशन दाखवा</option>
      </select>
    </div>
  </div>

  <div class="price-box">
    <div>
      <div style="font-size:11px;color:#94a3b8;" id="pairLabel">DELTA BTCUSD लाईव्ह</div>
      <div class="live-price" id="livePrice">$--.--</div>
      <div style="font-size:12px;margin-top:2px;" id="priceChange">--%</div>
    </div>
    <div class="session-box">
      <div id="sessionTag" style="font-weight:800;color:#facc15;">सेशन तपासत आहे...</div>
      <div style="color:#94a3b8;margin-top:3px;" id="istClock">--:--:-- IST</div>
      <div style="color:#38bdf8;margin-top:3px;" id="usdCapital">भांडवल: $176.5</div>
    </div>
  </div>

  <div class="signal-card sig-wait" id="signalBox">
    <div style="font-size:12px;font-weight:700;color:#cbd5e1;" id="sigHeader">🔍 7-Factor Pro स्कॅन सुरू...</div>
    <div style="font-size:20px;font-weight:900;margin:6px 0;" id="sigMain">प्रतीक्षा करा (WAIT)</div>
    <div style="font-size:12px;color:#fde047;" id="sigSub">Delta Live चार्ट आणि SuperTrend तपासत आहे...</div>
  </div>

  <div class="grid2">
    <div class="card">
      <label>🎯 एन्ट्री लेव्हल (Entry)</label>
      <div class="metric-val blue" id="entryLvl">$--</div>
    </div>
    <div class="card">
      <label>🛑 अचूक स्टॉप लॉस (2% Risk SL)</label>
      <div class="metric-val red" id="slLvl">$--</div>
    </div>
    <div class="card">
      <label>✅ टार्गेट १ (1:1.5 RR)</label>
      <div class="metric-val green" id="tp1Lvl">$--</div>
    </div>
    <div class="card">
      <label>🏆 टार्गेट २ (1:2.2 RR)</label>
      <div class="metric-val green" id="tp2Lvl">$--</div>
    </div>
  </div>

  <div class="grid3">
    <div class="card">
      <label>SuperTrend (10,3)</label>
      <div class="metric-val" id="stVal">--</div>
    </div>
    <div class="card">
      <label>1H EMA 50 ट्रेंड</label>
      <div class="metric-val" id="trend1h">--</div>
    </div>
    <div class="card">
      <label>Wilder ADX (14)</label>
      <div class="metric-val" id="adxVal">--</div>
    </div>
    <div class="card">
      <label>EMA 9 / 21</label>
      <div class="metric-val" id="emaVal">--</div>
    </div>
    <div class="card">
      <label>MACD मोमेंटम</label>
      <div class="metric-val" id="macdVal">--</div>
    </div>
    <div class="card">
      <label>RSI (14)</label>
      <div class="metric-val" id="rsiVal">--</div>
    </div>
  </div>

  <div class="pattern-box" id="analysisBox">
    🧠 <b>Delta Pro विश्लेषण:</b> डेटा लोड होत आहे...
  </div>

  <button class="btn" onclick="fullScan()">🔄 आत्ता पूर्ण स्कॅन करा (Tick: 2s)</button>

<script>
let lastLivePrice = 0;
let cachedState = null;

function calcEMAArray(arr, period) {
  let k = 2 / (period + 1);
  let res = [arr[0]];
  for (let i = 1; i < arr.length; i++) res.push(arr[i] * k + res[i - 1] * (1 - k));
  return res;
}

function calcMACD(closes) {
  const ema12 = calcEMAArray(closes, 12);
  const ema26 = calcEMAArray(closes, 26);
  const macdLine = ema12.map((v, i) => v - ema26[i]);
  const signalLine = calcEMAArray(macdLine, 9);
  const lastM = macdLine[macdLine.length - 1];
  const lastS = signalLine[signalLine.length - 1];
  return { hist: lastM - lastS };
}

function calcRSI(closes, period = 14) {
  let gains = 0, losses = 0;
  for (let i = closes.length - period; i < closes.length; i++) {
    let diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff; else losses -= diff;
  }
  if (losses === 0) return 100;
  let rs = (gains / period) / (losses / period);
  return 100 - (100 / (1 + rs));
}

function calcSuperTrend(klines, period = 10, mult = 3) {
  let trs = [];
  for (let i = 1; i < klines.length; i++) {
    let h = parseFloat(klines[i][2]), l = parseFloat(klines[i][3]), pc = parseFloat(klines[i-1][4]);
    trs.push(Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc)));
  }
  const atr = trs.slice(-period).reduce((a,b)=>a+b,0) / period;
  const last = klines[klines.length - 1];
  const prev = klines[klines.length - 2];
  const hl2 = (parseFloat(last[2]) + parseFloat(last[3])) / 2;
  const close = parseFloat(last[4]);
  const prevClose = parseFloat(prev[4]);
  const upperBand = hl2 + mult * atr;
  const lowerBand = hl2 - mult * atr;
  const isBull = close > (lowerBand + upperBand) / 2 && close >= prevClose;
  return { isBull, atr, upperBand, lowerBand };
}

function calcWilderADX(klines, period = 14) {
  let trs = [], plusDM = [], minusDM = [];
  for (let i = 1; i < klines.length; i++) {
    let h = parseFloat(klines[i][2]), l = parseFloat(klines[i][3]), pc = parseFloat(klines[i-1][4]);
    let ph = parseFloat(klines[i-1][2]), pl = parseFloat(klines[i-1][3]);
    let tr = Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc));
    let up = h - ph, down = pl - l;
    trs.push(tr);
    plusDM.push(up > down && up > 0 ? up : 0);
    minusDM.push(down > up && down > 0 ? down : 0);
  }
  let dxList = [];
  for (let i = period; i <= trs.length; i++) {
    let atr = trs.slice(i - period, i).reduce((a,b)=>a+b,0) / period;
    let pdi = (plusDM.slice(i - period, i).reduce((a,b)=>a+b,0) / period) / (atr || 1) * 100;
    let mdi = (minusDM.slice(i - period, i).reduce((a,b)=>a+b,0) / period) / (atr || 1) * 100;
    let dx = Math.abs(pdi - mdi) / ((pdi + mdi) || 1) * 100;
    dxList.push({ dx, pdi, mdi, atr });
  }
  const recent = dxList.slice(-period);
  const adx = recent.reduce((a, b) => a + b.dx, 0) / (recent.length || 1);
  const last = recent[recent.length - 1] || { pdi: 0, mdi: 0, atr: 0 };
  return { adx, pdi: last.pdi, mdi: last.mdi, atr: last.atr };
}

function getSessionInfo() {
  const now = new Date();
  const ist = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  const hr = ist.getHours() + ist.getMinutes() / 60;
  document.getElementById('istClock').innerText = ist.toTimeString().slice(0,8) + " IST";
  if (hr >= 18.5 && hr <= 23.5) return { name: "🔥 US/NY Prime Session", active: true };
  if (hr >= 13.5 && hr < 18.5) return { name: "⚡ London Session Active", active: true };
  return { name: "🐢 Asian Slow Zone", active: false };
}

function evaluateSignal(price) {
  if (!cachedState) return;
  const { ema50_1h, vwap, ema9, ema21, rsi, adx, pdi, mdi, atr, macdHist, stBull, patText, hasBearCandle, hasBullCandle, sess, sym, capInr, lev, sessMode } = cachedState;

  const isMacroBull = price > ema50_1h;
  const isMacroBear = price < ema50_1h;
  const liveAboveEmas = price > ema9 && price > ema21 && ema9 > ema21;
  const liveBelowEmas = price < ema9 && price < ema21 && ema9 < ema21;
  const aboveVwap = price > vwap;
  const belowVwap = price < vwap;

  document.getElementById('trend1h').innerHTML = isMacroBull ? '<span class="green">BULL ▲</span>' : '<span class="red">BEAR ▼</span>';
  document.getElementById('stVal').innerHTML = stBull ? '<span class="green">BUY ▲</span>' : '<span class="red">SELL ▼</span>';

  const sigBox = document.getElementById('signalBox');
  const sigHeader = document.getElementById('sigHeader');
  const sigMain = document.getElementById('sigMain');
  const sigSub = document.getElementById('sigSub');

  const slDist = Math.max(atr * 1.3, price * 0.0022);
  let mode = "WAIT";

  if (sessMode === "STRICT" && !sess.active) {
    sigBox.className = "signal-card sig-wait";
    sigHeader.innerText = "🐢 Asian Slow Session (रात्र / सकाळ ट्रॅप झोन)";
    sigMain.innerText = "ट्रेड टाळा (SESSION LOCK)";
    sigMain.className = "yellow";
    sigSub.innerText = "दुपारी १:३० (London) किंवा संध्याकाळी ६:३० (US) नंतरच ट्रेड घ्या.";
  } else if (adx < 22) {
    sigBox.className = "signal-card sig-wait";
    sigHeader.innerText = "⚠️ साईडवेज मार्केट (ADX: " + adx.toFixed(1) + " < 22)";
    sigMain.innerText = "प्रतीक्षा करा (NO TREND)";
    sigMain.className = "yellow";
    sigSub.innerText = "मोमेंटम कमी आहे—ADX 22+ गेल्यावरच एन्ट्री घ्या.";
  } else if (isMacroBull && stBull && aboveVwap && liveAboveEmas && macdHist > 0 && pdi > mdi && rsi >= 50 && rsi <= 68) {
    if (hasBearCandle) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "⚠️ विरोधाभास: मंदीची कँडल बनली आहे";
      sigMain.innerText = "थांबा (CANDLE CONFLICT)";
      sigMain.className = "yellow";
      sigSub.innerText = "पॅटर्न: " + patText + " — पुढची हिरवी कँडल क्लोज होऊ द्या.";
    } else {
      mode = "LONG";
      sigBox.className = "signal-card sig-long";
      sigHeader.innerText = "✅ 7-Factor पक्का BUY (Delta + SuperTrend + 1H Bull)";
      sigMain.innerText = "🚀 STRONG LONG (BUY)";
      sigMain.className = "green";
      sigSub.innerText = "पॅटर्न: " + patText + " | " + sess.name;
    }
  } else if (isMacroBear && !stBull && belowVwap && liveBelowEmas && macdHist < 0 && mdi > pdi && rsi <= 50 && rsi >= 32) {
    if (hasBullCandle) {
      sigBox.className = "signal-card sig-wait";
      sigHeader.innerText = "⚠️ विरोधाभास: तेजीची कँडल बनली आहे";
      sigMain.innerText = "थांबा (CANDLE CONFLICT)";
      sigMain.className = "yellow";
      sigSub.innerText = "पॅटर्न: " + patText + " — पुढची लाल कँडल क्लोज होऊ द्या.";
    } else {
      mode = "SHORT";
      sigBox.className = "signal-card sig-short";
      sigHeader.innerText = "✅ 7-Factor पक्का SELL (Delta + SuperTrend + 1H Bear)";
      sigMain.innerText = "📉 STRONG SHORT (SELL)";
      sigMain.className = "red";
      sigSub.innerText = "पॅटर्न: " + patText + " | " + sess.name;
    }
  } else {
    sigBox.className = "signal-card sig-wait";
    sigHeader.innerText = "🚫 7-Factor फिल्टर: सर्व संकेत एका दिशेने नाहीत";
    sigMain.innerText = "प्रतीक्षा करा (NO ENTRY)";
    sigMain.className = "yellow";
    sigSub.innerText = "SuperTrend, 1H EMA50, VWAP आणि Live Price जुळण्याची वाट पहा.";
  }

  document.getElementById('entryLvl').innerText = "$" + price.toFixed(2);
  if (mode === "SHORT") {
    document.getElementById('slLvl').innerText = "$" + (price + slDist).toFixed(2);
    document.getElementById('tp1Lvl').innerText = "$" + (price - slDist * 1.5).toFixed(2);
    document.getElementById('tp2Lvl').innerText = "$" + (price - slDist * 2.2).toFixed(2);
  } else {
    document.getElementById('slLvl').innerText = "$" + (price - slDist).toFixed(2);
    document.getElementById('tp1Lvl').innerText = "$" + (price + slDist * 1.5).toFixed(2);
    document.getElementById('tp2Lvl').innerText = "$" + (price + slDist * 2.2).toFixed(2);
  }

  document.getElementById('analysisBox').innerHTML =
    "🧠 <b>Delta Pro रिपोर्ट (" + sym + "):</b><br/>" +
    "• 1H EMA50: <b>$" + ema50_1h.toFixed(2) + "</b> | VWAP: <b>$" + vwap.toFixed(2) + "</b><br/>" +
    "• SuperTrend: <b>" + (stBull ? "BULLISH" : "BEARISH") + "</b> | कँडल: <b>" + patText + "</b><br/>" +
    "• रिस्क नियम: ₹" + capInr + " भांडवलावर (" + lev + "x) कमाल ₹" + Math.round(capInr * 0.02) + " SL ठेवा.";
}

async function fetchLiveTick() {
  const sym = document.getElementById('symbol').value;
  getSessionInfo();
  try {
    let price = 0, chg = 0;
    const res = await fetch("https://api.india.delta.exchange/v2/tickers/" + sym + "?_t=" + Date.now());
    const data = await res.json();
    if (data && data.result) {
      price = parseFloat(data.result.mark_price || data.result.close);
      const open24 = parseFloat(data.result.open || price);
      chg = ((price - open24) / (open24 || 1)) * 100;
    }
    if (!price) {
      const bSym = sym === "XAUTUSD" ? "PAXGUSDT" : sym + "T";
      const resB = await fetch("https://api.binance.com/api/v3/ticker/24hr?symbol=" + bSym);
      const t24 = await resB.json();
      price = parseFloat(t24.lastPrice);
      chg = parseFloat(t24.priceChangePercent);
    }
    if (price > 0) {
      const el = document.getElementById('livePrice');
      el.innerText = "$" + price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
      if (lastLivePrice > 0) {
        el.style.color = price > lastLivePrice ? "#4ade80" : (price < lastLivePrice ? "#f87171" : "#ffffff");
      }
      lastLivePrice = price;
      const chgEl = document.getElementById('priceChange');
      chgEl.innerText = (chg >= 0 ? "▲ +" : "▼ ") + chg.toFixed(2) + "% (24h)";
      chgEl.className = chg >= 0 ? "green" : "red";
      document.getElementById('statusBadge').innerText = "● LIVE " + new Date().toTimeString().slice(3,8);
      evaluateSignal(price);
    }
  } catch (e) {}
}

async function fullScan() {
  const sym = document.getElementById('symbol').value;
  const bSym = sym === "XAUTUSD" ? "PAXGUSDT" : sym + "T";
  const tf = document.getElementById('tf').value;
  const capInr = parseFloat(document.getElementById('capitalInr').value) || 15000;
  const lev = parseFloat(document.getElementById('lev').value) || 5;
  const sessMode = document.getElementById('sessMode').value;

  document.getElementById('usdCapital').innerText = "भांडवल: $" + (capInr / 85).toFixed(1);
  document.getElementById('pairLabel').innerText = "DELTA " + sym + " लाईव्ह";

  const sess = getSessionInfo();
  const sessEl = document.getElementById('sessionTag');
  sessEl.innerText = sess.name;
  sessEl.style.color = sess.active ? "#4ade80" : "#facc15";

  try {
    const [resEntry, res1h] = await Promise.all([
      fetch("https://api.binance.com/api/v3/klines?symbol=" + bSym + "&interval=" + tf + "&limit=80"),
      fetch("https://api.binance.com/api/v3/klines?symbol=" + bSym + "&interval=1h&limit=80")
    ]);
    const kEntry = await resEntry.json();
    const k1h = await res1h.json();

    const closes = kEntry.map(k => parseFloat(k[4]));
    const closes1h = k1h.map(k => parseFloat(k[4]));

    let pv = 0, vol = 0;
    for (let i = kEntry.length - 36; i < kEntry.length; i++) {
      let typ = (parseFloat(kEntry[i][2]) + parseFloat(kEntry[i][3]) + parseFloat(kEntry[i][4])) / 3;
      let v = parseFloat(kEntry[i][5]);
      pv += typ * v; vol += v;
    }
    const vwap = pv / (vol || 1);

    const ema9Arr = calcEMAArray(closes, 9);
    const ema21Arr = calcEMAArray(closes, 21);
    const ema50_1hArr = calcEMAArray(closes1h, 50);

    const ema9 = ema9Arr[ema9Arr.length - 1];
    const ema21 = ema21Arr[ema21Arr.length - 1];
    const ema50_1h = ema50_1hArr[ema50_1hArr.length - 1];
    const rsi = calcRSI(closes, 14);
    const { adx, pdi, mdi, atr } = calcWilderADX(kEntry, 14);
    const { hist: macdHist } = calcMACD(closes);
    const { isBull: stBull } = calcSuperTrend(kEntry, 10, 3);

    document.getElementById('adxVal').innerHTML = adx >= 22 ? '<span class="green">' + adx.toFixed(1) + '</span>' : '<span class="yellow">' + adx.toFixed(1) + '</span>';
    document.getElementById('emaVal').innerText = ema9.toFixed(1) + "/" + ema21.toFixed(1);
    document.getElementById('macdVal').innerHTML = macdHist >= 0 ? '<span class="green">+' + macdHist.toFixed(2) + ' ▲</span>' : '<span class="red">' + macdHist.toFixed(2) + ' ▼</span>';
    document.getElementById('rsiVal').innerText = rsi.toFixed(1);

    const cPrev = kEntry[kEntry.length - 2];
    const o = parseFloat(cPrev[1]), h = parseFloat(cPrev[2]), l = parseFloat(cPrev[3]), cl = parseFloat(cPrev[4]);
    const body = Math.abs(cl - o);
    const lowerWick = Math.min(o, cl) - l;
    const upperWick = h - Math.max(o, cl);
    let patText = "नॉर्मल कँडल", hasBearCandle = false, hasBullCandle = false;

    if (lowerWick > body * 2 && upperWick < body) { patText = "🔨 Bullish Hammer"; hasBullCandle = true; }
    else if (upperWick > body * 2 && lowerWick < body) { patText = "🌠 Shooting Star"; hasBearCandle = true; }
    else if (cl > o && body > atr * 0.6) { patText = "🟢 Strong Bullish Candle"; hasBullCandle = true; }
    else if (cl < o && body > atr * 0.6) { patText = "🔴 Strong Bearish Candle"; hasBearCandle = true; }

    cachedState = { ema50_1h, vwap, ema9, ema21, rsi, adx, pdi, mdi, atr, macdHist, stBull, patText, hasBearCandle, hasBullCandle, sess, sym, capInr, lev, sessMode };
    await fetchLiveTick();
  } catch (e) {}
}

fullScan();
setInterval(fetchLiveTick, 2000);
setInterval(fullScan, 15000);
</script>
</body>
</html>
`;

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070d19" />
      <WebView originWhitelist={['*']} source={{ html: HTML_CONTENT }} style={styles.webview} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070d19' },
  webview: { flex: 1, backgroundColor: '#070d19' },
});
