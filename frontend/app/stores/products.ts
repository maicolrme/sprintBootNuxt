import { defineStore } from 'pinia'

export interface Product {
  id: number
  name: string
  price: number
  description: string
}

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await $api.get<Product[]>('/api/v1/products')
      products.value = response.data
    } catch (err: any) {
      console.error('Error fetching products:', err)
      error.value = err.message || 'Failed to fetch products'
    } finally {
      loading.value = false
    }
  }

  const createProduct = async (product: Omit<Product, 'id'>) => {
    loading.value = true
    error.value = null
    try {
      await $api.post('/api/v1/products', product)
      await fetchProducts()
    } catch (err: any) {
      console.error('Error creating product:', err)
      error.value = err.message || 'Failed to create product'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateProduct = async (id: number, product: Partial<Product>) => {
    loading.value = true
    error.value = null
    try {
      await $api.put(`/api/v1/products/${id}`, product)
      await fetchProducts()
    } catch (err: any) {
      console.error('Error updating product:', err)
      error.value = err.message || 'Failed to update product'
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteProduct = async (id: number) => {
    loading.value = true
    error.value = null
    try {
      await $api.delete(`/api/v1/products/${id}`)
      await fetchProducts()
    } catch (err: any) {
      console.error('Error deleting product:', err)
      error.value = err.message || 'Failed to delete product'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  }
})
