import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth.config';
import { redirect } from 'next/navigation';
import LogoutButton from '@/components/LogoutButton';
import Link from 'next/link';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/signIn');
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-4">
              <Link
                href="/profile"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Mi Perfil
              </Link>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              ¡Bienvenido, {session.user?.name || 'Usuario'}! 👋
            </h2>
            <p className="text-gray-600">
              Has iniciado sesión correctamente en tu dashboard privado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                📧 Email
              </h3>
              <p className="text-gray-700">{session.user?.email}</p>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                🔐 Estado de Sesión
              </h3>
              <p className="text-green-700 font-medium">Activa</p>
            </div>

            <div className="bg-purple-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                👤 Nombre
              </h3>
              <p className="text-gray-700">{session.user?.name || 'No especificado'}</p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                🆔 ID de Usuario
              </h3>
              <p className="text-gray-700 text-sm break-all">{session.user?.id}</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              ℹ️ Información de Seguridad
            </h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Esta página está protegida por middleware</li>
              <li>Solo usuarios autenticados pueden acceder</li>
              <li>La sesión es manejada de forma segura con NextAuth.js</li>
              <li>Después de 3 intentos fallidos, la cuenta se bloquea</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
