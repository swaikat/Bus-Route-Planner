import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useLocation, useRoute } from "wouter";
import { format } from "date-fns";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Download } from "lucide-react";

// Dummy data for bus seats
const TOTAL_SEATS = 36;
const BOOKED_SEATS = [3, 4, 7, 12, 15, 16, 22, 23, 24, 30, 31];

export default function BusBooking() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/book/:id");
  const busId = params?.id;
  
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [step, setStep] = useState(1); // 1: Seat Selection, 2: Passenger Details, 3: Payment
  
  // Passenger Form State
  const [passengerName, setPassengerName] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [passengerPhone, setPassengerPhone] = useState("");

  const [busDetails, setBusDetails] = useState<any>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<any>(null);

  useEffect(() => {
    // In a real app, fetch this from backend based on busId
    // Using the same dummy data structure from Home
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
      },
    ];
    setBusDetails(dummyBuses[0]);
    
    // Auto-fill user details if logged in
    const storedUser = localStorage.getItem("voyage_user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setPassengerName(user.name || "");
      setPassengerEmail(user.email || "");
    }
  }, [busId]);

  const handleSeatClick = (seatNumber: number) => {
    if (BOOKED_SEATS.includes(seatNumber)) return;
    
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      if (selectedSeats.length >= 6) {
        alert("You can only select up to 6 seats");
        return;
      }
      setSelectedSeats([...selectedSeats, seatNumber].sort((a, b) => a - b));
    }
  };

  const renderSeats = () => {
    const seats = [];
    for (let i = 1; i <= TOTAL_SEATS; i++) {
      const isBooked = BOOKED_SEATS.includes(i);
      const isSelected = selectedSeats.includes(i);
      
      seats.push(
        <button
          key={i}
          disabled={isBooked}
          onClick={() => handleSeatClick(i)}
          className={`
            w-12 h-12 rounded-t-lg rounded-b-sm border-2 flex items-center justify-center font-medium transition-all
            ${isBooked ? 'bg-muted border-muted-foreground/20 text-muted-foreground cursor-not-allowed opacity-50' : 
              isSelected ? 'bg-primary border-primary text-primary-foreground shadow-md transform -translate-y-1' : 
              'bg-background border-border hover:border-primary/50 hover:bg-primary/5'}
          `}
        >
          {i}
        </button>
      );
    }

    // Layout: 2 seats, aisle, 2 seats
    return (
      <div className="grid grid-cols-5 gap-y-4 gap-x-2 max-w-sm mx-auto p-6 bg-card rounded-2xl border shadow-inner">
        {/* Driver Area Indicator */}
        <div className="col-span-5 flex justify-end mb-6 pb-6 border-b-2 border-dashed">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center border-2 border-muted-foreground/20">
            <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Generate rows */}
        {Array.from({ length: Math.ceil(TOTAL_SEATS / 4) }).map((_, rowIndex) => (
          <div key={`row-${rowIndex}`} className="contents">
            {/* Left side seats (2) */}
            {seats[rowIndex * 4]}
            {seats[rowIndex * 4 + 1]}
            
            {/* Aisle (empty space) */}
            <div className="w-12 h-12 flex items-center justify-center text-muted-foreground/30 text-xs font-mono">
              {rowIndex + 1}
            </div>
            
            {/* Right side seats (2) */}
            {seats[rowIndex * 4 + 2]}
            {seats[rowIndex * 4 + 3]}
          </div>
        ))}
      </div>
    );
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSeats.length === 0) return;
    setStep(3); // Go to payment
  };

  const handlePayment = () => {
    // Simulate successful payment and booking
    const bookingId = `VYG${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const newBooking = {
      id: bookingId,
      busName: busDetails.name,
      from: busDetails.from,
      to: busDetails.to,
      date: format(new Date(), 'yyyy-MM-dd'),
      departure: busDetails.departure,
      seats: selectedSeats,
      totalAmount: selectedSeats.length * busDetails.price,
      passengerName,
      status: 'Confirmed'
    };

    // Save to local storage
    const existingBookings = JSON.parse(localStorage.getItem('voyage_bookings') || '[]');
    localStorage.setItem('voyage_bookings', JSON.stringify([newBooking, ...existingBookings]));

    setCurrentBooking(newBooking);
    setBookingSuccess(true);
  };

  const downloadTicket = () => {
    if (!currentBooking) return;
    const booking = currentBooking;
    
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

  if (!busDetails) return null;

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-28 pb-12 flex-1">
        
        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-center">
            <div className={`flex items-center ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 1 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'}`}>1</div>
              <span className="ml-2 font-medium hidden sm:block">Select Seats</span>
            </div>
            <div className={`w-16 sm:w-24 h-1 mx-2 rounded ${step >= 2 ? 'bg-primary' : 'bg-border'}`}></div>
            
            <div className={`flex items-center ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 2 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground bg-background'}`}>2</div>
              <span className="ml-2 font-medium hidden sm:block">Passenger Details</span>
            </div>
            <div className={`w-16 sm:w-24 h-1 mx-2 rounded ${step >= 3 ? 'bg-primary' : 'bg-border'}`}></div>
            
            <div className={`flex items-center ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step >= 3 ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground bg-background'}`}>3</div>
              <span className="ml-2 font-medium hidden sm:block">Payment</span>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Bus Info Card - Always visible */}
            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
               <div className="flex justify-between items-start mb-4">
                 <div>
                   <h2 className="text-2xl font-bold text-foreground">{busDetails.name}</h2>
                   <p className="text-muted-foreground">{busDetails.type}</p>
                 </div>
                 <div className="text-right">
                   <p className="text-2xl font-bold text-primary">৳{busDetails.price}</p>
                   <p className="text-xs text-muted-foreground">per seat</p>
                 </div>
               </div>
               
               <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border/50">
                  <div className="text-center">
                    <div className="text-xl font-bold">{busDetails.departure}</div>
                    <div className="text-sm font-medium text-muted-foreground">{busDetails.from}</div>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
                    <span className="text-xs font-mono text-muted-foreground mb-1">{busDetails.duration}</span>
                    <div className="h-[2px] w-full bg-primary/20 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xl font-bold">{busDetails.arrival}</div>
                    <div className="text-sm font-medium text-muted-foreground">{busDetails.to}</div>
                  </div>
               </div>
            </div>

            {/* Step 1: Seat Selection */}
            {step === 1 && (
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Select Seats</h3>
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-background border"></div>Available</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-muted border border-muted-foreground/20"></div>Booked</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary"></div>Selected</div>
                  </div>
                </div>
                
                <div className="py-4">
                  {renderSeats()}
                </div>
              </div>
            )}

            {/* Step 2: Passenger Details */}
            {step === 2 && (
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
                <h3 className="text-xl font-bold mb-6">Passenger Details</h3>
                <form id="passenger-form" onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      className="w-full p-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={passengerEmail}
                        onChange={(e) => setPassengerEmail(e.target.value)}
                        className="w-full p-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={passengerPhone}
                        onChange={(e) => setPassengerPhone(e.target.value)}
                        className="w-full p-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                      />
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
                <h3 className="text-xl font-bold mb-6">Payment Method</h3>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:bg-muted/50 border-primary bg-primary/5">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-primary" />
                      <span className="font-medium">Credit / Debit Card</span>
                    </div>
                    <div className="flex gap-2">
                      {/* Icons for cards */}
                      <div className="w-8 h-5 bg-muted rounded"></div>
                      <div className="w-8 h-5 bg-muted rounded"></div>
                    </div>
                  </label>
                  
                  {/* Simulated Card Form */}
                  <div className="p-4 border rounded-xl space-y-4 bg-background">
                    <input type="text" placeholder="Card Number" className="w-full p-3 rounded-lg border outline-none focus:border-primary" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="w-full p-3 rounded-lg border outline-none focus:border-primary" />
                      <input type="text" placeholder="CVC" className="w-full p-3 rounded-lg border outline-none focus:border-primary" />
                    </div>
                    <input type="text" placeholder="Cardholder Name" className="w-full p-3 rounded-lg border outline-none focus:border-primary" />
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border sticky top-24">
              <h3 className="text-lg font-bold mb-4 pb-4 border-b">Booking Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Selected Seats</span>
                  <span className="font-medium">{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Base Fare ({selectedSeats.length}x)</span>
                  <span className="font-medium">৳{(selectedSeats.length * busDetails.price).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes & Fees</span>
                  <span className="font-medium">৳{(selectedSeats.length * 5).toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-4 border-t border-b mb-6">
                <span className="font-bold text-lg">Total Amount</span>
                <span className="font-bold text-2xl text-primary">
                  ৳{(selectedSeats.length * busDetails.price + selectedSeats.length * 5).toFixed(2)}
                </span>
              </div>

              {step === 1 && (
                <Button 
                  className="w-full py-6 text-lg" 
                  disabled={selectedSeats.length === 0}
                  onClick={() => setStep(2)}
                >
                  Continue to Details
                </Button>
              )}
              
              {step === 2 && (
                <div className="flex gap-3">
                  <Button variant="outline" className="w-1/3 py-6" onClick={() => setStep(1)}>Back</Button>
                  <Button 
                    type="submit" 
                    form="passenger-form" 
                    className="w-2/3 py-6"
                  >
                    Proceed to Pay
                  </Button>
                </div>
              )}

              {step === 3 && !bookingSuccess && (
                <div className="flex gap-3">
                  <Button variant="outline" className="w-1/3 py-6" onClick={() => setStep(2)}>Back</Button>
                  <Button 
                    className="w-2/3 py-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    onClick={handlePayment}
                  >
                    Pay ৳{(selectedSeats.length * busDetails.price + selectedSeats.length * 5).toFixed(2)}
                  </Button>
                </div>
              )}

              {bookingSuccess && (
                 <div className="space-y-4 animate-in fade-in zoom-in duration-500">
                    <div className="p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 text-center">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-lg mb-1">Booking Confirmed!</h4>
                      <p className="text-sm">Your PNR is: <span className="font-mono font-bold">{currentBooking?.id}</span></p>
                    </div>
                    
                    <Button 
                      className="w-full py-6 flex gap-2"
                      onClick={downloadTicket}
                    >
                      <Download size={18} />
                      Download E-Ticket
                    </Button>
                    
                    <Button 
                      variant="outline"
                      className="w-full py-6"
                      onClick={() => setLocation('/bookings')}
                    >
                      View All My Bookings
                    </Button>
                 </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}