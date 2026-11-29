let Spacing = 7
let TextboxWidth = (128)
let IkeaText = "Enter Text :D"
let NemesysExpression = "uhh"
let WidthMod = 0
function Changed() {
    NemesysExpression = (document.getElementById("NemesysExpression").value);
    if (NemesysExpression === "uhh") {
        document.getElementById("ExpressionPreview").src = ("uhh.png");
        document.getElementById("ExpressionImg").src = ("uhh.png");
    }
    if (NemesysExpression === "Normal") {
        document.getElementById("ExpressionPreview").src = ("Normal.png");
        document.getElementById("ExpressionImg").src = ("Normal.png");
    }
    if (NemesysExpression === "IKEA") {
        document.getElementById("ExpressionPreview").src = ("IKEA.png");
        document.getElementById("ExpressionImg").src = ("IKEA.png");
    }
    if (NemesysExpression === "Ikea Hat") {
        document.getElementById("ExpressionPreview").src = ("ikea hat.png");
        document.getElementById("ExpressionImg").src = ("ikea hat.png");
    }
    if (NemesysExpression === "empty") {
        document.getElementById("ExpressionPreview").src = ("eyes are evil.png");
        document.getElementById("ExpressionImg").src = ("eyes are evil.png");
    }
    if (NemesysExpression === "sad") {
        document.getElementById("ExpressionPreview").src = ("sad.png");
        document.getElementById("ExpressionImg").src = ("sad.png");
    }
    if (NemesysExpression === "flip") {
        document.getElementById("ExpressionPreview").src = ("upside down.png");
        document.getElementById("ExpressionImg").src = ("upside down.png");
    }
    if (NemesysExpression === "face") {
        document.getElementById("ExpressionPreview").src = ("no face.png");
        document.getElementById("ExpressionImg").src = ("no face.png");
    }
}
function WidthChange() {
    Spacing = document.getElementById("TextSpacing").value;
    IkeaText = document.getElementById("TEXT").value;
    WidthMod = IkeaText.length*Spacing
    if (WidthMod <= 128) {
        TextboxWidth = (128)+128
    }
    else if (WidthMod > 128) {
        TextboxWidth = (WidthMod)+128
    }
    document.getElementById("Top").style.width = TextboxWidth + "px";
    document.getElementById("Center").style.width = TextboxWidth + "px";
    document.getElementById("Bottom").style.width = TextboxWidth + "px";
    console.log(WidthMod)
}
function TextChange() {
    document.getElementById("TheText").textContent = IkeaText;
}
TextChange();
WidthChange();
Changed();