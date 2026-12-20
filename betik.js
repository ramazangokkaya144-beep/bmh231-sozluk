let kavramlar = [];

const durumEl = document.querySelector('#durum');
const araEl = document.querySelector('#ara');
const kapsayici = document.querySelector('#kartlar');

function kartlariCiz(liste) {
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

function guncelle() {
  const metin = araEl.value.trim().toLocaleLowerCase('tr');

  const filtreli = kavramlar.filter(kavram => {
    const terim = kavram.terim.toLocaleLowerCase('tr');
    const tanim = kavram.tanim.toLocaleLowerCase('tr');
    return terim.includes(metin) || tanim.includes(metin);
  });

  kartlariCiz(filtreli);

  if (filtreli.length === 0) {
    durumEl.textContent = 'Aramanıza uygun kavram yok.';
  } else {
    durumEl.textContent = filtreli.length + ' kavram gösteriliyor';
  }
}

araEl.addEventListener('input', guncelle);

async function kavramlariYukle() {
  durumEl.textContent = 'Kavramlar yükleniyor...';

  try {
    const yanit = await fetch('kavramlar.json');
    if (!yanit.ok) throw new Error('HTTP ' + yanit.status);

    kavramlar = await yanit.json();
    guncelle();
  } catch (hata) {
    console.error(hata);
    durumEl.textContent = 'Kavramlar yüklenirken bir hata oluştu. Lütfen sayfayı yenile.';
  }
}

kavramlariYukle();