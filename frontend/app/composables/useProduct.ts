import { storeToRefs } from 'pinia'

export const useProduct = () => {
  const productStore = useProductStore()
  const { products, loading, error } = storeToRefs(productStore)
  
  return {
    products,
    loading,
    error,
    fetchProducts: productStore.fetchProducts,
    createProduct: productStore.createProduct,
    updateProduct: productStore.updateProduct,
    deleteProduct: productStore.deleteProduct
  }
}
