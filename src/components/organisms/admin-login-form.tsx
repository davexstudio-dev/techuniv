"use client"

import { ORPCError } from "@orpc/client"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { Button } from "@/components/atoms/button"
import { FormField } from "@/components/molecules/form-field"
import { goTo } from "@/lib/navigate"
import { api } from "@/lib/orpc"

function messageFor(error: unknown) {
  if (error instanceof ORPCError && error.code === "UNAUTHORIZED") return "Identifiants incorrects."
  if (error instanceof ORPCError && error.code === "RATE_LIMITED") {
    const { retryAfterSeconds } = error.data as { retryAfterSeconds: number }
    return `Trop de tentatives. Réessayez dans ${Math.ceil(retryAfterSeconds / 60)} min.`
  }
  return "Connexion impossible pour le moment. Réessayez."
}

export function AdminLoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [help, setHelp] = useState(false)
  const login = useMutation({
    mutationFn: () => api.admin.login({ email, password }),
    onSuccess: () => goTo("/admin"),
  })
  return (
    <form
      method="post"
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        login.mutate()
      }}
    >
      {login.error && (
        <p
          id="admin-login-error"
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {messageFor(login.error)}
        </p>
      )}
      <FormField
        id="admin-email"
        label="E-mail"
        name="email"
        type="email"
        autoComplete="username"
        required
        maxLength={200}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={login.error ? true : undefined}
        aria-describedby={login.error ? "admin-login-error" : undefined}
      />
      <FormField
        id="admin-password"
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        maxLength={200}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        aria-invalid={login.error ? true : undefined}
        aria-describedby={login.error ? "admin-login-error" : undefined}
      />
      <Button
        type="button"
        variant="link"
        className="-my-2 h-11 self-end px-0"
        aria-expanded={help}
        onClick={() => setHelp((open) => !open)}
      >
        Mot de passe oublié ?
      </Button>
      {help && (
        <p role="status" className="rounded-xl bg-muted px-3 py-2 text-sm text-muted-foreground">
          Il n&apos;y a pas de réinitialisation par e-mail. L&apos;administrateur définit un nouveau
          mot de passe dans la configuration de l&apos;hébergement, puis redéploie le site.
        </p>
      )}
      <Button
        type="submit"
        className="h-11 text-sm"
        loading={login.isPending}
        loadingText="Connexion…"
      >
        Se connecter
      </Button>
      <p className="text-xs text-muted-foreground">
        Le message d&apos;erreur ne dit jamais ce qui est faux. Les tentatives répétées sont
        limitées en fréquence.
      </p>
    </form>
  )
}
