window.addEventListener('DOMContentLoaded', function() {
  var script = document.createElement('script');
  script.src = 'https://jotform.com';
  script.async = true;
  script.onload = function() {
    if (window.AgentInitializer) {
      window.AgentInitializer.init({
        agentRenderURL: "https://jotform.com",
        rootId: "JotformAgent-01a29dc9c9a870008b5aed04757de2fe1ca4",
        formID: "01a29dc9c9a870008b5aed04757de2fe1ca4",
        contextID: "01a29e1bd9787000979366c3016afe02ffea",
        initialContext: "",
        queryParams: ["skipWelcome=1", "maximizable=1"],
        domain: "https://jotform.com",
        isDraggable: false,
        background: "linear-gradient(180deg, #910E3E 0%, #910E3E 100%)",
        chatBackgroundColor: "#FFD9E7",
        buttonBackgroundColor: "#04569D",
        buttonIconColor: "#F7FFE9",
        inputTextColor: "#6E0739",
        variant: false,
        customizations: {
          greeting: "Yes",
          greetingMessage: "Hi! How can I assist you?",
          pulse: "Yes",
          position: "right",
          layout: "minimal",
          openByDefault: "No",
          autoOpenChatIn: "1"
        },
        isVoice: false,
        isVoiceWebCallEnabled: true
      });
    }
  };
  document.head.appendChild(script);
});

