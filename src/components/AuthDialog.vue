<template>
  <q-dialog
      :model-value="modelValue"
      @update:model-value="emit('update:modelValue', $event)"
      persistent
  >
    <q-card class="auth-dialog">
      <div class="auth-dialog__glow auth-dialog__glow--top"></div>
      <div class="auth-dialog__glow auth-dialog__glow--bottom"></div>

      <q-card-section class="auth-dialog__header">
        <div class="auth-dialog__badge">
          <span class="auth-dialog__badge-dot" aria-hidden="true"></span>
          Авторизация
        </div>

        <h2 class="auth-dialog__title">Вход в систему</h2>

        <p class="auth-dialog__subtitle">
          Авторизуйтесь, чтобы загружать список сотрудников и отправлять отчет в Firebase.
        </p>
      </q-card-section>

      <q-card-section class="auth-dialog__form">
        <q-input
            v-model="email"
            label="Email"
            type="email"
            outlined
            color="orange-8"
            label-color="grey-5"
            bg-color="dark"
            input-class="text-white"
            class="auth-dialog__input"
            autocomplete="username"
        />

        <q-input
            v-model="password"
            label="Пароль"
            :type="isPasswordVisible ? 'text' : 'password'"
            outlined
            color="orange-8"
            label-color="grey-5"
            bg-color="dark"
            input-class="text-white"
            class="auth-dialog__input"
            autocomplete="current-password"
            @keyup.enter="handleLogin"
        >
          <template #append>
            <q-btn
                flat
                round
                dense
                color="grey-5"
                :icon="isPasswordVisible ? 'visibility_off' : 'visibility'"
                @click="isPasswordVisible = !isPasswordVisible"
            />
          </template>
        </q-input>
      </q-card-section>

      <q-card-actions class="auth-dialog__actions" align="between">
        <q-btn
            flat
            no-caps
            color="grey-5"
            label="Отмена"
            class="auth-dialog__cancel"
            @click="closeDialog"
        />

        <q-btn
            unelevated
            no-caps
            color="orange-8"
            text-color="black"
            label="Войти"
            class="auth-dialog__submit"
            :loading="isLoading"
            @click="handleLogin"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Notify } from 'quasar'
import { useAuth } from '../composables/useAuth'

defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

const email = ref('')
const password = ref('')
const isPasswordVisible = ref(false)

const { login, state } = useAuth()
const isLoading = computed(() => state.isLoading)

function closeDialog() {
  emit('update:modelValue', false)
}

async function handleLogin() {
  try {
    await login(email.value.trim(), password.value)

    Notify.create({
      type: 'positive',
      message: 'Вы успешно вошли в систему'
    })

    email.value = ''
    password.value = ''
    isPasswordVisible.value = false

    closeDialog()
  } catch (error) {
    Notify.create({
      type: 'negative',
      message: 'Не удалось войти. Проверьте email и пароль'
    })
    console.error(error)
  }
}
</script>

<style scoped lang="scss">
.auth-dialog {
  position: relative;
  width: min(460px, calc(100vw - 32px));
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
      linear-gradient(180deg, rgba(24, 25, 29, 0.98), rgba(16, 17, 20, 0.98));
  box-shadow:
      0 30px 80px rgba(0, 0, 0, 0.48),
      inset 0 1px 0 rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(18px);
}

.auth-dialog__glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(48px);
  pointer-events: none;
}

.auth-dialog__glow--top {
  top: -40px;
  right: -30px;
  width: 140px;
  height: 140px;
  background: rgba(255, 132, 0, 0.18);
}

.auth-dialog__glow--bottom {
  left: -50px;
  bottom: -50px;
  width: 160px;
  height: 160px;
  background: rgba(38, 112, 255, 0.12);
}

.auth-dialog__header {
  position: relative;
  padding: 28px 28px 12px;
}

.auth-dialog__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #c9cdd4;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.auth-dialog__badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ff9500, #ff5c00);
  box-shadow: 0 0 0 4px rgba(255, 122, 0, 0.14);
}

.auth-dialog__title {
  margin: 18px 0 10px;
  color: #f5f5f5;
  font-size: clamp(28px, 4vw, 34px);
  line-height: 1.05;
  font-weight: 800;
}

.auth-dialog__subtitle {
  margin: 0;
  max-width: 34ch;
  color: #aeb4bc;
  font-size: 14px;
  line-height: 1.6;
}

.auth-dialog__form {
  position: relative;
  display: grid;
  gap: 14px;
  padding: 12px 28px 8px;
}

.auth-dialog__input :deep(.q-field__control) {
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
}

.auth-dialog__actions {
  position: relative;
  padding: 18px 28px 28px;
  gap: 12px;
}

.auth-dialog__cancel {
  min-height: 44px;
  padding: 0 14px;
  border-radius: 12px;
}

.auth-dialog__submit {
  min-height: 46px;
  padding: 0 18px;
  border-radius: 14px;
  font-weight: 700;
}

@media (max-width: 600px) {
  .auth-dialog {
    width: min(100vw - 20px, 460px);
    border-radius: 20px;
  }

  .auth-dialog__header {
    padding: 22px 20px 10px;
  }

  .auth-dialog__form {
    padding: 10px 20px 8px;
  }

  .auth-dialog__actions {
    padding: 16px 20px 20px;
  }

  .auth-dialog__title {
    font-size: 26px;
  }

  .auth-dialog__subtitle {
    font-size: 13px;
  }
}
</style>