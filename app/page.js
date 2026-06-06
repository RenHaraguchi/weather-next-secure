"use client";

import { useState } from "react";

// 主要都市（表示名 → OpenWeatherMap への問い合わせ名）
const CITIES = [
  { label: "東京", query: "Tokyo,JP" },
  { label: "大阪", query: "Osaka,JP" },
  { label: "名古屋", query: "Nagoya,JP" },
  { label: "札幌", query: "Sapporo,JP" },
  { label: "福岡", query: "Fukuoka,JP" },
  { label: "京都", query: "Kyoto,JP" },
  { label: "仙台", query: "Sendai,JP" },
  { label: "那覇", query: "Naha,JP" },
];

export default function Home() {
  const [selected, setSelected] = useState("Tokyo,JP");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    const city = selected;
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      // キーはURLに出さない。自前のサーバーAPIに都市名だけ渡す。
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error(`取得できませんでした (HTTP ${res.status})`);
      const data = await res.json();
      setWeather({
        name: data.name,
        temp: Math.round(data.main.temp),
        desc: data.weather[0].description,
        icon: data.weather[0].icon,
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        maxWidth: 440,
        margin: "4rem auto",
        fontFamily: "system-ui, sans-serif",
        padding: "0 1rem",
      }}
    >
      <h1 style={{ fontSize: "1.3rem" }}>今日の天気</h1>
      <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          style={{ padding: "0.5rem", flex: 1 }}
        >
          {CITIES.map((c) => (
            <option key={c.query} value={c.query}>
              {c.label}
            </option>
          ))}
        </select>
        <button onClick={fetchWeather} style={{ padding: "0.5rem 1rem", cursor: "pointer" }}>
          天気を見る
        </button>
      </div>

      {loading && <p>取得中...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {weather && (
        <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.desc}
            width={80}
            height={80}
          />
          <div>
            <div style={{ fontSize: "1.1rem", fontWeight: "bold" }}>{weather.name}</div>
            <div style={{ fontSize: "2rem" }}>{weather.temp}°C</div>
            <div>{weather.desc}</div>
          </div>
        </div>
      )}
    </main>
  );
}
