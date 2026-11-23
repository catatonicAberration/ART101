let place = {
    name: [
        "Ocean",
        "Fields",
        "Frost",
        "City",
    ],
    description: [
        "<h2> We find ourselves at a seaside baked in perpetual sunset. The vast coral <em>reef</em> extends out even beyond the tide's crashing waves. Branching polyp structures and crinoid stalks reach upwards into the orange sky. Beneath the waves, there is a vast world, teeming with life, and it extends down far deeper than you can ever possibly imagine.</h2>",
        "<h2> We stand in a vast field. There is very little to be seen here other than miles and miles of crimson <em>grass</em> underneath the midnight sky. There is a cool, light breeze here. If you stand very still and listen closely, you can almost hear a faint whistling...</h2>",
        "<h2> It's cold here. A vast expance of jagged ice covered in a thick layer of <em>frost</em> extends outwards all around us. It crunches under your feet with each step. Every so often, metal rods can be seen jutting out of the ground, and a quiet buzzing can be heard in the distance. The sky is blood red. </h2>",
        "<h2> A bustling city, full of life. Overpasses twist and wrap around eachother like tangled yarn. As far as you can see there are buildings stacked ontop of buildings on top of buildings. It's hard to tell if you're ever truly on the ground floor of this <em>urban</em> labyrinth for the city extends just as far below you as it does above. </h2>"
    ],
    color: [ 
        "coral",
        "crimson",
        "lightsteelblue",
        "mediumspringgreen",
    ],
    background: [
        "rgb(68, 0, 26, 0.582)",
        "rgb(46, 0, 59, 0.582)",
        "rgb(66, 0, 0, 0.582)",
        "rgb(9, 0, 51, 0.582)"
    ],
    keyword: [
        "reef",
        "grass",
        "frost",
        "urban"
    ],
    backgroundimg: [
        "../images/background-beach.png",
        "../images/background-field.png",
        "../images/background-frost.png",
        "../images/background-city.png",
    ]
};

let lstMax = place.name.length - 1;

console.log(lstMax);

let lstMin=0;

let indexMem = [-1,-1];

$(".color-circle").hide();


function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
};

function arrayCheck(key,array){
    let length = array.length;
    let count = 0;
    while (count != length){
        if (array[count] == key){
            return count;
        };
        count ++;
    };
    return -1;
};

function setStyle(color,backgroundcolor,backgroundimg,desc,full){
    $("#randbutton").css("border", "double " + color + " 5px");
    $("#randbutton").css("color", color);
    $("#choicebutton").css("border", "double " + color + " 5px");
    $("#choicebutton").css("color", color);

    $("#belowzone").css("background", backgroundcolor);
    $("#belowzone").css("border", "solid " + color + " 5px");

    $(".randmlog").html(desc);
    $(".randmlog").css("border", "double " + color + " 5px");
    $(".randmlog h2").css("color", color);

    if (full == false) {
        $("body").css("background-image", "url("+ backgroundimg +")")

        $("h1").css("border", "solid " + color + " 5px");
        $("h1").css("color", color);
        $(".mlog").css("border", "solid " + color + " 5px");
        $(".hostplace").css("border", "solid " + color + " 5px");
        $(".photoplace img").css("border", "solid " + color + " 5px");
        $(".mlog h2").css("color", color);
        $(".mlog p").css("color", color);
        $("#mainzone").css("background", backgroundcolor);
        $("#mainzone").css("border", "solid " + color + " 5px");

        $("a").css("color", color);
    };
};

$("#randbutton").click(function(){
    
    let index = getRndInteger(lstMin,lstMax);

    while (index == indexMem[0] || index == indexMem[1]){
        index = getRndInteger(lstMin,lstMax);
    };

    console.log(place.name[index]);
    console.log(index);
    console.log(indexMem);

    setStyle(place.color[index],place.background[index],"",place.description[index],true);

    $("#null").show();
    $("#null").css("animation-name", "appear");
    $("#null").css("animation-duration", "0.2s");

    indexMem[1] = indexMem[0];
    indexMem[0] = index;
});

$("#choicebutton").click(function(){
    let userKey = prompt("Enter keyword.");

    let index = arrayCheck(userKey,place.keyword);

    if (index != -1){
        setStyle(place.color[index],place.background[index],place.backgroundimg[index],place.description[index],false);
        $("#" + place.name[index]).show();
        $("#" + place.name[index]).css("animation-name", "appear");
        $("#" + place.name[index]).css("animation-duration", "0.2s");
    }
    else{
        setStyle("white"," rgba(0, 0, 0, 0.582)","../images/background.png","<h2>Invalid input.</h2>",false);
    }

});

$(".color-circle").click(function(){

    console.log(this.id);

    let index = arrayCheck(this.id,place.name);

    if (index != -1){
        setStyle(place.color[index],place.background[index],place.backgroundimg[index],place.description[index],false);
    }
    else{
        setStyle("white"," rgba(0, 0, 0, 0.582)","../images/background.png","<h2>Let's see where fate takes us.</h2>",false);
    }

});

$(".color-circle").hover(
    function () {
    $(this).css("transform", "scale(1.5)");
    },
    function () {
    $(this).css("transform", "scale(1)");
    }
);

$(".button").hover(
    function () {
    $(this).css("transform", "scale(1.1)");
    },
    function () {
    $(this).css("transform", "scale(1)");
    }
);
