import { useEffect } from "react";

const ChatBot = () => {
  useEffect(() => {
    (function (d, m) {
      var kommunicateSettings = {
        appId: "682912dc58f96151ffd994dddd5bd34c", // Your App ID
        popupWidget: true,
        automaticChatOpenOnNavigation: true,
        botIds: ["jkotypc-ms4hv"], // Your Bot ID
        assignee: "jkotypc-ms4hv", // Assign to your bot
      };
      var s = document.createElement("script");
      s.type = "text/javascript";
      s.async = true;
      s.src = "https://widget.kommunicate.io/v2/kommunicate.app";
      var h = document.getElementsByTagName("head")[0];
      h.appendChild(s);
      window.kommunicate = m;
      m._globals = kommunicateSettings;
    })(document, window.kommunicate || {});

    // Remove branding + handle overlay toggle
    const interval = setInterval(() => {
      let iframe = document.querySelector("iframe#kommunicate-widget-iframe");
      if (iframe) {
        let doc = iframe.contentDocument || iframe.contentWindow.document;

        // Remove branding
        let branding = doc.querySelector(".kommunicate-branding");
        if (branding) branding.style.display = "none";

        // Detect chat open/close
        let chatContainer = doc.querySelector(".mck-box");
        let overlay = document.querySelector(".overlay");

        if (chatContainer && overlay) {
          if (chatContainer.style.display !== "none") {
            // Chat is open
            overlay.style.display = "block";
          } else {
            // Chat is closed
            overlay.style.display = "none";
          }
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return null;
};

export default ChatBot;
