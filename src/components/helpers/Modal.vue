<template>
  <div>
    <div class="modal-mask">
      <div class="modal-wrapper">
        <div
          ref="modalContainer"
          class="modal-container"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          aria-describedby="project-modal-description"
          tabindex="-1"
          :class="{
            'bg-white': !nightMode,
            'bg-dark': nightMode,
            'text-light': nightMode,
          }"
        >
          <div class="title1 px-4 pt-3">
            <h2 id="project-modal-title" class="modal-title">
              <a
                v-if="portfolio.visit"
                :href="portfolio.visit"
                target="_blank"
                rel="noopener noreferrer"
                :class="{ 'text-light': nightMode }"
                >{{ portfolio.name }}</a
              >
              <span v-else>{{ portfolio.name }}</span>
            </h2>
            <button
              type="button"
              class="modal-close-button float-end"
              :aria-label="$t('modal.projectClose')"
              @click="closeModal"
            >
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
            <hr
              class="my-1"
              :class="{ pgray: !nightMode, 'bg-secondary': nightMode }"
            />
          </div>
          <div class="modal-body my-0 pb-0 px-4 pt-0">
            <div
              class="mb-2 date"
              :class="{ 'text-light': nightMode, pbgray: nightMode }"
            >
              <span>{{ portfolio.date }} • {{ portfolio.category }}</span>
            </div>
            <div class="project-content">
              <h3 class="detail-section-title">{{ $t("modal.overview") }}</h3>
              <div id="project-modal-description" class="project-description">
                <div v-html="portfolio.description"></div>
              </div>

              <h3 class="detail-section-title">{{ $t("modal.screens") }}</h3>
              <div class="project-gallery">
                <Gallery :images="portfolio.pictures" />
              </div>

              <div v-if="portfolio.technologies?.length" class="tech-stack">
                <h3 class="detail-section-title">{{ $t("modal.techStack") }}</h3>
                <div class="d-flex flex-wrap gap-2">
                  <span
                    v-for="tech in portfolio.technologies"
                    :key="tech"
                    class="badge tech-badge"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="text-center pb-3">
            <hr
              class="mt-1 mb-3"
              :class="{ pgray: !nightMode, 'bg-secondary': nightMode }"
            />
            <a
              v-if="portfolio.github"
              class="btn w-25 me-3"
              :href="portfolio.github"
              target="_blank"
              rel="noopener noreferrer"
            >
              github
            </a>
            <button class="btn w-25" type="button" @click="closeModal">
              {{ $t("common.close") }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import Gallery from "./Gallery.vue";
import accessibleModal from "../../mixins/accessibleModal";
import type { PortfolioItem } from "../../types/content";

export default defineComponent({
  name: "Modal",
  mixins: [accessibleModal],
  components: {
    Gallery,
  },
  props: {
    showModal: {
      type: Boolean,
      required: true,
    },
    portfolio: {
      type: Object as PropType<PortfolioItem>,
      required: true,
    },
    nightMode: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["close"],
});
</script>

<style scoped>
a {
  text-decoration: none;
  color: black;
  transition: all 0.2s;
  cursor: pointer;
}

a:hover {
  transition: all 0.2s;
  color: gray;
}

.modal-title {
  display: inline;
  font-size: inherit;
  font-weight: inherit;
  margin: 0;
}

.modal-close-button {
  appearance: none;
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  font-size: 18px;
  padding: 0.25rem;
}

.modal-close-button:focus-visible {
  outline: 2px solid #669db3;
  outline-offset: 2px;
}

.date {
  font-size: 14px;
  font-weight: 400;
}
.modal-mask {
  position: fixed;
  z-index: 9998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  transition: opacity 0.5s ease;
}

.modal-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
}

.modal-container {
  width: min(80vw, 1100px);
  height: 88vh;
  max-height: 900px;
  margin: 0px auto;
  border-radius: 7px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.33);
  transition: all 0.3s ease;
  flex-direction: column;
  display: flex; /*added*/
}

.modal-body {
  flex: 1;
  margin: 0;
  max-height: none;
  min-height: 0;
  overflow-y: auto;
}

.project-content {
  margin-top: 0.5rem;
}

.detail-section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 1.5rem 0 0.65rem;
}

.detail-section-title:first-child {
  margin-top: 0;
}

.project-description {
  color: #34434d;
  line-height: 1.75;
  text-align: left;
}

.modal-container.text-light .project-description {
  color: #d2dce4;
}

.project-description :deep(p) {
  margin: 0 0 1rem;
}

.project-description :deep(h4) {
  color: inherit;
  font-size: 1.05rem;
  font-weight: 700;
  margin: 1.6rem 0 0.8rem;
}

.project-description :deep(h4:first-child) {
  margin-top: 0;
}

.project-description :deep(.architecture-grid) {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.project-description :deep(.architecture-module) {
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(102, 157, 179, 0.3);
  border-radius: 8px;
  min-width: 0;
  padding: 0.9rem;
}

.project-description :deep(.architecture-module h5) {
  color: #356d83;
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 0.2rem;
}

.project-description :deep(.module-purpose) {
  font-size: 0.88rem;
  font-weight: 600;
  margin-bottom: 0.65rem;
}

.project-description :deep(.architecture-module ul) {
  margin: 0;
  padding-left: 1.15rem;
}

.project-description :deep(.architecture-module li) {
  margin-bottom: 0.35rem;
}

.project-description :deep(.module-boundary) {
  border-top: 1px solid rgba(102, 157, 179, 0.25);
  color: #5a6970;
  font-size: 0.82rem;
  font-weight: 600;
  margin: 0.75rem 0 0;
  padding-top: 0.65rem;
}

.project-description :deep(.process-list) {
  counter-reset: process-step;
  display: grid;
  gap: 0.55rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.project-description :deep(.process-list li) {
  align-items: start;
  counter-increment: process-step;
  display: grid;
  gap: 0.7rem;
  grid-template-columns: 1.7rem minmax(0, 1fr);
}

.project-description :deep(.process-list li::before) {
  align-items: center;
  background: #669db3;
  border-radius: 50%;
  color: white;
  content: counter(process-step);
  display: flex;
  font-size: 0.78rem;
  font-weight: 700;
  height: 1.7rem;
  justify-content: center;
  margin-top: 0.1rem;
  width: 1.7rem;
}

.project-description :deep(.process-list strong) {
  display: block;
  font-weight: 700;
}

.project-description :deep(.architecture-note) {
  border-top: 1px solid rgba(102, 157, 179, 0.35);
  margin: 1.5rem 0 0;
  padding-top: 1rem;
}

.modal-container.text-light
  .project-description
  :deep(.architecture-module) {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(158, 205, 223, 0.3);
}

.modal-container.text-light
  .project-description
  :deep(.architecture-module h5) {
  color: #9ecddd;
}

.modal-container.text-light
  .project-description
  :deep(.module-boundary) {
  color: #d0d7da;
}

.project-gallery {
  min-width: 0;
}

.tech-stack {
  margin-top: 1.5rem;
}

.tech-stack .detail-section-title {
  margin-top: 0;
}

.tech-badge {
  background-color: #e9f0f4;
  border: 1px solid #d5e2e9;
  border-radius: 6px;
  color: #244054;
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.35;
  max-width: 100%;
  overflow-wrap: anywhere;
  padding: 0.275rem 0.625rem;
  white-space: normal;
}

.modal-container.text-light .tech-badge {
  background-color: #2b404e;
  border-color: #435a69;
  color: #e0edf5;
}

@media screen and (max-width: 1200px) {
  .modal-container {
    width: 92vw;
  }
}

@media screen and (max-width: 580px) {
  .modal-container {
    height: 94vh;
    width: 96vw;
  }

  .modal-body {
    padding-left: 1rem !important;
    padding-right: 1rem !important;
  }

  .project-description :deep(.architecture-grid) {
    grid-template-columns: 1fr;
  }
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}

.title {
  font-size: 30px;
  font-weight: 500;
}
.title1 {
  font-size: 24px;
  font-weight: 400;
}

.title2 {
  font-size: 20px;
  font-weight: 400;
}

.title3 {
  font-size: 16px;
  font-weight: 400;
}

.btn {
  border-color: #669db3ff;
  color: #669db3ff;
}

.btn:hover {
  background-color: #669db3ff;
  border-color: #669db3ff;
  color: white;
}

.btn:focus {
  background-color: #669db3ff;
  border-color: #669db3ff;
  color: white;
}

</style>
