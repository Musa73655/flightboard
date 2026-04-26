import List "mo:core/List";
import Types "../types/flights";
import FlightsLib "../lib/flights";

mixin (flights : List.List<Types.Flight>) {
  public query func getFlights() : async [Types.Flight] {
    FlightsLib.getAll(flights)
  };

  public func addFlight(flight : Types.Flight) : async () {
    FlightsLib.add(flights, flight)
  };
};
