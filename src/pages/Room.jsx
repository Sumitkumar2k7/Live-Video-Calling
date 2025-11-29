import React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const Room = () => {
  const { roomId } = useParams();
  const [search] = useSearchParams();
  const userName = search.get("name");

  // Generate a small random ID for each user
  const randomID = (length = 5) => {
    const chars = "12345qwertyuiopasdfgh67890jklmnbvcxzMNBVCZXASDQWERTYHGFUIOLKJP";
    let id = "";
    for (let i = 0; i < length; i++) {
      id += chars[Math.floor(Math.random() * chars.length)];
    }
    return id;
  };

  // ZegoCloud details
  const appID = 1124995746;
  const serverSecret = "92158de601ae7ac06a2bb881f39295df";

  // Create token
  const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    roomId,
    randomID(),
    userName || "Guest"
  );

  // Join meeting
  const startMeeting = (element) => {
    const client = ZegoUIKitPrebuilt.create(kitToken);

    client.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: "Copy Invite Link",
          url: `${window.location.origin}/room/${roomId}?name=Guest`,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.VideoConference,
      },
    });
  };

  return (
    <div
      className="myCallContainer"
      ref={startMeeting}
      style={{ width: "100vw", height: "100vh" }}
    ></div>
  );
};

export default Room;
