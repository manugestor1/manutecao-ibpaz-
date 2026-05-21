import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Wrench, ClipboardList, Shield, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
                <Wrench className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Manugestor IBPAZ</span>
            </div>
            
            <Button asChild variant="outline" size="sm">
              <Link href="/auth/login">
                <Shield className="h-4 w-4 mr-2" />
                Acesso Admin
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center space-y-6 mb-12">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-primary mx-auto">
            <Wrench className="h-10 w-10 text-primary-foreground" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Sistema de Gestao de Manutencao
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Igreja Batista da Paz - Solicite servicos de manutencao de forma rapida e acompanhe o andamento das ordens de servico.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="text-base h-12 px-8">
              <Link href="/solicitacao">
                <ClipboardList className="h-5 w-5 mr-2" />
                Nova Solicitacao
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <ClipboardList className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Facil de Usar</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-pretty">
                Preencha um simples formulario para registrar sua solicitacao de manutencao. Sem burocracia.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Wrench className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-lg">Acompanhamento</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-pretty">
                Nossa equipe acompanha cada solicitacao do inicio ao fim, garantindo que tudo seja resolvido.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                <Shield className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle className="text-lg">Seguro</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-pretty">
                Sistema protegido com autenticacao segura. Apenas administradores autorizados gerenciam as ordens.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Igreja Batista da Paz - Manugestor IBPAZ
          </p>
        </div>
      </footer>
    </div>
  )
}
