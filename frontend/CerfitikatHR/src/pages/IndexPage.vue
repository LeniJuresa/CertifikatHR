<template>
  <q-page class="q-pa-lg flex flex-center">
    <div style="width: 100%; max-width: 720px">
      <div class="text-h4 text-weight-bold q-mb-xs">Navigacija sustava</div>
      <div class="text-subtitle1 text-grey-7 q-mb-xl">
        Brzi pristup svim stranicama (javni dio, proizvođači, administracija)
      </div>

      <div class="text-subtitle2 text-uppercase text-grey-8 q-mb-sm">
        Javni dio
      </div>
      <div class="row q-gutter-sm q-mb-lg">
        <q-btn
          color="primary"
          icon="verified"
          label="Verifikacija"
          to="/provjera"
          no-caps
        />
        <q-btn
          color="primary"
          outline
          icon="storefront"
          label="Trgovina"
          to="/trgovina"
          no-caps
        />
        <q-btn
          color="primary"
          outline
          icon="mail"
          label="Kontakt"
          to="/kontakt"
          no-caps
        />
        <q-btn
          color="grey-7"
          outline
          icon="description"
          label="Second Page"
          to="/second"
          no-caps
        />
      </div>

      <div class="text-subtitle2 text-uppercase text-grey-8 q-mb-sm">
        Proizvođači
      </div>
      <div class="row q-gutter-sm q-mb-lg">
        <q-btn
          color="teal"
          icon="dashboard"
          label="Dashboard"
          to="/proizvodac"
          no-caps
        />
        <q-btn
          color="teal"
          outline
          icon="inventory_2"
          label="Proizvodi"
          to="/proizvodac/proizvodi"
          no-caps
        />
        <q-btn
          color="teal"
          outline
          icon="qr_code_2"
          label="Naljepnice"
          to="/proizvodac/naljepnice"
          no-caps
        />
      </div>

      <div class="text-subtitle2 text-uppercase text-grey-8 q-mb-sm">
        Inspektori / Administracija
      </div>
      <div class="row q-gutter-sm">
        <q-btn
          color="deep-orange"
          icon="admin_panel_settings"
          label="Admin"
          to="/admin"
          no-caps
        />
        <q-btn
          color="deep-orange"
          outline
          icon="inbox"
          label="Zahtjevi"
          to="/admin/zahtjevi"
          no-caps
        />
        <q-btn
          color="deep-orange"
          outline
          icon="analytics"
          label="Pregled"
          to="/admin/pregled"
          no-caps
        />
      </div>
    </div>
  </q-page>
</template>

<script setup></script>
