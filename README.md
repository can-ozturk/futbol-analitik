# Futbol Analitik — 1872–2026 Uluslararası Maç Analizi

Kaggle **International Football Results from 1872 to 2026** veri seti (`50.093` uluslararası maç, `47.914` gol kaydı, `734` penaltı serisi, Türkiye A Milli Takımı vaka analizi ve LightGBM vs. Logistic Regression tahmin modelleri) üzerine kurulu, %100 istemci taraflı, Türkçe arayüzlü etkileşimli futbol analitiği uygulaması.

## Teknoloji Yığını

- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4** (koyu obsidyen yönetici paneli tasarım sistemi)
- **Apache ECharts** (60fps etkileşimli grafikler, ısı matrisi, Sankey, dairesel gösterge, kabarcık ve ROC eğrisi)
- **Framer Motion** (yay tabanlı geçişler, `layoutId` sekme vurgusu, grafik inceleme çekmecesi)

## Yerel Kurulum

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm run preview
```

## Netlify Üzerinde Yayınlama

Depo `netlify.toml` ve `public/_redirects` dosyalarıyla Netlify için hazırdır:

1. Projeyi GitHub deponuza gönderin.
2. [Netlify](https://app.netlify.com/) üzerinde **Add new site → Import an existing project → GitHub** yolunu izleyin.
3. Deponuzu seçin; `netlify.toml` ayarları otomatik algılanır:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `22`
4. **Deploy site** düğmesine tıklayın.

## Google Colab Veri Güncelleme

`src/data/footballData.ts` dosyasındaki `DashboardDataset` sözleşmesine uygun `dashboard_data.json` çıktısını Colab üzerinden dışa aktarıp doğrudan veri modülüne bağlayarak herhangi bir arayüz bileşenini değiştirmeden tüm grafikleri güncelleyebilirsiniz.
