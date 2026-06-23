<script setup>
import { ref } from 'vue'
import SidebarNav from './SidebarNav.vue'

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <div class="main-layout">
    <!-- Mobile hamburger button -->
    <button
      class="mobile-menu-button"
      @click="toggleMobileMenu"
      :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
    >
      <svg
        v-if="!isMobileMenuOpen"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="icon"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
      </svg>
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="icon"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <!-- Backdrop overlay for mobile -->
    <div
      v-if="isMobileMenuOpen"
      class="backdrop"
      @click="closeMobileMenu"
    ></div>

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'mobile-open': isMobileMenuOpen }">
      <SidebarNav @navigate="closeMobileMenu" />
    </aside>

    <!-- Main content area -->
    <main class="main-content">
      <slot></slot>
    </main>
  </div>
</template>

<style scoped>
.main-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
}

.sidebar {
  background: white;
  border-right: 1px solid #e2e8f0;
  overflow-y: auto;
}

.main-content {
  background: #f8f9fa;
  min-height: 100vh;
  overflow-y: auto;
}

.mobile-menu-button {
  display: none;
}

.backdrop {
  display: none;
}

/* Mobile styles */
@media (max-width: 767px) {
  .main-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 240px;
    z-index: 50;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar.mobile-open {
    transform: translateX(0);
  }

  .mobile-menu-button {
    display: flex;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 1rem;
    left: 1rem;
    width: 40px;
    height: 40px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    z-index: 60;
    transition: all 0.3s ease;
  }

  .mobile-menu-button:hover {
    background: #f8f9fa;
  }

  .mobile-menu-button:active {
    transform: scale(0.95);
  }

  .mobile-menu-button .icon {
    width: 24px;
    height: 24px;
    color: #0f172a;
  }

  .backdrop {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 40;
    transition: opacity 0.3s ease;
  }
}
</style>
