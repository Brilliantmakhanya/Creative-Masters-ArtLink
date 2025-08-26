"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  Eye,
  Gift,
  ShoppingBag,
  GraduationCap,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  CreditCard,
  Download,
  Settings,
} from "lucide-react";

export default function CreatorDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("this-month");

  return (
    <div className="min-h-screen page-background">
      <Navigation />

      {/* Header */}
      <div className="bg-background/80 backdrop-blur-sm border-b border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-serif font-bold text-enhanced">Creator Dashboard</h1>
              <p className="text-muted-enhanced">Track your earnings and manage your creative business</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" className="btn-cyber bg-transparent" asChild>
                <Link href="/dashboard/settings" className="inline-flex items-center">
                  <Settings className="h-4 w-4 mr-1" />
                  Settings
                </Link>
              </Button>
              <Button size="sm" className="btn-cyber" asChild>
                <Link href="/dashboard/payout" className="inline-flex items-center">
                  <Wallet className="h-4 w-4 mr-1" />
                  Request Payout
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Period Selection */}
        <div className="flex items-center space-x-2 mb-8">
          <span className="text-sm font-medium text-enhanced">Period:</span>
          <div className="flex space-x-1">
            <Button
              variant={selectedPeriod === "this-week" ? "default" : "outline"}
              size="sm"
              className={selectedPeriod === "this-week" ? "btn-cyber" : "btn-cyber bg-transparent"}
              onClick={() => setSelectedPeriod("this-week")}
            >
              This Week
            </Button>
            <Button
              variant={selectedPeriod === "this-month" ? "default" : "outline"}
              size="sm"
              className={selectedPeriod === "this-month" ? "btn-cyber" : "btn-cyber bg-transparent"}
              onClick={() => setSelectedPeriod("this-month")}
            >
              This Month
            </Button>
            <Button
              variant={selectedPeriod === "last-month" ? "default" : "outline"}
              size="sm"
              className={selectedPeriod === "last-month" ? "btn-cyber" : "btn-cyber bg-transparent"}
              onClick={() => setSelectedPeriod("last-month")}
            >
              Last Month
            </Button>
            <Button
              variant={selectedPeriod === "all-time" ? "default" : "outline"}
              size="sm"
              className={selectedPeriod === "all-time" ? "btn-cyber" : "btn-cyber bg-transparent"}
              onClick={() => setSelectedPeriod("all-time")}
            >
              All Time
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-enhanced">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-enhanced">R2,847.60</div>
              <div className="flex items-center text-xs text-accent">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +12.5% from last month
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-enhanced">Available Balance</CardTitle>
              <Wallet className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-enhanced">R1,456.20</div>
              <div className="text-xs text-muted-enhanced">Ready for payout</div>
            </CardContent>
          </Card>

          <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-enhanced">Commission Paid</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-enhanced">R711.90</div>
              <div className="text-xs text-muted-enhanced">20% platform fee</div>
            </CardContent>
          </Card>

          <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-enhanced">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-enhanced">45.2K</div>
              <div className="flex items-center text-xs text-accent">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +8.2% from last month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Breakdown */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="bg-background/50 border border-muted">
                <TabsTrigger value="overview" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="feed" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
                  Feed Earnings
                </TabsTrigger>
                <TabsTrigger value="courses" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
                  Course Sales
                </TabsTrigger>
                <TabsTrigger value="marketplace" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
                  Marketplace
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Revenue Sources */}
                <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
                  <CardHeader>
                    <CardTitle className="text-enhanced">Revenue Sources</CardTitle>
                    <CardDescription>Breakdown of your earnings by platform feature</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-accent rounded-full" />
                        <span className="text-sm font-medium text-enhanced">Social Feed</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-enhanced">R1,245.80</div>
                        <div className="text-xs text-muted-enhanced">43.7%</div>
                      </div>
                    </div>
                    <Progress value={43.7} className="h-2" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-accent/70 rounded-full" />
                        <span className="text-sm font-medium text-enhanced">Course Sales</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-enhanced">R892.40</div>
                        <div className="text-xs text-muted-enhanced">31.3%</div>
                      </div>
                    </div>
                    <Progress value={31.3} className="h-2" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-accent/50 rounded-full" />
                        <span className="text-sm font-medium text-enhanced">Marketplace</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-enhanced">R456.20</div>
                        <div className="text-xs text-muted-enhanced">16.0%</div>
                      </div>
                    </div>
                    <Progress value={16.0} className="h-2" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-accent/30 rounded-full" />
                        <span className="text-sm font-medium text-enhanced">Tips & Donations</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-enhanced">R253.20</div>
                        <div className="text-xs text-muted-enhanced">8.9%</div>
                      </div>
                    </div>
                    <Progress value={8.9} className="h-2" />
                  </CardContent>
                </Card>

                {/* Recent Transactions */}
                <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
                  <CardHeader>
                    <CardTitle className="text-enhanced">Recent Transactions</CardTitle>
                    <CardDescription>Your latest earnings and commission deductions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Gift className="h-5 w-5 text-accent" />
                          <div>
                            <p className="text-sm font-medium text-enhanced">Tip from @sarah_designs</p>
                            <p className="text-xs text-muted-enhanced">2 hours ago</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-accent">+R40.00</div>
                          <div className="text-xs text-muted-enhanced">You keep: R32.00</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <GraduationCap className="h-5 w-5 text-accent" />
                          <div>
                            <p className="text-sm font-medium text-enhanced">Course Sale: Digital Art Basics</p>
                            <p className="text-xs text-muted-enhanced">5 hours ago</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-accent">+R450.00</div>
                          <div className="text-xs text-muted-enhanced">You keep: R360.00</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <ShoppingBag className="h-5 w-5 text-accent" />
                          <div>
                            <p className="text-sm font-medium text-enhanced">Marketplace Sale: Logo Design</p>
                            <p className="text-xs text-muted-enhanced">1 day ago</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-accent">+R800.00</div>
                          <div className="text-xs text-muted-enhanced">You keep: R640.00</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <ArrowDownRight className="h-5 w-5 text-red-500" />
                          <div>
                            <p className="text-sm font-medium text-enhanced">Platform Commission</p>
                            <p className="text-xs text-muted-enhanced">1 day ago</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-red-500">-R258.00</div>
                          <div className="text-xs text-muted-enhanced">20% commission</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="feed" className="space-y-6">
                <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
                  <CardHeader>
                    <CardTitle className="text-enhanced">Social Feed Earnings</CardTitle>
                    <CardDescription>Revenue from your social content posts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">R1,245.80</div>
                        <div className="text-sm text-muted-enhanced">Total Feed Earnings</div>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">R996.64</div>
                        <div className="text-sm text-muted-enhanced">Your Share (80%)</div>
                      </div>
                      <div className="text-center p-4 bg-red-500/10 rounded-lg">
                        <div className="text-2xl font-bold text-red-500">R249.16</div>
                        <div className="text-sm text-muted-enhanced">Commission (20%)</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">View-based earnings</p>
                          <p className="text-xs text-muted-enhanced">45.2K views × R0.01</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R452.00</div>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">Tips received</p>
                          <p className="text-xs text-muted-enhanced">127 tips</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R540.80</div>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">Exclusive content</p>
                          <p className="text-xs text-muted-enhanced">8 sales</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R253.00</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses" className="space-y-6">
                <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
                  <CardHeader>
                    <CardTitle className="text-enhanced">Course Sales</CardTitle>
                    <CardDescription>Revenue from your teaching courses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">R892.40</div>
                        <div className="text-sm text-muted-enhanced">Total Course Sales</div>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">R713.92</div>
                        <div className="text-sm text-muted-enhanced">Your Share (80%)</div>
                      </div>
                      <div className="text-center p-4 bg-red-500/10 rounded-lg">
                        <div className="text-2xl font-bold text-red-500">R178.48</div>
                        <div className="text-sm text-muted-enhanced">Commission (20%)</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">Digital Painting Masterclass</p>
                          <p className="text-xs text-muted-enhanced">12 enrollments × R450</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R540.00</div>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">African Art Techniques</p>
                          <p className="text-xs text-muted-enhanced">8 enrollments × R380</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R304.00</div>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">Photography Basics</p>
                          <p className="text-xs text-muted-enhanced">3 enrollments × R320</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R96.00</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="marketplace" className="space-y-6">
                <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
                  <CardHeader>
                    <CardTitle className="text-enhanced">Marketplace Sales</CardTitle>
                    <CardDescription>Revenue from marketplace services and products</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">R456.20</div>
                        <div className="text-sm text-muted-enhanced">Total Marketplace Sales</div>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">R364.96</div>
                        <div className="text-sm text-muted-enhanced">Your Share (80%)</div>
                      </div>
                      <div className="text-center p-4 bg-red-500/10 rounded-lg">
                        <div className="text-2xl font-bold text-red-500">R91.24</div>
                        <div className="text-sm text-muted-enhanced">Commission (20%)</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">Logo Design Service</p>
                          <p className="text-xs text-muted-enhanced">2 projects completed</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R320.00</div>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-enhanced">Digital Illustrations</p>
                          <p className="text-xs text-muted-enhanced">3 custom pieces</p>
                        </div>
                        <div className="text-sm font-medium text-enhanced">R136.20</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payout Information */}
            <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
              <CardHeader>
                <CardTitle className="flex items-center text-enhanced">
                  <Wallet className="h-5 w-5 mr-2" />
                  Payout Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-accent">R1,456.20</div>
                  <div className="text-sm text-muted-enhanced">Available for payout</div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-enhanced">Minimum payout:</span>
                    <span className="font-medium text-enhanced">R50.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-enhanced">Next payout date:</span>
                    <span className="font-medium text-enhanced">Friday, Dec 15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-enhanced">Processing time:</span>
                    <span className="font-medium text-enhanced">2-3 business days</span>
                  </div>
                </div>
                <Button className="w-full btn-cyber" asChild>
                  <Link href="/dashboard/payout">Request Payout</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Commission Breakdown */}
            <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
              <CardHeader>
                <CardTitle className="text-enhanced">Commission Breakdown</CardTitle>
                <CardDescription>How the 20% platform fee is used</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-enhanced">Payment processing</span>
                  <span className="font-medium text-enhanced">6%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-enhanced">Platform maintenance</span>
                  <span className="font-medium text-enhanced">5%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-enhanced">Marketing & promotion</span>
                  <span className="font-medium text-enhanced">4%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-enhanced">Creator support</span>
                  <span className="font-medium text-enhanced">3%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-enhanced">Platform development</span>
                  <span className="font-medium text-enhanced">2%</span>
                </div>
                <div className="border-t border-muted pt-2 flex justify-between text-sm font-medium">
                  <span className="text-enhanced">Total commission</span>
                  <span className="text-enhanced">20%</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-hover bg-card/80 backdrop-blur-sm border-2 border-muted">
              <CardHeader>
                <CardTitle className="text-enhanced">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start btn-cyber bg-transparent" asChild>
                  <Link href="/dashboard/analytics" className="inline-flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start btn-cyber bg-transparent" asChild>
                  <Link href="/dashboard/transactions" className="inline-flex items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Transaction History
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start btn-cyber bg-transparent" asChild>
                  <Link href="/dashboard/tax-documents" className="inline-flex items-center">
                    <Download className="h-4 w-4 mr-2" />
                    Tax Documents
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start btn-cyber bg-transparent" asChild>
                  <Link href="/dashboard/settings" className="inline-flex items-center">
                    <Settings className="h-4 w-4 mr-2" />
                    Payment Settings
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}