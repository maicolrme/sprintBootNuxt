export const useUser = () => {
  const userStore = useUserStore()
  const { users, loading, error } = storeToRefs(userStore)

  return {
    users,
    loading,
    error,
    fetchUsers: userStore.fetchUsers,
    createUser: userStore.createUser,
    updateUser: userStore.updateUser,
    deleteUser: userStore.deleteUser
  }
}
