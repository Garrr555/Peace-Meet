import { useCallback, useState } from "react";
import CustomFetch from "../config/db";
import { type Meet } from "../types/type";

const useMeetings = () => {
  const [meet, setMeet] = useState<Meet>();

  const startMeeting = useCallback(async (): Promise<Meet> => {
    const response = await CustomFetch.post<Meet>("/meet/start");

    setMeet(response.data);

    return response.data;
  }, []);

  return {
    meet,
    startMeeting,
  };
};

export default useMeetings;
