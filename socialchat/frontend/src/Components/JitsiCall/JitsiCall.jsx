import React, { useEffect } from 'react';

const JitsiCall = ({ roomName, onCallEnd }) => {
  useEffect(() => {
    const domain = 'meet.jit.si';
    const options = {
      roomName,
      width: '100%',
      height: '100%',
      parentNode: document.getElementById('jitsi-container'),
      interfaceConfigOverwrite: { // Customize Jitsi Meet UI here if needed
        filmStripOnly: false,
      },
      configOverwrite: {
        startWithAudioMuted: false,
        startWithVideoMuted: false,
      },
    };

    const api = new window.JitsiMeetExternalAPI(domain, options);

    api.addEventListener('videoConferenceJoined', () => {
      console.log('Conference joined!');
    });

    api.addEventListener('conferenceEnded', () => {
      onCallEnd();
    });

    return () => {
      api.dispose(); // Clean up Jitsi API on unmount
    };
  }, [roomName, onCallEnd]);

  return <div id="jitsi-container" style={{ width: '100%', height: '100%' }} />;
};

export default JitsiCall;
