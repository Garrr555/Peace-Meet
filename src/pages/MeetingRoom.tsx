import { useParams } from "react-router";

const MeetingRoom = () => {
  const { meetingId } = useParams();
  return (
    <div>
      MeetingRoom <span>{meetingId}</span>
    </div>
  );
};

export default MeetingRoom;
