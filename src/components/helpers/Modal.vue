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
          <div class="modal-header-area px-4 pt-3">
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
          </div>
          <div ref="modalBody" class="modal-body my-0 pb-0 px-4 pt-0">
            <div class="project-layout">
              <aside class="project-facts" :aria-label="$t('modal.summary')">
                <dl class="fact-list">
                  <div class="fact-item">
                    <dt>{{ $t("modal.period") }}</dt>
                    <dd>{{ portfolio.date }}</dd>
                  </div>
                  <div v-if="portfolio.category" class="fact-item">
                    <dt>{{ $t("modal.field") }}</dt>
                    <dd>{{ portfolio.category }}</dd>
                  </div>
                </dl>

                <nav
                  v-if="sections.length > 1"
                  class="section-nav"
                  :aria-label="$t('modal.contents')"
                >
                  <p class="fact-label">{{ $t("modal.contents") }}</p>
                  <ol>
                    <li v-for="section in sections" :key="section.id">
                      <a
                        :href="`#${section.id}`"
                        @click.prevent="scrollToSection(section.id)"
                        >{{ section.title }}</a
                      >
                    </li>
                  </ol>
                </nav>

                <div v-if="portfolio.technologies?.length" class="tech-stack">
                  <p class="fact-label">{{ $t("modal.techStack") }}</p>
                  <ul class="tech-list">
                    <li
                      v-for="tech in portfolio.technologies"
                      :key="tech"
                      class="tech-badge"
                    >
                      {{ tech }}
                    </li>
                  </ul>
                </div>
              </aside>

              <div class="project-main">
                <div
                  id="project-modal-description"
                  class="project-description"
                  v-html="descriptionHtml"
                ></div>

                <section
                  v-if="portfolio.pictures?.length"
                  class="project-gallery"
                >
                  <h3 class="detail-section-title">
                    {{ $t("modal.screens") }}
                  </h3>
                  <Gallery :images="portfolio.pictures" />
                </section>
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
  computed: {
    sections(): { id: string; title: string }[] {
      const matches = this.portfolio.description.matchAll(
        /<h4[^>]*>([\s\S]*?)<\/h4>/gi,
      );

      return Array.from(matches, (match, index) => ({
        id: `project-section-${index + 1}`,
        title: match[1].replace(/<[^>]+>/g, "").trim(),
      }));
    },
    descriptionHtml(): string {
      let index = 0;

      return this.portfolio.description.replace(/<h4(\s[^>]*)?>/gi, () => {
        index += 1;
        return `<h4 id="project-section-${index}">`;
      });
    },
  },
  methods: {
    scrollToSection(id: string) {
      const body = this.$refs.modalBody as HTMLElement | undefined;
      const target = body?.querySelector<HTMLElement>(`#${id}`);

      if (!body || !target) {
        return;
      }

      body.scrollTo({
        top:
          body.scrollTop +
          target.getBoundingClientRect().top -
          body.getBoundingClientRect().top -
          12,
        behavior: "smooth",
      });
    },
  },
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

.modal-header-area {
  border-bottom: 1px solid #e3e7ea;
  font-size: 24px;
  padding-bottom: 0.9rem;
}

.modal-container.text-light .modal-header-area {
  border-color: #3a464e;
}

.modal-title {
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1.4;
}

.project-layout {
  align-items: start;
  display: grid;
  gap: 2.5rem;
  grid-template-columns: 240px minmax(0, 1fr);
  padding: 1.5rem 0 1rem;
}

.project-facts {
  font-size: 0.875rem;
}

.fact-list {
  margin: 0 0 1.5rem;
}

.fact-item + .fact-item {
  margin-top: 0.9rem;
}

.fact-item dt,
.fact-label {
  color: #6b7780;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin: 0 0 0.25rem;
}

.fact-item dd {
  color: #1f2a30;
  font-weight: 600;
  margin: 0;
}

.section-nav {
  border-top: 1px solid #e3e7ea;
  margin-bottom: 1.5rem;
  padding-top: 1.1rem;
}

.section-nav ol {
  list-style: none;
  margin: 0;
  padding: 0;
}

.section-nav li + li {
  margin-top: 0.4rem;
}

.section-nav a {
  color: #34434d;
  line-height: 1.45;
}

.section-nav a:hover,
.section-nav a:focus-visible {
  color: #356d83;
  text-decoration: underline;
}

.tech-stack {
  border-top: 1px solid #e3e7ea;
  padding-top: 1.1rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.project-main {
  max-width: 760px;
  min-width: 0;
}

.detail-section-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.8rem;
}

.project-description {
  color: #2f3b42;
  font-size: 0.975rem;
  line-height: 1.8;
  text-align: left;
  word-break: keep-all;
}

.project-description :deep(p:first-child) {
  color: #1f2a30;
  font-size: 1.05rem;
  line-height: 1.75;
  margin-bottom: 1.5rem;
}

.project-gallery {
  border-top: 1px solid #e3e7ea;
  margin-top: 2rem;
  min-width: 0;
  padding-top: 1.5rem;
}

.modal-container.text-light .project-description {
  color: #d2dce4;
}

.modal-container.text-light .project-description :deep(p:first-child),
.modal-container.text-light .fact-item dd {
  color: #f1f5f8;
}

.modal-container.text-light .fact-item dt,
.modal-container.text-light .fact-label {
  color: #a9b6bf;
}

.modal-container.text-light .section-nav a {
  color: #d2dce4;
}

.modal-container.text-light .section-nav a:hover,
.modal-container.text-light .section-nav a:focus-visible {
  color: #9ecddd;
}

.modal-container.text-light .section-nav,
.modal-container.text-light .tech-stack,
.modal-container.text-light .project-gallery {
  border-color: #3a464e;
}

.project-description :deep(p) {
  margin: 0 0 1rem;
}

.project-description :deep(h4) {
  color: #1f2a30;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.45;
  margin: 2.25rem 0 0.6rem;
  scroll-margin-top: 1rem;
}

.modal-container.text-light .project-description :deep(h4) {
  color: #f1f5f8;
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

.tech-badge {
  background-color: #f2f4f5;
  border: 1px solid #e1e5e8;
  border-radius: 4px;
  color: #34434d;
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.35;
  max-width: 100%;
  overflow-wrap: anywhere;
  padding: 0.275rem 0.625rem;
  white-space: normal;
}

.modal-container.text-light .tech-badge {
  background-color: #2c353b;
  border-color: #414c53;
  color: #e0e7ec;
}

@media screen and (max-width: 1200px) {
  .modal-container {
    width: 92vw;
  }
}

@media screen and (max-width: 900px) {
  .project-layout {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .project-facts {
    display: contents;
  }

  .fact-list {
    border-bottom: 1px solid #e3e7ea;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 2rem;
    margin: 0;
    order: 1;
    padding-bottom: 1.25rem;
  }

  .modal-container.text-light .fact-list {
    border-color: #3a464e;
  }

  .project-main {
    order: 2;
  }

  .tech-stack {
    font-size: 0.875rem;
    order: 3;
    width: 100%;
  }

  .fact-item + .fact-item {
    margin-top: 0;
  }

  .section-nav {
    display: none;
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
