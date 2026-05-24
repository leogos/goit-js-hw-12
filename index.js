import{S as B,a as E,i as d}from"./assets/vendor-CsWRG2Eo.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))c(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&c(n)}).observe(document,{childList:!0,subtree:!0});function s(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function c(t){if(t.ep)return;t.ep=!0;const r=s(t);fetch(t.href,r)}})();const P="55994880-e568b2e6587c62e6ee420d338",$="https://pixabay.com/api/",O=15,o={form:document.querySelector(".search-form"),input:document.querySelector(".search-input"),gallery:document.querySelector(".gallery"),formLoader:document.querySelector(".form-loader"),loadMoreButton:document.querySelector(".load-more-button"),loadMoreLoader:document.querySelector(".load-more-loader"),endMessage:document.querySelector(".end-message")};let f="",i=1,l=0,u=0;const m=new B(".gallery a",{captionsData:"alt",captionDelay:250});o.form.addEventListener("submit",T);o.loadMoreButton.addEventListener("click",A);async function T(e){e.preventDefault();const a=o.input.value.trim();if(a===""){R("Please enter a search query!");return}f=a,i=1,l=0,u=0,_(),h(),M(),v(),x();try{const s=await g(f,i);if(s.hits.length===0){p("Sorry, there are no images matching your search query. Please try again!");return}u=s.totalHits,y(s.hits),m.refresh(),l+=s.hits.length,i+=1,L()}catch{p("Something went wrong. Please try again later!")}finally{C()}}async function A(){h(),v(),D();try{const e=await g(f,i);y(e.hits),m.refresh(),l+=e.hits.length,i+=1,H(),L()}catch{p("Something went wrong. Please try again later!"),l<u&&w()}finally{M()}}async function g(e,a){return(await E.get($,{params:{key:P,q:e,image_type:"photo",orientation:"horizontal",safesearch:!0,page:a,per_page:O}})).data}function G(e){return e.map(({webformatURL:a,largeImageURL:s,tags:c,likes:t,views:r,comments:n,downloads:S})=>{const b=c.split(",").map(q=>q.trim()).slice(0,3).join(", ");return`
          <li class="gallery-item">
            <a class="photo-card" href="${s}">
              <img
                class="gallery-image"
                src="${a}"
                alt="${b}"
                loading="lazy"
              />
              <div class="info">
                <p class="info-item">
                  <span class="info-label">Likes</span>
                  <span class="info-value">${t}</span>
                </p>
                <p class="info-item">
                  <span class="info-label">Views</span>
                  <span class="info-value">${r}</span>
                </p>
                <p class="info-item">
                  <span class="info-label">Comments</span>
                  <span class="info-value">${n}</span>
                </p>
                <p class="info-item">
                  <span class="info-label">Downloads</span>
                  <span class="info-value">${S}</span>
                </p>
              </div>
            </a>
          </li>
        `}).join("")}function y(e){o.gallery.insertAdjacentHTML("beforeend",G(e))}function L(){if(l>=u){h(),I();return}w()}function H(){const e=o.gallery.firstElementChild;if(!e)return;const a=e.getBoundingClientRect().height;window.scrollBy({top:a*2,behavior:"smooth"})}function p(e){d.destroy(),d.error({message:e,position:"topRight",timeout:3e3,close:!0,progressBar:!0})}function R(e){d.destroy(),d.warning({message:e,position:"topRight",timeout:3e3,close:!0,progressBar:!0})}function _(){o.gallery.innerHTML=""}function x(){o.formLoader.classList.remove("is-hidden")}function C(){o.formLoader.classList.add("is-hidden")}function D(){o.loadMoreLoader.classList.remove("is-hidden")}function M(){o.loadMoreLoader.classList.add("is-hidden")}function w(){o.loadMoreButton.classList.remove("is-hidden")}function h(){o.loadMoreButton.classList.add("is-hidden")}function I(){o.endMessage.classList.remove("is-hidden")}function v(){o.endMessage.classList.add("is-hidden")}
//# sourceMappingURL=index.js.map
