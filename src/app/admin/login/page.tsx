import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/atoms/card"
import { AdminLoginForm } from "@/components/organisms/admin-login-form"
import { AdminLoginTemplate } from "@/components/templates/admin-login-template"

export const metadata: Metadata = {
  title: "Connexion à l'administration",
  robots: { index: false, follow: false },
}

export default function AdminLogin() {
  return (
    <AdminLoginTemplate>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <h1 className="text-2xl font-semibold tracking-tight">Connexion</h1>
          <CardDescription className="text-sm">
            Entrez votre e-mail et votre mot de passe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminLoginForm />
        </CardContent>
      </Card>
      <Link href="/" className="inline-flex min-h-11 items-center text-sm text-primary underline">
        Retour au site
      </Link>
    </AdminLoginTemplate>
  )
}
