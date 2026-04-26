import List "mo:core/List";
import Types "types/flights";
import FlightsLib "lib/flights";
import FlightsMixin "mixins/flights-api";

actor {
  let flights = List.empty<Types.Flight>();

  FlightsLib.loadSampleData(flights);

  include FlightsMixin(flights);
};
