// ==========================================
// TRANSITMATE CHATBOT
// LRT & MRT INFORMATION - KLANG VALLEY
// Based on the Q&A dataset
// ==========================================

// GET HTML ELEMENTS
var userInput = document.getElementById("userInput");
var chatBox = document.getElementById("chatBox");
var welcome = document.getElementById("welcome");
var newChat = document.getElementById("newChat");

// DISPLAY CHAT MESSAGES
function addMessage(text, sender) {

    var message = document.createElement("div");
    message.className = "message " + sender;

    var content = document.createElement("div");
    content.className = "message-content";

    content.textContent = text;

    message.appendChild(content);
    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;

}

// FAQ DATASET
// 38 QUESTION AND ANSWER PAIRS
var faqData = [

    {
        keywords: ["when did the lrt shah alam line start", "29 june 2026", "shah alam line start operating"],
        answer: "The LRT Shah Alam Line officially started operating on 29 June 2026."
    },

    {
        keywords: ["which areas does the lrt shah alam line serve", "areas does the shah alam line serve", "shah alam line coverage"],
        answer: "The LRT Shah Alam Line serves three main areas: Petaling Jaya, Shah Alam and Klang."
    },

    {
        keywords: ["how many stations", "number of stations", "25 stations"],
        answer: "The Shah Alam Line has 25 planned stations, with 20 currently operational, according to our dataset."
    },

    {
        keywords: ["where does the shah alam line start and end", "bandar utama to johan setia", "johan setia"],
        answer: "The Shah Alam Line starts at Bandar Utama in Petaling Jaya and ends at Johan Setia in Klang."
    },

    {
        keywords: ["transfer from the shah alam line to the kajang", "transfer to kajang mrt", "kajang mrt line at bandar utama"],
        answer: "Yes! You can transfer from the Shah Alam Line to the MRT Kajang Line at Bandar Utama Station."
    },

    {
        keywords: ["transfer from the shah alam line to the kelana jaya", "kelana jaya line at glenmarie", "glenmarie 2 transfer"],
        answer: "You can transfer from the Shah Alam Line to the Kelana Jaya LRT Line at Glenmarie 2 Station."
    },

    {
        keywords: ["separate ticket", "change from the lrt to the mrt", "same touch n go card"],
        answer: "No, you do not need to buy a separate ticket when changing from the LRT to the MRT. You can use the same Touch 'n Go card for both train lines."
    },

    {
        keywords: ["uitm shah alam", "closest station to uitm", "nearest station to uitm"],
        answer: "UiTM Shah Alam Station is the closest station to UiTM Shah Alam and provides access to the university campus."
    },

    {
        keywords: ["lrt from klang to shah alam", "klang to shah alam", "travel from klang to shah alam"],
        answer: "Yes! You can take the LRT from Klang to Shah Alam using the Shah Alam Line."
    },

    {
        keywords: ["all the way to bandar utama", "bandar utama terminal", "bandar utama station"],
        answer: "Yes! Bandar Utama is one of the terminal stations of the Shah Alam Line."
    },

    {
        keywords: ["setia city mall", "pasar klang to setia city"],
        answer: "You can take the Shah Alam Line to Pasar Klang Station and check the Rapid KL feeder bus T728, which connects the station area to Setia City Mall. Check the latest feeder bus schedule before travelling."
    },

    {
        keywords: ["shah alam straight to kl sentral", "shah alam to kl sentral", "change trains to kl sentral"],
        answer: "You will need to change trains. You can transfer to the Kelana Jaya Line at Glenmarie 2 and continue towards KL Sentral."
    },

    {
        keywords: ["subang jaya to klcc", "train from subang jaya to klcc"],
        answer: "You can take the Kelana Jaya Line from Subang Jaya towards Gombak and get off at KLCC Station."
    },

    {
        keywords: ["change from the kelana jaya line to the kajang", "kelana jaya to kajang", "pasar seni station"],
        answer: "You can transfer at Pasar Seni Station. Follow the signs to the MRT Kajang Line."
    },

    {
        keywords: ["sunway pyramid", "sunway lagoon", "nearest lrt station to sunway"],
        answer: "USJ 7 is the nearest LRT station. From there, transfer to the BRT Sunway Line and get off at Sunway Lagoon Station. Sunway Pyramid is within walking distance."
    },

    {
        keywords: ["which lines does putra heights", "putra heights station", "lines serve putra heights"],
        answer: "Putra Heights Station serves both the Kelana Jaya LRT Line and the Ampang/Sri Petaling LRT Line."
    },

    {
        keywords: ["kajang all the way to putrajaya", "kajang to putrajaya", "tun razak exchange trx"],
        answer: "There is no direct train on one MRT line. Take the MRT Kajang Line from Kajang towards Kwasa Damansara, change to the MRT Putrajaya Line at Tun Razak Exchange (TRX), and continue towards Putrajaya Sentral."
    },

    {
        keywords: ["touch n go ewallet", "touch 'n go ewallet", "ewallet balance", "touch n go card for train"],
        answer: "You can use your Touch 'n Go card for train travel. The eWallet balance itself cannot be tapped at the fare gate."
    },

    {
        keywords: ["debit card", "credit card", "bank card at the gate"],
        answer: "Some Rapid KL services support contactless bank cards. Check the latest payment options for your station before travelling."
    },

    {
        keywords: ["top up", "reload touch n go", "reload card", "reload counter"],
        answer: "You can top up your Touch 'n Go card at a participating reload counter or machine. Look for the Touch 'n Go reload sign at the station."
    },

    {
        keywords: ["student discount", "rapid pelajar", "student concession"],
        answer: "Eligible students may apply for the Rapid Pelajar concession. Check the latest eligibility requirements and application details with Rapid KL."
    },

    {
        keywords: ["children need to pay", "child ticket", "myrapid junior", "children aged six"],
        answer: "Children aged six and below may be eligible for free travel under the MyRapid Junior product, subject to its current terms and availability. Parents or guardians should check with Rapid KL before travelling."
    },

    {
        keywords: ["lose my card", "lost card", "lost touch n go", "lost tng", "card stolen"],
        answer: "If you lose your Touch n Go card, contact Touch 'n Go Careline at 03-2714 8888 or email careline@touchngo.com.my. Check whether the card can be replaced or its remaining balance recovered under the current policy."
    },

    {
        keywords: ["start running in the morning", "start operating", "morning train", "6 am", "6:00 am"],
        answer: "Rapid KL rail stations generally start operating at 6:00 AM daily. However, passengers should check the specific line's timetable for any changes."
    },

    {
        keywords: ["last train", "last train at night", "last train time"],
        answer: "The last train time depends on the station, direction and day of the week. Passengers should check the official timetable for their boarding station to avoid missing the last train."
    },

    {
        keywords: ["public holidays", "public holiday", "holiday train"],
        answer: "Yes. Rapid KL LRT and MRT services generally operate on public holidays. However, operating hours and train schedules may differ from normal weekdays."
    },

    {
        keywords: ["bicycle", "bike on the lrt", "foldable bicycle", "non-foldable bicycle"],
        answer: "Bicycle and scooter rules depend on the type of bicycle and travel time. Foldable bicycles are allowed during specified periods. Non-foldable bicycles are allowed on Saturdays, Sundays and public holidays, subject to Rapid KL's rules."
    },

    {
        keywords: ["wheelchair", "stroller", "lifts", "accessibility", "mobility needs"],
        answer: "Rapid KL stations provide accessibility facilities such as lifts and ramps for passengers with mobility needs. The Shah Alam Line also provides wheelchair-accessible facilities at its operational stations."
    },

    {
        keywords: ["left something on the train", "lost item", "lost something", "missing item"],
        answer: "Report the missing item to the nearest Rapid KL customer service counter or contact Rapid KL at 03-7885 2585. Provide details such as the train line, journey time, station and item description."
    },

    {
        keywords: ["gate didn't open", "gate did not open", "gate won't open", "card gate problem"],
        answer: "Check your Touch 'n Go card balance and make sure you tapped it correctly. If the gate still does not open, approach the station staff or customer service counter for assistance. Do not force the gate."
    },

    {
        keywords: ["klia", "airport", "klia ekspres", "klia transit"],
        answer: "You need to use the KLIA Ekspres or KLIA Transit service to reach KLIA. From the LRT network, you can transfer at KL Sentral. From the MRT network, use the connecting walkway from Muzium Negara to KL Sentral before boarding the airport train."
    },

    {
        keywords: ["kl sentral to shah alam", "get from kl sentral to shah alam"],
        answer: "For destinations along the Shah Alam Line, take the Kelana Jaya Line from KL Sentral towards Putra Heights, get off at Glenmarie and transfer to Glenmarie 2 on the Shah Alam Line. Continue towards your destination."
    },

    {
        keywords: ["my50", "day pass", "unlimited travel", "travel pass"],
        answer: "Rapid KL offers travel passes such as MY50, which provides 30 days of unlimited travel on eligible Rapid KL rail and bus services for RM50 for eligible Malaysian users. Other travel pass options may also be available."
    },

    {
        keywords: ["foreigners", "foreigner", "same fare as locals", "tourist", "rapid kembara", "mycity pass"],
        answer: "Foreign passengers generally pay the standard adult fare for individual Rapid KL train journeys. Some travel passes have different eligibility requirements. Foreign visitors can check the Rapid Kembara or MyCity Pass options."
    },

    {
        keywords: ["arrival time", "train arrival", "journey planner", "check train time"],
        answer: "You can use the Rapid KL Journey Planner to plan your trip and check available train services before leaving home."
    },

    {
        keywords: ["which platform", "platform", "train direction", "platform sign"],
        answer: "Check the station signboards and electronic displays for the correct platform and train direction. You can also check the destination shown on the train or ask station staff for assistance."
    },

    {
        keywords: ["lockers", "luggage storage", "luggage locker", "store luggage"],
        answer: "Public luggage lockers are not confirmed as a standard facility at Rapid KL stations. Passengers should not assume that luggage storage is available. Large or excessive baggage is also restricted under Rapid KL's passenger rules."
    },

    {
        keywords: ["miss my stop", "missed my stop", "wrong station"],
        answer: "Stay calm and get off at the next station. Check the train direction and take the train travelling in the opposite direction to return to your intended station. Ask station staff if you are unsure."
    },

    {
        keywords: ["emergency on the train", "train emergency", "medical emergency", "call 999"],
        answer: "Immediately alert the train crew or station staff. If there is immediate danger or a serious medical emergency, call Malaysia's emergency number 999. Follow the instructions given by railway personnel."
    }

];

// OUT-OF-SCOPE QUESTIONS
var outOfScopeKeywords = [

    "which bus goes",
    "bus route",
    "bus to shah alam",
    "weather",
    "restaurant",
    "recommend a restaurant",
    "food",
    "visa",
    "immigration",
    "erl ticket",
    "erl fare",
    "durian stall",
    "parking overnight"

];

// FIND CHATBOT RESPONSE
function getReply(question) {

    var q = question.toLowerCase();

    // GREETING
    if (
        q === "hi" ||
        q === "hello" ||
        q === "hey" ||
        q === "hi there" ||
        q.includes("good morning") ||
        q.includes("good afternoon") ||
        q.includes("good evening")
    ) {

        return "Hello! Welcome to TransitMate. I can help you with LRT and MRT information across Klang Valley, including routes, stations, operating hours, ticketing and passenger assistance. How can I help you today?";

    }

    // CHECK OUT-OF-SCOPE QUESTIONS
    for (var i = 0; i < outOfScopeKeywords.length; i++) {

        if (q.includes(outOfScopeKeywords[i])) {

            return "I'm sorry, I currently specialise in LRT and MRT transportation information in Selangor and Klang Valley. This question is outside my current coverage.";

        }

    }

    // SEARCH DATASET
    for (var j = 0; j < faqData.length; j++) {

        for (var k = 0; k < faqData[j].keywords.length; k++) {

            if (q.includes(faqData[j].keywords[k])) {

                return faqData[j].answer;

            }

        }

    }

    // DEFAULT RESPONSE
    return "I'm sorry, I couldn't find a matching answer in our current dataset. Please try asking about LRT or MRT routes, stations, operating hours, ticketing or passenger assistance.";
}

// SEND MESSAGE
// BACKEND URL (change this if the server address changes)
var API_URL = "http://127.0.0.1:5000/chat";

// SEND MESSAGE
async function sendMessage() {

    var question = userInput.value.trim();

    if (question === "") {
        return;
    }

    welcome.style.display = "none";

    addMessage(question, "user");

    userInput.value = "";

    // show a temporary "typing" message while Gemini answers
    addMessage("TransitMate is typing...", "bot");
    var typingMessage = chatBox.lastChild;

    var answer;

    try {
        var response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: question })
        });

        var data = await response.json();

        if (response.ok) {
            answer = data.reply;
        } else {
            answer = data.detail || "Sorry, something went wrong. Please try again.";
        }

    } catch (error) {
        // backend not reachable: fall back to the local keyword dataset
        answer = getReply(question);
    }

    typingMessage.remove();
    addMessage(answer, "bot");
}

// QUICK QUESTIONS
function askQuestion(question) {

    userInput.value = question;

    sendMessage();

}

// ENTER KEY TO SEND MESSAGE
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        sendMessage();

    }

});

// NEW CONVERSATION
newChat.addEventListener("click", function() {

    chatBox.innerHTML = "";

    welcome.style.display = "block";

    userInput.value = "";

    userInput.focus();

});
