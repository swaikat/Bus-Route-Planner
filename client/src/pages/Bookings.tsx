import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Download, Ticket, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Bookings() {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    const storedBookings = localStorage.getItem("voyage_bookings");
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
  }, []);

  const downloadTicket = (booking: any) => {
    const doc = new jsPDF();
    
    // Add Logo / Header
    doc.setFillColor(30, 64, 175); // Primary color
    doc.rect(0, 0, 210, 40, "F");
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("TRAVELEX", 14, 25);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("E-Ticket / Boarding Pass", 150, 25);

    // Passenger Details
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Passenger Name:", 14, 55);
    doc.setFont("helvetica", "normal");
    doc.text(booking.passengerName, 55, 55);
    
    doc.setFont("helvetica", "bold");
    doc.text("Ticket PNR:", 120, 55);
    doc.setFont("helvetica", "normal");
    doc.text(booking.id, 150, 55);

    // Journey Details Table
    autoTable(doc, {
      startY: 70,
      head: [["From", "To", "Date", "Departure"]],
      body: [
        [booking.from, booking.to, booking.date, booking.departure],
      ],
      theme: 'grid',
      headStyles: { fillColor: [30, 64, 175] },
    });

    // Bus Details Table
    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 10,
      head: [["Bus Operator", "Seat Number(s)", "Status"]],
      body: [
        [booking.busName, booking.seats.join(", "), booking.status],
      ],
      theme: 'grid',
      headStyles: { fillColor: [30, 64, 175] },
    });

    // Terms
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    doc.text("Terms & Conditions:", 14, finalY);
    doc.text("1. Please arrive at the boarding point 15 minutes before departure.", 14, finalY + 5);
    doc.text("2. This e-ticket is valid only with a government-issued photo ID.", 14, finalY + 10);
    doc.text("3. Baggage allowance is 15kg per passenger.", 14, finalY + 15);

    doc.save(`Travelex_Ticket_${booking.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-28 pb-12 flex-1 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
            <p className="text-muted-foreground">Manage and view your upcoming and past trips.</p>
          </div>
          <Link href="/">
            <Button variant="outline" className="flex gap-2">
              <ArrowLeft size={16} />
              Book Another Ticket
            </Button>
          </Link>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Ticket className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">No bookings found</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">You haven't made any bus bookings yet. Ready to start your journey?</p>
            <Link href="/">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Search Buses
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking, index) => (
              <div key={index} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col md:flex-row">
                
                {/* Left Side: Journey Details */}
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                      <CheckCircle2 size={12} className="mr-1" />
                      {booking.status}
                    </span>
                    <span className="text-sm font-mono text-muted-foreground">PNR: {booking.id}</span>
                  </div>

                  <h3 className="font-bold text-lg mb-4">{booking.busName}</h3>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/50 mb-4">
                    <div className="text-center">
                      <div className="text-xl font-bold">{booking.departure}</div>
                      <div className="text-sm font-medium text-muted-foreground">{booking.from}</div>
                    </div>
                    
                    <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
                      <span className="text-xs font-medium text-muted-foreground mb-1">{booking.date}</span>
                      <div className="h-[2px] w-full bg-border relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-muted-foreground"></div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-xl font-bold">--:--</div> {/* Should be arrival time */}
                      <div className="text-sm font-medium text-muted-foreground">{booking.to}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground block mb-1">Passenger</span>
                      <span className="font-medium">{booking.passengerName}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block mb-1">Seat(s)</span>
                      <span className="font-medium">{booking.seats.join(", ")}</span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Action & Price */}
                <div className="bg-muted/10 p-6 border-t md:border-t-0 md:border-l border-border flex flex-col justify-center items-center text-center min-w-[200px]">
                   <div className="mb-6">
                     <span className="text-muted-foreground text-sm block mb-1">Total Amount</span>
                     <span className="text-3xl font-bold text-primary">৳{booking.totalAmount.toFixed(2)}</span>
                   </div>
                   
                   <Button 
                     onClick={() => downloadTicket(booking)}
                     className="w-full flex gap-2"
                   >
                     <Download size={16} />
                     Download Ticket
                   </Button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}