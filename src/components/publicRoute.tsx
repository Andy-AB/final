import { useEffect } from "react";
import { useRouter } from "next/router";
import  useAuth from "@/hooks/useAuth";

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated === true && user) {
      // Redirección condicional basada en el rol del usuario
      if (isAdmin()) {
        router.replace("/adminDashboard");
      } else {
        router.replace("/dashboard");
      }
    }
  }, [isAuthenticated, user, router, isAdmin]);

  // Mientras se verifica la autenticación, mostrar loading o null
  if (isAuthenticated === null) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Verificando autenticación...</div>
      </div>
    );
  }

  // Si está autenticado, no mostrar el contenido (se redirigirá)
  if (isAuthenticated === true) return null;
  
  // Si no está autenticado, mostrar el contenido (formulario de login)
  return <>{children}</>;
};

export default PublicRoute;