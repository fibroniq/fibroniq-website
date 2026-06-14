import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-navy flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <p className="text-brand-cyan text-8xl font-black mb-4">404</p>
        <h1 className="text-3xl font-bold text-white mb-4">
          Cette page a disparu de nos plans.
        </h1>
        <p className="text-blue-200 mb-8">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link href="/" className="btn-primary inline-flex">
          <ArrowLeft size={16} />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
