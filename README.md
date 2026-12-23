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

## Google Colab Veri Güncelleme

`src/data/footballData.ts` dosyasındaki `DashboardDataset` sözleşmesine uygun `dashboard_data.json` çıktısını Colab üzerinden dışa aktarıp doğrudan veri modülüne bağlayarak herhangi bir arayüz bileşenini değiştirmeden tüm grafikleri güncelleyebilirsiniz.
