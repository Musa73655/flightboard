import List "mo:core/List";
import Types "../types/flights";

module {
  public type Flight = Types.Flight;

  public func getAll(flights : List.List<Flight>) : [Flight] {
    flights.toArray()
  };

  public func add(flights : List.List<Flight>, flight : Flight) : () {
    flights.add(flight)
  };

  public func loadSampleData(flights : List.List<Flight>) : () {
    let samples : [Flight] = [
      { flightNumber = "AA101"; destination = "New York (JFK)"; gate = "A12"; departureTime = "06:45"; status = "On Time"; boardingTime = "06:15" },
      { flightNumber = "DL220"; destination = "Los Angeles (LAX)"; gate = "B07"; departureTime = "07:30"; status = "Boarding"; boardingTime = "07:00" },
      { flightNumber = "UA345"; destination = "Chicago (ORD)"; gate = "C03"; departureTime = "08:15"; status = "Delayed"; boardingTime = "08:30" },
      { flightNumber = "SW512"; destination = "Miami (MIA)"; gate = "D15"; departureTime = "09:00"; status = "On Time"; boardingTime = "08:30" },
      { flightNumber = "BA778"; destination = "London (LHR)"; gate = "E22"; departureTime = "10:20"; status = "Boarding"; boardingTime = "09:50" },
      { flightNumber = "LH401"; destination = "Frankfurt (FRA)"; gate = "F08"; departureTime = "11:05"; status = "Delayed"; boardingTime = "11:20" },
      { flightNumber = "AF065"; destination = "Paris (CDG)"; gate = "G01"; departureTime = "12:30"; status = "On Time"; boardingTime = "12:00" },
      { flightNumber = "EK202"; destination = "Dubai (DXB)"; gate = "H11"; departureTime = "14:00"; status = "Boarding"; boardingTime = "13:30" },
      { flightNumber = "QF008"; destination = "Sydney (SYD)"; gate = "I05"; departureTime = "15:45"; status = "Delayed"; boardingTime = "16:00" },
      { flightNumber = "SQ025"; destination = "Singapore (SIN)"; gate = "J09"; departureTime = "17:10"; status = "On Time"; boardingTime = "16:40" },
    ];
    for (flight in samples.values()) {
      flights.add(flight);
    };
  };
};
