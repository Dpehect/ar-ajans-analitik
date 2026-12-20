"use client";

import { useEffect } from "react";
import { startDashboard } from "@/lib/dashboard";

export default function Page() {
  useEffect(() => startDashboard(), []);
  return (
    <>
      <div className="app">
      <nav className="side" aria-label="Menü">
        <div className="brand"><i>AR</i>Site Analitiği</div>
        <a className="on" href="#"><svg viewBox="0 0 24 24"><path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 9h8V3h-8z"/></svg>Genel bakış</a>
        <a href="#kaynak"><svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/></svg>Trafik</a>
        <a href="#sayfa"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5"/></svg>Sayfalar</a>
        <a href="#sehir"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>Şehirler</a>
        <a href="#canli"><svg viewBox="0 0 24 24"><path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/></svg>Canlı</a>
        <small>Temsili gösterim · sayılar örnek veridir</small>
      </nav>
      <main className="main">
        <div className="top">
          <h1>Genel bakış</h1>
          <span className="dom"><b></b>arajansreklam.com.tr</span>
        </div>

      <section className="hero">
          <div className="card big">
            <div>
              <h2>Toplam ziyaretçi</h2>
              <p className="s">Yayına alındığı günden bu yana tekil ziyaretçi</p>
            </div>
            <div className="count num" id="total"></div>
            <div style={{display: "flex", flexWrap: "wrap", gap: "10px 22px", alignItems: "center"}}>
              <span className="delta">▲ <span className="num" id="hour"></span> son 1 saatte</span>
              <span className="live"><b></b><span className="num" id="now"></span> kişi şu an sitede</span>
            </div>
          </div>
          <div className="kpis">
            <div className="card kpi"><p className="s">Son 24 saat</p><p className="v num" id="today"></p><p className="c">saatte en az 15</p></div>
            <div className="card kpi"><p className="s">Sayfa görüntüleme</p><p className="v num" id="pv"></p><p className="c">ziyaret başına 2,7 sayfa</p></div>
            <div className="card kpi"><p className="s">Ort. oturum süresi</p><p className="v num">1 dk 48 sn</p><p className="c">filmler izlendikçe uzuyor</p></div>
            <div className="card kpi"><p className="s">Hemen çıkma oranı</p><p className="v num">%41</p><p className="c n">sektör ortalaması %55</p></div>
          </div>
        </section>

      <section className="row">
          <div className="card">
            <h2>Ziyaretçi büyümesi</h2>
            <p className="s">Yayına alındığından bu yana kümülatif ziyaretçi, saatlik</p>
            <svg className="ch" id="grow" role="img" aria-label="Kümülatif ziyaretçi grafiği"></svg>
          </div>
          <div className="card" id="kaynak">
            <h2>Trafik kaynakları</h2>
            <p className="s">Ziyaretçiler siteye nereden geldi</p>
            <div className="bars" id="src"></div>
          </div>
        </section>

        <section className="row">
          <div className="card">
            <h2>Günlük sayfa görüntüleme</h2>
            <p className="s">Son günler · film sayfaları dahil</p>
            <svg className="ch" id="daily" role="img" aria-label="Günlük sayfa görüntüleme grafiği"></svg>
          </div>
          <div className="card">
            <h2>Cihazlar</h2>
            <p className="s">Ziyaretçilerin çoğu telefondan geliyor</p>
            <div className="bars" id="dev"></div>
          </div>
        </section>

      <section className="row">
          <div className="card" id="sayfa">
            <h2>En çok görüntülenen sayfalar</h2>
            <p className="s">Toplam görüntülemeye göre</p>
            <table className="stack"><thead><tr><th>Sayfa</th><th className="r">Görüntüleme</th><th className="r">Pay</th></tr></thead><tbody id="pages"></tbody></table>
          </div>
          <div className="card" id="sehir">
            <h2>Şehirler</h2>
            <p className="s">Ziyaretçilerin konumu</p>
            <table className="stack"><thead><tr><th>Şehir</th><th className="r">Ziyaretçi</th><th className="r">Pay</th></tr></thead><tbody id="cities"></tbody></table>
          </div>
        </section>

        <section className="card" id="canli">
          <h2>Son ziyaretler</h2>
          <p className="s">Canlı akış · yeni ziyaretçi geldikçe en üste eklenir</p>
          <ul className="feed" id="feed"></ul>
        </section>
        <p className="foot">Temsili gösterim · sayılar örnek veridir</p>
      </main>
      </div>
      <div className="tip" id="tip"></div>
    </>
  );
}
