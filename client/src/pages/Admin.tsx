import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Bus as BusIcon, Search } from "lucide-react";

export default function Admin() {
  const [buses, setBuses] = useState([
    {
      id: 1,
      name: "Voyage Express",
      type: "AC Sleeper (2+1)",
      departure: "08:00 PM",
      arrival: "06:00 AM",
      duration: "10h 00m",
      from: "Dhaka",
      to: "Chittagong",
      price: 1200,
      seatsAvailable: 12,
    },
    {
      id: 2,
      name: "CityLink Prime",
      type: "Non-AC Seater (2+2)",
      departure: "02:30 PM",
      arrival: "07:45 PM",
      duration: "05h 15m",
      from: "Sylhet",
      to: "Dhaka",
      price: 650,
      seatsAvailable: 24,
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredBuses = buses.filter(bus => 
    bus.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    bus.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.to.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-28 pb-12 flex-1 max-w-6xl">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your bus fleet, routes, and pricing.</p>
          </div>
          
          <Button className="flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            <Plus size={18} />
            Add New Bus
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <BusIcon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Fleet</p>
              <h3 className="text-2xl font-bold">{buses.length} Buses</h3>
            </div>
          </div>
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Routes</p>
              <h3 className="text-2xl font-bold">12 Routes</h3>
            </div>
          </div>
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Today's Revenue</p>
              <h3 className="text-2xl font-bold">৳1,24,500</h3>
            </div>
          </div>
        </div>

        {/* Bus Management Table */}
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold">Fleet Management</h2>
            
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search buses or routes..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-6 py-4">Bus Details</th>
                  <th className="px-6 py-4">Route</th>
                  <th className="px-6 py-4">Timing</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredBuses.map((bus) => (
                  <tr key={bus.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-foreground mb-1">{bus.name}</div>
                      <div className="text-xs text-muted-foreground bg-primary/10 text-primary px-2 py-0.5 rounded inline-block">
                        {bus.type}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{bus.from}</span>
                        <svg className="w-3 h-3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                        <span className="font-medium">{bus.to}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{bus.departure} - {bus.arrival}</div>
                      <div className="text-xs text-muted-foreground">{bus.duration}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold">৳{bus.price.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                          <Edit size={16} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredBuses.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">
                No buses found matching your search.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}