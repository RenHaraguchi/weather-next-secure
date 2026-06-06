// サーバー側で動くAPI。ここでだけキーを使うため、ブラウザにキーは届かない。
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city") || "Tokyo,JP";

  // NEXT_PUBLIC_ なしの環境変数。サーバー側でのみ読める。
  const apiKey = process.env.OPENWEATHER_API_KEY;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric&lang=ja`;

  const res = await fetch(url);
  const data = await res.json();

  // OpenWeather のステータスをそのまま返す（401などをクライアントに伝える）
  return Response.json(data, { status: res.status });
}
