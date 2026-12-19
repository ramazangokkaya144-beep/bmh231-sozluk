let kavramlar = [];

const durumEl = document.querySelector('#durum');

function kartlariCiz(liste) {
  const kapsayici = document.querySelector('#kartlar');
  if (!kapsayici) return;

  kapsayici.replaceChildren();

  liste.forEach(kavram => {
    const kart = document.createElement('article');
    kart.className = 'kart';

    const baslik = document.createElement('h2');
    baslik.textContent = kavram.terim + ' ';

    const ing = document.createElement('span');
    ing.className = 'ingilizce';
    ing.textContent = kavram.ingilizce;
    baslik.appendChild(ing);

    const etiket = document.createElement('p');
    etiket.className = 'etiket';
    etiket.textContent = 'Hafta ' + kavram.hafta;

    const tanim = document.createElement('p');
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement('p');
    ornek.className = 'ornek';
    ornek.textContent = 'Örnek: ' + kavram.ornek;

    kart.appendChild(baslik);
    kart.appendChild(etiket);
    kart.appendChild(tanim);
    kart.appendChild(ornek);
    kapsayici.appendChild(kart);
  });
}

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
    kartlariCiz(kavramlar);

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