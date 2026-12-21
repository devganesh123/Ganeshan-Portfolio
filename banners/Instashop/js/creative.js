// looping config vars
var _totalLoops = 0;
var _endFrameDelay = 4;
let _currTime = 0;

// content
var container = getById("container");
var loadingContent = getById("loading_content");

// copy
var copyHeadline = getById("frame1Copy");
var copyframe1Copy = getById("endFrameCopy");
var copySubline = getById("subHeadline");

// images
var _csImgLoader;
var background = getById("background");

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

    // Creative.tl.seek(_currTime, false);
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
    var _dynamicData = hoxton.getState();
    updateElements(_dynamicData);

    Creative.tl.addLabel("reset", 0);

    Creative.tl
      // frame1Copy
      .fromTo(
        ["#frame1Copy .copy"],
        { opacity: 0, y: -10, rotation: 0 },
        {
          duration: 0.6,
          opacity: 1,
          y: 0,
          rotation: 0.001,
          stagger: 0.2,
          ease: Power1.easeOut,
        },
        ">",
      )
      .to(
        "#handHolder",
        { duration: 1, x: 0, y: 0, rotation: 0, ease: Power2.easeOut },
        ">",
      )
      .to(
        ".tick_0",
        { duration: 0.5, strokeDashoffset: "0", ease: Power1.easeOut },
        ">",
      )
      .to(
        ".tick_1",
        { duration: 0.5, strokeDashoffset: "0", ease: Power1.easeOut },
        "<+.5",
      )
      .to("#overlay", { duration: 0.2, opacity: 0, ease: Power1.easeOut }, ">")
      .fromTo(
        ["#partnerLogo"],
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6, ease: Power1.easeOut },
        ">-.2",
      )

      .addLabel("frame2", ">+2")
      .to("#handHolder", { duration: 0.5, opacity: 0 }, "frame2")
      .to("#line,#endBgImg", { duration: 0.5, opacity: 1 }, "frame2+=.5")

      .addLabel("frame3", ">+2")
      .to("#frame1Copy,#partnerLogo", { duration: 0.5, opacity: 0 }, "frame3")
      .fromTo(
        ["#endFrameCopy .copy"],
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: Power1.easeOut },
        "frame3",
      )
      .to("#cta", { duration: 0.3, opacity: 1 }, ">")

      .addLabel("end", "+=1");
    console.log("totalDuration", Creative.tl.totalDuration());
  },
};

function getById(eleID) {
  return document.getElementById(eleID);
}

/**
 * function sets banner content to initial states
 */
function resetAd() {
  // gsap.set([copyHeadline, copySubline], {alpha:0, y:50});
  // gsap.set([imgProduct], {scale:1.05, transformOrigin: "50% 50%"});
  // gsap.set([endFrame], {alpha:0});
}
function splitline(str) {
  var getText = "";
  splitTexts = str.split("<br>");
  splitTexts.forEach(function (item, index) {
    getText +=
      `<div id=copy` + (index + 1) + ` class=copy>${splitTexts[index]}</div>`;
  });
  return getText;
}
function splitTextWithSpans(str) {
  const result = [];

  let i = 0;
  while (i < str.length) {
    if (str[i] === "<") {
      // Start of an HTML tag
      const tagEnd = str.indexOf(">", i);
      if (tagEnd === -1) break; // Invalid tag
      const tag = str.slice(i, tagEnd + 1);
      result.push(tag);
      i = tagEnd + 1;
    } else {
      // Regular character
      result.push(`<span class=character>${str[i]}</span>`);
      i++;
    }
  }

  return result.join("");
}
function updateElements(_dynamicData) {
  state = _dynamicData;
  document.getElementById("container").classList.remove("rtl");
  document.getElementById("container").classList.remove("ltf");
  document
    .getElementById("container")
    .classList.add(_dynamicData.layoutDesign.toLowerCase());

  getById("frame1Copy").innerHTML = "";
  getById("frame1Copy").innerHTML = splitline(_dynamicData.frame1Copy);

  getById("endFrameCopy").innerHTML = "";
  getById("endFrameCopy").innerHTML = splitline(_dynamicData.endFrameCopy);
}
