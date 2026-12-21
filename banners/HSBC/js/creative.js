// looping config vars
var _totalLoops = 0;
var _endFrameDelay = 4;
let _currTime = 0;

// content
var container = getById("container");
var loadingContent = getById("loading_content");

// copy
var copyHeadline = getById("headline");
var copySubline = getById("subHeadline");

// images
var _csImgLoader;
var card = getById("card");

// end frame
var endFrame = getById("endframe");
var imgEndFrame = getById("img_endframe_pattern");
var circleEndFrame = getById("circle_endframe");

// logos
var logoProduct = getById("logo_product");

// exit
var exitBtn = getById("exit_btn");
var _exitURL = "https://www.WPP.com";

// Create and provide timeline to Hoxton
var Creative = {
  tl: gsap.timeline({ defaults: { ease: "none" } }),

  setExitURL: function (strURL) {
    _exitURL = strURL;
  },

  onExit: function (e) {
    hoxton.exit("Exit");
  },

  onBannerStart: function () {
    console.log("Creative.onBannerStart()");
  },

  onBannerComplete: function () {
    console.log("Creative.onBannerComplete()");
  },

  jumpToEndFrame: function () {
    Creative.tl.pause();
    Creative.tl.seek("end", false);
  },

  checkIsBackup: function () {
    return window.location.href.indexOf("hoxtonBackup") >= 0 ? true : false;
  },

  startAd: function () {
    console.log("startAd() ");

    Creative.createButtons();
    Creative.displayBanner();
    Creative.setUpTimeline();

    resetAd();

    Creative.init();

    Creative.tl.seek(_currTime, false);

    // Creative.checkIsBackup() ? Creative.jumpToEndFrame() : null;
    //Creative.checkIsBackup() ? Creative.jumpToEndFrame() : Creative.tl.seek(currTime, false);
  },

  createButtons: function () {
    exitBtn.addEventListener("click", Creative.onExit, false);
  },

  setUpTimeline: function () {
    Creative.tl.repeat(_totalLoops);
    Creative.tl.repeatDelay(_endFrameDelay);
    Creative.tl.eventCallback("onStart", Creative.onBannerStart);
    Creative.tl.eventCallback("onComplete", Creative.onBannerComplete);
  },

  displayBanner: function () {
    loadingContent.style.display = "none";
    container.style.display = "block";
  },

  init: function () {
    var winW = getById("container").offsetWidth;
    var winH = getById("container").offsetHeight;

    var _dynamicData = hoxton.getState();
    updateElements(_dynamicData);

    Creative.tl
      .addLabel("reset", 0.1)

      // reset ad
      .call(resetAd, null, "0.02");

    if (winW == "728" && winH == "90") {
      Creative.tl.set(["#card_cont"], { display: "none" }, 0);
    }

    if ((winW === 320 && winH === 100) || (winW === 320 && winH === 50)) {
      Creative.tl
        .from(
          ["#frme1Copy"],
          { duration: 0.5, alpha: 0, y: "25", ease: "sine.inOut" },
          0,
        )
        // .to("#lines", {duration:0.5, alpha:1}, 0.1)
        // .from("#lines", {duration:1, scale:0.4, x:-90, transformOrigin:'0% 50% 0%', ease:'sine.out'}, 0.1)
        .to(["#cta"], { duration: 0.5, alpha: 1, ease: "sine.in" }, 0.1)
        .from(
          ["#cta"],
          {
            duration: 1,
            scale: 0.2,
            transform: "translateZ(0)",
            force3D: true,
            ease: "back.out(2)",
          },
          0.1,
        )

        .to(
          ["#frme1Copy"],
          { duration: 0.5, alpha: 0, y: "-15", ease: "sine.out" },
          4,
        );
      if (winW == "320" && winH == "50") {
        Creative.tl
          .to("#lines", { duration: 0.5, alpha: 1 }, 0.1)
          .from(
            "#lines",
            {
              duration: 1,
              x: 90,
              transformOrigin: "0% 50% 0%",
              ease: "sine.out",
            },
            0.1,
          )
          .from(
            ["#frme2Copy"],
            { duration: 0.4, alpha: 0, y: "25", ease: "sine.inOut" },
            "-=0",
          )
          .from(
            ["#frme2TagCopy"],
            { duration: 0.4, alpha: 0, y: "0", ease: "sine.inOut" },
            "-=0.3",
          )
          .to(
            ["#frme2TagCopy"],
            { duration: 0.7, alpha: 0, ease: "sine.out" },
            8,
          );
      }
      if (winW == "320" && winH == "100") {
        Creative.tl
          .to("#lines", { duration: 0.5, alpha: 1 }, 0.1)
          .from(
            "#lines",
            {
              duration: 1.7,
              scale: 0.4,
              x: -90,
              transformOrigin: "0% 50% 0%",
              ease: "sine.out",
            },
            0.1,
          )
          .from(
            ["#frme2Copy", "#frme2TagCopy"],
            { duration: 0.4, alpha: 0, y: "25", ease: "sine.inOut" },
            "-=0",
          )
          .to(["#cta"], { duration: 0.7, alpha: 0, ease: "sine.out" }, 8)
          .to(
            ["#frme2TagCopy"],
            { duration: 0.7, alpha: 0, y: "15", ease: "sine.out" },
            "<",
          );
      }
      Creative.tl.to(
        ["#frme2Copy"],
        { duration: 0.7, alpha: 0, y: "-15", ease: "sine.out" },
        8,
      );

      Creative.tl
        .to(
          ["#legal"],
          { duration: 0.5, alpha: 1, y: "-25", ease: "sine.inOut" },
          ">",
        )
        .to("#badge", { duration: 0.5, alpha: 1, ease: "sine.in" }, "<");
    } else {
      Creative.tl
        .from(
          ["#frme1Copy div"],
          {
            duration: 0.4,
            alpha: 0,
            x: "-=15",
            stagger: 0.1,
            ease: "sine.out",
          },
          0,
        )
        .to(["#cta,#legal"], { duration: 0.4, alpha: 1, stagger: 0.05 }, 0.1);
      if (winW == "300" && winH == "600") {
        Creative.tl.to(
          ["#hsbcPremier"],
          { duration: 0.4, alpha: 1, stagger: 0.05 },
          0.1,
        );
      }
      Creative.tl
        .to("#lines", { duration: 0.5, alpha: 1 }, 0.1)
        .from(
          "#lines",
          {
            duration: 2,
            scale: 0.4,
            x: -90,
            transformOrigin: "0% 50% 0%",
            ease: "sine.out",
          },
          0.1,
        )
        .from(
          "#lines_flip",
          { duration: 2, scale: 0.4, x: -60, ease: "sine.out" },
          0.1,
        )
        .to("#glow", { duration: 1, alpha: 1 }, 0.8)
        .to(
          "#card_cont",
          { duration: 1, marginTop: 0, marginLeft: 0, ease: "sine.out" },
          0.8,
        )
        .to(
          "#card_cont",
          {
            duration: 2,
            rotationX: 17,
            rotationY: -54,
            rotationZ: -4,
            scaleX: 1.2,
            scaleY: 0.96,
            skewX: 1,
            skewY: -1.5,
            ease: "power2.out",
          },
          1.5,
        )
        .to(
          "#shine",
          { duration: 2, left: "160%", y: 45, ease: "power2.out" },
          2.1,
        )

        .to(["#frme1Copy"], { duration: 0.5, alpha: 0 }, 4)
        .from(
          ["#frme2Copy div"],
          {
            duration: 0.4,
            alpha: 0,
            x: "-=15",
            stagger: 0.1,
            ease: "sine.out",
          },
          "-=0",
        );

      Creative.tl
        .from(
          ["#frme2TagCopy"],
          {
            duration: 0.4,
            alpha: 0,
            x: "-=15",
            stagger: 0.1,
            ease: "sine.out",
          },
          ">-0.2",
        )
        .to(
          ["#hsbcPremier"],
          { duration: 0.4, alpha: 1, ease: "sine.out" },
          "<",
        )
        .to("#badge", { duration: 0.6, alpha: 1 }, "<")
        .to(["#cta"], {
          duration: 0.25,
          scale: 0.88,
          ease: "sine.out",
          transformOrigin: "50% 50%",
          repeat: 1,
          yoyo: true,
        })

        .addLabel("end", ">")
        .repeat(2);
    }
  },
};

function splitText(input) {
  console.log(input);
  let html = "";
  let lines = input.split("<br>");
  let wordIndex = 0;

  lines.forEach((line, lineIndex) => {
    html += `<div id="copy${lineIndex + 1}" class="copy">${line}</div>`;
  });

  return html;
}

function getById(eleID) {
  return document.getElementById(eleID);
}

/**
 * function sets banner content to initial states
 */
function resetAd() {
  var winW = getById("container").offsetWidth;
  var winH = getById("container").offsetHeight;

  // gsap.set(lines,{height:900,left:-70,top:-96})
  gsap.to(["#frme1Copy"], { alpha: 1 });
}
function updateElements(_dynamicData) {
  var winW = getById("container").offsetWidth;
  var winH = getById("container").offsetHeight;
  state = _dynamicData;
  console.log(_dynamicData.frme1Copy);
  getById("frme1Copy").innerHTML = "";
  getById("frme1Copy").innerHTML = splitText(_dynamicData.frme1Copy);
  getById("frme2Copy").innerHTML = "";
  getById("frme2Copy").innerHTML = splitText(_dynamicData.frme2Copy);

  getById("lines_flip").src = _dynamicData.lines;

  // getById("headline").style.color=state.copy_color;
  // getById("tc_copy").style.color=state.copy_color;
  // getById("legal").style.color=state.copy_color;
  // console.log(state.layout,"=====")
  // if(state.layout=='white'){
  //     getById("container").classList.add("white");
  // } else {
  //     getById("container").classList.remove("white");
  // }
}
