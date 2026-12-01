const filterForm = document.getElementById('filter-form');
const cards = document.querySelectorAll('.listings .card');
const resultsCount = document.querySelector('.results-count');

filterForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const lloji = document.getElementById('lloji').value;
  const qyteti = document.getElementById('qyteti').value;
  const oferta = filterForm.querySelector('input[name="oferta"]:checked').value;
  const cmimi = Number(document.getElementById('cmimi').value);
  let count = 0;

  cards.forEach(function (card) {
    let show = true;

    if (lloji !== '' && card.dataset.lloji !== lloji) {
      show = false;
    }

    if (qyteti !== '' && card.dataset.qyteti !== qyteti) {
      show = false;
    }

    if (oferta !== '' && card.dataset.oferta !== oferta) {
      show = false;
    }

    if (cmimi > 0 && Number(card.dataset.cmimi) > cmimi) {
      show = false;
    }

    if (show) {
      card.style.display = 'flex';
      count++;
    } else {
      card.style.display = 'none';
    }
  });

  if (count === 0) {
    resultsCount.textContent = 'Nuk u gjet asnjë pronë me këto filtra.';
  } else if (count === 1) {
    resultsCount.textContent = '1 pronë';
  } else {
    resultsCount.textContent = count + ' prona';
  }
});
