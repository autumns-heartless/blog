<script setup lang="ts">
defineProps<{
  book: {
    id: number
    title: string
    coverTitle: string[]
    series: string
    color: string[]
    spine: boolean
    art: string
    date?: string
  }
  preview?: boolean
}>()

defineEmits<{ open: [event: MouseEvent] }>()
</script>

<template>
  <component
    :is="preview ? 'div' : 'button'"
    :type="preview ? undefined : 'button'"
    class="book"
    :class="{ spine: book.spine && !preview }"
    :data-book-id="preview ? undefined : book.id"
    :aria-label="preview ? undefined : `查看《${book.title}》简介`"
    :style="{
      '--cover': book.color[0],
      '--ink': book.color[1],
      '--angle': book.id % 7 === 4 ? '2deg' : book.id % 7 === 6 ? '-2deg' : '0deg',
    }"
    @click="!preview && $emit('open', $event)"
  >
    <span class="cover" aria-hidden="true">
      <span class="series">{{ book.spine && !preview ? '秋 · 文集' : book.series }}</span>
      <span class="title">
        <template v-for="(line, index) in book.coverTitle" :key="index">
          <br v-if="index" />
          {{ line }}
        </template>
      </span>
      <span class="art" :class="`art-${book.art}`"></span>
      <span v-if="!book.spine || preview" class="cover-symbol">
        {{ ['✳', '∴', '{ }', '↗'][book.id % 4] }}
      </span>
      <span class="cover-foot">
        <span>{{ book.date ? book.date.slice(0, 7) : '秋天没有心' }}</span>
        <b>{{ String(book.id + 1).padStart(2, '0') }}</b>
      </span>
      <span v-if="[0, 7, 23].includes(book.id)" class="bookmark"></span>
    </span>
    <span class="full-title">
      <span class="full-title-text">{{ book.title }}</span>
      <time v-if="book.date" class="book-date" :datetime="book.date">{{ book.date }}</time>
    </span>
    <span v-if="!preview" class="book-label" aria-hidden="true">
      {{ book.title }}{{ book.date ? ` · ${book.date}` : '' }}
    </span>
  </component>
</template>
