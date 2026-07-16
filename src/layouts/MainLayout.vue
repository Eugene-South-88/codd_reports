<template>
  <q-layout view="lHh Lpr lFf" class="app-layout">
    <q-header class="app-header">
      <q-toolbar class="app-toolbar">
        <div class="brand-box">
          <div class="brand-box__mark" aria-hidden="true"></div>
          <div>
            <div class="brand-box__eyebrow">Отчеты</div>
            <div class="brand-box__title">Тестовый стенд</div>
          </div>
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>