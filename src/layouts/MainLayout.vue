<template>
  <q-layout view="lHh Lpr lFf" class="app-layout">
    <q-header class="app-header">
      <div class="env-banner">
        <span class="env-banner__dot" aria-hidden="true"></span>
        <span class="env-banner__label">Среда:</span>
        <span class="env-banner__value">Тестовый стенд</span>
      </div>

      <q-toolbar class="app-toolbar">
        <div class="brand-box">
          <div class="brand-box__mark" aria-hidden="true"></div>

          <div class="brand-box__content">
            <div class="brand-box__eyebrow">Отчеты</div>
            <div class="brand-box__title">Форма учета работ</div>
          </div>
        </div>

        <q-space />

        <div class="header-actions">
          <q-btn
              v-if="!isAuthenticated"
              unelevated
              no-caps
              color="orange-8"
              text-color="black"
              label="Вход"
              class="header-actions__login"
              @click="isAuthDialogOpen = true"
          />

          <template v-else>
            <div class="user-chip">
              <span class="user-chip__name">{{ displayName }}</span>
            </div>

            <q-btn
                flat
                no-caps
                color="orange-8"
                label="Выход"
                class="header-actions__logout"
                @click="logout"
            />
          </template>
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>

    <AuthDialog v-model="isAuthDialogOpen" />
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import AuthDialog from '../components/AuthDialog.vue'
import { useAuth } from '../composables/useAuth'

const isAuthDialogOpen = ref(false)

const { isAuthenticated, displayName, logout } = useAuth()
</script>

<style lang="scss" scoped>
.app-header {
  background: rgba(10, 10, 11, 0.92);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.env-banner {
  height: 32px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  background: linear-gradient(90deg, #1f6feb 0%, #2b8df4 60%, #33a1ff 100%);
  border-bottom: 1px solid rgba(255, 154, 47, 0.14);
  color: #e7b27a;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.env-banner__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ff9500, #ff5c00);
  box-shadow: 0 0 0 4px rgba(255, 122, 0, 0.14);
  flex-shrink: 0;
}

.env-banner__label {
  color: #8f949c;
}

.env-banner__value {
  color: #ffb15c;
}

.app-toolbar {
  min-height: 72px;
  padding: 0 20px;
}

.brand-box {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.brand-box__mark {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  background: linear-gradient(135deg, #ff9500, #ff5c00);
  box-shadow: 0 0 0 6px rgba(255, 122, 0, 0.12);
  flex-shrink: 0;
}

.brand-box__content {
  min-width: 0;
}

.brand-box__eyebrow {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b8bcc3;
  line-height: 1.1;
}

.brand-box__title {
  font-size: 18px;
  font-weight: 700;
  color: #f5f5f5;
  line-height: 1.2;
  white-space: nowrap;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-actions__login {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 12px;
  font-weight: 700;
}

.header-actions__logout {
  min-height: 40px;
  padding: 0 10px;
}

.user-chip {
  display: flex;
  align-items: center;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.user-chip__name {
  color: #f5f5f5;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .env-banner {
    padding: 0 12px;
    font-size: 10px;
  }

  .app-toolbar {
    padding: 0 12px;
  }

  .brand-box__title {
    font-size: 16px;
    white-space: normal;
  }

  .header-actions {
    gap: 8px;
  }

  .user-chip {
    display: none;
  }

  .header-actions__login,
  .header-actions__logout {
    min-height: 36px;
    border-radius: 10px;
  }
}
</style>