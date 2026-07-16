<template>
  <q-page class="page">
    <div class="page__grid">
      <section class="hero-card">
        <p class="hero-card__eyebrow">ЦОДД</p>
        <h1 class="hero-card__title">Форма учета выполненных работ</h1>
        <p class="hero-card__text">
          Состав бригады выбирается из Firebase. Одна и та же фамилия не показывается в
          остальных выпадающих списках после выбора.
        </p>

        <div class="hero-card__stats">
          <article>
            <span>Обследовано</span>
            <strong>{{ form.inspected }}</strong>
          </article>
          <article>
            <span>Восстановлено</span>
            <strong>{{ form.restored }}</strong>
          </article>
          <article>
            <span>Процент</span>
            <strong>{{ completionRate }}%</strong>
          </article>
        </div>
      </section>

      <section class="form-card">
        <div class="section-heading">
          <p class="section-heading__eyebrow">Главная форма</p>
          <h2 class="section-heading__title">Введите данные</h2>
        </div>

        <q-form class="form-grid" @submit.prevent="submit">
          <q-input
            v-model="form.date"
            label="Дата"
            outlined
            color="orange-8"
            label-color="grey-5"
            bg-color="grey-10"
            input-class="text-white"
            mask="##.##.####"
            fill-mask
            readonly
          >
            <template #append>
              <q-icon name="event" class="cursor-pointer" color="orange-8">
                <q-popup-proxy
                  transition-show="scale"
                  transition-hide="scale"
                  anchor="bottom right"
                  self="top right"
                  class="date-popup-proxy"
                >
                  <q-date
                    v-model="form.date"
                    mask="DD.MM.YYYY"
                    color="orange-8"
                    today-btn
                    minimal
                    class="date-popup"
                  />
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>

          <div class="workers-grid">
            <q-select
              v-for="(worker, index) in form.workers"
              :key="index"
              v-model="form.workers[index]"
              :options="getOptionsFor(index)"
              :label="`Электромонтер ${index + 1}`"
              outlined
              color="orange-8"
              label-color="grey-5"
              bg-color="grey-10"
              input-class="text-white"
              option-label="label"
              option-value="value"
              emit-value
              map-options
              clearable
              behavior="menu"
              :loading="state.isLoadingWorkers"
            >
              <template #no-option>
                <q-item>
                  <q-item-section class="text-grey-5">
                    Нет доступных фамилий
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>

          <CounterField
            v-model="form.inspected"
            label="Обследовано"
            @increment="increment('inspected')"
            @decrement="decrement('inspected')"
          />

          <CounterField
            v-model="form.restored"
            label="Восстановлено"
            @increment="increment('restored')"
            @decrement="decrement('restored')"
          />

          <q-btn
              type="submit"
              unelevated
              no-caps
              color="orange-8"
              text-color="black"
              class="submit-button"
              :loading="state.isSaving"
              :disable="!isAuthenticated"
              :label="isAuthenticated ? 'Сохранить' : 'Войдите для отправки'"
          />
        </q-form>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import CounterField from '../components/CounterField.vue'
import { useTeamForm } from '../composables/useTeamForm'
import { useAuth } from '../composables/useAuth'

const { form, state, completionRate, submit, increment, decrement, getOptionsFor } = useTeamForm()
const { isAuthenticated } = useAuth()
</script>
