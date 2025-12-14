import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import BooksList from '../views/BooksList.vue'
import BookDetails from '../views/BookDetails.vue'
import AuthorsList from '../views/AuthorsList.vue'
import AuthorDetails from '../views/AuthorDetails.vue'
import Login from '../views/Login.vue'
import UserLogin from '../views/UserLogin.vue'
import SignUp from '../views/SignUp.vue'
import Profile from '../views/Profile.vue'
import AdminDashboard from '../views/admin/AdminDashboard.vue'
import AdminBooks from '../views/admin/AdminBooks.vue'
import AdminBooksNew from '../views/admin/AdminBooksNew.vue'
import AdminBooksEdit from '../views/admin/AdminBooksEdit.vue'
import AdminAuthors from '../views/admin/AdminAuthors.vue'
import AdminAuthorsNew from '../views/admin/AdminAuthorsNew.vue'
import AdminAuthorsEdit from '../views/admin/AdminAuthorsEdit.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/books',
    name: 'BooksList',
    component: BooksList
  },
  {
    path: '/books/:id',
    name: 'BookDetails',
    component: BookDetails,
    props: true
  },
  {
    path: '/authors',
    name: 'AuthorsList',
    component: AuthorsList
  },
  {
    path: '/authors/:id',
    name: 'AuthorDetails',
    component: AuthorDetails,
    props: true
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAdmin: false }
  },
  {
    path: '/user-login',
    name: 'UserLogin',
    component: UserLogin
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUp
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/books',
    name: 'AdminBooks',
    component: AdminBooks,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/books/new',
    name: 'AdminBooksNew',
    component: AdminBooksNew,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/books/:id/edit',
    name: 'AdminBooksEdit',
    component: AdminBooksEdit,
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/authors',
    name: 'AdminAuthors',
    component: AdminAuthors,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/authors/new',
    name: 'AdminAuthorsNew',
    component: AdminAuthorsNew,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/authors/:id/edit',
    name: 'AdminAuthorsEdit',
    component: AdminAuthorsEdit,
    props: true,
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// حماية المسارات التي تتطلب تسجيل الدخول
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // التحقق من حالة تسجيل الدخول
  authStore.checkAuth()
  
  // If route requires admin access
  if (to.meta.requiresAdmin) {
    if (!authStore.isAuthenticated || !authStore.isAdmin()) {
      // Redirect to admin login if not admin
      next({ 
        name: 'Login', 
        query: { redirect: to.fullPath } 
      })
      return
    }
  }
  
  // If route requires any authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Check if trying to access admin route
    if (to.path.startsWith('/admin')) {
      next({ 
        name: 'Login', 
        query: { redirect: to.fullPath } 
      })
    } else {
      next({ 
        name: 'UserLogin', 
        query: { redirect: to.fullPath } 
      })
    }
    return
  }
  
  next()
})

export default router

