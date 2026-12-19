let kavramlar = [];

const durumEl = document.querySelector('#durum');

async function kavramlariYukle() {
  if (durumEl) {
    durumEl.textContent = 'Kavramlar yükleniyor...';
  }

  try {
    const yanit = await fetch('kavramlar.json');
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    kavramlar = await yanit.json();
    console.log(kavramlar);

    if (durumEl) {
      durumEl.textContent = '';
    }
  } catch (hata) {
    console.error('Kavramlar yüklenemedi:', hata);
    if (durumEl) {
      durumEl.textContent = 'Kavramlar yüklenirken bir hata oluştu. Lütfen sayfayı yenile.';
    }
  }
}

kavramlariYukle();