<script setup lang="ts">
const PLATFORMS = [
  { id: 'windows', name: 'Windows' },
  { id: 'android', name: 'Android' },
  { id: 'ios', name: 'iOS' },
  { id: 'macos', name: 'macOS' }
] as const
</script>

<template>
  <div class="home-landing">
    <p class="home-landing__line home-landing__line--lead">专注五笔输入</p>

    <p class="home-landing__line home-landing__platforms">
      <span>支持</span>
      <span
        v-for="platform in PLATFORMS"
        :key="platform.id"
        class="home-landing__platform"
        :class="`home-landing__platform--${platform.id}`"
      >
        <svg
          v-if="platform.id === 'windows'"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 5.5 10.5 4.2V11H3V5.5zm0 7.2h7.5v6.8L3 18.5V12.7zm9-8.3L21 3v7.5h-9V4.4zm0 8.3h9V21l-9-1.6V12.7z" />
        </svg>
        <svg
          v-else-if="platform.id === 'android'"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.6 9.48 19.44 6.3c.11-.22.05-.48-.14-.61-.19-.13-.45-.09-.57.12l-1.88 3.24a11.43 11.43 0 0 0-8.74 0L6.33 5.81c-.12-.21-.38-.25-.57-.12-.19.12-.25.38-.14.61l1.84 3.18C4.66 11.75 3 14.82 3 18.25h18c0-3.43-1.66-6.5-3.4-8.77zM7.5 16.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
        <svg
          v-else-if="platform.id === 'ios'"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v16h10V4H7zm5 14.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5z" />
        </svg>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span>{{ platform.name }}</span>
      </span>
    </p>

    <p class="home-landing__line">快捷添加用户词</p>
    <p class="home-landing__line">快捷词条排序</p>
    <p class="home-landing__line">输入法免费</p>
    <p class="home-landing__line">同步账号付费，可登录账号同步用户词，支持多平台同步。</p>
  </div>
</template>
