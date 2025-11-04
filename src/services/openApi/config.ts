const lsActions = {
  getToken: () => {
    return localStorage.getItem('token')
  },
}

import {
  AuthApi,
  CartApi,
  CategoriesApi,
  Configuration,
  OrdersApi,
  ProductsApi,
  SupplyPostsApi,
  TagsApi,
  UploadApi,
  UsersApi,
  WishlistApi,
} from './generate'

const config = new Configuration({
  basePath: process.env.BASE_URL + '/api/v1',
  middleware: [
    {
      pre: async (context: any) => {
        const token = lsActions.getToken()
        if (token) {
          context.init.headers = {
            ...context.init.headers,
            Authorization: `Bearer ${token}`,
          }
        }
        return context
      },
      post: async (response: any) => {
        if (!response.response.ok) {
          if (response.response.status === 401) {
            console.log('Unauthorized: 401')
            window.dispatchEvent(new Event('logout'))
          }

          const errorData = await response.response.json()

          //   notifications.show({
          //     title: 'Error',
          //     message: errorData.message,
          //     color: 'red',
          //   })
          throw errorData
        }
        return response.response
      },
    },
  ],
})

const auth = new AuthApi(config)
const cart = new CartApi(config)
const categories = new CategoriesApi(config)
const orders = new OrdersApi(config)
const products = new ProductsApi(config)
const supplyPosts = new SupplyPostsApi(config)
const tags = new TagsApi(config)
const upload = new UploadApi(config)
const users = new UsersApi(config)
const wishlist = new WishlistApi(config)

export {
  auth,
  cart,
  categories,
  orders,
  products,
  supplyPosts,
  tags,
  upload,
  users,
  wishlist,
}
