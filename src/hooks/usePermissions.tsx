import { useGetIdentity } from "@refinedev/core";

export const usePermissions = () => {
  const { data: user, isLoading } = useGetIdentity<{
    userId: number;
    username: string;
    email: string;
    roles: string[];
    permissions: string[];
    exp: number;
  }>();

  const hasPermission = (permission: string): boolean => {
    if (isLoading || !user) return false;
    return user.permissions?.includes(permission) || false;
  };

  return {
    hasPermission,
    user,
    isLoading
  };
};

