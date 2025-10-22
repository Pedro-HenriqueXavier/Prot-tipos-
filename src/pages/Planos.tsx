import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Users, Award, Shield, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Planos = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Nossos Planos Dentários
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-slide-up">
            Escolha o plano ideal para você, sua família ou sua empresa. 
            Cobertura completa com a qualidade Odonto Prime.
          </p>
        </div>
      </section>

      {/* Planos Familiares */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Users className="w-16 h-16 mx-auto mb-4 text-accent" />
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Planos Familiares
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proteção completa para toda a família com economia e qualidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="hover:shadow-card-hover transition-shadow duration-300">
              <CardHeader className="text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-accent" />
                <CardTitle className="text-2xl">Familiar Básico</CardTitle>
                <CardDescription className="text-lg">Até 3 pessoas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <span className="text-5xl font-bold text-primary">R$ 199</span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Consultas ilimitadas com clínico geral</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>1 limpeza por semestre por pessoa</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Raio-X panorâmico anual incluído</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>10% de desconto em tratamentos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Atendimento de emergência 24h</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full">Contratar Agora</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Planos Anuais */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Award className="w-16 h-16 mx-auto mb-4 text-accent" />
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Planos Anuais Individual
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Economia com pagamento anual e benefícios exclusivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover:shadow-card-hover transition-shadow duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Básico Anual</CardTitle>
                <CardDescription className="text-lg">Individual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <div className="text-3xl font-bold text-primary mb-2">R$ 99</div>
                  <div className="text-muted-foreground text-sm">/mês</div>
                  <div className="text-sm text-accent mt-2">
                    R$ 1.188 no plano anual
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Consultas ilimitadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">1 limpeza semestral</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Raio-X incluído</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">10% OFF tratamentos</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full" variant="outline">Contratar</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow duration-300 border-accent border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Intermediário</CardTitle>
                <CardDescription className="text-lg">Individual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <div className="text-3xl font-bold text-primary mb-2">R$ 149</div>
                  <div className="text-muted-foreground text-sm">/mês</div>
                  <div className="text-sm text-accent mt-2">
                    R$ 1.788 no plano anual
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Consultas ilimitadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">2 limpezas anuais</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Exames incluídos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">20% OFF tratamentos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Urgência 24h</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full bg-accent hover:bg-accent/90">Contratar</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Premium Anual</CardTitle>
                <CardDescription className="text-lg">Individual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <div className="text-3xl font-bold text-primary mb-2">R$ 199</div>
                  <div className="text-muted-foreground text-sm">/mês</div>
                  <div className="text-sm text-accent mt-2">
                    R$ 2.388 no plano anual
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Cobertura total</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">3 limpezas anuais</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Clareamento incluído</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">30% OFF tratamentos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">Prioridade máxima</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full" variant="outline">Contratar</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Planos Empresariais */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 mx-auto mb-4 text-accent" />
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Planos Empresariais
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cuide da saúde bucal dos seus colaboradores com benefícios exclusivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover:shadow-card-hover transition-shadow duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Empresarial Start</CardTitle>
                <CardDescription className="text-lg">10 a 30 colaboradores</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <span className="text-4xl font-bold text-primary">R$ 119</span>
                  <span className="text-muted-foreground">/pessoa</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Cobertura completa básica</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Limpezas semestrais</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Gestão online simplificada</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Relatórios trimestrais</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full">Solicitar Proposta</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow duration-300 border-accent border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Empresarial Plus</CardTitle>
                <CardDescription className="text-lg">31 a 100 colaboradores</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <span className="text-4xl font-bold text-primary">R$ 99</span>
                  <span className="text-muted-foreground">/pessoa</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Cobertura completa premium</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Atendimento prioritário</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Plataforma de gestão completa</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Relatórios mensais detalhados</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Consultor dedicado</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full bg-accent hover:bg-accent/90">Solicitar Proposta</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Empresarial Master</CardTitle>
                <CardDescription className="text-lg">Acima de 100 colaboradores</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 pb-6 border-b">
                  <span className="text-4xl font-bold text-primary">R$ 79</span>
                  <span className="text-muted-foreground">/pessoa</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Cobertura completa VIP</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Prioridade máxima</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Sistema integrado ao RH</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Relatórios personalizados</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Equipe dedicada</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                    <span>Palestras e workshops</span>
                  </li>
                </ul>
                <Link to="/compra">
                  <Button className="w-full">Solicitar Proposta</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Planos;
