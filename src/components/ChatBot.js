import { useEffect } from "react";

const ChatBot = () => {
  useEffect(() => {
    // Load Kommunicate widget
    (function (d, m) {
      var kommunicateSettings = {
        appId: "682912dc58f96151ffd994dddd5bd34c",
        popupWidget: true,
        automaticChatOpenOnNavigation: true,
        botIds: ["jkotypc-ms4hv"],
        assignee: "jkotypc-ms4hv",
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

    // Format date as DD-MM-YYYY (DayName)
    const formatDateWithDay = (date) => {
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      const dayName = d.toLocaleString("en-IN", { weekday: "long" });
      return `${day}-${month}-${year} (${dayName})`;
    };

    // Send message to bot
    const sendMsg = (msg) => {
      window.kommunicate.sendMessage(msg);
    };

    // Main listener
    const msgListener = setInterval(() => {
      const iframe = document.querySelector("#kommunicate-widget-iframe");
      if (!iframe) return;

      const doc = iframe.contentDocument || iframe.contentWindow.document;
      const userMsgs = doc.querySelectorAll(".mck-msg-text");
      if (userMsgs.length === 0) return;

      const lastMsg = userMsgs[userMsgs.length - 1].innerText.toLowerCase();

      if (lastMsg.includes("aaj") || lastMsg.includes("today")) {
        sendMsg(`Aaj ki date hai ${formatDateWithDay(new Date())}`);
      } 
      else if (lastMsg.includes("kal") && !lastMsg.includes("beete")) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        sendMsg(`Kal ki date hai ${formatDateWithDay(tomorrow)}`);
      } 
      else if (lastMsg.includes("parson") || lastMsg.includes("day after tomorrow")) {
        const dayAfter = new Date();
        dayAfter.setDate(dayAfter.getDate() + 2);
        sendMsg(`Parson ki date hai ${formatDateWithDay(dayAfter)}`);
      }
      else if (lastMsg.includes("beete kal") || lastMsg.includes("yesterday")) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        sendMsg(`Kal ki date thi ${formatDateWithDay(yesterday)}`);
      }
      else if (lastMsg.includes("beete parson") || lastMsg.includes("day before yesterday")) {
        const dayBefore = new Date();
        dayBefore.setDate(dayBefore.getDate() - 2);
        sendMsg(`Parson ki date thi ${formatDateWithDay(dayBefore)}`);
      }
      else {
        const datePattern1 = /(\d{1,2})[-/](\d{1,2})[-/](\d{4})/;
        const datePattern2 = /(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})/;

        if (datePattern1.test(lastMsg)) {
          const [, dd, mm, yyyy] = lastMsg.match(datePattern1);
          const date = new Date(`${yyyy}-${mm}-${dd}`);
          sendMsg(`Aapne jo date di hai: ${formatDateWithDay(date)}`);
        } 
        else if (datePattern2.test(lastMsg)) {
          const [, dd, monthName, yyyy] = lastMsg.match(datePattern2);
          const date = new Date(`${dd} ${monthName} ${yyyy}`);
          sendMsg(`Aapne jo date di hai: ${formatDateWithDay(date)}`);
        }
      }
    }, 1000);

    return () => clearInterval(msgListener);
  }, []);

  return null;
};

export default ChatBot;
