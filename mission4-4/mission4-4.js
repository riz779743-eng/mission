function omikuji() {
    var omikuji = ["大吉", "中吉", "小吉", "末吉", "凶"];

    var number1 = Math.random();
    var number2 = number1 * 5;
    var number = Math.floor(number2);

    var message = omikuji[number];

    var object = document.getElementById("omikuji");

    // 結果を表示
    object.innerHTML = message;

    // ボタンの文字を変更
    document.getElementById("button").innerHTML = "もう一度占う";

    // 結果ごとに色を変える
    if (message == "大吉") {
        object.style.color = "red";
    } else if (message == "中吉") {
        object.style.color = "orange";
    } else if (message == "小吉") {
        object.style.color = "green";
    } else if (message == "末吉") {
        object.style.color = "blue";
    } else {
        object.style.color = "purple";
    }
}