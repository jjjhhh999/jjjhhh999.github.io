<template>
  <div class="my-3 mx-3">
    <div
      class="card smcard"
      :class="{
        'pcard-dark': nightMode,
        pcard: !nightMode,
        'bg-dark3': nightMode,
      }"
    >
      <div class="education-preview">
        <img
          class="card-img-top"
          :src="portfolio.pictures[0].img"
          :alt="$t('portfolio.coverAlt', { name: portfolio.name })"
        />
      </div>
      <div class="education-actions d-flex flex-wrap justify-content-center gap-2">
        <button
          type="button"
          class="btn btn-sm btn-outline-secondary"
          @click="showModal"
        >
          {{ $t("common.viewDetails") }}
        </button>
        <button
          v-if="portfolio.visit"
          type="button"
          class="btn btn-sm btn-outline-secondary"
          @click="open(portfolio.visit)"
        >
          {{ $t("common.viewWebsite") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type { PortfolioItem } from "../../types/content";

export default defineComponent({
  name: "CardEducation",
  props: {
    portfolio: {
      type: Object as PropType<PortfolioItem>,
      required: true,
    },
    nightMode: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["show"],
  methods: {
    open(url: string) {
      window.open(url, "_blank");
    },
    showModal() {
      this.$emit("show", this.portfolio);
    },
  },
});
</script>

<style scoped>
.education-preview {
  height: clamp(11rem, 32vh, 17rem);
}

.education-preview img {
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
  background-color: #fff;
  display: block;
  height: 100%;
  object-fit: contain;
  padding: 0.75rem;
  width: 100%;
}

.education-actions {
  padding: 0.75rem;
}

.img-div img {
  /* object-fit: cover;
    overflow: hidden; */
  margin-left: auto;
  margin-right: auto;
  display: block;
  /* object-position: 50% 120%;
    max-width: 300px !important; */
}

.bheight {
  height: 65px;
  overflow: auto;
}

.pheight {
  height: 110px;
  max-height: 130px;
  overflow: auto;
  text-align: justify;
}

div.img-div {
  position: absolute;
  width: 100%;
  height: 100%;
}

.pcard {
  background-color: rgb(255, 255, 255);
  border-radius: 7px;
  border: none;
  box-shadow: 1px 1px 12px rgb(233, 233, 233);
  transition: all 0.5s;
}

.pcard:hover {
  transition: all 0.5s;
  /* cursor: pointer; */
  box-shadow: 1px 1px 15px rgb(216, 216, 216);
}

.pcard-dark {
  border-radius: 7px;
  border: none;
  background-color: #30363a !important;
  /* box-shadow: 1px 1px 12px rgb(53, 53, 53); */
  transition: all 0.5s;
}

.pcard-dark:hover {
  transition: all 0.5s;
  /* cursor: pointer; */
  box-shadow: 1px 1px 12px rgb(53, 53, 53);
}

.pcard-body {
  border-top: 1px solid rgb(220, 220, 220);
  z-index: -1;
  background-color: rgb(253, 254, 255);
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

.badge {
  background-color: rgb(211, 227, 233);
  transition: all 0.5s;
  font-weight: 500;
  font-size: 13px;
}

.education-actions .btn {
  --bs-btn-color: #315b70;
  --bs-btn-border-color: #7699a8;
  --bs-btn-hover-color: #fff;
  --bs-btn-hover-bg: #315b70;
  --bs-btn-hover-border-color: #315b70;
  --bs-btn-active-color: #fff;
  --bs-btn-active-bg: #315b70;
  --bs-btn-active-border-color: #315b70;
  min-height: 44px;
}

.pcard-dark .education-actions .btn {
  --bs-btn-color: #e0edf5;
  --bs-btn-hover-bg: #244054;
  --bs-btn-hover-border-color: #9abac8;
  --bs-btn-active-bg: #244054;
  --bs-btn-active-border-color: #9abac8;
}

.bg-dark3 {
  background-color: rgb(82, 82, 82);
}

.bg-dark4 {
  background-color: #494e55 !important;
}
</style>
