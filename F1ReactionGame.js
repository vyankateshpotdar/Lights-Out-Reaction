// Lights Out Reaction Test - Lens Studio (JavaScript)
// Tap the screen OR open your mouth the moment the 5 red lights go out.

// @input SceneObject[] lightsOn {"label":"5 Red Lights (ON objects, in order)"}
// @input Component.Text titleText
// @input Component.Text timeText
// @input Component.Text ratingText
// @input Component.Text bestText
// @input Component.Text streakText
// @input Component.Text hintText
// @input Component.ScriptComponent leaderboardCore {"label":"Leaderboard Core (optional, Asset Library)"}
// @input bool useMouthOpen = true
// @input float lightInterval = 0.8 {"widget":"slider","min":0.3,"max":1.5,"step":0.1}
// @input float minHold = 0.5
// @input float maxHold = 3.0

var STATE = { IDLE: 0, LIGHTS: 1, HOLD: 2, GO: 3, RESULT: 4 };
var state = STATE.IDLE;
var stateStart = 0;
var holdDuration = 0;
var goTime = 0;
var lastInput = -10;
var best = 0;
var streak = 0;
var STORE_KEY = "lights_out_best_ms";

function setText(comp, txt) {
    if (comp) { comp.text = txt; }
}

function setLights(count) {
    for (var i = 0; i < script.lightsOn.length; i++) {
        script.lightsOn[i].enabled = i < count;
    }
}

function loadBest() {
    try {
        var store = global.persistentStorageSystem.store;
        best = store.getFloat(STORE_KEY) || 0;
    } catch (e) { best = 0; }
}

function saveBest() {
    try {
        global.persistentStorageSystem.store.putFloat(STORE_KEY, best);
    } catch (e) {}
}

function showBest() {
    setText(script.bestText, best > 0 ? "BEST: " + Math.round(best) + " ms" : "BEST: --");
    setText(script.streakText, streak >= 2 ? "STREAK: " + streak + "x" : "");
}

function submitLeaderboard(ms) {
    try {
        if (script.leaderboardCore && script.leaderboardCore.submitScore) {
            script.leaderboardCore.submitScore(Math.round(ms));
        }
    } catch (e) {}
}

function rate(ms) {
    if (ms < 200) { return "POLE POSITION!"; }
    if (ms < 250) { return "PRO RACER"; }
    if (ms < 300) { return "GOOD START"; }
    if (ms < 400) { return "AVERAGE"; }
    return "TOO SLOW";
}

function toIdle() {
    state = STATE.IDLE;
    setLights(0);
    setText(script.titleText, "LIGHTS OUT TEST");
    setText(script.timeText, "");
    setText(script.ratingText, "");
    setText(script.hintText, "TAP or OPEN MOUTH to start");
    showBest();
}

function startRound() {
    state = STATE.LIGHTS;
    stateStart = getTime();
    setLights(0);
    setText(script.titleText, "GET READY");
    setText(script.timeText, "");
    setText(script.ratingText, "");
    setText(script.hintText, "Wait for lights out...");
    holdDuration = script.minHold + Math.random() * (script.maxHold - script.minHold);
}

function falseStart() {
    state = STATE.RESULT;
    streak = 0;
    setLights(0);
    setText(script.titleText, "FALSE START!");
    setText(script.timeText, "JUMP START");
    setText(script.ratingText, "Streak reset");
    setText(script.hintText, "TAP to try again");
    showBest();
}

function recordReaction() {
    var ms = (getTime() - goTime) * 1000;
    var isPB = best === 0 || ms < best;
    state = STATE.RESULT;
    setText(script.titleText, "LIGHTS OUT!");
    setText(script.timeText, Math.round(ms) + " ms");
    setText(script.ratingText, rate(ms) + (isPB ? " (NEW PB!)" : ""));
    if (isPB) {
        best = ms;
        saveBest();
    }
    streak = ms < 250 ? streak + 1 : 0;
    submitLeaderboard(ms);
    showBest();
    setText(script.hintText, "TAP to race again");
}

function onInput() {
    var now = getTime();
    if (now - lastInput < 0.25) { return; } // debounce touch + mouth
    lastInput = now;

    if (state === STATE.IDLE || state === STATE.RESULT) {
        startRound();
    } else if (state === STATE.LIGHTS || state === STATE.HOLD) {
        falseStart();
    } else if (state === STATE.GO) {
        recordReaction();
    }
}

script.createEvent("UpdateEvent").bind(function () {
    var t = getTime() - stateStart;
    if (state === STATE.LIGHTS) {
        var n = script.lightsOn.length;
        var lit = Math.min(n, Math.floor(t / script.lightInterval) + 1);
        setLights(lit);
        if (lit >= n && t >= n * script.lightInterval) {
            state = STATE.HOLD;
            stateStart = getTime();
        }
    } else if (state === STATE.HOLD) {
        if (t >= holdDuration) {
            state = STATE.GO;
            setLights(0);
            goTime = getTime();
            setText(script.titleText, "GO!");
            setText(script.hintText, "TAP NOW!");
        }
    }
});

script.createEvent("TouchStartEvent").bind(onInput);

if (script.useMouthOpen) {
    script.createEvent("MouthOpenedEvent").bind(onInput);
}

script.createEvent("OnStartEvent").bind(function () {
    loadBest();
    toIdle();
});
