export const useRole = () => {
  const roleStore = useRoleStore()
  const { roles, loading, error } = storeToRefs(roleStore)

  return {
    roles,
    loading,
    error,
    fetchRoles: roleStore.fetchRoles
  }
}
