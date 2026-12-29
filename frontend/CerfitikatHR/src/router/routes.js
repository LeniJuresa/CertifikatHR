const routes = [
  // Javni dio
  {
    path: "/",
    component: () => import("../layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "home",
        component: () => import("../pages/IndexPage.vue"),
      },
      {
        path: "provjera/:code?",
        name: "verify",
        component: () => import("../pages/VerifyPage.vue"),
      },
      {
        path: "trgovina",
        name: "store",
        component: () => import("../pages/StorePage.vue"),
      },
      {
        path: "kontakt",
        name: "contact",
        component: () => import("../pages/ContactPage.vue"),
      },
      {
        path: "second",
        name: "second",
        component: () => import("../pages/SecondPage.vue"),
      },
    ],
  },

  // Dio za proizvođače
  {
    path: "/proizvodac",
    component: () => import("../layouts/ProducerLayout.vue"),
    children: [
      {
        path: "",
        name: "producer-dashboard",
        component: () => import("../pages/ProducerDashboardPage.vue"),
      },
      {
        path: "proizvodi",
        name: "producer-products",
        component: () => import("../pages/ProducerProductsPage.vue"),
      },
      {
        path: "naljepnice",
        name: "producer-labels",
        component: () => import("../pages/ProducerLabelsPage.vue"),
      },
    ],
  },

  // Dio za inspektore i administraciju
  {
    path: "/admin",
    component: () => import("../layouts/AdminLayout.vue"),
    children: [
      {
        path: "",
        name: "admin-home",
        component: () => import("../pages/AdminPage.vue"),
      },
      {
        path: "zahtjevi",
        name: "admin-requests",
        component: () => import("../pages/AdminRequestsPage.vue"),
      },
      {
        path: "pregled",
        name: "admin-overview",
        component: () => import("../pages/AdminOverviewPage.vue"),
      },
    ],
  },

  {
    path: "/:catchAll(.*)*",
    component: () => import("../pages/ErrorNotFound.vue"),
  },
];

export default routes;
