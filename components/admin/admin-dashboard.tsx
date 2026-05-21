'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import type { ServiceRequest } from '@/lib/types'
import { STATUS, PRIORIDADES } from '@/lib/types'
import { 
  Wrench, 
  LogOut, 
  Search, 
  Clock, 
  PlayCircle, 
  CheckCircle2,
  MoreHorizontal,
  RefreshCw,
  ExternalLink,
  Phone,
  MapPin
} from 'lucide-react'
import Link from 'next/link'

interface AdminDashboardProps {
  initialRequests: ServiceRequest[]
  userEmail: string
}

export function AdminDashboard({ initialRequests, userEmail }: AdminDashboardProps) {
  const router = useRouter()
  const [requests, setRequests] = useState<ServiceRequest[]>(initialRequests)
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    const supabase = createClient()
    const { data } = await supabase
      .from('service_requests')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) {
      setRequests(data as ServiceRequest[])
    }
    setIsRefreshing(false)
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    const supabase = createClient()
    const { error } = await supabase
      .from('service_requests')
      .update({ status: newStatus })
      .eq('id', id)
    
    if (!error) {
      setRequests(prev => 
        prev.map(req => 
          req.id === id ? { ...req, status: newStatus as ServiceRequest['status'] } : req
        )
      )
    }
  }

  const filteredRequests = requests.filter(req => {
    const matchesStatus = filterStatus === 'all' || req.status === filterStatus
    const matchesSearch = 
      req.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.local.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const stats = {
    total: requests.length,
    naoIniciado: requests.filter(r => r.status === 'nao_iniciado').length,
    emAndamento: requests.filter(r => r.status === 'em_andamento').length,
    concluido: requests.filter(r => r.status === 'concluido').length,
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = STATUS.find(s => s.value === status)
    if (!statusConfig) return null
    
    const variants: Record<string, 'secondary' | 'default' | 'outline'> = {
      nao_iniciado: 'secondary',
      em_andamento: 'default',
      concluido: 'outline',
    }
    
    return (
      <Badge variant={variants[status] || 'secondary'} className="whitespace-nowrap">
        {statusConfig.label}
      </Badge>
    )
  }

  const getPrioridadeBadge = (prioridade: string) => {
    const prioConfig = PRIORIDADES.find(p => p.value === prioridade)
    if (!prioConfig) return null
    
    const colors: Record<string, string> = {
      baixa: 'bg-slate-100 text-slate-700 border-slate-200',
      media: 'bg-blue-100 text-blue-700 border-blue-200',
      alta: 'bg-orange-100 text-orange-700 border-orange-200',
      urgente: 'bg-red-100 text-red-700 border-red-200',
    }
    
    return (
      <Badge variant="outline" className={`${colors[prioridade]} whitespace-nowrap`}>
        {prioConfig.label}
      </Badge>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
                <Wrench className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold">Manugestor IBPAZ</h1>
                <p className="text-xs text-muted-foreground">Painel Administrativo</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                asChild
                className="hidden sm:flex"
              >
                <Link href="/solicitacao" target="_blank">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Formulario
                </Link>
              </Button>
              
              <span className="text-sm text-muted-foreground hidden md:block">
                {userEmail}
              </span>
              
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Sair</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
              <Wrench className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Nao Iniciado</CardTitle>
              <Clock className="h-4 w-4 text-slate-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-600">{stats.naoIniciado}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
              <PlayCircle className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.emAndamento}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Concluido</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.concluido}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome, local, categoria..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <div className="flex gap-2">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filtrar por status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os Status</SelectItem>
                    {STATUS.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                >
                  <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Solicitante</TableHead>
                    <TableHead>Local</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Prioridade</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        Nenhuma solicitacao encontrada.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="whitespace-nowrap">
                          {formatDate(request.created_at)}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{request.nome}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {request.telefone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            {request.local}
                          </div>
                        </TableCell>
                        <TableCell>{request.categoria}</TableCell>
                        <TableCell>{getPrioridadeBadge(request.prioridade)}</TableCell>
                        <TableCell>{getStatusBadge(request.status)}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => handleStatusChange(request.id, 'nao_iniciado')}
                                disabled={request.status === 'nao_iniciado'}
                              >
                                <Clock className="h-4 w-4 mr-2" />
                                Nao Iniciado
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleStatusChange(request.id, 'em_andamento')}
                                disabled={request.status === 'em_andamento'}
                              >
                                <PlayCircle className="h-4 w-4 mr-2" />
                                Em Andamento
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleStatusChange(request.id, 'concluido')}
                                disabled={request.status === 'concluido'}
                              >
                                <CheckCircle2 className="h-4 w-4 mr-2" />
                                Concluido
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y">
              {filteredRequests.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Nenhuma solicitacao encontrada.
                </div>
              ) : (
                filteredRequests.map((request) => (
                  <div key={request.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{request.nome}</p>
                        <p className="text-sm text-muted-foreground">{request.telefone}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            onClick={() => handleStatusChange(request.id, 'nao_iniciado')}
                            disabled={request.status === 'nao_iniciado'}
                          >
                            <Clock className="h-4 w-4 mr-2" />
                            Nao Iniciado
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleStatusChange(request.id, 'em_andamento')}
                            disabled={request.status === 'em_andamento'}
                          >
                            <PlayCircle className="h-4 w-4 mr-2" />
                            Em Andamento
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleStatusChange(request.id, 'concluido')}
                            disabled={request.status === 'concluido'}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-2" />
                            Concluido
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {request.local}
                    </div>
                    
                    <p className="text-sm line-clamp-2">{request.descricao}</p>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{request.categoria}</Badge>
                      {getPrioridadeBadge(request.prioridade)}
                      {getStatusBadge(request.status)}
                    </div>
                    
                    <p className="text-xs text-muted-foreground">
                      {formatDate(request.created_at)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
