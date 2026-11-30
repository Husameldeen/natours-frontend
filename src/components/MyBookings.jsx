import { getMyBooking } from "../service/services";
import { useQuery } from "@tanstack/react-query";
import Loading from "./Loading";
import Card from "./Card";
import Main from "./Main";

function MyBookings() {
  const { isPending, isError, data } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: getMyBooking,
  });

  if (isPending) return <Loading />;

  if (isError) return <Error />;

  const { data: myBookings } = data;

  return (
    <Main>
      {myBookings.map((booking) => (
        <Card key={booking._id} tour={booking} />
      ))}
    </Main>
  );
}

export default MyBookings;
