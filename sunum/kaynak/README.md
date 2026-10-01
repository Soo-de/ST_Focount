# Sunum kaynağı

İki çıktı da aynı tasarımdan üretilir ve fontları `../../kimlik/fonts/` klasöründen kullanır.

## PDF (`sunum.html`)

11 slayt, 1920×1080. Chrome ile yeniden üretmek için bu klasörde:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
  --print-to-pdf="ST-Focount-Tanisma-Etkinligi.pdf" "file://$PWD/sunum.html"
```

Saira'nın sabit kalınlıkları kullanılıyor; değişken Saira PDF'te isimsiz bir fonta dönüşüyor ve Canva onu tanımıyor.

## PowerPoint (`pptx/`)

Canva'ya yüklenecek sürüm. Her başlık ve paragraf tek metin kutusu, fontlar adıyla kayıtlı, fotoğraflar
çerçeve oranına önceden kırpılmış (`pptx/img/`). Yeniden üretmek için:

```
cd pptx
npm install
npm run build
```
