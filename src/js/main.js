import axios from 'axios';

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

import '../css/styles.css';

const API_KEY = '55994880-e568b2e6587c62e6ee420d338';
const BASE_URL = 'https://pixabay.com/api/';
const PER_PAGE = 15;

const refs = {
  form: document.querySelector('.search-form'),
  input: document.querySelector('.search-input'),
  gallery: document.querySelector('.gallery'),
  formLoader: document.querySelector('.form-loader'),
  loadMoreButton: document.querySelector('.load-more-button'),
  loadMoreLoader: document.querySelector('.load-more-loader'),
  endMessage: document.querySelector('.end-message'),
};

let searchQuery = '';
let page = 1;
let loadedImages = 0;
let totalHits = 0;

const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

refs.form.addEventListener('submit', handleSearch);
refs.loadMoreButton.addEventListener('click', handleLoadMore);

async function handleSearch(event) {
  event.preventDefault();

  const query = refs.input.value.trim();

  if (query === '') {
    showWarningToast('Please enter a search query!');
    return;
  }

  searchQuery = query;
  page = 1;
  loadedImages = 0;
  totalHits = 0;

  clearGallery();
  hideLoadMoreButton();
  hideLoadMoreLoader();
  hideEndMessage();
  showFormLoader();

  try {
    const data = await fetchImages(searchQuery, page);

    if (data.hits.length === 0) {
      showErrorToast(
        'Sorry, there are no images matching your search query. Please try again!'
      );
      return;
    }

    totalHits = data.totalHits;

    renderGallery(data.hits);
    lightbox.refresh();

    loadedImages += data.hits.length;
    page += 1;

    updateLoadMoreState();
  } catch {
    showErrorToast('Something went wrong. Please try again later!');
  } finally {
    hideFormLoader();
  }
}

async function handleLoadMore() {
  hideLoadMoreButton();
  hideEndMessage();
  showLoadMoreLoader();

  try {
    const data = await fetchImages(searchQuery, page);

    renderGallery(data.hits);
    lightbox.refresh();

    loadedImages += data.hits.length;
    page += 1;

    smoothScrollGallery();
    updateLoadMoreState();
  } catch {
    showErrorToast('Something went wrong. Please try again later!');

    if (loadedImages < totalHits) {
      showLoadMoreButton();
    }
  } finally {
    hideLoadMoreLoader();
  }
}

async function fetchImages(query, currentPage) {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page: currentPage,
      per_page: PER_PAGE,
    },
  });

  return response.data;
}

function createGalleryMarkup(images) {
  return images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        const shortTags = tags
          .split(',')
          .map(tag => tag.trim())
          .slice(0, 3)
          .join(', ');

        return `
          <li class="gallery-item">
            <a class="photo-card" href="${largeImageURL}">
              <img
                class="gallery-image"
                src="${webformatURL}"
                alt="${shortTags}"
                loading="lazy"
              />
              <div class="info">
                <p class="info-item">
                  <span class="info-label">Likes</span>
                  <span class="info-value">${likes}</span>
                </p>
                <p class="info-item">
                  <span class="info-label">Views</span>
                  <span class="info-value">${views}</span>
                </p>
                <p class="info-item">
                  <span class="info-label">Comments</span>
                  <span class="info-value">${comments}</span>
                </p>
                <p class="info-item">
                  <span class="info-label">Downloads</span>
                  <span class="info-value">${downloads}</span>
                </p>
              </div>
            </a>
          </li>
        `;
      }
    )
    .join('');
}

function renderGallery(images) {
  refs.gallery.insertAdjacentHTML('beforeend', createGalleryMarkup(images));
}

function updateLoadMoreState() {
  if (loadedImages >= totalHits) {
    hideLoadMoreButton();
    showEndMessage();
    return;
  }

  showLoadMoreButton();
}

function smoothScrollGallery() {
  const galleryCard = refs.gallery.firstElementChild;

  if (!galleryCard) {
    return;
  }

  const cardHeight = galleryCard.getBoundingClientRect().height;

  window.scrollBy({
    top: cardHeight * 2,
    behavior: 'smooth',
  });
}

function showErrorToast(message) {
  iziToast.destroy();

  iziToast.error({
    message,
    position: 'topRight',
    timeout: 3000,
    close: true,
    progressBar: true,
  });
}

function showWarningToast(message) {
  iziToast.destroy();

  iziToast.warning({
    message,
    position: 'topRight',
    timeout: 3000,
    close: true,
    progressBar: true,
  });
}

function clearGallery() {
  refs.gallery.innerHTML = '';
}

function showFormLoader() {
  refs.formLoader.classList.remove('is-hidden');
}

function hideFormLoader() {
  refs.formLoader.classList.add('is-hidden');
}

function showLoadMoreLoader() {
  refs.loadMoreLoader.classList.remove('is-hidden');
}

function hideLoadMoreLoader() {
  refs.loadMoreLoader.classList.add('is-hidden');
}

function showLoadMoreButton() {
  refs.loadMoreButton.classList.remove('is-hidden');
}

function hideLoadMoreButton() {
  refs.loadMoreButton.classList.add('is-hidden');
}

function showEndMessage() {
  refs.endMessage.classList.remove('is-hidden');
}

function hideEndMessage() {
  refs.endMessage.classList.add('is-hidden');
}
