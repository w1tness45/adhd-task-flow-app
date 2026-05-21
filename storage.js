// SAVE EVERYTHING

function saveState() {

    const state = {
        nowTasks:
            document.getElementById("nowTasks").innerHTML,

        nextTasks:
            document.getElementById("nextTasks").innerHTML,

        holdTasks:
            document.getElementById("holdTasks").innerHTML,

        logArea:
            document.getElementById("logArea").innerHTML
    };

    localStorage.setItem(
        "taskFlowData",
        JSON.stringify(state)
    );
}


// LOAD EVERYTHING

function loadState() {

    const saved =
        localStorage.getItem("taskFlowData");

    if (!saved) {
        return;
    }

    const state =
        JSON.parse(saved);

    document.getElementById("nowTasks").innerHTML =
        state.nowTasks || "";

    document.getElementById("nextTasks").innerHTML =
        state.nextTasks || "";

    document.getElementById("holdTasks").innerHTML =
        state.holdTasks || "";

    document.getElementById("logArea").innerHTML =
        state.logArea || "";
}


// AUTO LOAD WHEN PAGE OPENS

window.onload = function () {
    loadState();
};


// AUTO SAVE WHEN BUTTONS ARE CLICKED

document.addEventListener("click", function () {

    setTimeout(function () {
        saveState();
    }, 50);

});