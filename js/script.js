var petNames = ["Luna", "Max", "Simba", "Kiwi", "Rocky", "Snowy",
                "Calico Cat", "Tuxedo Cat", "Beagle", "Saluki", "Ginger Kitten", "Blue Budgie"];
var petTypes = ["Cat", "Dog", "Cat", "Bird", "Dog", "Rabbit",
                "Cat", "Cat", "Dog", "Dog", "Cat", "Bird"];
var petAreas = ["Al Majaz", "Al Nahda", "Muwaileh", "Al Khan", "Al Qasimia", "University City",
                "Al Taawun", "Al Majaz", "Al Nahda", "Muwaileh", "Al Khan", "Al Rahmaniya"];
var petStatus = ["Lost", "Lost", "Lost", "Lost", "Lost", "Lost",
                 "Found", "Found", "Found", "Found", "Found", "Found"];
var petImages = ["luna", "max", "simba", "kiwi", "rocky", "snowy",
                 "found-calico", "found-tuxedo", "found-beagle", "found-saluki", "found-kitten", "found-budgie"];
var petLinks = ["lost.html#luna", "lost.html#max", "lost.html#simba", "lost.html#kiwi", "lost.html#rocky", "lost.html#snowy",
                "found.html#calico", "found.html#tuxedo", "found.html#beagle", "found.html#saluki", "found.html#kitten", "found.html#budgie"];
var areas = ["Al Majaz", "Al Nahda", "Muwaileh", "Al Khan", "Al Qasimia", "University City", "Al Taawun", "Al Rahmaniya"];

function writeGreeting() {
    var now = new Date();
    var hour = now.getHours();
    var greeting;

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 18) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    document.write(greeting + ", Sharjah!");
}

function writePetOfTheDay() {
    var i = Math.floor(Math.random() * petNames.length);
    var badgeClass = "badge-lost";

    if (petStatus[i] == "Found") {
        badgeClass = "badge-found";
    }

    document.writeln("<div class='potd'>");
    document.writeln("<img src='images/pets/" + petImages[i] + ".jpg' alt='" + petNames[i] + "'>");
    document.writeln("<span class='badge " + badgeClass + "'>" + petStatus[i] + "</span>");
    document.writeln("<div class='potd-text'>");
    document.writeln("<h3>" + petNames[i] + "</h3>");
    document.writeln("<p class='pet-info'>" + petTypes[i] + " &middot; " + petAreas[i] + "</p>");
    document.writeln("<p>Have you seen this pet? Every share helps.</p>");
    document.writeln("<p><a href='" + petLinks[i] + "'>See the full report &rarr;</a></p>");
    document.writeln("</div>");
    document.writeln("</div>");
}

function writeAreaTable() {
    var totalLost = 0;
    var totalFound = 0;

    document.writeln("<table class='area-table'>");
    document.writeln("<thead><tr><th>Area</th><th>Lost pets</th><th>Found pets</th><th>Total</th></tr></thead>");
    document.writeln("<tbody>");

    for (var a = 0; a < areas.length; a++) {
        var lost = 0;
        var found = 0;

        for (var p = 0; p < petAreas.length; p++) {
            if (petAreas[p] == areas[a]) {
                if (petStatus[p] == "Lost") {
                    lost++;
                } else {
                    found++;
                }
            }
        }

        totalLost += lost;
        totalFound += found;
        document.writeln("<tr><td>" + areas[a] + "</td><td>" + lost + "</td><td>" + found + "</td><td>" + (lost + found) + "</td></tr>");
    }

    document.writeln("</tbody>");
    document.writeln("<tfoot><tr><th>All of Sharjah</th><td>" + totalLost + "</td><td>" + totalFound + "</td><td>" + (totalLost + totalFound) + "</td></tr></tfoot>");
    document.writeln("</table>");
}

function countCharacters(fieldId, counterId, max) {
    var text = document.getElementById(fieldId).value;
    var counter = document.getElementById(counterId);

    counter.innerHTML = text.length + "/" + max;

    if (text.length > max) {
        counter.className = "over-limit";
    } else {
        counter.className = "";
    }
}

function adviceFor(type) {
    var advice;

    switch (type) {
        case "Cat":
            advice = "Cats usually hide close to home. Check under cars and in stairwells, especially at night.";
            break;
        case "Dog":
            advice = "Dogs can travel far. Visit nearby parks and ask people who walk their dogs in the area.";
            break;
        case "Bird":
            advice = "Birds often land on nearby balconies and trees. Put the cage outside with food inside.";
            break;
        case "Rabbit":
            advice = "Rabbits hide in gardens and bushes. Search slowly and quietly early in the morning.";
            break;
        default:
            advice = "Search the area near where the pet was last seen and share your report with neighbours.";
    }

    return advice;
}

function findMatches(type, area, wantedStatus) {
    var html = "";
    var count = 0;

    for (var i = 0; i < petNames.length; i++) {
        if (petTypes[i] == type && petStatus[i] == wantedStatus) {
            count++;
            html += "<div class='match'>";
            html += "<img src='images/pets/" + petImages[i] + ".jpg' alt='" + petNames[i] + "'>";
            html += "<strong>" + petNames[i] + "</strong> &middot; " + petAreas[i];
            if (petAreas[i] == area) {
                html += " <span class='accent'>(same area!)</span>";
            }
            html += "<br><a href='" + petLinks[i] + "'>View report &rarr;</a>";
            html += "</div>";
        }
    }

    if (count == 0) {
        return "<p>No matching pets of this type yet. We will keep your report on the list.</p>";
    }

    return html;
}

function validateReport() {
    var petType = document.getElementById("pettype").value;
    var area = document.getElementById("area").value;
    var petDate = document.getElementById("petdate").value;
    var description = document.getElementById("description").value;
    var ownerName = document.getElementById("ownername").value;
    var phone = document.getElementById("phone").value;
    var isLost = document.getElementById("type-lost").checked;
    var result = document.getElementById("report-result");
    var errors = "";

    if (petType == "") {
        errors += "<li>Please choose the type of pet.</li>";
    }

    if (area == "") {
        errors += "<li>Please enter the area in Sharjah.</li>";
    }

    if (petDate == "") {
        errors += "<li>Please enter the date.</li>";
    } else {
        var chosenDate = new Date(petDate);
        var today = new Date();
        if (chosenDate > today) {
            errors += "<li>The date cannot be in the future.</li>";
        }
    }

    if (description.length < 20) {
        errors += "<li>The description must be at least 20 characters.</li>";
    } else if (description.length > 300) {
        errors += "<li>The description must not be more than 300 characters (now " + description.length + ").</li>";
    }

    if (ownerName == "") {
        errors += "<li>Please enter your name.</li>";
    }

    if (phone.length != 10) {
        errors += "<li>The mobile number must be 10 digits, for example 0501234567.</li>";
    }

    if (errors != "") {
        result.className = "error";
        result.innerHTML = "&#9888; Please fix the following:<ul>" + errors + "</ul>";
        return false;
    }

    var message;
    var matches;

    if (isLost) {
        message = "&#10004; Thank you, " + ownerName + ". Your report for a lost pet (" + petType + ") has been received.";
        message += "<br><span class='small-text'>" + adviceFor(petType) + "</span>";
        matches = "<div class='matches'><h4>Found pets that may match</h4>" + findMatches(petType, area, "Found") + "</div>";
    } else {
        message = "&#10004; Thank you for helping, " + ownerName + "! Your report for a found pet (" + petType + ") has been received.";
        matches = "<div class='matches'><h4>Lost pets that may match</h4>" + findMatches(petType, area, "Lost") + "</div>";
    }

    result.className = "success";
    result.innerHTML = message + matches;
    return false;
}

function clearResult() {
    var result = document.getElementById("report-result");
    result.className = "";
    result.innerHTML = "";
    document.getElementById("desc-counter").innerHTML = "0/300";
    document.getElementById("desc-counter").className = "";
}

function validateContact() {
    var name = document.getElementById("cname").value;
    var email = document.getElementById("cemail").value;
    var message = document.getElementById("cmessage").value;
    var result = document.getElementById("contact-result");

    if (name == "" || email == "" || message == "") {
        result.className = "error";
        result.innerHTML = "&#9888; Please fill in your name, email and message.";
        return false;
    }

    if (message.length > 250) {
        result.className = "error";
        result.innerHTML = "&#9888; Your message is " + message.length + " characters. The maximum is 250.";
        return false;
    }

    result.className = "success";
    result.innerHTML = "&#10004; Thank you, " + name + "! We received your message and will reply soon.";
    return false;
}
