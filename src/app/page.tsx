"use client"

import { useState } from "react"
import { ShoppingCart, Package, TrendingUp, Users, Search, Menu, X, Plus, Edit, Trash2, Eye, BarChart3, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

type Product = {
  id: number
  name: string
  price: number
  stock: number
  category: string
  status: "active" | "inactive"
  image: string
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchQuery, setSearchQuery] = useState("")

  const products: Product[] = [
    { id: 1, name: "Tênis Esportivo Premium", price: 299.90, stock: 45, category: "Calçados", status: "active", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop" },
    { id: 2, name: "Camiseta Básica Cotton", price: 79.90, stock: 120, category: "Roupas", status: "active", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop" },
    { id: 3, name: "Relógio Digital Smart", price: 599.90, stock: 23, category: "Acessórios", status: "active", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" },
    { id: 4, name: "Mochila Executiva", price: 189.90, stock: 67, category: "Acessórios", status: "active", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop" },
    { id: 5, name: "Óculos de Sol Polarizado", price: 249.90, stock: 34, category: "Acessórios", status: "inactive", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop" },
    { id: 6, name: "Jaqueta Jeans Premium", price: 349.90, stock: 28, category: "Roupas", status: "active", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop" },
  ]

  const stats = [
    { title: "Vendas Hoje", value: "R$ 2.847,00", change: "+12.5%", icon: TrendingUp, color: "from-emerald-500 to-teal-600" },
    { title: "Pedidos", value: "47", change: "+8.2%", icon: ShoppingCart, color: "from-blue-500 to-indigo-600" },
    { title: "Produtos", value: "156", change: "+3.1%", icon: Package, color: "from-purple-500 to-pink-600" },
    { title: "Clientes", value: "1.234", change: "+15.3%", icon: Users, color: "from-orange-500 to-red-600" },
  ]

  const recentOrders = [
    { id: "#3847", customer: "João Silva", value: 299.90, status: "Pago", time: "há 5 min" },
    { id: "#3846", customer: "Maria Santos", value: 579.80, status: "Processando", time: "há 12 min" },
    { id: "#3845", customer: "Pedro Costa", value: 189.90, status: "Enviado", time: "há 1h" },
    { id: "#3844", customer: "Ana Paula", value: 849.70, status: "Pago", time: "há 2h" },
  ]

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "products", label: "Produtos", icon: Package },
    { id: "orders", label: "Pedidos", icon: ShoppingCart },
    { id: "customers", label: "Clientes", icon: Users },
    { id: "settings", label: "Configurações", icon: Settings },
  ]

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-0"} transition-all duration-300 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col`}>
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ShopHub
              </h1>
              <p className="text-xs text-slate-500">Sua loja online</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar>
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-600 text-white">
                AD
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Admin</p>
              <p className="text-xs text-slate-500">admin@shophub.com</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 backdrop-blur-sm bg-white/80 dark:bg-slate-900/80">
          <div className="flex items-center justify-between p-4 md:p-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {menuItems.find(item => item.id === activeTab)?.label}
                </h2>
                <p className="text-sm text-slate-500">Gerencie sua loja online</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  placeholder="Buscar produtos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        {activeTab === "dashboard" && (
          <div className="p-4 md:p-6 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{stat.title}</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">{stat.value}</h3>
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                          {stat.change}
                        </Badge>
                      </div>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Orders */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Pedidos Recentes</CardTitle>
                <CardDescription>Últimas transações da sua loja</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                          <ShoppingCart className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-slate-100">{order.customer}</p>
                          <p className="text-sm text-slate-500">{order.id} • {order.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-900 dark:text-slate-100">R$ {order.value.toFixed(2)}</p>
                        <Badge variant={order.status === "Pago" ? "default" : order.status === "Enviado" ? "secondary" : "outline"}>
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Products Content */}
        {activeTab === "products" && (
          <div className="p-4 md:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Catálogo de Produtos</h3>
                <p className="text-sm text-slate-500">Gerencie seu inventário</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg shadow-blue-500/30">
                <Plus className="w-4 h-4 mr-2" />
                Novo Produto
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant={product.status === "active" ? "default" : "secondary"}>
                        {product.status === "active" ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <Badge variant="outline" className="mb-2">{product.category}</Badge>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{product.name}</h4>
                      <p className="text-sm text-slate-500">Estoque: {product.stock} unidades</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        R$ {product.price.toFixed(2)}
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="hover:bg-red-50 dark:hover:bg-red-900/20">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Orders Content */}
        {activeTab === "orders" && (
          <div className="p-4 md:p-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Todos os Pedidos</CardTitle>
                <CardDescription>Gerencie todos os pedidos da sua loja</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                          <ShoppingCart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{order.customer}</p>
                          <p className="text-sm text-slate-500">{order.id} • {order.time}</p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-4">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">R$ {order.value.toFixed(2)}</p>
                          <Badge variant={order.status === "Pago" ? "default" : order.status === "Enviado" ? "secondary" : "outline"}>
                            {order.status}
                          </Badge>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Customers Content */}
        {activeTab === "customers" && (
          <div className="p-4 md:p-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Base de Clientes</CardTitle>
                <CardDescription>1.234 clientes cadastrados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
                  <p className="text-slate-500">Funcionalidade em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Settings Content */}
        {activeTab === "settings" && (
          <div className="p-4 md:p-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Configurações da Loja</CardTitle>
                <CardDescription>Personalize sua experiência</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Settings className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
                  <p className="text-slate-500">Funcionalidade em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
