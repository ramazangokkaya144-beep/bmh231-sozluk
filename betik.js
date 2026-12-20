let kavramlar = [];
let secilenHafta = 'tumu';

const durumEl = document.querySelector('#durum');
const araEl = document.querySelector('#ara');
const sirala = document.querySelector('#sirala');
const kapsayici = document.querySelector('#kartlar');
const dugmeler = document.querySelectorAll('.araclar button');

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
    const haftaUygun = secilenHafta === 'tumu' || kavram.hafta === Number(secilenHafta);
    const terim = kavram.terim.toLocaleLowerCase('tr');
    const tanim = kavram.tanim.toLocaleLowerCase('tr');
    const aramaUygun = terim.includes(metin) || tanim.includes(metin);
    return haftaUygun && aramaUygun;
  });

  if (sirala.value === 'alfabetik') {
    filtreli.sort((a, b) => a.terim.localeCompare(b.terim, 'tr'));
  } else {
    filtreli.sort((a, b) => a.hafta - b.hafta || a.terim.localeCompare(b.terim, 'tr'));
  }

  kartlariCiz(filtreli);

  if (filtreli.length === 0) {
    durumEl.textContent = 'Aramanıza uygun kavram yok.';
  } else {
    durumEl.textContent = filtreli.length + ' kavram gösteriliyor';
  }
}

araEl.addEventListener('input', guncelle);
sirala.addEventListener('change', guncelle);

dugmeler.forEach(dugme => {
  dugme.addEventListener('click', () => {
    secilenHafta = dugme.dataset.hafta;
    dugmeler.forEach(d => d.classList.remove('secili'));
    dugme.classList.add('secili');
    guncelle();
  });
});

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