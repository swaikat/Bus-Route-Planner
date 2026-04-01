import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Link } from "wouter";

export default function Home() {
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    // Generate dummy data for buses
    const dummyBuses = [
      {
        id: 1,
        name: "Travelex Express",
        type: "AC Sleeper (2+1)",
        departure: "08:00 PM",
        arrival: "06:00 AM",
        duration: "10h 00m",
        from: "Dhaka",
        to: "Chittagong",
        price: 1200,
        seatsAvailable: 12,
        rating: 4.8,
        reviews: 124,
      },
      {
        id: 2,
        name: "desh travels",
        type: "Non-AC Seater (2+2)",
        departure: "02:30 PM",
        arrival: "07:45 PM",
        duration: "05h 15m",
        from: "Sylhet",
        to: "Dhaka",
        price: 650,
        seatsAvailable: 24,
        rating: 4.2,
        reviews: 89,
      },
      {
        id: 3,
        name: "Nahin delux",
        type: "Volvo AC Semi-Sleeper",
        departure: "10:15 PM",
        arrival: "07:30 AM",
        duration: "09h 15m",
        from: "Khulna",
        to: "Dhaka",
        price: 1500,
        seatsAvailable: 8,
        rating: 4.9,
        reviews: 210,
      },
      {
        id: 4,
        name: "city prime",
        type: "AC Seater (2+2)",
        departure: "06:00 AM",
        arrival: "11:30 AM",
        duration: "05h 30m",
        from: "Barisal",
        to: "Dhaka",
        price: 800,
        seatsAvailable: 30,
        rating: 4.5,
        reviews: 156,
      },
    ];
    setBuses(dummyBuses);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex-1 flex flex-col justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 mix-blend-multiply z-10" />
          <img 
            src="/images/hero-bus.png" 
            alt="Modern Bus on Highway" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight drop-shadow-lg">
              Your Journey, <br/>
              <span className="text-secondary">Perfected.</span>
            </h1>
            <p className="text-lg lg:text-xl text-white/90 mb-10 max-w-2xl font-light drop-shadow-md">
              Experience the comfort of modern travel with Travelex. Book your next bus ticket in seconds with our seamless platform.
            </p>
          </div>
          
          {/* Search Form Card */}
          <div className="bg-card rounded-2xl p-6 shadow-xl max-w-4xl border border-border/50 backdrop-blur-sm bg-card/95 relative z-30 transform translate-y-12 lg:translate-y-24">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">From</label>
                  <div className="relative">
                    <input type="text" placeholder="Leaving from..." className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" />
                    <svg className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">To</label>
                  <div className="relative">
                    <input type="text" placeholder="Going to..." className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" />
                    <svg className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">Date of Journey</label>
                  <div className="relative">
                    <input type="date" className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-foreground" />
                    <svg className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                <button className="w-full py-3 px-6 bg-secondary text-secondary-foreground font-semibold rounded-xl shadow-lg shadow-secondary/25 hover:bg-secondary/90 hover:-translate-y-0.5 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2">
                   Search Buses
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                   </svg>
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Offers Banner */}
      <section className="py-12 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-primary/10 to-transparent p-6 rounded-2xl border border-primary/20 relative overflow-hidden">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"></div>
             <div className="absolute right-20 -bottom-10 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
             
             <div className="flex items-center gap-4 relative z-10">
               <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                 </svg>
               </div>
               <div>
                 <h3 className="font-bold text-lg text-foreground">Save up to 20% on First Booking!</h3>
                 <p className="text-muted-foreground text-sm">Use code <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">WELCOME20</span> at checkout.</p>
               </div>
             </div>
             
             <button className="whitespace-nowrap px-6 py-2 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors relative z-10">
               Copy Code
             </button>
          </div>
        </div>
      </section>

      {/* Featured Routes / Bus List Preview */}
      <section className="py-20 flex-1">
        <div className="container mx-auto px-4">
           <div className="flex items-center justify-between mb-10">
             <div>
               <h2 className="text-3xl font-bold tracking-tight mb-2">Popular Routes</h2>
               <p className="text-muted-foreground">Discover our most travelled destinations this week.</p>
             </div>
             <button className="text-primary font-medium hover:underline flex items-center gap-1">
               View All
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
               </svg>
             </button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {buses.map((bus) => (
               <div key={bus.id} className="bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden flex flex-col">
                 <div className="p-5 border-b border-border/50 bg-muted/20 relative">
                   <div className="flex justify-between items-start mb-4">
                     <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">
                       {bus.type}
                     </span>
                     <div className="flex items-center gap-1 text-amber-500">
                       <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                       </svg>
                       <span className="text-sm font-medium text-foreground">{bus.rating}</span>
                     </div>
                   </div>
                   
                   <div className="flex items-center justify-between relative">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground">{bus.departure}</div>
                        <div className="text-xs text-muted-foreground mt-1 font-medium">{bus.from}</div>
                      </div>
                      
                      <div className="flex-1 flex items-center justify-center px-4 relative">
                        <div className="h-[2px] w-full bg-border absolute top-1/2 -translate-y-1/2"></div>
                        <div className="bg-background border border-border px-2 py-0.5 rounded-full text-[10px] font-mono text-muted-foreground relative z-10">
                          {bus.duration}
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground">{bus.arrival}</div>
                        <div className="text-xs text-muted-foreground mt-1 font-medium">{bus.to}</div>
                      </div>
                   </div>
                 </div>
                 
                 <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{bus.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">Starts from <span className="font-semibold text-foreground">৳{bus.price}</span></p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div className="text-sm">
                        <span className="font-medium text-secondary">{bus.seatsAvailable}</span> seats left
                      </div>
                      <button 
                        onClick={() => window.location.href = `/book/${bus.id}`}
                        className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground font-medium rounded-lg transition-colors text-sm cursor-pointer"
                      >
                        Select Seats
                      </button>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}